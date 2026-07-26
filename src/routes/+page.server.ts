import { query } from '$lib/server/db.js';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	try {
		// 1. Get total counts
		const fightsCountRes = await query('SELECT COUNT(*) FROM fights');
		const fightersCountRes = await query('SELECT COUNT(*) FROM fighters');
		const totalRoundsRes = await query('SELECT SUM(total_rounds) FROM fights');

		const totalFights = parseInt(fightsCountRes.rows[0].count, 10);
		const totalFighters = parseInt(fightersCountRes.rows[0].count, 10);
		const totalRounds = parseInt(totalRoundsRes.rows[0].sum || '0', 10);

		// 2. Get recent 5 fights
		const recentFightsRes = await query(`
			SELECT f.id, f.date, f.division, f.result, f.total_rounds,
			       f1.name as fighter_a_name, f2.name as fighter_b_name
			FROM fights f
			JOIN fighters f1 ON f.fighter_a_id = f1.id
			JOIN fighters f2 ON f.fighter_b_id = f2.id
			ORDER BY f.date DESC
			LIMIT 5
		`);

		// Format date
		const recentFights = recentFightsRes.rows.map(row => ({
			...row,
			date: row.date ? new Date(row.date).toISOString().split('T')[0] : 'N/A'
		}));

		// 3. Get leaderboards (highest connect percentage)
		const accuracyLeadersRes = await query(`
			SELECT f.id, f.name, f.record,
			       SUM(rs.jabs_landed + rs.power_landed) as total_landed,
			       SUM(rs.jabs_thrown + rs.power_thrown) as total_thrown,
			       CASE 
			           WHEN SUM(rs.jabs_thrown + rs.power_thrown) > 0 THEN 
			               ROUND((SUM(rs.jabs_landed + rs.power_landed)::numeric / SUM(rs.jabs_thrown + rs.power_thrown) * 100), 1)
			           ELSE 0 
			       END as connect_rate
			FROM fighters f
			JOIN round_stats rs ON f.id = rs.fighter_id
			GROUP BY f.id, f.name, f.record
			HAVING SUM(rs.jabs_thrown + rs.power_thrown) > 0
			ORDER BY connect_rate DESC
			LIMIT 5
		`);

		// 4. Get active division breakdown
		const divisionBreakdownRes = await query(`
			SELECT division, COUNT(*) as count
			FROM fights
			GROUP BY division
			ORDER BY count DESC
		`);

		// 5. Get scraped statistical leaders
		const scrapedLeadersRes = await query(`
			SELECT category, fighter_name, value_label, rank
			FROM statistical_leaders
			ORDER BY category, rank
		`);

		return {
			stats: {
				totalFights,
				totalFighters,
				totalRounds
			},
			recentFights,
			accuracyLeaders: accuracyLeadersRes.rows,
			divisionBreakdown: divisionBreakdownRes.rows,
			scrapedLeaders: scrapedLeadersRes.rows
		};
	} catch (error) {
		console.error('Failed to load page server data:', error);
		return {
			stats: { totalFights: 0, totalFighters: 0, totalRounds: 0 },
			recentFights: [],
			accuracyLeaders: [],
			divisionBreakdown: [],
			scrapedLeaders: []
		};
	}
};
