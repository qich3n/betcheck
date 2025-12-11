# BetCheck 🎲

A betting analysis website that tracks if a bet could potentially profit or not based on expected value (EV) analysis.

## Features

- **Bet Analysis**: Analyze any bet by entering stake, odds, and win probability
- **Expected Value Calculation**: Automatically calculates the expected value to determine if a bet is profitable
- **ROI Metrics**: Shows Return on Investment and potential profit/return
- **Bet History**: Track all analyzed bets with visual indicators
- **Smart Recommendations**: Get clear "PLACE BET" or "AVOID BET" recommendations

## How It Works

BetCheck uses Expected Value (EV) analysis to determine if a bet is profitable:

```
EV = (Probability of Win × Potential Profit) - (Probability of Loss × Stake)
```

- **Positive EV**: The bet is mathematically profitable in the long run
- **Negative EV**: The bet is likely to lose money over time

## Installation

1. Clone the repository:
```bash
git clone https://github.com/qich3n/betcheck.git
cd betcheck
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
npm start
```

4. Open your browser and navigate to:
```
http://localhost:3001
```

## Usage

1. **Enter Bet Details**:
   - Bet Description (optional): Name your bet
   - Stake Amount: How much you're betting
   - Decimal Odds: The odds offered (e.g., 2.50 means you win $2.50 for every $1)
   - Win Probability: Your estimated probability of winning (0-100%)

2. **Analyze**: Click "Analyze Bet" to see if it's profitable

3. **Review Results**:
   - Recommendation (PLACE BET or AVOID BET)
   - Expected Value
   - ROI percentage
   - Potential profit and return

4. **Track History**: View all analyzed bets in the history section

## API Endpoints

- `GET /api/health` - Health check
- `POST /api/analyze` - Analyze a bet
- `GET /api/history` - Get bet history
- `DELETE /api/history` - Clear bet history

## Technology Stack

- **Backend**: Node.js, Express
- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **Storage**: In-memory (stores last 50 bets)

## Example

For a bet with:
- Stake: $100
- Odds: 2.50 (decimal)
- Win Probability: 45%

The analysis shows:
- Expected Value: $12.50
- ROI: 12.5%
- Recommendation: PLACE BET (positive EV)

## License

ISC