# 📈 IndiaQuant MCP Server

![Node.js](https://img.shields.io/badge/Node.js-20.x-green)
![MCP](https://img.shields.io/badge/Model_Context_Protocol-SDK_1.4.1-blueviolet)
![License](https://img.shields.io/badge/License-MIT-blue)

A **real-time Indian stock market AI assistant** built using the **Model Context Protocol (MCP)**.

This project enables AI agents like **Claude Desktop** to access **live market intelligence, options analytics, portfolio insights, and virtual trading capabilities** using **100% free and legal APIs**.

The system transforms an AI assistant into a **powerful stock market analysis engine** capable of real-time quantitative reasoning.

---

# 🌟 Key Features

* 📊 **Live Market Data Engine**
  Fetches real-time NSE/BSE prices and historical OHLCV data using Yahoo Finance with smart caching.

* 🧠 **AI Trade Signal Generator**
  Combines **RSI, MACD, Bollinger Bands, pattern detection, and news sentiment** to generate `BUY / SELL / HOLD` signals with a confidence score.

* ⚙ **Options Analytics & Greeks (From Scratch)**
  Implements the **Black-Scholes mathematical model** to calculate:

  * Delta
  * Gamma
  * Theta
  * Vega

* 📈 **Options Intelligence**
  Detects **Max Pain**, unusual options activity, and open interest spikes.

* 💼 **Portfolio Risk Manager**
  A SQLite-powered **virtual trading environment** with real-time mark-to-market P&L tracking.

* 🔎 **Market Scanner**
  Natural language screening for conditions like:

  * "Find Nifty 50 stocks with RSI < 30"
  * "Show oversold IT stocks"

* 🗺 **Sector Heatmap**
  Displays performance of major Indian market sectors.

* 🔌 **10 MCP Tools**
  Fully compliant with **Model Context Protocol**, exposing structured JSON schemas to AI agents.

---

# 🛠 Tech Stack & APIs

### Core Technologies

* **Node.js (ESM)**
* **Model Context Protocol SDK**
* **SQLite3**
* **Zod (Schema Validation)**

### Free APIs Used

| Purpose            | API                              |
| ------------------ | -------------------------------- |
| Live Stock Prices  | Yahoo Finance (`yahoo-finance2`) |
| Historical OHLC    | Yahoo Finance                    |
| Options Chain      | Yahoo Finance                    |
| News Sentiment     | NewsAPI                          |
| Macro Indicators   | Alpha Vantage                    |
| Technical Analysis | Custom indicators                |

All APIs used are **free and legal**.
No **paid broker APIs** and **no scraping** are used.

---

# 🏗 System Architecture

The project follows a **modular service-based architecture**.

```
Claude Desktop
      │
      ▼
MCP Server
      │
      ▼
Tool Layer (10 MCP Tools)
      │
      ▼
Service Modules
      │
      ▼
External API Integrations
      │
      ▼
Free APIs
(yfinance, NewsAPI, Alpha Vantage)
```

### Core Components

| Component        | Purpose                                                    |
| ---------------- | ---------------------------------------------------------- |
| MCP Server       | Handles tool registration and communication with AI agents |
| Tool Layer       | Exposes stock market intelligence capabilities             |
| Service Modules  | Contains core business logic                               |
| API Integrations | Connects external data sources                             |
| SQLite Database  | Stores virtual portfolio data                              |

---

# 📂 Project Structure

```
indiaquant-mcp
│
├── src
│   ├── server.js
│   ├── app.js
│
│   ├── config
│   │   ├── env.js
│   │   ├── apiKeys.js
│   │   └── constants.js
│
│   ├── mcp
│   │   ├── mcpServer.js
│   │   ├── toolRegistry.js
│   │   ├── toolSchemas.js
│   │   └── errorHandler.js
│
│   ├── modules
│   │   ├── marketData
│   │   ├── signals
│   │   ├── options
│   │   ├── portfolio
│   │   └── scanner
│
│   ├── tools
│   │   ├── getLivePrice.js
│   │   ├── getOptionsChain.js
│   │   ├── analyzeSentiment.js
│   │   ├── generateSignal.js
│   │   ├── getPortfolioPnl.js
│   │   ├── placeVirtualTrade.js
│   │   ├── calculateGreeks.js
│   │   ├── detectUnusualActivity.js
│   │   ├── scanMarket.js
│   │   └── getSectorHeatmap.js
│
│   ├── integrations
│   │   ├── yahooFinance.js
│   │   ├── newsApi.js
│   │   └── alphaVantage.js
│
│   ├── database
│   │   ├── db.js
│   │   ├── schema.sql
│   │   └── portfolio.repository.js
│
│   ├── utils
│   │   ├── logger.js
│   │   ├── cacheManager.js
│   │   ├── math.js
│   │   └── helpers.js
│
│   └── tests
│
├── data
│   └── portfolio.db
│
├── .env
├── package.json
├── README.md
└── architecture.md
```

---

# 🧰 Available MCP Tools

The MCP server exposes **10 capabilities** to AI agents.

| Tool                      | Description                                  |
| ------------------------- | -------------------------------------------- |
| `get_live_price`          | Fetch live stock price, change %, and volume |
| `get_options_chain`       | Retrieve expiry-wise options chain           |
| `analyze_sentiment`       | Analyze market news sentiment                |
| `generate_signal`         | Generate BUY / SELL / HOLD signals           |
| `get_portfolio_pnl`       | Calculate real-time portfolio P&L            |
| `place_virtual_trade`     | Execute simulated trades                     |
| `calculate_greeks`        | Calculate option Greeks                      |
| `detect_unusual_activity` | Detect unusual options volume / OI spikes    |
| `scan_market`             | Scan stocks based on technical filters       |
| `get_sector_heatmap`      | Display sector-wise performance              |

All tools return **structured JSON responses using live market data**.

---

# 🧠 Trade Signal Generation

Signals are generated using a combination of:

### Technical Indicators

* RSI
* MACD
* Bollinger Bands
* Chart pattern detection

### Market Sentiment

* News headline sentiment scoring

### Final Output

```
Signal: BUY / SELL / HOLD
Confidence Score: 0 - 100%
```

The confidence score is calculated using a **weighted model combining technical indicators and sentiment signals**.

---

# ⚙ Options Analytics

The options analytics module performs:

* Options chain extraction
* Open interest spike detection
* Max Pain calculation
* Greeks computation

### Greeks Calculation

Greeks are calculated using a **custom Black-Scholes implementation** without external quant libraries.

Calculated values include:

* Delta
* Gamma
* Theta
* Vega

---

# 💼 Virtual Portfolio Manager

A simulated trading system enables portfolio management.

Features include:

* Virtual order placement
* Real-time P&L tracking
* Risk scoring based on volatility
* Stop-loss monitoring

Portfolio data is stored using **SQLite**.

---

# 🚀 Installation & Setup

### 1️⃣ Clone the Repository

```
git clone https://github.com/yourusername/indiaquant-mcp.git
cd indiaquant-mcp
```

---

### 2️⃣ Install Dependencies

```
npm install
```

---

### 3️⃣ Configure Environment Variables

Create a `.env` file:

```
PORT=3000
NODE_ENV=development
NEWS_API_KEY=your_newsapi_key
ALPHA_VANTAGE_API_KEY=your_alpha_vantage_key
```

---

### 4️⃣ Initialize Database

```
npm run init-db
```

---

### 5️⃣ Start the Server

```
npm start
```

---

# 🔌 Connecting to Claude Desktop

To connect the MCP server with **Claude Desktop**:

1. Open the Claude Desktop configuration file

**Mac**

```
~/Library/Application Support/Claude/claude_desktop_config.json
```

**Windows**

```
%APPDATA%\Claude\claude_desktop_config.json
```

2. Add the MCP server configuration:

```
{
  "mcpServers": {
    "indiaquant": {
      "command": "node",
      "args": ["C:/absolute/path/to/indiaquant-mcp/src/server.js"],
      "env": {
        "NEWS_API_KEY": "your_news_api_key_here"
      }
    }
  }
}
```

3. Restart **Claude Desktop**.

Claude will now automatically access all **10 MCP tools**.

---

# 🧪 Testing

Run unit and integration tests:

```
npm test
```

Tests include:

* Black-Scholes validation
* Technical indicator calculations
* Portfolio P&L logic
* API integration tests

---

# ☁ Deployment (Optional)

The MCP server can be deployed on free cloud platforms:

* Render
* Railway
* Fly.io
* AWS Free Tier

This allows **24/7 availability for AI agents**.

---

# ⚖ Design Decisions

### Modular Architecture

Each domain (market data, signals, options, portfolio) is separated into independent modules.

### API Abstraction

External APIs are isolated into integration layers for easy replacement.

### Caching Strategy

A custom **in-memory TTL cache** prevents hitting free API rate limits.

### Database Choice

SQLite is used for lightweight, reliable local persistence.

---

# 📊 Evaluation Criteria Addressed

This project focuses on:

✔ Problem Solving & Quant Logic
✔ Code Quality & Clean Architecture
✔ Real-time Market Data Accuracy
✔ MCP Protocol Implementation
✔ Clear Documentation

---

# 📌 Future Improvements

Potential enhancements include:

* Web dashboard for portfolio visualization
* Machine learning-based signal prediction
* Strategy backtesting engine
* Telegram trading bot integration
* Automated risk management system

---

# 👨‍💻 Author

**Piyush Kumar**
Software Developer Intern Candidate

---

# 📜 License

This project is licensed under the **MIT License**.
