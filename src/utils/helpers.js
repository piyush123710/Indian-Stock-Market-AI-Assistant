import { constants } from '../config/constants.js';

export const formatSymbol = (symbol) => {
  if (!symbol) return '';
  symbol = symbol.toUpperCase().trim();
  
  // Basic heuristic: if it doesn't have an exchange suffix, assume NSE (.NS)
  if (!symbol.includes('.') && !symbol.startsWith('^')) {
     return symbol + constants.EXCHANGES.NSE;
  }
  
  return symbol;
};

export const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));
