import { query } from './db.js';
import { mockFights } from './mockData.js';

export async function initializeDatabase() {
	console.log('Initializing database tables...');
	try {
		// 1. Create Fighters Table
		await query(`
			CREATE TABLE IF NOT EXISTS fighters (
				id SERIAL PRIMARY KEY,
				name VARCHAR(255) UNIQUE NOT NULL,
				record VARCHAR(100),
				stance VARCHAR(50),
				division VARCHAR(100),
				created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
			);
		`);

		// 2. Create Fights Table
		await query(`
			CREATE TABLE IF NOT EXISTS fights (
				id SERIAL PRIMARY KEY,
				fighter_a_id INT REFERENCES fighters(id) ON DELETE CASCADE,
				fighter_b_id INT REFERENCES fighters(id) ON DELETE CASCADE,
				date DATE,
				location VARCHAR(255),
				division VARCHAR(100),
				result VARCHAR(255),
				total_rounds INT NOT NULL,
				source_url VARCHAR(255),
				created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
			);
		`);

		// 3. Create Round Stats Table
		await query(`
			CREATE TABLE IF NOT EXISTS round_stats (
				id SERIAL PRIMARY KEY,
				fight_id INT REFERENCES fights(id) ON DELETE CASCADE,
				fighter_id INT REFERENCES fighters(id) ON DELETE CASCADE,
				round_number INT NOT NULL,
				jabs_thrown INT NOT NULL DEFAULT 0,
				jabs_landed INT NOT NULL DEFAULT 0,
				power_thrown INT NOT NULL DEFAULT 0,
				power_landed INT NOT NULL DEFAULT 0,
				UNIQUE(fight_id, fighter_id, round_number)
			);
		`);

		// 4. Create Statistical Leaders Table
		await query(`
			CREATE TABLE IF NOT EXISTS statistical_leaders (
				id SERIAL PRIMARY KEY,
				category VARCHAR(255) NOT NULL,
				fighter_name VARCHAR(255) NOT NULL,
				value_label VARCHAR(100) NOT NULL,
				rank INT NOT NULL,
				created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
			);
		`);

		console.log('Database tables verified/created successfully.');

		// 4. Seed Database if Empty
		const fightCountResult = await query('SELECT COUNT(*) FROM fights');
		const fightCount = parseInt(fightCountResult.rows[0].count, 10);

		if (fightCount === 0) {
			console.log('Database is empty. Seeding mock fights data...');
			await seedMockData();
		} else {
			console.log(`Database already seeded. Found ${fightCount} fights.`);
		}

		// Seed Statistical Leaders if empty
		const leadersCountResult = await query('SELECT COUNT(*) FROM statistical_leaders');
		const leadersCount = parseInt(leadersCountResult.rows[0].count, 10);
		if (leadersCount === 0) {
			console.log('Seeding mock statistical leaders...');
			const mockLeaders = [
				{ category: 'PLUS MINUS', fighter_name: 'SHAKUR STEVENSON', value_label: '23', rank: 1 },
				{ category: 'PLUS MINUS', fighter_name: 'OSCAR COLLAZO', value_label: '19.7', rank: 2 },
				{ category: 'PLUS MINUS', fighter_name: 'DAVID BENAVIDEZ', value_label: '17', rank: 3 },
				{ category: 'AVG TOTAL PUNCHES THROWN/ROUND', fighter_name: 'WILLIAM ZEPEDA', value_label: '92.2', rank: 1 },
				{ category: 'AVG TOTAL PUNCHES THROWN/ROUND', fighter_name: 'ROMAN GONZALEZ', value_label: '89.1', rank: 2 },
				{ category: 'TOTAL CONNECT PERCENTAGE', fighter_name: 'SHAKUR STEVENSON', value_label: '40.9%', rank: 1 },
				{ category: 'TOTAL CONNECT PERCENTAGE', fighter_name: 'FILIP HRGOVIC', value_label: '38.8%', rank: 2 }
			];
			for (const leader of mockLeaders) {
				await query(
					'INSERT INTO statistical_leaders (category, fighter_name, value_label, rank) VALUES ($1, $2, $3, $4)',
					[leader.category, leader.fighter_name, leader.value_label, leader.rank]
				);
			}
			console.log('Seeding mock statistical leaders completed.');
		}
	} catch (error) {
		console.error('Error initializing database:', error);
		throw error;
	}
}

export async function seedMockData() {
	try {
		for (const fight of mockFights.slice(0, 4)) {
			// Insert/Get Fighter A
			let fighterARes = await query(
				'INSERT INTO fighters (name, record, stance, division) VALUES ($1, $2, $3, $4) ON CONFLICT (name) DO UPDATE SET record = EXCLUDED.record RETURNING id',
				[fight.fighter_a.name, fight.fighter_a.record, fight.fighter_a.stance, fight.fighter_a.division]
			);
			const fighterAId = fighterARes.rows[0].id;

			// Insert/Get Fighter B
			let fighterBRes = await query(
				'INSERT INTO fighters (name, record, stance, division) VALUES ($1, $2, $3, $4) ON CONFLICT (name) DO UPDATE SET record = EXCLUDED.record RETURNING id',
				[fight.fighter_b.name, fight.fighter_b.record, fight.fighter_b.stance, fight.fighter_b.division]
			);
			const fighterBId = fighterBRes.rows[0].id;

			// Insert Fight
			let fightRes = await query(
				`INSERT INTO fights (fighter_a_id, fighter_b_id, date, location, division, result, total_rounds, source_url)
				 VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING id`,
				[fighterAId, fighterBId, fight.date, fight.location, fight.division, fight.result, fight.total_rounds, fight.source_url]
			);
			const fightId = fightRes.rows[0].id;

			// Insert Round Stats for both fighters
			for (const round of fight.rounds) {
				// Fighter A Stats
				await query(
					`INSERT INTO round_stats (fight_id, fighter_id, round_number, jabs_thrown, jabs_landed, power_thrown, power_landed)
					 VALUES ($1, $2, $3, $4, $5, $6, $7) ON CONFLICT DO NOTHING`,
					[fightId, fighterAId, round.round_number, round.fighter_a.jabs_thrown, round.fighter_a.jabs_landed, round.fighter_a.power_thrown, round.fighter_a.power_landed]
				);

				// Fighter B Stats
				await query(
					`INSERT INTO round_stats (fight_id, fighter_id, round_number, jabs_thrown, jabs_landed, power_thrown, power_landed)
					 VALUES ($1, $2, $3, $4, $5, $6, $7) ON CONFLICT DO NOTHING`,
					[fightId, fighterBId, round.round_number, round.fighter_b.jabs_thrown, round.fighter_b.jabs_landed, round.fighter_b.power_thrown, round.fighter_b.power_landed]
				);
			}
			console.log(`Seeded fight: ${fight.fighter_a.name} vs ${fight.fighter_b.name}`);
		}
		console.log('Seeding mock fights data completed.');
	} catch (error) {
		console.error('Error seeding mock data:', error);
		throw error;
	}
}
