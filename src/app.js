import { IndiaQuantServer } from './mcp/mcpServer.js';
import { logger } from './utils/logger.js';

export const startServer = async () => {
    try {
        const app = new IndiaQuantServer();
        await app.start();
        logger.info("IndiaQuant Application is fully initialized.");
    } catch (error) {
        logger.error(`Application Failed to Start: ${error.message}`);
        process.exit(1);
    }
};
