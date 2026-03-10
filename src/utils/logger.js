import winston from 'winston';

const { combine, timestamp, printf, colorize } = winston.format;

const myFormat = printf(({ level, message, timestamp, ...metadata }) => {
  let msg = `[${timestamp}] ${level}: ${message} `;
  if (Object.keys(metadata).length > 0) {
    msg += JSON.stringify(metadata);
  }
  return msg;
});

export const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: combine(
    colorize(),
    timestamp({ format: 'HH:mm:ss' }),
    myFormat
  ),
  transports: [
    // Standard output transport for stdio over MCP (Ensure MCP stdio ignores logs to stdout, we use stderr for logs)
    new winston.transports.Console({
      stderrLevels: ['error', 'warn', 'info', 'debug', 'verbose'],
    })
  ],
});
