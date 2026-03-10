import { standardNormalCDF, standardNormalPDF } from '../../utils/math.js';

/**
 * Calculate Black-Scholes Formula and Greeks from scratch
 * @param {string} type 'CALL' or 'PUT'
 * @param {number} S Current stock price (Spot price)
 * @param {number} K Strike price
 * @param {number} T Time to expiration in years
 * @param {number} r Risk-free interest rate (e.g., 0.07 for 7%)
 * @param {number} v Volatility (e.g., 0.20 for 20%)
 */
export const calculateBlackScholes = (type, S, K, T, r, v) => {
    // Handle edge cases
    if (T <= 0) {
        return handleExpirationGreeks(type, S, K);
    }
    if (v <= 0) v = 0.0001; // Avoid division by zero

    const d1 = (Math.log(S / K) + (r + (v * v) / 2) * T) / (v * Math.sqrt(T));
    const d2 = d1 - v * Math.sqrt(T);

    let price, delta, theta, rho;
    
    // Gamma and Vega are the same for Call and Put
    const gamma = standardNormalPDF(d1) / (S * v * Math.sqrt(T));
    const vega = S * standardNormalPDF(d1) * Math.sqrt(T); // In formula usually divided by 100 for 1% change

    if (type.toUpperCase() === 'CALL' || type.toUpperCase() === 'CE') {
        price = S * standardNormalCDF(d1) - K * Math.exp(-r * T) * standardNormalCDF(d2);
        delta = standardNormalCDF(d1);
        theta = (- (S * v * standardNormalPDF(d1)) / (2 * Math.sqrt(T)) 
                 - r * K * Math.exp(-r * T) * standardNormalCDF(d2)) / 365; // Per day
        rho = K * T * Math.exp(-r * T) * standardNormalCDF(d2) / 100; // Per 1% change
    } else {
        // PUT
        price = K * Math.exp(-r * T) * standardNormalCDF(-d2) - S * standardNormalCDF(-d1);
        delta = standardNormalCDF(d1) - 1;
        theta = (- (S * v * standardNormalPDF(d1)) / (2 * Math.sqrt(T)) 
                 + r * K * Math.exp(-r * T) * standardNormalCDF(-d2)) / 365; // Per day
        rho = -K * T * Math.exp(-r * T) * standardNormalCDF(-d2) / 100; // Per 1% change
    }

    return {
        theoreticalPrice: Number(price.toFixed(4)),
        delta: Number(delta.toFixed(4)),
        gamma: Number(gamma.toFixed(4)),
        theta: Number(theta.toFixed(4)),
        vega: Number((vega / 100).toFixed(4)), // Normalized to 1% change
        rho: Number(rho.toFixed(4))
    };
};

// Edge case when T = 0 (At Expiration)
const handleExpirationGreeks = (type, S, K) => {
    const isCall = type.toUpperCase() === 'CALL' || type.toUpperCase() === 'CE';
    const isITM = isCall ? S > K : S < K;
    
    return {
        theoreticalPrice: isITM ? Math.abs(S - K) : 0,
        delta: isCall ? (S >= K ? 1 : 0) : (S <= K ? -1 : 0),
        gamma: 0,
        theta: 0,
        vega: 0,
        rho: 0
    };
};
