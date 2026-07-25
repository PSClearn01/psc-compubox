export interface MockRoundStat {
	round_number: number;
	fighter_a: {
		jabs_thrown: number;
		jabs_landed: number;
		power_thrown: number;
		power_landed: number;
	};
	fighter_b: {
		jabs_thrown: number;
		jabs_landed: number;
		power_thrown: number;
		power_landed: number;
	};
}

export interface MockFight {
	fighter_a: {
		name: string;
		record: string;
		stance: string;
		division: string;
	};
	fighter_b: {
		name: string;
		record: string;
		stance: string;
		division: string;
	};
	date: string;
	location: string;
	division: string;
	result: string;
	total_rounds: number;
	source_url: string;
	rounds: MockRoundStat[];
}

export const mockFights: MockFight[] = [
	{
		fighter_a: { name: "Floyd Mayweather Jr.", record: "47-0-0", stance: "Orthodox", division: "Welterweight" },
		fighter_b: { name: "Manny Pacquiao", record: "57-5-2", stance: "Southpaw", division: "Welterweight" },
		date: "2015-05-02",
		location: "MGM Grand Garden Arena, Las Vegas, NV",
		division: "Welterweight",
		result: "Mayweather UD 12",
		total_rounds: 12,
		source_url: "https://www.compuboxdata.com/mayweather-vs-pacquiao-stats",
		rounds: [
			{ round_number: 1, fighter_a: { jabs_thrown: 20, jabs_landed: 6, power_thrown: 14, power_landed: 4 }, fighter_b: { jabs_thrown: 18, jabs_landed: 2, power_thrown: 15, power_landed: 1 } },
			{ round_number: 2, fighter_a: { jabs_thrown: 22, jabs_landed: 7, power_thrown: 16, power_landed: 5 }, fighter_b: { jabs_thrown: 22, jabs_landed: 3, power_thrown: 18, power_landed: 3 } },
			{ round_number: 3, fighter_a: { jabs_thrown: 18, jabs_landed: 5, power_thrown: 15, power_landed: 6 }, fighter_b: { jabs_thrown: 25, jabs_landed: 4, power_thrown: 20, power_landed: 4 } },
			{ round_number: 4, fighter_a: { jabs_thrown: 15, jabs_landed: 3, power_thrown: 12, power_landed: 2 }, fighter_b: { jabs_thrown: 35, jabs_landed: 8, power_thrown: 28, power_landed: 9 } },
			{ round_number: 5, fighter_a: { jabs_thrown: 24, jabs_landed: 8, power_thrown: 18, power_landed: 7 }, fighter_b: { jabs_thrown: 19, jabs_landed: 2, power_thrown: 14, power_landed: 2 } },
			{ round_number: 6, fighter_a: { jabs_thrown: 19, jabs_landed: 4, power_thrown: 16, power_landed: 3 }, fighter_b: { jabs_thrown: 38, jabs_landed: 6, power_thrown: 30, power_landed: 8 } },
			{ round_number: 7, fighter_a: { jabs_thrown: 23, jabs_landed: 9, power_thrown: 15, power_landed: 5 }, fighter_b: { jabs_thrown: 28, jabs_landed: 4, power_thrown: 22, power_landed: 3 } },
			{ round_number: 8, fighter_a: { jabs_thrown: 21, jabs_landed: 8, power_thrown: 17, power_landed: 6 }, fighter_b: { jabs_thrown: 26, jabs_landed: 3, power_thrown: 20, power_landed: 4 } },
			{ round_number: 9, fighter_a: { jabs_thrown: 17, jabs_landed: 5, power_thrown: 16, power_landed: 6 }, fighter_b: { jabs_thrown: 32, jabs_landed: 5, power_thrown: 25, power_landed: 5 } },
			{ round_number: 10, fighter_a: { jabs_thrown: 20, jabs_landed: 7, power_thrown: 14, power_landed: 5 }, fighter_b: { jabs_thrown: 29, jabs_landed: 4, power_thrown: 21, power_landed: 4 } },
			{ round_number: 11, fighter_a: { jabs_thrown: 22, jabs_landed: 9, power_thrown: 18, power_landed: 8 }, fighter_b: { jabs_thrown: 25, jabs_landed: 3, power_thrown: 18, power_landed: 2 } },
			{ round_number: 12, fighter_a: { jabs_thrown: 18, jabs_landed: 6, power_thrown: 12, power_landed: 4 }, fighter_b: { jabs_thrown: 28, jabs_landed: 2, power_thrown: 15, power_landed: 1 } }
		]
	},
	{
		fighter_a: { name: "Oleksandr Usyk", record: "21-0-0", stance: "Southpaw", division: "Heavyweight" },
		fighter_b: { name: "Tyson Fury", record: "34-0-1", stance: "Orthodox", division: "Heavyweight" },
		date: "2024-05-18",
		location: "Kingdom Arena, Riyadh, Saudi Arabia",
		division: "Heavyweight",
		result: "Usyk SD 12",
		total_rounds: 12,
		source_url: "https://www.compuboxdata.com/usyk-vs-fury-stats",
		rounds: [
			{ round_number: 1, fighter_a: { jabs_thrown: 15, jabs_landed: 5, power_thrown: 12, power_landed: 4 }, fighter_b: { jabs_thrown: 18, jabs_landed: 4, power_thrown: 10, power_landed: 2 } },
			{ round_number: 2, fighter_a: { jabs_thrown: 18, jabs_landed: 6, power_thrown: 15, power_landed: 5 }, fighter_b: { jabs_thrown: 20, jabs_landed: 5, power_thrown: 12, power_landed: 4 } },
			{ round_number: 3, fighter_a: { jabs_thrown: 16, jabs_landed: 4, power_thrown: 14, power_landed: 5 }, fighter_b: { jabs_thrown: 22, jabs_landed: 6, power_thrown: 15, power_landed: 5 } },
			{ round_number: 4, fighter_a: { jabs_thrown: 14, jabs_landed: 3, power_thrown: 18, power_landed: 6 }, fighter_b: { jabs_thrown: 24, jabs_landed: 7, power_thrown: 17, power_landed: 7 } },
			{ round_number: 5, fighter_a: { jabs_thrown: 15, jabs_landed: 4, power_thrown: 16, power_landed: 5 }, fighter_b: { jabs_thrown: 26, jabs_landed: 9, power_thrown: 20, power_landed: 9 } },
			{ round_number: 6, fighter_a: { jabs_thrown: 12, jabs_landed: 2, power_thrown: 15, power_landed: 4 }, fighter_b: { jabs_thrown: 28, jabs_landed: 11, power_thrown: 22, power_landed: 12 } },
			{ round_number: 7, fighter_a: { jabs_thrown: 18, jabs_landed: 7, power_thrown: 17, power_landed: 7 }, fighter_b: { jabs_thrown: 22, jabs_landed: 7, power_thrown: 18, power_landed: 6 } },
			{ round_number: 8, fighter_a: { jabs_thrown: 20, jabs_landed: 9, power_thrown: 22, power_landed: 10 }, fighter_b: { jabs_thrown: 18, jabs_landed: 5, power_thrown: 14, power_landed: 4 } },
			{ round_number: 9, fighter_a: { jabs_thrown: 16, jabs_landed: 6, power_thrown: 32, power_landed: 18 }, fighter_b: { jabs_thrown: 12, jabs_landed: 3, power_thrown: 10, power_landed: 2 } }, // Usyk hurts Fury, big round
			{ round_number: 10, fighter_a: { jabs_thrown: 15, jabs_landed: 5, power_thrown: 16, power_landed: 8 }, fighter_b: { jabs_thrown: 16, jabs_landed: 4, power_thrown: 12, power_landed: 4 } },
			{ round_number: 11, fighter_a: { jabs_thrown: 18, jabs_landed: 7, power_thrown: 18, power_landed: 9 }, fighter_b: { jabs_thrown: 19, jabs_landed: 6, power_thrown: 14, power_landed: 5 } },
			{ round_number: 12, fighter_a: { jabs_thrown: 22, jabs_landed: 8, power_thrown: 20, power_landed: 10 }, fighter_b: { jabs_thrown: 20, jabs_landed: 7, power_thrown: 16, power_landed: 6 } }
		]
	},
	{
		fighter_a: { name: "Terence Crawford", record: "39-0-0", stance: "Southpaw", division: "Welterweight" },
		fighter_b: { name: "Errol Spence Jr.", record: "28-0-0", stance: "Southpaw", division: "Welterweight" },
		date: "2023-07-29",
		location: "T-Mobile Arena, Las Vegas, NV",
		division: "Welterweight",
		result: "Crawford TKO 9",
		total_rounds: 9,
		source_url: "https://www.compuboxdata.com/crawford-vs-spence-stats",
		rounds: [
			{ round_number: 1, fighter_a: { jabs_thrown: 15, jabs_landed: 4, power_thrown: 10, power_landed: 3 }, fighter_b: { jabs_thrown: 22, jabs_landed: 2, power_thrown: 12, power_landed: 2 } },
			{ round_number: 2, fighter_a: { jabs_thrown: 18, jabs_landed: 7, power_thrown: 14, power_landed: 6 }, fighter_b: { jabs_thrown: 25, jabs_landed: 4, power_thrown: 18, power_landed: 4 } }, // Spence dropped in R2
			{ round_number: 3, fighter_a: { jabs_thrown: 20, jabs_landed: 9, power_thrown: 16, power_landed: 8 }, fighter_b: { jabs_thrown: 28, jabs_landed: 5, power_thrown: 20, power_landed: 5 } },
			{ round_number: 4, fighter_a: { jabs_thrown: 22, jabs_landed: 11, power_thrown: 18, power_landed: 10 }, fighter_b: { jabs_thrown: 30, jabs_landed: 6, power_thrown: 22, power_landed: 6 } },
			{ round_number: 5, fighter_a: { jabs_thrown: 18, jabs_landed: 8, power_thrown: 15, power_landed: 9 }, fighter_b: { jabs_thrown: 24, jabs_landed: 4, power_thrown: 16, power_landed: 3 } },
			{ round_number: 6, fighter_a: { jabs_thrown: 21, jabs_landed: 10, power_thrown: 17, power_landed: 11 }, fighter_b: { jabs_thrown: 26, jabs_landed: 5, power_thrown: 19, power_landed: 4 } },
			{ round_number: 7, fighter_a: { jabs_thrown: 24, jabs_landed: 13, power_thrown: 22, power_landed: 16 }, fighter_b: { jabs_thrown: 28, jabs_landed: 4, power_thrown: 20, power_landed: 4 } }, // Spence dropped twice in R7
			{ round_number: 8, fighter_a: { jabs_thrown: 19, jabs_landed: 9, power_thrown: 18, power_landed: 12 }, fighter_b: { jabs_thrown: 20, jabs_landed: 3, power_thrown: 15, power_landed: 3 } },
			{ round_number: 9, fighter_a: { jabs_thrown: 15, jabs_landed: 8, power_thrown: 20, power_landed: 15 }, fighter_b: { jabs_thrown: 12, jabs_landed: 1, power_thrown: 10, power_landed: 1 } } // Fight stopped in R9
		]
	},
	{
		fighter_a: { name: "Canelo Alvarez", record: "49-1-2", stance: "Orthodox", division: "Middleweight" },
		fighter_b: { name: "Gennady Golovkin", record: "38-0-1", stance: "Orthodox", division: "Middleweight" },
		date: "2018-09-15",
		location: "T-Mobile Arena, Las Vegas, NV",
		division: "Middleweight",
		result: "Alvarez MD 12",
		total_rounds: 12,
		source_url: "https://www.compuboxdata.com/canelo-vs-ggg-2-stats",
		rounds: [
			{ round_number: 1, fighter_a: { jabs_thrown: 18, jabs_landed: 5, power_thrown: 16, power_landed: 6 }, fighter_b: { jabs_thrown: 25, jabs_landed: 8, power_thrown: 14, power_landed: 4 } },
			{ round_number: 2, fighter_a: { jabs_thrown: 20, jabs_landed: 6, power_thrown: 18, power_landed: 8 }, fighter_b: { jabs_thrown: 27, jabs_landed: 9, power_thrown: 16, power_landed: 5 } },
			{ round_number: 3, fighter_a: { jabs_thrown: 16, jabs_landed: 4, power_thrown: 22, power_landed: 10 }, fighter_b: { jabs_thrown: 24, jabs_landed: 7, power_thrown: 18, power_landed: 6 } },
			{ round_number: 4, fighter_a: { jabs_thrown: 15, jabs_landed: 5, power_thrown: 19, power_landed: 8 }, fighter_b: { jabs_thrown: 28, jabs_landed: 10, power_thrown: 20, power_landed: 7 } },
			{ round_number: 5, fighter_a: { jabs_thrown: 17, jabs_landed: 6, power_thrown: 24, power_landed: 11 }, fighter_b: { jabs_thrown: 26, jabs_landed: 8, power_thrown: 18, power_landed: 6 } },
			{ round_number: 6, fighter_a: { jabs_thrown: 19, jabs_landed: 7, power_thrown: 21, power_landed: 9 }, fighter_b: { jabs_thrown: 29, jabs_landed: 10, power_thrown: 20, power_landed: 7 } },
			{ round_number: 7, fighter_a: { jabs_thrown: 18, jabs_landed: 6, power_thrown: 23, power_landed: 10 }, fighter_b: { jabs_thrown: 25, jabs_landed: 9, power_thrown: 21, power_landed: 8 } },
			{ round_number: 8, fighter_a: { jabs_thrown: 14, jabs_landed: 4, power_thrown: 26, power_landed: 12 }, fighter_b: { jabs_thrown: 28, jabs_landed: 10, power_thrown: 19, power_landed: 7 } },
			{ round_number: 9, fighter_a: { jabs_thrown: 16, jabs_landed: 5, power_thrown: 22, power_landed: 9 }, fighter_b: { jabs_thrown: 30, jabs_landed: 11, power_thrown: 22, power_landed: 9 } },
			{ round_number: 10, fighter_a: { jabs_thrown: 15, jabs_landed: 4, power_thrown: 20, power_landed: 8 }, fighter_b: { jabs_thrown: 33, jabs_landed: 13, power_thrown: 25, power_landed: 11 } },
			{ round_number: 11, fighter_a: { jabs_thrown: 18, jabs_landed: 7, power_thrown: 24, power_landed: 11 }, fighter_b: { jabs_thrown: 31, jabs_landed: 10, power_thrown: 22, power_landed: 9 } },
			{ round_number: 12, fighter_a: { jabs_thrown: 15, jabs_landed: 5, power_thrown: 28, power_landed: 13 }, fighter_b: { jabs_thrown: 29, jabs_landed: 9, power_thrown: 26, power_landed: 11 } }
		]
	},
	{
		fighter_a: { name: "Gervonta Davis", record: "28-0-0", stance: "Southpaw", division: "Lightweight" },
		fighter_b: { name: "Ryan Garcia", record: "23-0-0", stance: "Orthodox", division: "Lightweight" },
		date: "2023-04-22",
		location: "T-Mobile Arena, Las Vegas, NV",
		division: "Lightweight",
		result: "Davis KO 7",
		total_rounds: 7,
		source_url: "https://www.compuboxdata.com/davis-vs-garcia-stats",
		rounds: [
			{ round_number: 1, fighter_a: { jabs_thrown: 10, jabs_landed: 1, power_thrown: 8, power_landed: 2 }, fighter_b: { jabs_thrown: 15, jabs_landed: 2, power_thrown: 10, power_landed: 1 } },
			{ round_number: 2, fighter_a: { jabs_thrown: 12, jabs_landed: 3, power_thrown: 10, power_landed: 4 }, fighter_b: { jabs_thrown: 24, jabs_landed: 4, power_thrown: 18, power_landed: 3 } }, // Garcia dropped in R2
			{ round_number: 3, fighter_a: { jabs_thrown: 14, jabs_landed: 4, power_thrown: 8, power_landed: 3 }, fighter_b: { jabs_thrown: 18, jabs_landed: 2, power_thrown: 12, power_landed: 2 } },
			{ round_number: 4, fighter_a: { jabs_thrown: 11, jabs_landed: 3, power_thrown: 9, power_landed: 4 }, fighter_b: { jabs_thrown: 19, jabs_landed: 3, power_thrown: 14, power_landed: 3 } },
			{ round_number: 5, fighter_a: { jabs_thrown: 13, jabs_landed: 4, power_thrown: 11, power_landed: 5 }, fighter_b: { jabs_thrown: 22, jabs_landed: 4, power_thrown: 16, power_landed: 4 } },
			{ round_number: 6, fighter_a: { jabs_thrown: 15, jabs_landed: 5, power_thrown: 12, power_landed: 6 }, fighter_b: { jabs_thrown: 26, jabs_landed: 6, power_thrown: 20, power_landed: 5 } },
			{ round_number: 7, fighter_a: { jabs_thrown: 12, jabs_landed: 4, power_thrown: 14, power_landed: 8 }, fighter_b: { jabs_thrown: 16, jabs_landed: 3, power_thrown: 12, power_landed: 3 } } // Garcia counted out after body shot
		]
	},
	{
		fighter_a: { name: "Artur Beterbiev", record: "20-0-0", stance: "Orthodox", division: "Light Heavyweight" },
		fighter_b: { name: "Dmitry Bivol", record: "23-0-0", stance: "Orthodox", division: "Light Heavyweight" },
		date: "2024-10-12",
		location: "Kingdom Arena, Riyadh, Saudi Arabia",
		division: "Light Heavyweight",
		result: "Beterbiev MD 12",
		total_rounds: 12,
		source_url: "https://www.compuboxdata.com/beterbiev-vs-bivol-stats",
		rounds: [
			{ round_number: 1, fighter_a: { jabs_thrown: 18, jabs_landed: 4, power_thrown: 14, power_landed: 3 }, fighter_b: { jabs_thrown: 22, jabs_landed: 8, power_thrown: 12, power_landed: 4 } },
			{ round_number: 2, fighter_a: { jabs_thrown: 20, jabs_landed: 5, power_thrown: 18, power_landed: 5 }, fighter_b: { jabs_thrown: 25, jabs_landed: 9, power_thrown: 15, power_landed: 5 } },
			{ round_number: 3, fighter_a: { jabs_thrown: 22, jabs_landed: 6, power_thrown: 20, power_landed: 7 }, fighter_b: { jabs_thrown: 20, jabs_landed: 7, power_thrown: 14, power_landed: 5 } },
			{ round_number: 4, fighter_a: { jabs_thrown: 24, jabs_landed: 7, power_thrown: 22, power_landed: 8 }, fighter_b: { jabs_thrown: 23, jabs_landed: 9, power_thrown: 16, power_landed: 6 } },
			{ round_number: 5, fighter_a: { jabs_thrown: 21, jabs_landed: 6, power_thrown: 25, power_landed: 10 }, fighter_b: { jabs_thrown: 21, jabs_landed: 7, power_thrown: 12, power_landed: 4 } },
			{ round_number: 6, fighter_a: { jabs_thrown: 19, jabs_landed: 5, power_thrown: 22, power_landed: 8 }, fighter_b: { jabs_thrown: 24, jabs_landed: 9, power_thrown: 18, power_landed: 7 } },
			{ round_number: 7, fighter_a: { jabs_thrown: 25, jabs_landed: 8, power_thrown: 28, power_landed: 12 }, fighter_b: { jabs_thrown: 20, jabs_landed: 6, power_thrown: 15, power_landed: 5 } },
			{ round_number: 8, fighter_a: { jabs_thrown: 22, jabs_landed: 7, power_thrown: 24, power_landed: 9 }, fighter_b: { jabs_thrown: 26, jabs_landed: 10, power_thrown: 18, power_landed: 7 } },
			{ round_number: 9, fighter_a: { jabs_thrown: 18, jabs_landed: 5, power_thrown: 26, power_landed: 10 }, fighter_b: { jabs_thrown: 28, jabs_landed: 11, power_thrown: 16, power_landed: 6 } },
			{ round_number: 10, fighter_a: { jabs_thrown: 20, jabs_landed: 6, power_thrown: 32, power_landed: 14 }, fighter_b: { jabs_thrown: 22, jabs_landed: 7, power_thrown: 12, power_landed: 4 } },
			{ round_number: 11, fighter_a: { jabs_thrown: 22, jabs_landed: 8, power_thrown: 35, power_landed: 16 }, fighter_b: { jabs_thrown: 19, jabs_landed: 5, power_thrown: 14, power_landed: 4 } },
			{ round_number: 12, fighter_a: { jabs_thrown: 24, jabs_landed: 9, power_thrown: 30, power_landed: 13 }, fighter_b: { jabs_thrown: 21, jabs_landed: 6, power_thrown: 15, power_landed: 5 } }
		]
	}
];
