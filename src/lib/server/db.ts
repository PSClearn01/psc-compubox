import pg from 'pg';

const databaseUrl = process.env.DATABASE_URL || 'postgres://postgres:postgres@localhost:5432/compubox';

// Create a connection pool
export const pool = new pg.Pool({
	connectionString: databaseUrl,
	ssl: process.env.DATABASE_SSL === 'true' ? { rejectUnauthorized: false } : false
});

// Helper for queries
export async function query(text: string, params?: any[]) {
	const start = Date.now();
	try {
		const res = await pool.query(text, params);
		const duration = Date.now() - start;
		if (process.env.NODE_ENV !== 'production') {
			console.log('Executed query', { text, duration, rows: res.rowCount });
		}
		return res;
	} catch (error) {
		console.error('Database query error:', error);
		throw error;
	}
}

// Test connection
export async function testConnection() {
	try {
		const client = await pool.connect();
		console.log('Successfully connected to PostgreSQL');
		client.release();
		return true;
	} catch (error) {
		console.error('Failed to connect to PostgreSQL:', error);
		return false;
	}
}
