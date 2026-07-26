<script lang="ts">
	import { 
		Swords, 
		Users, 
		Flame, 
		TrendingUp, 
		Target, 
		ChevronRight 
	} from '@lucide/svelte';
	
	// Svelte 5 prop extraction
	let { data } = $props();
	
	let stats = $derived(data.stats);
	let recentFights = $derived(data.recentFights);
	let accuracyLeaders = $derived(data.accuracyLeaders);
	let scrapedLeaders = $derived(data.scrapedLeaders || []);

	function groupLeadersByCategory(leaders: any[]) {
		const groups: Record<string, any[]> = {};
		for (const leader of leaders) {
			if (!groups[leader.category]) {
				groups[leader.category] = [];
			}
			if (groups[leader.category].length < 5) {
				groups[leader.category].push(leader);
			}
		}
		return groups;
	}
</script>

<div class="page-header">
	<div>
		<h1 class="page-title">Analytics Dashboard</h1>
		<p class="page-subtitle">Real-time round-by-round punch tracking and statistics database</p>
	</div>
	
	<a href="/scraper" class="btn btn-primary">
		<Flame size={18} />
		Run Scraper
	</a>
</div>

<!-- Key Stat Cards -->
<div class="grid-stats">
	<div class="card stat-box">
		<div style="display: flex; justify-content: space-between; align-items: flex-start;">
			<span class="stat-label">Total Fights</span>
			<div style="color: var(--accent-red); background: rgba(255, 46, 84, 0.1); padding: 8px; border-radius: 8px;">
				<Swords size={20} />
			</div>
		</div>
		<span class="stat-value">{stats.totalFights}</span>
		<span class="stat-change up">
			<TrendingUp size={14} />
			Fully indexed
		</span>
	</div>

	<div class="card stat-box">
		<div style="display: flex; justify-content: space-between; align-items: flex-start;">
			<span class="stat-label">Tracked Fighters</span>
			<div style="color: var(--accent-gold); background: rgba(255, 184, 0, 0.1); padding: 8px; border-radius: 8px;">
				<Users size={20} />
			</div>
		</div>
		<span class="stat-value">{stats.totalFighters}</span>
		<span class="stat-change up">
			<TrendingUp size={14} />
			Unique profiles
		</span>
	</div>

	<div class="card stat-box">
		<div style="display: flex; justify-content: space-between; align-items: flex-start;">
			<span class="stat-label">Rounds Logged</span>
			<div style="color: var(--accent-blue); background: rgba(0, 240, 255, 0.1); padding: 8px; border-radius: 8px;">
				<Target size={20} />
			</div>
		</div>
		<span class="stat-value">{stats.totalRounds}</span>
		<span class="stat-change up">
			<TrendingUp size={14} />
			Round-by-round data
		</span>
	</div>
</div>

