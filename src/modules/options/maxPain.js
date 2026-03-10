/**
 * Calculate the Max Pain price from an options chain
 * Max Pain is the strike price where option buyers lose the most money (and sellers gain the most).
 */
export const calculateMaxPain = (calls, puts, strikes) => {
    if (!calls.length || !puts.length || !strikes.length) return null;

    let minPainAmount = Infinity;
    let maxPainStrike = 0;

    // For every potential expiration price (using existing strikes as targets)
    for (const targetPrice of strikes) {
        let totalPain = 0;

        // Calculate Call Pain if stock expires exactly at targetPrice
        for (const call of calls) {
            if (targetPrice > call.strike) {
                // ITM Calls have intrinsic value, so sellers must pay
                // Pain = (TargetPrice - Strike) * OpenInterest
                totalPain += (targetPrice - call.strike) * call.openInterest;
            }
        }

        // Calculate Put Pain
        for (const put of puts) {
            if (targetPrice < put.strike) {
                // ITM Puts have intrinsic value
                // Pain = (Strike - TargetPrice) * OpenInterest
                totalPain += (put.strike - targetPrice) * put.openInterest;
            }
        }

        // We want the strike with the MINIMUM total pain for option sellers
        if (totalPain < minPainAmount) {
            minPainAmount = totalPain;
            maxPainStrike = targetPrice;
        }
    }

    return maxPainStrike;
};
