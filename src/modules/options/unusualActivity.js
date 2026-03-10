/**
 * Detect Unusual Options Activity
 * Looks for significant spikes in Volume relative to Open Interest
 */
export const detectSpikes = (calls, puts) => {
    const alerts = [];

    const analyzeOption = (option, type) => {
        // Basic heuristic: Volume is significantly higher than Open Interest
        if (option.volume > 0 && option.openInterest > 0) {
            const volToOIRatio = option.volume / option.openInterest;
            
            if (volToOIRatio > 3) { // Threshold: Volume > 3x OI
                alerts.push({
                    contract: option.contractSymbol,
                    type: type,
                    strike: option.strike,
                    volume: option.volume,
                    openInterest: option.openInterest,
                    ratio: Number(volToOIRatio.toFixed(2)),
                    reason: `Volume is ${volToOIRatio.toFixed(1)}x greater than Open Interest.`
                });
            }
        }
    };

    calls.forEach(c => analyzeOption(c, 'CALL'));
    puts.forEach(p => analyzeOption(p, 'PUT'));

    // Sort by most unusual ratio
    return alerts.sort((a, b) => b.ratio - a.ratio);
};