<div class="grid-2col">
	<!-- Recent Fights -->
	<div class="card">
		<h2 style="font-size: 1.25rem; margin-bottom: 20px; display: flex; align-items: center; gap: 8px;">
			<Swords size={18} style="color: var(--accent-red);" />
			Recent Bout Results
		</h2>
		
		{#if recentFights.length === 0}
			<div style="text-align: center; padding: 40px 0; color: var(--text-secondary);">
				<p>No fights in database yet.</p>
				<p style="font-size: 0.85rem; margin-top: 8px;">Go to the Scraper Portal to import fights.</p>
			</div>
		{:else}
			<div style="display: flex; flex-direction: column; gap: 16px;">
				{#each recentFights as fight}
					<div style="display: flex; justify-content: space-between; align-items: center; padding-bottom: 16px; border-bottom: 1px solid rgba(255, 255, 255, 0.03); gap: 16px;">
						<div>
							<h3 style="font-size: 1rem; font-weight: 600; margin-bottom: 4px;">
								{fight.fighter_a_name} vs. {fight.fighter_b_name}
							</h3>
							<div style="display: flex; align-items: center; gap: 8px; font-size: 0.8rem; color: var(--text-secondary);">
								<span class="badge badge-red">{fight.division}</span>
								<span>•</span>
								<span>{fight.date}</span>
								<span>•</span>
								<span>{fight.total_rounds} Rds</span>
							</div>
						</div>
						
						<div style="display: flex; align-items: center; gap: 12px;">
							<span style="font-family: var(--font-title); font-size: 0.9rem; font-weight: 600; color: var(--accent-gold); max-width: 140px; text-align: right; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
								{fight.result}
							</span>
							<a href="/fights/{fight.id}" class="btn btn-secondary" style="padding: 6px 12px; font-size: 0.8rem;">
								Stats
								<ChevronRight size={14} />
							</a>
						</div>
					</div>
				{/each}
			</div>
			
			<div style="margin-top: 20px; text-align: center;">
				<a href="/fights" style="color: var(--accent-red); text-decoration: none; font-size: 0.9rem; font-weight: 600; display: inline-flex; align-items: center; gap: 4px;">
					View All Indexed Fights
					<ChevronRight size={16} />
				</a>
			</div>
		{/if}
	</div>

	<!-- Connect Accuracy Leaderboard -->
	<div class="card">
		<h2 style="font-size: 1.25rem; margin-bottom: 20px; display: flex; align-items: center; gap: 8px;">
			<Target size={18} style="color: var(--accent-gold);" />
			Fighter Connect Accuracy
		</h2>
		
		{#if accuracyLeaders.length === 0}
			<div style="text-align: center; padding: 40px 0; color: var(--text-secondary);">
				<p>No statistics available.</p>
			</div>
		{:else}
			<div style="display: flex; flex-direction: column; gap: 20px;">
				{#each accuracyLeaders as fighter, idx}
					<div>
						<div style="display: flex; justify-content: space-between; margin-bottom: 6px; font-size: 0.9rem;">
							<div style="display: flex; align-items: center; gap: 8px;">
								<span style="font-weight: 800; color: var(--accent-gold); min-width: 20px;">#{idx + 1}</span>
								<a href="/fighters/{fighter.id}" style="color: var(--text-primary); text-decoration: none; font-weight: 600;">
									{fighter.name}
								</a>
								<span style="font-size: 0.75rem; color: var(--text-muted);">({fighter.record})</span>
							</div>
							<span style="font-family: var(--font-title); font-weight: 700; color: var(--accent-gold);">
								{fighter.connect_rate}%
							</span>
						</div>
						
						<!-- Visual SVG bar chart representing Thrown vs Landed -->
						<div style="background: rgba(255, 255, 255, 0.05); height: 10px; border-radius: 99px; overflow: hidden; position: relative;">
							<div 
								style="background: linear-gradient(90deg, var(--accent-red) 0%, var(--accent-gold) 100%); height: 100%; width: {fighter.connect_rate}%; border-radius: 99px;"
							></div>
						</div>
						<div style="display: flex; justify-content: space-between; font-size: 0.75rem; color: var(--text-secondary); margin-top: 4px;">
							<span>Landed: <strong>{fighter.total_landed}</strong></span>
							<span>Thrown: <strong>{fighter.total_thrown}</strong></span>
						</div>
					</div>
				{/each}
			</div>
			
			<div style="margin-top: 24px; text-align: center; border-top: 1px solid rgba(255, 255, 255, 0.03); padding-top: 16px;">
				<a href="/fighters" style="color: var(--accent-gold); text-decoration: none; font-size: 0.9rem; font-weight: 600; display: inline-flex; align-items: center; gap: 4px;">
					Compare All Fighter Stats
					<ChevronRight size={16} />
				</a>
			</div>
		{/if}
	</div>
</div>

<!-- SVG Visual Punch Stats Volume Distribution -->
<div class="card" style="margin-top: 24px;">
	<h2 style="font-size: 1.25rem; margin-bottom: 24px; display: flex; align-items: center; gap: 8px;">
		<Flame size={18} style="color: var(--accent-blue);" />
		Pound-for-Pound Volume & Precision Index
	</h2>
	
	{#if accuracyLeaders.length === 0}
		<div style="text-align: center; padding: 40px 0; color: var(--text-secondary);">
			<p>No statistics logged yet.</p>
		</div>
	{:else}
		<div style="display: flex; flex-direction: column; gap: 30px;">
			<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 24px;">
				{#each accuracyLeaders.slice(0, 3) as fighter}
					<div style="background: rgba(255, 255, 255, 0.02); border: 1px solid rgba(255, 255, 255, 0.03); border-radius: 12px; padding: 16px; display: flex; flex-direction: column; gap: 16px;">
						<div style="border-bottom: 1px solid rgba(255, 255, 255, 0.05); padding-bottom: 8px;">
							<h3 style="font-size: 1rem; font-weight: 600; color: var(--text-primary);">{fighter.name}</h3>
							<span style="font-size: 0.75rem; color: var(--text-secondary);">Punch Volume Split</span>
						</div>
						
						<!-- SVG Pie/Donut Chart representation in Svelte -->
						<div style="display: flex; align-items: center; gap: 20px;">
							<svg width="80" height="80" viewBox="0 0 36 36" style="transform: rotate(-90deg);">
								<!-- Background circle -->
								<circle cx="18" cy="18" r="15.915" fill="none" stroke="rgba(255, 255, 255, 0.05)" stroke-width="4"></circle>
								<!-- Landed circle segment -->
								<circle 
									cx="18" cy="18" r="15.915" 
									fill="none" 
									stroke="var(--accent-red)" 
									stroke-width="4.2" 
									stroke-dasharray="{fighter.connect_rate} {100 - fighter.connect_rate}" 
									stroke-dashoffset="0"
									stroke-linecap="round"
									style="filter: drop-shadow(0 0 2px var(--accent-red-glow));"
								></circle>
							</svg>
							
							<div style="display: flex; flex-direction: column; gap: 4px;">
								<span style="font-family: var(--font-title); font-size: 1.5rem; font-weight: 800; color: var(--accent-red);">
									{fighter.connect_rate}%
								</span>
								<span style="font-size: 0.8rem; color: var(--text-secondary);">
									Avg Connect Rate
								</span>
								<div style="display: flex; gap: 8px; font-size: 0.7rem; margin-top: 4px;">
									<span style="display: inline-flex; align-items: center; gap: 4px;">
										<span style="width: 8px; height: 8px; background: var(--accent-red); border-radius: 50%;"></span>
										Landed: {fighter.total_landed}
									</span>
									<span style="display: inline-flex; align-items: center; gap: 4px;">
										<span style="width: 8px; height: 8px; background: rgba(255, 255, 255, 0.2); border-radius: 50%;"></span>
										Missed: {fighter.total_thrown - fighter.total_landed}
									</span>
								</div>
							</div>
						</div>
					</div>
				{/each}
			</div>
		</div>
	{/if}
</div>

<!-- CompuBox Statistical Leaders (Scraped Live) -->
<div class="card" style="margin-top: 24px;">
	<h2 style="font-size: 1.25rem; margin-bottom: 24px; display: flex; align-items: center; gap: 8px;">
		<Target size={18} style="color: var(--accent-gold);" />
		Live CompuBox Categorical Leaders
	</h2>
	
	{#if scrapedLeaders.length === 0}
		<div style="text-align: center; padding: 40px 0; color: var(--text-secondary);">
			<p>No live leaders imported. Run the scraper in live mode to import statistical leaders.</p>
		</div>
	{:else}
		<!-- Group by category and display as cards in a responsive grid -->
		<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 20px;">
			{#each Object.entries(groupLeadersByCategory(scrapedLeaders)) as [category, list]}
				<div style="background: rgba(255, 255, 255, 0.02); border: 1px solid rgba(255, 255, 255, 0.03); border-radius: 12px; padding: 16px; display: flex; flex-direction: column;">
					<h3 style="font-size: 0.85rem; font-weight: 750; color: var(--accent-gold); border-bottom: 1px solid rgba(255, 255, 255, 0.05); padding-bottom: 8px; margin-bottom: 12px; letter-spacing: 0.05em; text-transform: uppercase;">
						{category}
					</h3>
					<div style="display: flex; flex-direction: column; gap: 8px; flex-grow: 1; justify-content: flex-start;">
						{#each list as item}
							<div style="display: flex; justify-content: space-between; align-items: center; font-size: 0.85rem; padding: 4px 0;">
								<div style="display: flex; align-items: center; gap: 8px;">
									<span style="font-weight: 800; color: var(--text-muted); font-size: 0.75rem; width: 16px;">#{item.rank}</span>
									<span style="font-weight: 600; color: var(--text-primary);">{item.fighter_name}</span>
								</div>
								<span style="font-family: var(--font-title); font-weight: 700; color: var(--accent-red); background: rgba(255, 46, 84, 0.08); padding: 2px 8px; border-radius: 4px; font-size: 0.8rem;">
									{item.value_label}
								</span>
							</div>
						{/each}
					</div>
				</div>
			{/each}
		</div>
	{/if}
</div>
