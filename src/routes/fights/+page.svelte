<script lang="ts">
	import { Swords, Search, MapPin, Calendar, Activity, ChevronRight } from '@lucide/svelte';
	
	// Svelte 5 prop extraction
	let { data } = $props();
	
	let fights = $derived(data.fights);
	
	// Svelte 5 state variables
	let searchQuery = $state('');
	let selectedDivision = $state('All');

	// List unique divisions for the filter dropdown
	let divisions = $derived([
		'All', 
		...new Set(fights.map((f: any) => f.division))
	]);

	// Svelte 5 derived filter state
	let filteredFights = $derived(
		fights.filter((fight: any) => {
			const matchesSearch = 
				fight.fighter_a_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
				fight.fighter_b_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
				(fight.location && fight.location.toLowerCase().includes(searchQuery.toLowerCase()));
				
			const matchesDivision = 
				selectedDivision === 'All' || 
				fight.division === selectedDivision;

			return matchesSearch && matchesDivision;
		})
	);
</script>

<div class="page-header">
	<div>
		<h1 class="page-title">Indexed Boxing Bouts</h1>
		<p class="page-subtitle">Browse through all round-by-round statistics and results in the database</p>
	</div>
</div>

<!-- Search and Filter Panel -->
<div class="card" style="margin-bottom: 24px; padding: 20px;">
	<div style="display: flex; gap: 16px; flex-wrap: wrap;">
		<!-- Search Input -->
		<div style="flex: 1; min-width: 280px; position: relative;">
			<input 
				type="text" 
				class="search-input" 
				style="margin-bottom: 0;"
				placeholder="Search by fighter name, venue, or location..."
				bind:value={searchQuery}
			/>
			<div class="search-icon">
				<Search size={18} />
			</div>
		</div>

		<!-- Division Filter -->
		<div style="width: 200px; display: flex; flex-direction: column; justify-content: center;">
			<select 
				bind:value={selectedDivision}
				style="width: 100%; background: var(--bg-primary); border: 1px solid var(--border-color); color: var(--text-primary); padding: 12px 16px; border-radius: 12px; outline: none; font-family: var(--font-body); cursor: pointer;"
			>
				{#each divisions as div}
					<option value={div}>{div}</option>
				{/each}
			</select>
		</div>
	</div>
</div>

<!-- Results grid -->
{#if filteredFights.length === 0}
	<div class="card" style="text-align: center; padding: 60px 0; color: var(--text-secondary);">
		<p style="font-size: 1.1rem; font-weight: 500;">No bouts match your criteria.</p>
		<p style="font-size: 0.85rem; margin-top: 8px;">Try clearing filters or check the Scraper Portal to import new fights.</p>
	</div>
{:else}
	<div style="display: grid; grid-template-columns: 1fr; gap: 16px;">
		{#each filteredFights as fight}
			<div class="card card-interactive" style="display: flex; flex-direction: row; align-items: center; justify-content: space-between; padding: 20px 24px; gap: 20px; flex-wrap: wrap;">
				<div style="display: flex; gap: 24px; align-items: center; flex: 1; min-width: 280px; flex-wrap: wrap;">
					<!-- VS Matchup title -->
					<div>
						<div style="display: flex; align-items: center; gap: 8px; margin-bottom: 6px;">
							<Swords size={16} style="color: var(--accent-red);" />
							<h2 style="font-size: 1.15rem; font-weight: 700; font-family: var(--font-title);">
								{fight.fighter_a_name} vs. {fight.fighter_b_name}
							</h2>
						</div>

						<!-- Details -->
						<div style="display: flex; align-items: center; gap: 16px; font-size: 0.8rem; color: var(--text-secondary); flex-wrap: wrap;">
							<span class="badge badge-red">{fight.division}</span>
							<span style="display: inline-flex; align-items: center; gap: 4px;">
								<Calendar size={14} />
								{fight.date}
							</span>
							<span style="display: inline-flex; align-items: center; gap: 4px;">
								<MapPin size={14} />
								{fight.location}
							</span>
							<span style="display: inline-flex; align-items: center; gap: 4px;">
								<Activity size={14} />
								{fight.total_rounds} Rounds
							</span>
						</div>
					</div>
				</div>

				<!-- Outcome & Stats Button -->
				<div style="display: flex; align-items: center; gap: 24px;">
					<div style="text-align: right;">
						<span style="font-size: 0.75rem; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.05em; display: block; margin-bottom: 2px;">Result</span>
						<span style="font-family: var(--font-title); font-size: 1.05rem; font-weight: 700; color: var(--accent-gold);">
							{fight.result}
						</span>
					</div>
					
					<a href="/fights/{fight.id}" class="btn btn-primary" style="padding: 10px 18px; font-size: 0.85rem;">
						View Punch Stats
						<ChevronRight size={16} />
					</a>
				</div>
			</div>
		{/each}
	</div>
{/if}
