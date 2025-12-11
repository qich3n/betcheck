const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// In-memory storage for bet history
const betHistory = [];

// Calculate bet profitability
function analyzeBet(betData) {
  const { stake, odds, probability } = betData;
  
  // Convert odds to decimal if not already
  const decimalOdds = parseFloat(odds);
  
  // Calculate expected value (EV)
  // EV = (Probability of Win × Amount Won per Bet) - (Probability of Loss × Amount Lost per Bet)
  const probWin = parseFloat(probability) / 100;
  const probLoss = 1 - probWin;
  const potentialProfit = stake * (decimalOdds - 1);
  const expectedValue = (probWin * potentialProfit) - (probLoss * stake);
  
  // Determine if bet is profitable
  const isProfitable = expectedValue > 0;
  const recommendation = isProfitable ? 'PLACE BET' : 'AVOID BET';
  
  // Calculate potential return
  const potentialReturn = stake * decimalOdds;
  
  // Calculate Return on Investment (ROI)
  const roi = ((expectedValue / stake) * 100).toFixed(2);
  
  return {
    isProfitable,
    recommendation,
    expectedValue: expectedValue.toFixed(2),
    potentialProfit: potentialProfit.toFixed(2),
    potentialReturn: potentialReturn.toFixed(2),
    roi: roi,
    analysis: isProfitable 
      ? `This bet has a positive expected value of $${expectedValue.toFixed(2)}. Based on the ${probability}% probability, this is a good bet.`
      : `This bet has a negative expected value of $${expectedValue.toFixed(2)}. Based on the ${probability}% probability, this is not a favorable bet.`
  };
}

// API Routes

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'BetCheck API is running' });
});

// Analyze a bet
app.post('/api/analyze', (req, res) => {
  try {
    const { stake, odds, probability, description } = req.body;
    
    // Validation
    if (!stake || !odds || !probability) {
      return res.status(400).json({ 
        error: 'Missing required fields: stake, odds, and probability are required' 
      });
    }
    
    if (stake <= 0 || odds <= 1 || probability <= 0 || probability > 100) {
      return res.status(400).json({ 
        error: 'Invalid values: stake must be positive, odds must be > 1, probability must be between 0 and 100' 
      });
    }
    
    const betData = {
      id: crypto.randomUUID(),
      stake: parseFloat(stake),
      odds: parseFloat(odds),
      probability: parseFloat(probability),
      description: description || 'Unnamed bet',
      timestamp: new Date().toISOString()
    };
    
    const analysis = analyzeBet(betData);
    const result = { ...betData, ...analysis };
    
    // Store in history
    betHistory.unshift(result);
    // Keep only last 50 bets
    if (betHistory.length > 50) {
      betHistory.pop();
    }
    
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error', message: error.message });
  }
});

// Get bet history
app.get('/api/history', (req, res) => {
  res.json(betHistory);
});

// Clear history
app.delete('/api/history', (req, res) => {
  betHistory.length = 0;
  res.json({ message: 'History cleared' });
});

app.listen(PORT, () => {
  console.log(`BetCheck server running on http://localhost:${PORT}`);
});
