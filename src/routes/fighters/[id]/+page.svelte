<script lang="ts">
	import { 
		ChevronLeft, 
		User, 
		Activity, 
		Target, 
		Calendar, 
		MapPin, 
		Swords, 
		ChevronRight,
		TrendingUp
	} from '@lucide/svelte';
	
	// Svelte 5 prop extraction
	let { data } = $props();
	
	let fighter = $derived(data.fighter);
	let history = $derived(data.history);
	let roundStats = $derived(data.roundStats);
	let totals = $derived(data.totals);

	// Bar Chart dimensions
	const chartWidth = 500;
	const chartHeight = 240;
	const padding = 35;

	// Max value for y axis scaling
	let maxPunches = $derived(
		Math.max(
			...roundStats.map((r: any) => parseFloat(r.avg_jabs_thrown) + parseFloat(r.avg_power_thrown)),
			40 // default min height scale
		) + 10
	);

	function getX(roundNum: number) {
		if (roundStats.length === 0) return chartWidth / 2;
		const availableWidth = chartWidth - 2 * padding;
		const step = availableWidth / Math.max(roundStats.length, 1);
		return padding + (roundNum - 0.5) * step;
	}

	function getY(value: number) {
		return chartHeight - padding - (value * (chartHeight - 2 * padding)) / maxPunches;
	}

	function getBarWidth() {
		if (roundStats.length === 0) return 10;
		return Math.min(24, (chartWidth - 2 * padding) / roundStats.length - 10);
	}
</script>

<!-- Breadcrumbs -->
<div style="margin-bottom: 24px;">
	<a href="/fighters" style="color: var(--text-secondary); text-decoration: none; display: inline-flex; align-items: center; gap: 6px; font-size: 0.9rem; transition: color var(--transition-speed);" class="hover-white">
		<ChevronLeft size={16} />
		Back to Fighter Database
	</a>
</div>

<!-- Profile Header Card -->
<div class="card" style="margin-bottom: 24px; background: linear-gradient(135deg, var(--bg-card) 0%, rgba(255, 184, 0, 0.02) 100%);">
	<div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 20px;">
		<div style="display: flex; gap: 20px; align-items: center; flex-wrap: wrap;">
			<div style="width: 72px; height: 72px; border-radius: 50%; background: rgba(255, 184, 0, 0.1); color: var(--accent-gold); display: flex; align-items: center; justify-content: center; border: 1px solid rgba(255, 184, 0, 0.2); filter: drop-shadow(0 0 8px var(--accent-gold-glow)); flex-shrink: 0;">
				<User size={36} />
			</div>
			
			<div>
				<span class="badge badge-gold" style="margin-bottom: 8px;">{fighter.division}</span>
				<h1 class="page-title" style="font-size: 2.25rem; font-weight: 900; font-family: var(--font-title); margin-bottom: 4px;">
					{fighter.name}
				</h1>
				<div style="display: flex; gap: 16px; font-size: 0.85rem; color: var(--text-secondary);">
					<span>Stance: <strong style="color: var(--text-primary);">{fighter.stance}</strong></span>
					<span>•</span>
					<span>Record: <strong style="color: var(--text-primary);">{fighter.record}</strong></span>
				</div>
			</div>
		</div>

		<div style="background: rgba(255, 255, 255, 0.03); border: 1px solid var(--border-color); border-radius: 12px; padding: 16px 24px; text-align: center; min-width: 160px;">
			<span style="font-size: 0.75rem; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.05em; display: block; margin-bottom: 4px;">Fights Tracked</span>
			<span style="font-family: var(--font-title); font-size: 1.8rem; font-weight: 900; color: var(--accent-gold);">
				{history.length}
			</span>
		</div>
	</div>
</div>

