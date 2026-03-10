import { fetchOptionsChain } from './optionsChain.js';
import { calculateBlackScholes } from './blackScholes.js';
import { calculateMaxPain } from './maxPain.js';
import { detectSpikes } from './unusualActivity.js';
import { getLivePriceController } from '../marketData/marketData.controller.js';

export const getOptionsChainService = async (symbol, expiry) => {
    const chain = await fetchOptionsChain(symbol, expiry);
    
    // Find Max Pain
    const maxPain = calculateMaxPain(chain.calls, chain.puts, chain.strikes);
    chain.maxPain = maxPain;

    return chain;
};

export const calculateGreeksService = async (contractSymbol) => {
    // This is a simplified wrapper. Real Greek calculation requires knowing the underlying symbol to pull Spot price, Risk-Free Rate, and Volatility.
    // For this simulation, we will extract the underlying symbol and strike from the contractSymbol format (e.g., RELIANCE240425C2900)
    
    // Extract base symbol roughly (alphabetic characters before numbers)
    const match = contractSymbol.match(/^([A-Z]+)(\d{2})(\d{2})(\d{2})([CPCEPE]+)(\d+)$/);
    if (!match) throw new Error(`Invalid contract symbol format: ${contractSymbol}`);

    const underlyingSymbol = match[1];
    const type = match[5].charAt(0) === 'C' ? 'CALL' : 'PUT';
    const strike = parseInt(match[6], 10);
    
    // Convert YYMMDD to YYYY-MM-DD
    const yy = match[2];
    const mm = match[3];
    const dd = match[4];
    const expiryDateStr = `20${yy}-${mm}-${dd}`;
    const expiryDate = new Date(expiryDateStr);
    
    const today = new Date();
    // Time to expiration in years
    let T = (expiryDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24 * 365);
    if (T < 0) T = 0; // Expired

    const livePriceData = await getLivePriceController(underlyingSymbol);
    const S = livePriceData.price;
    const K = strike;
    const r = 0.07; // Indian risk-free rate assumption 7%
    const v = 0.15; // Assumption: constant 15% volatility (In real-world, fetch IV from option chain)

    const greeks = calculateBlackScholes(type, S, K, T, r, v);
    
    return {
        contractSymbol,
        underlyingSymbol,
        underlyingPrice: S,
        strike: K,
        type,
        timeToExpiryYears: Number(T.toFixed(4)),
        ...greeks
    };
};

export const detectUnusualActivityService = async (symbol) => {
    // Check nearest expiry for unusual volume spikes
    const chain = await fetchOptionsChain(symbol);
    const alerts = detectSpikes(chain.calls, chain.puts);

    return {
        symbol,
        expiryChecked: chain.expiryDate,
        alertsFound: alerts.length,
        topAlerts: alerts.slice(0, 10) // Return top 10 anomalies
    };
};
