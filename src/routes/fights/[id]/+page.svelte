<script lang="ts">
	import { 
		Swords, 
		Activity, 
		MapPin, 
		Calendar, 
		ChevronLeft,
		TrendingUp,
		Target,
		Globe,
		Flame
	} from '@lucide/svelte';
	
	// Svelte 5 prop extraction
	let { data } = $props();
	
	let fight = $derived(data.fight);
	let rounds = $derived(data.rounds);
	let totals = $derived(data.totals);
	
	// Interactive Svelte 5 state
	let selectedRoundNumber = $state(1);
	let selectedRound = $derived(rounds.find((r: any) => r.round_number === selectedRoundNumber) || rounds[0]);

	// SVG chart properties
	const chartWidth = 500;
	const chartHeight = 220;
	const padding = 30;

	// Calculate SVG coordinate helpers for the line chart
	function getX(roundNum: number) {
		if (rounds.length <= 1) return chartWidth / 2;
		return padding + ((roundNum - 1) * (chartWidth - 2 * padding)) / (rounds.length - 1);
	}

	function getY(percentage: number) {
		const clamped = Math.max(0, Math.min(100, percentage));
		return chartHeight - padding - (clamped * (chartHeight - 2 * padding)) / 100;
	}

	// Paths for Line Chart (Accuracy %)
	let pathA = $derived(
		rounds.map((r: any) => {
			const totalThrown = r.fighter_a.jabs_thrown + r.fighter_a.power_thrown;
			const totalLanded = r.fighter_a.jabs_landed + r.fighter_a.power_landed;
			const rate = totalThrown > 0 ? (totalLanded / totalThrown) * 100 : 0;
			return `${getX(r.round_number)},${getY(rate)}`;
		}).join(' L ')
	);

	let pathB = $derived(
		rounds.map((r: any) => {
			const totalThrown = r.fighter_b.jabs_thrown + r.fighter_b.power_thrown;
			const totalLanded = r.fighter_b.jabs_landed + r.fighter_b.power_landed;
			const rate = totalThrown > 0 ? (totalLanded / totalThrown) * 100 : 0;
			return `${getX(r.round_number)},${getY(rate)}`;
		}).join(' L ')
	);

	// Helper to get accuracy rate for a fighter in a specific round
	function getRoundRate(r: any, target: 'fighter_a' | 'fighter_b') {
		const f = r[target];
		const thrown = f.jabs_thrown + f.power_thrown;
		const landed = f.jabs_landed + f.power_landed;
		return thrown > 0 ? Math.round((landed / thrown) * 100) : 0;
	}
</script>

<!-- Breadcrumbs -->
<div style="margin-bottom: 24px;">
	<a href="/fights" style="color: var(--text-secondary); text-decoration: none; display: inline-flex; align-items: center; gap: 6px; font-size: 0.9rem; transition: color var(--transition-speed);" class="hover-white">
		<ChevronLeft size={16} />
		Back to Bouts Catalog
	</a>
</div>