<!-- Accuracy Stats Cards Grid -->
<div class="grid-stats" style="margin-bottom: 24px;">
	<!-- Card 1: Overall Connect Rate -->
	<div class="card stat-box" style="align-items: center; justify-content: center; text-align: center; border-bottom: 4px solid var(--accent-gold);">
		<span class="stat-label">Overall Accuracy</span>
		<div style="position: relative; width: 80px; height: 80px; margin: 12px 0;">
			<svg width="80" height="80" viewBox="0 0 36 36" style="transform: rotate(-90deg);">
				<circle cx="18" cy="18" r="15.915" fill="none" stroke="rgba(255,255,255,0.05)" stroke-width="3"></circle>
				<circle cx="18" cy="18" r="15.915" fill="none" stroke="var(--accent-gold)" stroke-width="3" stroke-linecap="round" stroke-dasharray="{totals.overall.connect_rate} {100 - totals.overall.connect_rate}"></circle>
			</svg>
			<div style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; font-family: var(--font-title); font-size: 1.15rem; font-weight: 800; color: var(--text-primary);">
				{totals.overall.connect_rate}%
			</div>
		</div>
		<span style="font-size: 0.75rem; color: var(--text-secondary);">{totals.overall.landed} / {totals.overall.thrown} total punches</span>
	</div>

	<!-- Card 2: Jab Connect Rate -->
	<div class="card stat-box" style="align-items: center; justify-content: center; text-align: center; border-bottom: 4px solid var(--accent-red);">
		<span class="stat-label">Jab Accuracy</span>
		<div style="position: relative; width: 80px; height: 80px; margin: 12px 0;">
			<svg width="80" height="80" viewBox="0 0 36 36" style="transform: rotate(-90deg);">
				<circle cx="18" cy="18" r="15.915" fill="none" stroke="rgba(255,255,255,0.05)" stroke-width="3"></circle>
				<circle cx="18" cy="18" r="15.915" fill="none" stroke="var(--accent-red)" stroke-width="3" stroke-linecap="round" stroke-dasharray="{totals.jabs.connect_rate} {100 - totals.jabs.connect_rate}"></circle>
			</svg>
			<div style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; font-family: var(--font-title); font-size: 1.15rem; font-weight: 800; color: var(--text-primary);">
				{totals.jabs.connect_rate}%
			</div>
		</div>
		<span style="font-size: 0.75rem; color: var(--text-secondary);">{totals.jabs.landed} / {totals.jabs.thrown} jabs</span>
	</div>

	<!-- Card 3: Power Punch Connect Rate -->
	<div class="card stat-box" style="align-items: center; justify-content: center; text-align: center; border-bottom: 4px solid var(--accent-blue);">
		<span class="stat-label">Power Punch Accuracy</span>
		<div style="position: relative; width: 80px; height: 80px; margin: 12px 0;">
			<svg width="80" height="80" viewBox="0 0 36 36" style="transform: rotate(-90deg);">
				<circle cx="18" cy="18" r="15.915" fill="none" stroke="rgba(255,255,255,0.05)" stroke-width="3"></circle>
				<circle cx="18" cy="18" r="15.915" fill="none" stroke="var(--accent-blue)" stroke-width="3" stroke-linecap="round" stroke-dasharray="{totals.power.connect_rate} {100 - totals.power.connect_rate}"></circle>
			</svg>
			<div style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; font-family: var(--font-title); font-size: 1.15rem; font-weight: 800; color: var(--text-primary);">
				{totals.power.connect_rate}%
			</div>
		</div>
		<span style="font-size: 0.75rem; color: var(--text-secondary);">{totals.power.landed} / {totals.power.thrown} power punches</span>
	</div>
</div>

