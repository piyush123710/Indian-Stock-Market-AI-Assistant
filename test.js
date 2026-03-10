import { handleGetLivePrice } from './src/tools/getLivePrice.js';
import { handleGenerateSignal } from './src/tools/generateSignal.js';
import { handleGetOptionsChain } from './src/tools/getOptionsChain.js';
import { handleCalculateGreeks } from './src/tools/calculateGreeks.js';
import { handlePlaceVirtualTrade } from './src/tools/placeVirtualTrade.js';
import { handleGetPortfolioPnl } from './src/tools/getPortfolioPnl.js';

async function runTests() {
    console.log("--- Testing get_live_price for NIFTY 50 (Reliance) ---");
    try {
        const livePrice = await handleGetLivePrice({ symbol: "RELIANCE" });
        console.log(livePrice.content[0].text);
    } catch (e) {
        console.error("Live price failed:", e.message);
    }

    console.log("\n--- Testing generate_signal for TCS ---");
    try {
        const signal = await handleGenerateSignal({ symbol: "TCS" });
        console.log(signal.content[0].text);
    } catch (e) {
        console.error("Signal generation failed:", e.message);
    }

    console.log("\n--- Testing get_options_chain for RELIANCE ---");
    try {
        const chainResponse = await handleGetOptionsChain({ symbol: "RELIANCE" });
        const chainStr = chainResponse.content[0].text;
        const chain = JSON.parse(chainStr);
        console.log(`Symbol: ${chain.symbol}`);
        console.log(`Underlying Price: ${chain.underlyingPrice}`);
        console.log(`Nearest Expiry: ${chain.expiryDate}`);
        console.log(`Calls returned: ${chain.calls.length}`);
        console.log(`Puts returned: ${chain.puts.length}`);
        console.log(`Max Pain calculated: ${chain.maxPain}`);
    } catch (e) {
        console.error("Options chain failed:", e.message);
    }

    console.log("\n--- Testing Virtual Portfolio & Placing Trade (BUY 10 HDFCBANK) ---");
    try {
        const trade = await handlePlaceVirtualTrade({ symbol: "HDFCBANK", quantity: 10, side: "BUY" });
        console.log("Trade Placed", trade.content[0].text);
        
        const pnl = await handleGetPortfolioPnl();
        console.log("\nPortfolio PNL & Risk status:");
        console.log(pnl.content[0].text);
    } catch (e) {
        console.error("Virtual Trade failed:", e.message);
    }

    console.log("\n--- Testing calculate_greeks (Mock standard string RELIANCE240425C2900) ---");
    try {
        const greeks = await handleCalculateGreeks({ option_contract: "RELIANCE240425C2900" });
        console.log(greeks.content[0].text);
    } catch (e) {
        console.error("Greeks calc failed:", e.message);
    }

    process.exit(0);
}

runTests();
