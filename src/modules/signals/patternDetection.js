export const detectPatterns = (ohlcData) => {
    const patterns = [];
    if (ohlcData.length < 20) return patterns;

    const closes = ohlcData.map(d => d.close);
    const highs = ohlcData.map(d => d.high);
    const lows = ohlcData.map(d => d.low);

    const length = closes.length;
    
    // Simplistic Double Top Detection (Looking at last 20 days)
    // Find two prominent peaks with a dip in between
    let peak1 = 0, peak2 = 0;
    let dip = Infinity;
    
    for (let i = length - 20; i < length - 10; i++) {
        if (highs[i] > peak1) peak1 = highs[i];
    }
    
    for (let i = length - 10; i < length - 3; i++) {
        if (lows[i] < dip) dip = lows[i];
    }
    
    for (let i = length - 5; i < length; i++) {
        if (highs[i] > peak2) peak2 = highs[i];
    }

    // If peaks are within 2% of each other, and dip is > 3% below peaks
    if (Math.abs(peak1 - peak2) / peak1 < 0.02 && (peak1 - dip) / peak1 > 0.03) {
         patterns.push('Double Top (Bearish)');
    }

    // Simplistic Double Bottom Detection
    let trough1 = Infinity, trough2 = Infinity;
    let rally = 0;

    for (let i = length - 20; i < length - 10; i++) {
        if (lows[i] < trough1) trough1 = lows[i];
    }
    for (let i = length - 10; i < length - 3; i++) {
        if (highs[i] > rally) rally = highs[i];
    }
    for (let i = length - 5; i < length; i++) {
        if (lows[i] < trough2) trough2 = lows[i];
    }

    if (Math.abs(trough1 - trough2) / trough1 < 0.02 && (rally - trough1) / trough1 > 0.03) {
        patterns.push('Double Bottom (Bullish)');
    }

    return patterns;
};
