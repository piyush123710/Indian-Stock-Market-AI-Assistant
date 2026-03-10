import { z } from 'zod';

export const ToolSchemas = {
    get_live_price: {
        symbol: z.string().describe("Stock ticker symbol (e.g., RELIANCE, TCS, INFY)")
    },
    get_options_chain: {
        symbol: z.string().describe("Underlying stock or index symbol (e.g., ^NSEI for Nifty)"),
        expiry: z.string().optional().describe("Target expiry date in YYYY-MM-DD format. Optional.")
    },
    analyze_sentiment: {
        symbol: z.string().describe("Stock ticker to analyze sentiment for")
    },
    generate_signal: {
        symbol: z.string().describe("Stock ticker to generate trading signal for"),
        timeframe: z.string().optional().default("1d").describe("Timeframe (e.g., 1d)")
    },
    get_portfolio_pnl: {
        // No arguments needed
    },
    place_virtual_trade: {
        symbol: z.string().describe("Stock symbol to trade (e.g., HDFCBANK)"),
        quantity: z.number().positive().describe("Number of shares to buy/sell"),
        side: z.enum(['BUY', 'SELL']).describe("Trade direction: BUY or SELL")
    },
    calculate_greeks: {
        option_contract: z.string().describe("Standardized option contract symbol (e.g., RELIANCE240425C2900)")
    },
    detect_unusual_activity: {
        symbol: z.string().describe("Stock or index symbol to check for volume/OI spikes")
    },
    scan_market: {
        filter_criteria: z.object({
            rsiBelow: z.number().optional().describe("Filter stocks with RSI below this value"),
            rsiAbove: z.number().optional().describe("Filter stocks with RSI above this value"),
            signal: z.enum(['BUY', 'SELL', 'HOLD']).optional().describe("Filter stocks by current AI signal"),
            symbols: z.array(z.string()).optional().describe("Custom list of symbols to scan. Defaults to Nifty 50.")
        }).optional().describe("Criteria to filter the market. Optional.")
    },
    get_sector_heatmap: {
        // No arguments needed
    }
};
