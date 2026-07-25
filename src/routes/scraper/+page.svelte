<script lang="ts">
	import { onDestroy, onMount } from 'svelte';
	import { 
		Terminal as TerminalIcon, 
		Play, 
		Activity, 
		Trash2, 
		Info,
		AlertTriangle
	} from '@lucide/svelte';

	// Svelte 5 state
	let status = $state('Idle');
	let isRunning = $state(false);
	let logs = $state<any[]>([]);
	let selectedMode = $state<'live' | 'simulation'>('simulation');

	let terminalEl = $state<HTMLDivElement | null>(null);
	let pollingInterval: any = null;

	// Scroll to bottom of terminal
	function scrollToBottom() {
		if (terminalEl) {
			terminalEl.scrollTop = terminalEl.scrollHeight;
		}
	}

	async function fetchStatus() {
		try {
			const res = await fetch('/api/scraper');
			if (res.ok) {
				const data = await res.json();
				logs = data.logs;
				isRunning = data.scraping;
				status = isRunning ? 'Running' : 'Idle';
				
				setTimeout(scrollToBottom, 50);

				if (!isRunning && pollingInterval) {
					clearInterval(pollingInterval);
					pollingInterval = null;
				}
			}
		} catch (error) {
			console.error('Error fetching scraper status:', error);
		}
	}

	async function startScraper() {
		if (isRunning) return;
		
		status = 'Starting';
		isRunning = true;
		logs = [];

		try {
			const res = await fetch('/api/scraper', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ mode: selectedMode })
			});

			if (res.ok) {
				// Start polling logs every 1s
				if (pollingInterval) clearInterval(pollingInterval);
				pollingInterval = setInterval(fetchStatus, 1000);
			} else {
				status = 'Error starting';
				isRunning = false;
			}
		} catch (error) {
			status = 'Error starting';
			isRunning = false;
			console.error('Error starting scraper:', error);
		}
	}

	async function clearLogs() {
		try {
			const res = await fetch('/api/scraper', { method: 'DELETE' });
			if (res.ok) {
				logs = [];
			}
		} catch (error) {
			console.error('Error clearing logs:', error);
		}
	}

	onMount(() => {
		// Initial check
		fetchStatus();
		
		// If already running on mount, start polling
		if (isRunning) {
			pollingInterval = setInterval(fetchStatus, 1000);
		}
	});

	onDestroy(() => {
		if (pollingInterval) clearInterval(pollingInterval);
	});
</script>

<div class="page-header">
	<div>
		<h1 class="page-title">Scraper Portal</h1>
		<p class="page-subtitle">Configure, execute, and monitor the boxing punch statistics web scraper</p>
	</div>
</div>

<div class="grid-2col">
	
	<!-- Scraper configuration panel -->
	<div class="card" style="display: flex; flex-direction: column; justify-content: space-between;">
		<div>
			<h2 style="font-size: 1.25rem; margin-bottom: 20px; display: flex; align-items: center; gap: 8px;">
				<TerminalIcon size={18} style="color: var(--accent-red);" />
				Control Panel
			</h2>
			
			<div style="display: flex; flex-direction: column; gap: 20px; margin-bottom: 24px;">
				<!-- Mode Selection -->
				<div>
					<span style="font-size: 0.85rem; color: var(--text-secondary); display: block; margin-bottom: 8px; text-transform: uppercase; letter-spacing: 0.05em; font-weight: 600;">Scraping Mode</span>
					
					<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
						<button 
							class="btn" 
							style="flex-direction: column; padding: 16px; gap: 8px; text-align: left; align-items: flex-start;"
							class:btn-primary={selectedMode === 'simulation'}
							class:btn-secondary={selectedMode !== 'simulation'}
							onclick={() => selectedMode = 'simulation'}
							disabled={isRunning}
						>
							<span style="font-size: 0.95rem; font-weight: 700;">Simulated (Offline)</span>
							<span style="font-size: 0.75rem; opacity: 0.8;">Populates DB from local cache, bypasses network blocks.</span>
						</button>

						<button 
							class="btn" 
							style="flex-direction: column; padding: 16px; gap: 8px; text-align: left; align-items: flex-start;"
							class:btn-primary={selectedMode === 'live'}
							class:btn-secondary={selectedMode !== 'live'}
							onclick={() => selectedMode = 'live'}
							disabled={isRunning}
						>
							<span style="font-size: 0.95rem; font-weight: 700;">Live Web Scrape</span>
							<span style="font-size: 0.75rem; opacity: 0.8;">Fetches and parses live data from compuboxdata.com.</span>
						</button>
					</div>
				</div>

				<!-- Connection Notice / Advisory -->
				<div style="background: rgba(255, 184, 0, 0.03); border: 1px solid rgba(255, 184, 0, 0.1); border-radius: 8px; padding: 12px 16px; display: flex; gap: 12px; font-size: 0.8rem; line-height: 1.4; color: var(--text-secondary);">
					<div style="color: var(--accent-gold); flex-shrink: 0; margin-top: 2px;">
						<AlertTriangle size={16} />
					</div>
					<div>
						<strong style="color: var(--text-primary);">Network Notice:</strong> Live scraping requires DNS resolve and egress internet access. If running in isolated container environments, please use <strong>Simulated Mode</strong> to populate and test the database.
					</div>
				</div>
			</div>
		</div>

		<!-- Action buttons -->
		<div style="display: flex; gap: 12px; border-top: 1px solid rgba(255,255,255,0.03); padding-top: 20px;">
			<button 
				class="btn btn-primary" 
				style="flex: 1; padding: 14px;"
				disabled={isRunning}
				onclick={startScraper}
			>
				<Play size={18} fill="currentColor" />
				Start Scraper Run
			</button>

			<button 
				class="btn btn-secondary" 
				style="padding: 14px;"
				disabled={isRunning || logs.length === 0}
				onclick={clearLogs}
				title="Clear logs history"
			>
				<Trash2 size={18} />
			</button>
		</div>
	</div>

	<!-- Scraper Logs terminal -->
	<div class="card">
		<div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
			<h2 style="font-size: 1.25rem; display: flex; align-items: center; gap: 8px;">
				<Activity size={18} style="color: var(--accent-gold);" />
				Scraper Terminal Logs
			</h2>
			
			<div style="display: flex; align-items: center; gap: 8px; font-size: 0.8rem;">
				<span style="color: var(--text-secondary);">Status:</span>
				<span class="badge" class:badge-gold={isRunning} class:badge-blue={!isRunning}>
					{status}
				</span>
			</div>
		</div>

		<div class="terminal" bind:this={terminalEl}>
			<div class="terminal-header">
				<span class="terminal-dot red"></span>
				<span class="terminal-dot yellow"></span>
				<span class="terminal-dot green"></span>
				<span style="color: var(--text-muted); font-size: 0.75rem; margin-left: 8px;">compubox-scraper-daemon v1.0.0</span>
			</div>

			{#if logs.length === 0}
				<div style="color: var(--text-muted); font-size: 0.8rem; margin-top: 40px; text-align: center;">
					<p>Terminal inactive. Logs will be displayed here once scraper starts.</p>
				</div>
			{:else}
				{#each logs as log}
					<div class="terminal-line">
						<span class="terminal-time">[{log.timestamp}]</span>
						<span class="terminal-msg {log.type}">{log.message}</span>
					</div>
				{/each}
			{/if}
		</div>
	</div>
</div>
