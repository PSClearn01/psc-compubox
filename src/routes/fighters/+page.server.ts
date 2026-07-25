import { query } from '$lib/server/db.js';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	try {
		const fightersRes = await query(`
			SELECT f.id, f.name, f.record, f.stance, f.division,
			       COUNT(DISTINCT rs.fight_id) as total_fights,
			       SUM(rs.jabs_landed + rs.power_landed) as total_landed,
			       SUM(rs.jabs_thrown + rs.power_thrown) as total_thrown,
			       CASE 
			           WHEN SUM(rs.jabs_thrown + rs.power_thrown) > 0 THEN 
			               ROUND((SUM(rs.jabs_landed + rs.power_landed)::numeric / SUM(rs.jabs_thrown + rs.power_thrown) * 100), 1)
			           ELSE 0 
			       END as avg_connect_rate
			FROM fighters f
			LEFT JOIN round_stats rs ON f.id = rs.fighter_id
			GROUP BY f.id, f.name, f.record, f.stance, f.division
			ORDER BY f.name ASC
		`);

		return {
			fighters: fightersRes.rows
		};
	} catch (error) {
		console.error('Failed to load fighters:', error);
		return {
			fighters: []
		};
	}
};