<div class="grid-2col">
	
	<!-- Fight History list -->
	<div class="card">
		<h2 style="font-size: 1.25rem; margin-bottom: 20px; display: flex; align-items: center; gap: 8px;">
			<Swords size={18} style="color: var(--accent-red);" />
			Bout History Details
		</h2>
		
		{#if history.length === 0}
			<div style="text-align: center; padding: 40px 0; color: var(--text-secondary);">
				<p>No fight history available for this fighter.</p>
			</div>
		{:else}
			<div style="display: flex; flex-direction: column; gap: 16px;">
				{#each history as fight}
					<div style="display: flex; justify-content: space-between; align-items: center; padding-bottom: 16px; border-bottom: 1px solid rgba(255, 255, 255, 0.03); gap: 16px;">
						<div>
							<h3 style="font-size: 0.95rem; font-weight: 600; margin-bottom: 4px;">
								{fight.fighter_a_name} vs. {fight.fighter_b_name}
							</h3>
							<div style="display: flex; align-items: center; gap: 8px; font-size: 0.75rem; color: var(--text-secondary);">
								<span style="display: inline-flex; align-items: center; gap: 4px;">
									<Calendar size={13} />
									{fight.date}
								</span>
								<span>•</span>
								<span style="display: inline-flex; align-items: center; gap: 4px;">
									<MapPin size={13} />
									{fight.location.split(',').pop()?.trim()}
								</span>
							</div>
						</div>

						<div style="display: flex; align-items: center; gap: 12px;">
							<span style="font-family: var(--font-title); font-size: 0.85rem; font-weight: 600; color: var(--accent-gold);">
								{fight.result}
							</span>
							<a href="/fights/{fight.id}" class="btn btn-secondary" style="padding: 6px 12px; font-size: 0.75rem;">
								Stats
								<ChevronRight size={12} />
							</a>
						</div>
					</div>
				{/each}
			</div>
		{/if}
	</div>

	<!-- Custom SVG Bar Chart: Output Volume Progression over rounds -->
	<div class="card">
		<h2 style="font-size: 1.25rem; margin-bottom: 20px; display: flex; align-items: center; gap: 8px;">
			<TrendingUp size={18} style="color: var(--accent-blue);" />
			Round-by-Round Output (Average Volume)
		</h2>
		
		{#if roundStats.length === 0}
			<div style="text-align: center; padding: 40px 0; color: var(--text-secondary);">
				<p>No round data logged.</p>
			</div>
		{:else}
			<div style="position: relative; width: 100%; overflow: hidden;">
				<svg viewBox="0 0 {chartWidth} {chartHeight}" width="100%" height="100%" style="max-height: 280px; min-height: 200px;">
					<!-- Y-Axis Grid Lines -->
					{#each [0, 10, 20, 30, 40, 50, 60].filter(yVal => yVal < maxPunches) as yVal}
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
						>{yVal}</text>
					{/each}

					<!-- X-Axis Labels -->
					{#each roundStats as r}
						<text 
							x={getX(r.round_number)} 
							y={chartHeight - padding + 16} 
							fill="var(--text-muted)" 
							font-size="9" 
							text-anchor="middle"
							font-family="var(--font-body)"
						>R{r.round_number}</text>
					{/each}

					<!-- Bars -->
					{#each roundStats as r}
						{@const avgJabsThr = parseFloat(r.avg_jabs_thrown)}
						{@const avgPowerThr = parseFloat(r.avg_power_thrown)}
						{@const avgJabsLnd = parseFloat(r.avg_jabs_landed)}
						{@const avgPowerLnd = parseFloat(r.avg_power_landed)}
						
						{@const totalThrown = avgJabsThr + avgPowerThr}
						{@const totalLanded = avgJabsLnd + avgPowerLnd}
						
						{@const barW = getBarWidth()}
						{@const barX = getX(r.round_number) - barW / 2}
						
						<!-- Thrown Bar (transparent background bar) -->
						<rect 
							x={barX} 
							y={getY(totalThrown)} 
							width={barW} 
							height={getY(0) - getY(totalThrown)} 
							fill="rgba(255, 255, 255, 0.05)" 
							stroke="rgba(255, 255, 255, 0.1)"
							stroke-width="0.5"
							rx="2"
						/>
						
						<!-- Landed Bar (colored overlay bar) -->
						<rect 
							x={barX} 
							y={getY(totalLanded)} 
							width={barW} 
							height={getY(0) - getY(totalLanded)} 
							fill="var(--accent-gold)" 
							rx="2"
							style="filter: drop-shadow(0 0 2px var(--accent-gold-glow));"
						/>
					{/each}
				</svg>
			</div>

			<!-- Chart Legend -->
			<div style="display: flex; justify-content: center; gap: 24px; margin-top: 12px; font-size: 0.85rem;">
				<span style="display: inline-flex; align-items: center; gap: 8px;">
					<span style="width: 12px; height: 12px; background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.2); border-radius: 2px;"></span>
					Avg Thrown per round
				</span>
				<span style="display: inline-flex; align-items: center; gap: 8px;">
					<span style="width: 12px; height: 12px; background: var(--accent-gold); border-radius: 2px;"></span>
					Avg Landed per round
				</span>
			</div>
		{/if}
	</div>
</div>
