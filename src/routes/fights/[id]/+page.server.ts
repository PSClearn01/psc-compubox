import { error } from '@sveltejs/kit';
import { query } from '$lib/server/db.js';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const fightId = parseInt(params.id, 10);
	if (isNaN(fightId)) {
		throw error(400, 'Invalid Fight ID');
	}

	try {
		// 1. Fetch Fight details
		const fightRes = await query(
			`SELECT f.id, f.date, f.location, f.division, f.result, f.total_rounds, f.source_url,
			        f1.id as fighter_a_id, f1.name as fighter_a_name, f1.record as fighter_a_record, f1.stance as fighter_a_stance, f1.division as fighter_a_division,
			        f2.id as fighter_b_id, f2.name as fighter_b_name, f2.record as fighter_b_record, f2.stance as fighter_b_stance, f2.division as fighter_b_division
			 FROM fights f
			 JOIN fighters f1 ON f.fighter_a_id = f1.id
			 JOIN fighters f2 ON f.fighter_b_id = f2.id
			 WHERE f.id = $1`,
			[fightId]
		);

		if (fightRes.rows.length === 0) {
			throw error(404, 'Fight not found');
		}

		const fight = {
			...fightRes.rows[0],
			date: fightRes.rows[0].date ? new Date(fightRes.rows[0].date).toISOString().split('T')[0] : 'N/A'
		};

		// 2. Fetch Round-by-Round stats
		const statsRes = await query(
			`SELECT round_number, fighter_id, jabs_thrown, jabs_landed, power_thrown, power_landed
			 FROM round_stats
			 WHERE fight_id = $1
			 ORDER BY round_number ASC, fighter_id ASC`,
			[fightId]
		);

		// Group stats by round
		const roundsMap = new Map<number, any>();
		const fAId = fight.fighter_a_id;
		const fBId = fight.fighter_b_id;

		// Initialize rounds
		for (let r = 1; r <= fight.total_rounds; r++) {
			roundsMap.set(r, {
				round_number: r,
				fighter_a: { jabs_thrown: 0, jabs_landed: 0, power_thrown: 0, power_landed: 0 },
				fighter_b: { jabs_thrown: 0, jabs_landed: 0, power_thrown: 0, power_landed: 0 }
			});
		}

		for (const row of statsRes.rows) {
			const roundNum = row.round_number;
			const roundData = roundsMap.get(roundNum) || {
				round_number: roundNum,
				fighter_a: { jabs_thrown: 0, jabs_landed: 0, power_thrown: 0, power_landed: 0 },
				fighter_b: { jabs_thrown: 0, jabs_landed: 0, power_thrown: 0, power_landed: 0 }
			};

			const targetKey = row.fighter_id === fAId ? 'fighter_a' : 'fighter_b';
			roundData[targetKey] = {
				jabs_thrown: row.jabs_thrown,
				jabs_landed: row.jabs_landed,
				power_thrown: row.power_thrown,
				power_landed: row.power_landed
			};
			
			roundsMap.set(roundNum, roundData);
		}

		const rounds = Array.from(roundsMap.values());

		// 3. Compute Cumulative Totals
		const totals = {
			fighter_a: { jabs_thrown: 0, jabs_landed: 0, power_thrown: 0, power_landed: 0, total_thrown: 0, total_landed: 0, connect_rate: 0, jab_connect_rate: 0, power_connect_rate: 0 },
			fighter_b: { jabs_thrown: 0, jabs_landed: 0, power_thrown: 0, power_landed: 0, total_thrown: 0, total_landed: 0, connect_rate: 0, jab_connect_rate: 0, power_connect_rate: 0 },
			plus_minus: 0
		};

		for (const round of rounds) {
			// Fighter A accum
			totals.fighter_a.jabs_thrown += round.fighter_a.jabs_thrown;
			totals.fighter_a.jabs_landed += round.fighter_a.jabs_landed;
			totals.fighter_a.power_thrown += round.fighter_a.power_thrown;
			totals.fighter_a.power_landed += round.fighter_a.power_landed;

			// Fighter B accum
			totals.fighter_b.jabs_thrown += round.fighter_b.jabs_thrown;
			totals.fighter_b.jabs_landed += round.fighter_b.jabs_landed;
			totals.fighter_b.power_thrown += round.fighter_b.power_thrown;
			totals.fighter_b.power_landed += round.fighter_b.power_landed;
		}

		// Compute secondary metrics for Fighter A
		totals.fighter_a.total_thrown = totals.fighter_a.jabs_thrown + totals.fighter_a.power_thrown;
		totals.fighter_a.total_landed = totals.fighter_a.jabs_landed + totals.fighter_a.power_landed;
		totals.fighter_a.connect_rate = totals.fighter_a.total_thrown > 0 
			? Math.round((totals.fighter_a.total_landed / totals.fighter_a.total_thrown) * 100) : 0;
		totals.fighter_a.jab_connect_rate = totals.fighter_a.jabs_thrown > 0 
			? Math.round((totals.fighter_a.jabs_landed / totals.fighter_a.jabs_thrown) * 100) : 0;
		totals.fighter_a.power_connect_rate = totals.fighter_a.power_thrown > 0 
			? Math.round((totals.fighter_a.power_landed / totals.fighter_a.power_thrown) * 100) : 0;

		// Compute secondary metrics for Fighter B
		totals.fighter_b.total_thrown = totals.fighter_b.jabs_thrown + totals.fighter_b.power_thrown;
		totals.fighter_b.total_landed = totals.fighter_b.jabs_landed + totals.fighter_b.power_landed;
		totals.fighter_b.connect_rate = totals.fighter_b.total_thrown > 0 
			? Math.round((totals.fighter_b.total_landed / totals.fighter_b.total_thrown) * 100) : 0;
		totals.fighter_b.jab_connect_rate = totals.fighter_b.jabs_thrown > 0 
			? Math.round((totals.fighter_b.jabs_landed / totals.fighter_b.jabs_thrown) * 100) : 0;
		totals.fighter_b.power_connect_rate = totals.fighter_b.power_thrown > 0 
			? Math.round((totals.fighter_b.power_landed / totals.fighter_b.power_thrown) * 100) : 0;

		// Plus-minus differential
		totals.plus_minus = totals.fighter_a.connect_rate - totals.fighter_b.connect_rate;

		return {
			fight,
			rounds,
			totals
		};
	} catch (err: any) {
		console.error('Error loading fight details:', err);
		throw error(500, 'Database error loading fight details');
	}
};
