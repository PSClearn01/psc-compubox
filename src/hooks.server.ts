import { initializeDatabase } from '$lib/server/initDb.js';

// Trigger database initialization when the server starts
initializeDatabase()
	.then(() => {
		console.log('Hooks: Database initialization check complete.');
	})
	.catch((err) => {
		console.error('Hooks: Database initialization failed on startup:', err);
	});

export async function handle({ event, resolve }) {
	const response = await resolve(event);
	return response;
}
