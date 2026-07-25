import { error } from '@sveltejs/kit';
import { query } from '$lib/server/db.js';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const fighterId = parseInt(params.id, 10);
	if (isNaN(fighterId)) {
		throw error(400, 'Invalid Fighter ID');
	}

	try {
		// 1. Fetch Fighter details
		const fighterRes = await query(
			'SELECT id, name, record, stance, division FROM fighters WHERE id = $1',
			[fighterId]
		);

		if (fighterRes.rows.length === 0) {
			throw error(404, 'Fighter not found');
		}

		const fighter = fighterRes.rows[0];

		// 2. Fetch Fighter fight history
		const historyRes = await query(
			`SELECT f.id, f.date, f.division, f.result, f.total_rounds, f.location,
			        f1.name as fighter_a_name, f2.name as fighter_b_name
			 FROM fights f
			 JOIN fighters f1 ON f.fighter_a_id = f1.id
			 JOIN fighters f2 ON f.fighter_b_id = f2.id
			 WHERE f.fighter_a_id = $1 OR f.fighter_b_id = $1
			 ORDER BY f.date DESC`,
			[fighterId]
		);

		const history = historyRes.rows.map(row => ({
			...row,
			date: row.date ? new Date(row.date).toISOString().split('T')[0] : 'N/A'
		}));

		// 3. Fetch aggregated punch stats per round (to see how they perform as rounds progress)
		const roundStatsRes = await query(
			`SELECT round_number,
			        ROUND(AVG(jabs_thrown), 1) as avg_jabs_thrown,
			        ROUND(AVG(jabs_landed), 1) as avg_jabs_landed,
			        ROUND(AVG(power_thrown), 1) as avg_power_thrown,
			        ROUND(AVG(power_landed), 1) as avg_power_landed
			 FROM round_stats
			 WHERE fighter_id = $1
			 GROUP BY round_number
			 ORDER BY round_number ASC`,
			[fighterId]
		);

		// 4. Compute Cumulative stats for this fighter
		const totalsRes = await query(
			`SELECT SUM(jabs_thrown) as total_jabs_thrown,
			        SUM(jabs_landed) as total_jabs_landed,
			        SUM(power_thrown) as total_power_thrown,
			        SUM(power_landed) as total_power_landed
			 FROM round_stats
			 WHERE fighter_id = $1`,
			[fighterId]
		);

		const t = totalsRes.rows[0];
		const jabsThrown = parseInt(t.total_jabs_thrown || '0', 10);
		const jabsLanded = parseInt(t.total_jabs_landed || '0', 10);
		const powerThrown = parseInt(t.total_power_thrown || '0', 10);
		const powerLanded = parseInt(t.total_power_landed || '0', 10);
		
		const totalThrown = jabsThrown + powerThrown;
		const totalLanded = jabsLanded + powerLanded;

		const totals = {
			jabs: {
				thrown: jabsThrown,
				landed: jabsLanded,
				connect_rate: jabsThrown > 0 ? Math.round((jabsLanded / jabsThrown) * 100) : 0
			},
			power: {
				thrown: powerThrown,
				landed: powerLanded,
				connect_rate: powerThrown > 0 ? Math.round((powerLanded / powerThrown) * 100) : 0
			},
			overall: {
				thrown: totalThrown,
				landed: totalLanded,
				connect_rate: totalThrown > 0 ? Math.round((totalLanded / totalThrown) * 100) : 0
			}
		};

		return {
			fighter,
			history,
			roundStats: roundStatsRes.rows,
			totals
		};

	} catch (err: any) {
		console.error('Error loading fighter details:', err);
		throw error(500, 'Database error loading fighter details');
	}
};
