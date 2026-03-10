import { getDb, runQuery, getQuery, allQuery } from './db.js';
import { logger } from '../utils/logger.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const initializeDatabase = async () => {
    logger.info('Initializing SQLite database schema...');
    let db;
    try {
        db = await getDb();
        const schemaPath = path.resolve(__dirname, 'schema.sql');
        const schema = fs.readFileSync(schemaPath, 'utf8');
        
        // sqlite3 .exec handles multiple statements well
        await new Promise((resolve, reject) => {
            db.exec(schema, (err) => {
                if (err) reject(err);
                else resolve();
            });
        });
        logger.info('Database schema initialized.');
    } catch (err) {
        logger.error(`Error initializing database: ${err.message}`);
    } finally {
        if (db) db.close();
    }
};

// Auto-run if executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
    initializeDatabase();
}
