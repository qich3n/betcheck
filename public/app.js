// API base URL (same origin since we're serving from Express)
const API_BASE = '/api';

// DOM elements
const betForm = document.getElementById('betForm');
const resultsSection = document.getElementById('resultsSection');
const resultCard = document.getElementById('resultCard');
const historyList = document.getElementById('historyList');
const clearHistoryBtn = document.getElementById('clearHistoryBtn');

// Form submit handler
betForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = {
        description: document.getElementById('description').value || 'Unnamed bet',
        stake: parseFloat(document.getElementById('stake').value),
        odds: parseFloat(document.getElementById('odds').value),
        probability: parseFloat(document.getElementById('probability').value)
    };
    
    try {
        const response = await fetch(`${API_BASE}/analyze`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });
        
        if (!response.ok) {
            const error = await response.json();
            alert(error.error || 'An error occurred');
            return;
        }
        
        const result = await response.json();
        displayResults(result);
        loadHistory();
        
        // Reset form
        betForm.reset();
    } catch (error) {
        console.error('Error:', error);
        alert('Failed to analyze bet. Please try again.');
    }
});

// Display analysis results
function displayResults(result) {
    resultsSection.style.display = 'block';
    
    // Update recommendation
    const recommendationEl = document.getElementById('recommendation');
    recommendationEl.textContent = result.recommendation;
    recommendationEl.className = 'recommendation ' + 
        (result.isProfitable ? 'profitable' : 'not-profitable');
    
    // Update stats
    document.getElementById('expectedValue').textContent = `$${result.expectedValue}`;
    document.getElementById('roi').textContent = `${result.roi}%`;
    document.getElementById('potentialProfit').textContent = `$${result.potentialProfit}`;
    document.getElementById('potentialReturn').textContent = `$${result.potentialReturn}`;
    
    // Update analysis text
    document.getElementById('analysisText').textContent = result.analysis;
    
    // Scroll to results
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Load and display bet history
async function loadHistory() {
    try {
        const response = await fetch(`${API_BASE}/history`);
        const history = await response.json();
        
        if (history.length === 0) {
            historyList.innerHTML = '<p class="empty-state">No bets analyzed yet. Start by analyzing your first bet above!</p>';
            return;
        }
        
        historyList.innerHTML = history.map(bet => `
            <div class="history-item ${bet.isProfitable ? 'profitable' : 'not-profitable'}">
                <div class="history-item-header">
                    <span class="history-item-title">${bet.description}</span>
                    <span class="history-item-badge ${bet.isProfitable ? 'profitable' : 'not-profitable'}">
                        ${bet.recommendation}
                    </span>
                </div>
                <div class="history-item-details">
                    <div><strong>Stake:</strong> $${bet.stake}</div>
                    <div><strong>Odds:</strong> ${bet.odds}</div>
                    <div><strong>Win Prob:</strong> ${bet.probability}%</div>
                    <div><strong>EV:</strong> $${bet.expectedValue}</div>
                    <div><strong>ROI:</strong> ${bet.roi}%</div>
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading history:', error);
    }
}

// Clear history handler
clearHistoryBtn.addEventListener('click', async () => {
    if (!confirm('Are you sure you want to clear all bet history?')) {
        return;
    }
    
    try {
        await fetch(`${API_BASE}/history`, { method: 'DELETE' });
        loadHistory();
    } catch (error) {
        console.error('Error clearing history:', error);
        alert('Failed to clear history. Please try again.');
    }
});

// Load history on page load
loadHistory();
