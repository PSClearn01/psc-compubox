<script lang="ts">
	import { Users, Search, Target, Swords, ChevronRight } from '@lucide/svelte';
	
	// Svelte 5 prop extraction
	let { data } = $props();
	
	let fighters = $derived(data.fighters);
	
	// Svelte 5 state variables
	let searchQuery = $state('');
	let selectedStance = $state('All');

	let stances = ['All', 'Orthodox', 'Southpaw'];

	// Svelte 5 derived filter state
	let filteredFighters = $derived(
		fighters.filter((fighter: any) => {
			const matchesSearch = 
				fighter.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
				(fighter.division && fighter.division.toLowerCase().includes(searchQuery.toLowerCase()));
				
			const matchesStance = 
				selectedStance === 'All' || 
				fighter.stance === selectedStance;

			return matchesSearch && matchesStance;
		})
	);
</script>

<div class="page-header">
	<div>
		<h1 class="page-title">Fighter Database</h1>
		<p class="page-subtitle">Analyze performance records, fighting stances, and punch efficiency metrics</p>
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
				placeholder="Search by fighter name or weight division..."
				bind:value={searchQuery}
			/>
			<div class="search-icon">
				<Search size={18} />
			</div>
		</div>

		<!-- Stance Filter -->
		<div style="width: 200px; display: flex; flex-direction: column; justify-content: center;">
			<select 
				bind:value={selectedStance}
				style="width: 100%; background: var(--bg-primary); border: 1px solid var(--border-color); color: var(--text-primary); padding: 12px 16px; border-radius: 12px; outline: none; font-family: var(--font-body); cursor: pointer;"
			>
				{#each stances as stance}
					<option value={stance}>{stance} Stance</option>
				{/each}
			</select>
		</div>
	</div>
</div>

<!-- Fighters Grid -->
{#if filteredFighters.length === 0}
	<div class="card" style="text-align: center; padding: 60px 0; color: var(--text-secondary);">
		<p style="font-size: 1.1rem; font-weight: 500;">No fighters match your criteria.</p>
		<p style="font-size: 0.85rem; margin-top: 8px;">Try clearing filters or search query.</p>
	</div>
{:else}
	<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 20px;">
		{#each filteredFighters as fighter}
			<div class="card card-interactive" style="display: flex; flex-direction: column; justify-content: space-between; height: 260px;">
				<div>
					<div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px;">
						<div>
							<h2 style="font-size: 1.2rem; font-weight: 700; font-family: var(--font-title); margin-bottom: 4px;">
								{fighter.name}
							</h2>
							<span class="badge badge-red" style="font-size: 0.7rem; padding: 2px 8px;">
								{fighter.division || 'Unknown Division'}
							</span>
						</div>
						<span style="font-size: 0.75rem; color: var(--text-secondary); background: rgba(255,255,255,0.03); padding: 4px 8px; border-radius: 6px; border: 1px solid var(--border-color);">
							{fighter.stance}
						</span>
					</div>

					<div style="display: flex; gap: 16px; font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 16px;">
						<span>Record: <strong style="color: var(--text-primary);">{fighter.record || 'N/A'}</strong></span>
						<span>•</span>
						<span style="display: inline-flex; align-items: center; gap: 4px;">
							<Swords size={14} />
							{fighter.total_fights} Fights logged
						</span>
					</div>
				</div>

				<!-- Connect Rate & Link -->
				<div style="border-top: 1px solid rgba(255,255,255,0.03); padding-top: 16px; display: flex; align-items: center; justify-content: space-between; gap: 16px;">
					<div style="display: flex; align-items: center; gap: 8px; flex: 1;">
						<div style="color: var(--accent-gold);">
							<Target size={16} />
						</div>
						<div style="flex: 1;">
							<div style="display: flex; justify-content: space-between; font-size: 0.75rem; color: var(--text-secondary); margin-bottom: 4px;">
								<span>Avg Accuracy</span>
								<strong>{fighter.avg_connect_rate}%</strong>
							</div>
							<div style="background: rgba(255,255,255,0.05); height: 6px; border-radius: 99px; overflow: hidden; width: 100%;">
								<div style="background: var(--accent-gold); height: 100%; width: {fighter.avg_connect_rate}%; border-radius: 99px;"></div>
							</div>
						</div>
					</div>

					<a href="/fighters/{fighter.id}" class="btn btn-secondary" style="padding: 8px 12px; font-size: 0.75rem; flex-shrink: 0;">
						Profile
						<ChevronRight size={14} />
					</a>
				</div>
			</div>
		{/each}
	</div>
{/if}
