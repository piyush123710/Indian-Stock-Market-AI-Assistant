import { handleGetLivePrice } from '../tools/getLivePrice.js';
import { handleGetOptionsChain } from '../tools/getOptionsChain.js';
import { handleAnalyzeSentiment } from '../tools/analyzeSentiment.js';
import { handleGenerateSignal } from '../tools/generateSignal.js';
import { handleGetPortfolioPnl } from '../tools/getPortfolioPnl.js';
import { handlePlaceVirtualTrade } from '../tools/placeVirtualTrade.js';
import { handleCalculateGreeks } from '../tools/calculateGreeks.js';
import { handleDetectUnusualActivity } from '../tools/detectUnusualActivity.js';
import { handleScanMarket } from '../tools/scanMarket.js';
import { handleGetSectorHeatmap } from '../tools/getSectorHeatmap.js';

export const ToolHandlers = {
    get_live_price: handleGetLivePrice,
    get_options_chain: handleGetOptionsChain,
    analyze_sentiment: handleAnalyzeSentiment,
    generate_signal: handleGenerateSignal,
    get_portfolio_pnl: handleGetPortfolioPnl,
    place_virtual_trade: handlePlaceVirtualTrade,
    calculate_greeks: handleCalculateGreeks,
    detect_unusual_activity: handleDetectUnusualActivity,
    scan_market: handleScanMarket,
    get_sector_heatmap: handleGetSectorHeatmap
};
