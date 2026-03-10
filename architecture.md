# Architecture & System Design

## Overview
The IndiaQuant MCP Server is designed using a modular, service-oriented architecture separating the MCP transport layer from core domain business logic.

## Directory Structure
- **`src/mcp/`**: Contains the protocol-specific logic. Routes Claude's requests through Zod validation schemas (`toolSchemas.js`), mapping to the correct domain handler in `toolRegistry.js`. This isolates the business capabilities from the transport mechanism (STDIO).
- **`src/modules/`**: Contains the core business logic domains:
  - `marketData/`: Central point for fetching and caching live/historical prices.
  - `options/`: Options analytics, specifically the mathematically intensive pure JS implementation of the Black-Scholes model (`blackScholes.js`), Max Pain, and Unusual Activity detection.
  - `portfolio/`: Virtual paper trading managed via a local SQLite database, calculating real-time PnL.
  - `signals/`: Aggregates technical indicators (`technicalindicators` library) and sentiment analysis into a cohesive AI confidence score.
  - `scanner/`: Top-level aggregators spanning multiple modules (e.g. scanning the market for RSI + Signal combinations).
- **`src/integrations/`**: Adapters for third-party free APIs (Yahoo Finance, NewsAPI). Contains resilience logic like API key fallbacks and specific configuration wrapping.
- **`src/tools/`**: Thin glue layer. Exposes `modules/` logic explicitly to `mcp/` schemas.
- **`src/database/`**: Lightweight SQLite wrapper and repository pattern for isolating SQL queries from business logic.
- **`src/config/`** and **`src/utils/`**: Application configuration, logging (configured to `stderr` so as to not corrupt MCP `stdout` payloads), mathematical utilities (CDF, PDF), and a custom in-memory `CacheManager` to prevent rate-limiting from free APIs.

## Trade-offs & Decisions

1. **Caching Strategy**: Free APIs (especially Yahoo Finance and NewsAPI) have tight rate limits or aggressive IP blocking on rapid requests. We implemented an in-memory TTL caching mechanism (`CacheManager`). Market quotes cache for 60s, Option chains for 5mins, and news sentiment for 1 hour. This significantly improves LLM response time.
2. **Logging via `stderr`**: MCP over STDIO utilizes `stdout` for valid JSON-RPC payloads. Traditional `console.log()` corrupts this stream abruptly terminating the Claude connection. Winston Logger was specifically configured to output entirely to `stderr`.
3. **Database Selection**: SQLite is used for the paper trading portfolio. While not scalable to millions of concurrent users compared to Postgres, it uniquely satisfies a stateless zero-setup local MCP server deployment requirement without forcing the end-user into Docker or external DB hosting.
4. **Options Math**: Black-Scholes and Greeks require cumulative distribution functions (CDF). Because JavaScript inherently lacks a robust standard mathematics library like Python's `scipy.stats`, we implemented an Error Function (`erf`) approximation accurate to 10^(-7) to compute normal probability. This avoids reliance on opaque npm packages for core proprietary logic.
