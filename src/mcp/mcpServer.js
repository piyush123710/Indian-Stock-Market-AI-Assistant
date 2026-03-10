import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import { zodToJsonSchema } from 'zod-to-json-schema';
import { z } from 'zod';

import { ToolSchemas } from './toolSchemas.js';
import { ToolHandlers } from './toolRegistry.js';
import { handleToolError } from './errorHandler.js';
import { logger } from '../utils/logger.js';
import { initializeDatabase } from '../database/init.js';

export class IndiaQuantServer {
    constructor() {
        this.server = new Server({
            name: "indiaquant-mcp-server",
            version: "1.0.0"
        }, {
            capabilities: {
                tools: {}
            }
        });

        this.setupToolHandlers();
        
        // Error handling for the server itself
        this.server.onerror = (error) => logger.error(`[MCP Error]`, error);
        
        // Handle unexpected shutdown
        process.on("SIGINT", async () => {
            await this.cleanup();
            process.exit(0);
        });
    }

    setupToolHandlers() {
        // Register standard tools list
        this.server.setRequestHandler(ListToolsRequestSchema, async () => ({
            tools: [
                { name: "get_live_price", description: "Fetch live price from NSE/BSE", inputSchema: zodToJsonSchema(z.object(ToolSchemas.get_live_price)) },
                { name: "get_options_chain", description: "Fetch options chain for a symbol", inputSchema: zodToJsonSchema(z.object(ToolSchemas.get_options_chain)) },
                { name: "analyze_sentiment", description: "Analyze news sentiment for a symbol", inputSchema: zodToJsonSchema(z.object(ToolSchemas.analyze_sentiment)) },
                { name: "generate_signal", description: "Generate BUY/SELL/HOLD signal with confidence score", inputSchema: zodToJsonSchema(z.object(ToolSchemas.generate_signal)) },
                { name: "get_portfolio_pnl", description: "Get real-time virtual portfolio PnL and risk score", inputSchema: zodToJsonSchema(z.object(ToolSchemas.get_portfolio_pnl)) },
                { name: "place_virtual_trade", description: "Place a paper trade to update virtual portfolio", inputSchema: zodToJsonSchema(z.object(ToolSchemas.place_virtual_trade)) },
                { name: "calculate_greeks", description: "Calculate option greeks from scratch (Delta, Gamma, Theta, Vega)", inputSchema: zodToJsonSchema(z.object(ToolSchemas.calculate_greeks)) },
                { name: "detect_unusual_activity", description: "Detect volume/OI spikes in options chain", inputSchema: zodToJsonSchema(z.object(ToolSchemas.detect_unusual_activity)) },
                { name: "scan_market", description: "Scan top Indian stocks with filters (e.g. RSI below 30)", inputSchema: zodToJsonSchema(z.object(ToolSchemas.scan_market)) },
                { name: "get_sector_heatmap", description: "Get performance heatmap of major Indian sectors", inputSchema: zodToJsonSchema(z.object(ToolSchemas.get_sector_heatmap)) }
            ]
        }));

        // Handle tool calls
        this.server.setRequestHandler(CallToolRequestSchema, async (request) => {
            const { name, arguments: args } = request.params;
            
            logger.info(`Received tool call: ${name}`);

            try {
                const handler = ToolHandlers[name];
                if (!handler) {
                    throw new Error(`Tool implementation for '${name}' not found.`);
                }

                // Call the appropriate tool from our ToolRegistry
                return await handler(args || {});
            } catch (error) {
                return handleToolError(error, name);
            }
        });
    }

    async start() {
        try {
            logger.info("Starting IndiaQuant MCP Server initialization...");
            await initializeDatabase();

            // STDIO Transport is standard for local MCP integration with Claude Desktop
            const transport = new StdioServerTransport();
            await this.server.connect(transport);

            logger.info("IndiaQuant MCP Server running on stdio");
        } catch (error) {
            logger.error(`Failed to start server: ${error.message}`);
            process.exit(1);
        }
    }

    async cleanup() {
        logger.info("Shutting down IndiaQuant MCP server...");
        // Close server connection
        await this.server.close();
    }
}
