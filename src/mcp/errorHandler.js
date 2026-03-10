import { logger } from '../utils/logger.js';
import { ErrorCode, McpError } from "@modelcontextprotocol/sdk/types.js";

// General wrapper to map application errors back to valid MCP standard responses
export const handleToolError = (err, toolName) => {
    logger.error(`Error executing tool [${toolName}]: ${err.message}`);

    if (err instanceof McpError) {
        throw err; // Re-throw if already formatted correctly for MCP
    }

    // Wrap standard JS errors into MCP generic tool error
    throw new McpError(ErrorCode.InternalError, `Tool execution failed: ${err.message}`);
};
