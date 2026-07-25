import { json } from '@sveltejs/kit';
import { runScraper, getScraperStatus, clearLogs } from '$lib/server/scraper.js';

export async function GET() {
	return json(getScraperStatus());
}

export async function POST({ request }) {
	const body = await request.json().catch(() => ({}));
	const mode = body.mode === 'live' ? 'live' : 'simulation';
	
	// Start async scraper run (don't block the HTTP request)
	runScraper(mode).catch(err => {
		console.error('Async scraper run error:', err);
	});
	
	return json({ success: true, message: 'Scraper started' });
}

export async function DELETE() {
	clearLogs();
	return json({ success: true, message: 'Logs cleared' });
}
