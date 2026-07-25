import { query } from '$lib/server/db.js';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	try {
		const fightsRes = await query(`
			SELECT f.id, f.date, f.division, f.result, f.total_rounds, f.location,
			       f1.name as fighter_a_name, f2.name as fighter_b_name,
			       f1.id as fighter_a_id, f2.id as fighter_b_id
			FROM fights f
			JOIN fighters f1 ON f.fighter_a_id = f1.id
			JOIN fighters f2 ON f.fighter_b_id = f2.id
			ORDER BY f.date DESC
		`);

		const fights = fightsRes.rows.map(row => ({
			...row,
			date: row.date ? new Date(row.date).toISOString().split('T')[0] : 'N/A'
		}));

		return {
			fights
		};
	} catch (error) {
		console.error('Failed to load fights:', error);
		return {
			fights: []
		};
	}
};