<!-- Fight Header Card -->
<div class="card" style="margin-bottom: 24px; background: linear-gradient(135deg, var(--bg-card) 0%, rgba(255, 46, 84, 0.03) 100%);">
	<div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 20px;">
		<div>
			<span class="badge badge-red" style="margin-bottom: 12px;">{fight.division} Championship</span>
			<h1 class="page-title" style="font-size: 2.25rem; font-weight: 900; font-family: var(--font-title); margin-bottom: 8px;">
				{fight.fighter_a_name} <span style="color: var(--text-muted); font-size: 1.5rem; font-weight: 500; font-family: var(--font-body);">vs.</span> {fight.fighter_b_name}
			</h1>
			
			<div style="display: flex; gap: 20px; flex-wrap: wrap; font-size: 0.85rem; color: var(--text-secondary);">
				<span style="display: inline-flex; align-items: center; gap: 6px;">
					<Calendar size={15} />
					{fight.date}
				</span>
				<span style="display: inline-flex; align-items: center; gap: 6px;">
					<MapPin size={15} />
					{fight.location}
				</span>
				{#if fight.source_url}
					<a href={fight.source_url} target="_blank" style="color: var(--accent-blue); text-decoration: none; display: inline-flex; align-items: center; gap: 4px;">
						<Globe size={15} />
						CompuBox Report
					</a>
				{/if}
			</div>
		</div>

		<div style="background: rgba(255, 255, 255, 0.03); border: 1px solid var(--border-color); border-radius: 12px; padding: 16px 24px; text-align: right; min-width: 220px;">
			<span style="font-size: 0.75rem; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.05em; display: block; margin-bottom: 4px;">Verdict</span>
			<span style="font-family: var(--font-title); font-size: 1.35rem; font-weight: 900; color: var(--accent-gold); text-shadow: 0 0 10px var(--accent-gold-glow);">
				{fight.result}
			</span>
		</div>
	</div>
</div>

<!-- Grid Layout: Cumulative Stats & Round Breakdowns -->
<div class="grid-2col">
	
	<!-- 1. Cumulative Fight Statistics Table -->
	<div class="card">
		<h2 style="font-size: 1.25rem; margin-bottom: 20px; display: flex; align-items: center; gap: 8px;">
			<Activity size={18} style="color: var(--accent-red);" />
			Cumulative Punch Statistics
		</h2>
		
		<div class="table-container">
			<table class="table" style="min-width: 440px;">
				<thead>
					<tr>
						<th>Punch Category</th>
						<th>{fight.fighter_a_name.split(' ').pop()}</th>
						<th>{fight.fighter_b_name.split(' ').pop()}</th>
					</tr>
				</thead>
				<tbody>
					<!-- Jabs -->
					<tr>
						<td style="font-weight: 600; color: var(--text-secondary);">Jabs (Landed/Thrown)</td>
						<td>
							<strong>{totals.fighter_a.jabs_landed}</strong> / {totals.fighter_a.jabs_thrown}
							<span style="color: var(--accent-gold); font-size: 0.8rem; margin-left: 6px;">({totals.fighter_a.jab_connect_rate}%)</span>
						</td>
						<td>
							<strong>{totals.fighter_b.jabs_landed}</strong> / {totals.fighter_b.jabs_thrown}
							<span style="color: var(--accent-gold); font-size: 0.8rem; margin-left: 6px;">({totals.fighter_b.jab_connect_rate}%)</span>
						</td>
					</tr>
					<!-- Power Punches -->
					<tr>
						<td style="font-weight: 600; color: var(--text-secondary);">Power Punches</td>
						<td>
							<strong>{totals.fighter_a.power_landed}</strong> / {totals.fighter_a.power_thrown}
							<span style="color: var(--accent-blue); font-size: 0.8rem; margin-left: 6px;">({totals.fighter_a.power_connect_rate}%)</span>
						</td>
						<td>
							<strong>{totals.fighter_b.power_landed}</strong> / {totals.fighter_b.power_thrown}
							<span style="color: var(--accent-blue); font-size: 0.8rem; margin-left: 6px;">({totals.fighter_b.power_connect_rate}%)</span>
						</td>
					</tr>
					<!-- Total Punches -->
					<tr style="border-top: 1px solid var(--border-color); background: rgba(255,255,255,0.01);">
						<td style="font-weight: 700; color: var(--text-primary);">Total Punches</td>
						<td style="font-weight: 700;">
							<span style="color: var(--accent-red);">{totals.fighter_a.total_landed}</span> / {totals.fighter_a.total_thrown}
							<span style="color: var(--accent-gold); margin-left: 6px;">({totals.fighter_a.connect_rate}%)</span>
						</td>
						<td style="font-weight: 700;">
							<span style="color: var(--accent-red);">{totals.fighter_b.total_landed}</span> / {totals.fighter_b.total_thrown}
							<span style="color: var(--accent-gold); margin-left: 6px;">({totals.fighter_b.connect_rate}%)</span>
						</td>
					</tr>
				</tbody>
			</table>
		</div>

		<!-- Plus Minus metric -->
		<div style="background: rgba(255,255,255,0.02); border: 1px solid var(--border-color); border-radius: 12px; padding: 16px; margin-top: 20px; display: flex; align-items: center; justify-content: space-between;">
			<div>
				<span style="font-size: 0.8rem; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.05em; display: block; margin-bottom: 2px;">Plus-Minus Differential</span>
				<span style="font-size: 0.85rem; color: var(--text-muted);">Difference in connect percentages</span>
			</div>
			
			<div style="text-align: right;">
				{#if totals.plus_minus >= 0}
					<span style="font-family: var(--font-title); font-size: 1.75rem; font-weight: 900; color: var(--accent-gold);">
						+{totals.plus_minus}%
					</span>
					<span style="font-size: 0.75rem; color: var(--text-secondary); display: block;">favors {fight.fighter_a_name.split(' ').pop()}</span>
				{:else}
					<span style="font-family: var(--font-title); font-size: 1.75rem; font-weight: 900; color: var(--accent-blue);">
						{totals.plus_minus}%
					</span>
					<span style="font-size: 0.75rem; color: var(--text-secondary); display: block;">favors {fight.fighter_b_name.split(' ').pop()}</span>
				{/if}
			</div>
		</div>
	</div>

	<!-- 2. Round-by-Round Interactive Viewer -->
	<div class="card" style="display: flex; flex-direction: column; justify-content: space-between;">
		<div>
			<h2 style="font-size: 1.25rem; margin-bottom: 16px; display: flex; align-items: center; gap: 8px;">
				<Target size={18} style="color: var(--accent-gold);" />
				Round-by-Round Breakdown
			</h2>
			
			<!-- Round Selector Buttons -->
			<div style="display: flex; gap: 8px; overflow-x: auto; padding-bottom: 12px; margin-bottom: 20px; border-bottom: 1px solid rgba(255, 255, 255, 0.03);">
				{#each rounds as r}
					<button 
						class="btn" 
						style="padding: 8px 14px; font-size: 0.85rem; min-width: 44px; border-radius: 8px;"
						class:btn-primary={selectedRoundNumber === r.round_number}
						class:btn-secondary={selectedRoundNumber !== r.round_number}
						onclick={() => selectedRoundNumber = r.round_number}
					>
						R{r.round_number}
					</button>
				{/each}
			</div>

			<!-- Round Details Compare Panel -->
			{#if selectedRound}
				<div style="display: grid; grid-template-columns: 1fr 80px 1fr; gap: 12px; align-items: center; background: rgba(255,255,255,0.01); border: 1px solid var(--border-color); border-radius: 12px; padding: 20px;">
					<!-- Fighter A Round Stats -->
					<div style="text-align: right;">
						<h3 style="font-size: 0.95rem; font-weight: 700; margin-bottom: 12px; color: var(--text-primary);">
							{fight.fighter_a_name.split(' ').pop()}
						</h3>
						<div style="display: flex; flex-direction: column; gap: 6px; font-size: 0.85rem;">
							<div><strong style="color: var(--text-primary);">{selectedRound.fighter_a.jabs_landed}</strong> / {selectedRound.fighter_a.jabs_thrown}</div>
							<div><strong style="color: var(--text-primary);">{selectedRound.fighter_a.power_landed}</strong> / {selectedRound.fighter_a.power_thrown}</div>
							<div style="font-weight: 700; margin-top: 4px; font-size: 0.95rem; color: var(--accent-red);">
								{selectedRound.fighter_a.jabs_landed + selectedRound.fighter_a.power_landed} / {selectedRound.fighter_a.jabs_thrown + selectedRound.fighter_a.power_thrown}
							</div>
						</div>
					</div>

					<!-- Middle Labels -->
					<div style="text-align: center; color: var(--text-secondary); font-size: 0.75rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; display: flex; flex-direction: column; gap: 8px;">
						<span style="border-bottom: 1px dashed var(--border-color); padding-bottom: 6px;">Jabs</span>
						<span style="border-bottom: 1px dashed var(--border-color); padding-bottom: 6px;">Power</span>
						<span style="font-weight: bold; color: var(--text-primary); margin-top: 4px;">Total</span>
					</div>

					<!-- Fighter B Round Stats -->
					<div style="text-align: left;">
						<h3 style="font-size: 0.95rem; font-weight: 700; margin-bottom: 12px; color: var(--text-primary);">
							{fight.fighter_b_name.split(' ').pop()}
						</h3>
						<div style="display: flex; flex-direction: column; gap: 6px; font-size: 0.85rem;">
							<div><strong style="color: var(--text-primary);">{selectedRound.fighter_b.jabs_landed}</strong> / {selectedRound.fighter_b.jabs_thrown}</div>
							<div><strong style="color: var(--text-primary);">{selectedRound.fighter_b.power_landed}</strong> / {selectedRound.fighter_b.power_thrown}</div>
							<div style="font-weight: 700; margin-top: 4px; font-size: 0.95rem; color: var(--accent-red);">
								{selectedRound.fighter_b.jabs_landed + selectedRound.fighter_b.power_landed} / {selectedRound.fighter_b.jabs_thrown + selectedRound.fighter_b.power_thrown}
							</div>
						</div>
					</div>
				</div>

				<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 16px;">
					<!-- Fighter A Connect Rate -->
					<div style="background: rgba(255, 46, 84, 0.02); border: 1px solid rgba(255, 46, 84, 0.05); border-radius: 8px; padding: 12px; text-align: center;">
						<span style="font-size: 0.75rem; color: var(--text-secondary); display: block; margin-bottom: 2px;">Connect Rate</span>
						<span style="font-family: var(--font-title); font-size: 1.5rem; font-weight: 800; color: var(--accent-gold);">
							{getRoundRate(selectedRound, 'fighter_a')}%
						</span>
					</div>
					<!-- Fighter B Connect Rate -->
					<div style="background: rgba(0, 240, 255, 0.02); border: 1px solid rgba(0, 240, 255, 0.05); border-radius: 8px; padding: 12px; text-align: center;">
						<span style="font-size: 0.75rem; color: var(--text-secondary); display: block; margin-bottom: 2px;">Connect Rate</span>
						<span style="font-family: var(--font-title); font-size: 1.5rem; font-weight: 800; color: var(--accent-blue);">
							{getRoundRate(selectedRound, 'fighter_b')}%
						</span>
					</div>
				</div>
			{/if}
		</div>
		
		<div style="font-size: 0.8rem; color: var(--text-secondary); text-align: center; border-top: 1px solid rgba(255,255,255,0.03); padding-top: 12px; margin-top: 16px;">
			Select a round button above to view detailed punch breakdown
		</div>
	</div>
</div>

<!-- Interactive Custom SVG Line Charts for Round Accuracy -->
<div class="card" style="margin-bottom: 24px;">
	<h2 style="font-size: 1.25rem; margin-bottom: 20px; display: flex; align-items: center; gap: 8px;">
		<TrendingUp size={18} style="color: var(--accent-blue);" />
		Round-by-Round Connect Percentage (Accuracy)
	</h2>
	
	<div style="position: relative; width: 100%; overflow: hidden;">
		<svg 
			viewBox="0 0 {chartWidth} {chartHeight}" 
			width="100%" 
			height="100%" 
			style="max-height: 280px; min-height: 200px;"
		>
			<defs>
				<linearGradient id="gradA" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0%" stop-color="var(--accent-red)" stop-opacity="0.3"/>
					<stop offset="100%" stop-color="var(--accent-red)" stop-opacity="0.0"/>
				</linearGradient>
				<linearGradient id="gradB" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0%" stop-color="var(--accent-blue)" stop-opacity="0.3"/>
					<stop offset="100%" stop-color="var(--accent-blue)" stop-opacity="0.0"/>
				</linearGradient>
			</defs>

			<!-- Y-Axis Grid Lines -->
			{#each [0, 25, 50, 75, 100] as yVal}
				<line 
					x1={padding} 
					y1={getY(yVal)} 
					x2={chartWidth - padding} 
					y2={getY(yVal)} 
					stroke="rgba(255, 255, 255, 0.05)" 
					stroke-width="1"
				/>
				<text 
					x={padding - 6} 
					y={getY(yVal) + 4} 
					fill="var(--text-muted)" 
					font-size="9" 
					text-anchor="end"
					font-family="var(--font-body)"
				>{yVal}%</text>
			{/each}

			<!-- X-Axis Labels (Rounds) -->
			{#each rounds as r}
				<text 
					x={getX(r.round_number)} 
					y={chartHeight - padding + 16} 
					fill="var(--text-muted)" 
					font-size="9" 
					text-anchor="middle"
					font-family="var(--font-body)"
				>R{r.round_number}</text>
			{/each}

			<!-- Line Paths -->
			{#if rounds.length > 1}
				<!-- Area under curve (Fighter A) -->
				<path 
					d="M {getX(1)},{getY(0)} L {pathA} L {getX(rounds[rounds.length - 1].round_number)},{getY(0)} Z" 
					fill="url(#gradA)"
				/>
				<!-- Area under curve (Fighter B) -->
				<path 
					d="M {getX(1)},{getY(0)} L {pathB} L {getX(rounds[rounds.length - 1].round_number)},{getY(0)} Z" 
					fill="url(#gradB)"
				/>

				<!-- Stroke path Fighter A -->
				<path 
					d="M {pathA}" 
					fill="none" 
					stroke="var(--accent-red)" 
					stroke-width="3" 
					stroke-linecap="round"
				/>
				<!-- Stroke path Fighter B -->
				<path 
					d="M {pathB}" 
					fill="none" 
					stroke="var(--accent-blue)" 
					stroke-width="3" 
					stroke-linecap="round"
				/>
			{/if}

			<!-- Markers/Dots -->
			{#each rounds as r}
				<!-- Fighter A point -->
				{@const rateA = getRoundRate(r, 'fighter_a')}
				<circle 
					cx={getX(r.round_number)} 
					cy={getY(rateA)} 
					r={selectedRoundNumber === r.round_number ? 6 : 4} 
					fill="var(--accent-red)" 
					stroke="#090a0f" 
					stroke-width="1.5"
					style="cursor: pointer;"
					onclick={() => selectedRoundNumber = r.round_number}
				/>
				
				<!-- Fighter B point -->
				{@const rateB = getRoundRate(r, 'fighter_b')}
				<circle 
					cx={getX(r.round_number)} 
					cy={getY(rateB)} 
					r={selectedRoundNumber === r.round_number ? 6 : 4} 
					fill="var(--accent-blue)" 
					stroke="#090a0f" 
					stroke-width="1.5"
					style="cursor: pointer;"
					onclick={() => selectedRoundNumber = r.round_number}
				/>
			{/each}
		</svg>
	</div>

	<!-- Chart Legend -->
	<div style="display: flex; justify-content: center; gap: 24px; margin-top: 12px; font-size: 0.85rem;">
		<span style="display: inline-flex; align-items: center; gap: 8px;">
			<span style="width: 12px; height: 12px; background: var(--accent-red); border-radius: 50%;"></span>
			{fight.fighter_a_name} (Connect Rate %)
		</span>
		<span style="display: inline-flex; align-items: center; gap: 8px;">
			<span style="width: 12px; height: 12px; background: var(--accent-blue); border-radius: 50%;"></span>
			{fight.fighter_b_name} (Connect Rate %)
		</span>
	</div>
</div>
