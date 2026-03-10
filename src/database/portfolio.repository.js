import { getDb, runQuery, getQuery, allQuery } from './db.js';

export const getPositions = async () => {
    const db = await getDb();
    try {
        return await allQuery(db, 'SELECT * FROM portfolio');
    } finally {
        db.close();
    }
};

export const getPosition = async (symbol) => {
    const db = await getDb();
    try {
        return await getQuery(db, 'SELECT * FROM portfolio WHERE symbol = ?', [symbol]);
    } finally {
        db.close();
    }
};

export const addTrade = async (symbol, quantity, price, side) => {
    const db = await getDb();
    try {
        await runQuery(db, 'BEGIN TRANSACTION');

        // Record the trade
        await runQuery(
            db, 
            'INSERT INTO trades (symbol, quantity, price, side) VALUES (?, ?, ?, ?)',
            [symbol, quantity, price, side.toUpperCase()]
        );

        // Update portfolio
        const currentPosition = await getQuery(db, 'SELECT * FROM portfolio WHERE symbol = ?', [symbol]);

        const qtyDiff = side.toUpperCase() === 'BUY' ? quantity : -quantity;
        
        if (currentPosition) {
            const newQty = currentPosition.quantity + qtyDiff;
            if (newQty === 0) {
                // Remove closed position
                await runQuery(db, 'DELETE FROM portfolio WHERE symbol = ?', [symbol]);
            } else if (newQty > 0) {
                // Need to recalculate avg price if BUY
                let newAvg = currentPosition.average_price;
                if (side.toUpperCase() === 'BUY') {
                     // new avg = (old qty * old avg + new qty * new price) / total new qty
                     newAvg = ((currentPosition.quantity * currentPosition.average_price) + (quantity * price)) / newQty;
                }
                await runQuery(
                    db,
                    'UPDATE portfolio SET quantity = ?, average_price = ?, updated_at = CURRENT_TIMESTAMP WHERE symbol = ?',
                    [newQty, newAvg, symbol]
                );
            } else {
                throw new Error('Short selling is not supported in this virtual portfolio.');
            }
        } else {
            if (side.toUpperCase() === 'SELL') {
                throw new Error('Cannot sell shares you do not own.');
            }
            await runQuery(
                db,
                'INSERT INTO portfolio (symbol, quantity, average_price) VALUES (?, ?, ?)',
                [symbol, quantity, price]
            );
        }

        await runQuery(db, 'COMMIT');
        
        return { success: true, symbol, quantity, price, side };
    } catch (err) {
        await runQuery(db, 'ROLLBACK');
        throw err;
    } finally {
        db.close();
    }
};
