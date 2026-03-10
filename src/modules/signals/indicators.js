import { RSI, MACD, SMA } from 'technicalindicators';

export const calculateRSI = (closePrices, period = 14) => {
    const rsi = RSI.calculate({ values: closePrices, period });
    return rsi.length > 0 ? rsi[rsi.length - 1] : null;
};

export const calculateMACD = (closePrices) => {
    const macdInput = {
        values: closePrices,
        fastPeriod: 12,
        slowPeriod: 26,
        signalPeriod: 9,
        SimpleMAOscillator: false,
        SimpleMASignal: false
    };
    
    const result = MACD.calculate(macdInput);
    return result.length > 0 ? result[result.length - 1] : null; // returns { MACD, signal, histogram }
};

export const calculateSMA = (closePrices, period = 20) => {
    const sma = SMA.calculate({ values: closePrices, period });
    return sma.length > 0 ? sma[sma.length - 1] : null;
};
