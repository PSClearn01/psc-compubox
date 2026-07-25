<script lang="ts">
	import './global.css';
	import { page } from '$app/state';
	import { 
		LayoutDashboard, 
		Swords, 
		Users, 
		Terminal, 
		Activity 
	} from '@lucide/svelte';

	// Svelte 5 way to handle children
	let { children } = $props();

	// Function to check if a route is active
	function isActive(path: string) {
		if (path === '/') {
			return page.url.pathname === '/';
		}
		return page.url.pathname.startsWith(path);
	}
</script>

<div class="app-container">
	<aside class="sidebar">
		<div class="logo">
			<div class="logo-icon">
				<Activity size={24} strokeWidth={2.5} />
			</div>
			<span class="logo-text">COMPUBOX DB</span>
		</div>
		
		<nav class="nav-links">
			<a href="/" class:active={isActive('/')}>
				<LayoutDashboard size={20} />
				<span class="nav-label">Dashboard</span>
			</a>
			
			<a href="/fights" class:active={isActive('/fights')}>
				<Swords size={20} />
				<span class="nav-label">Fights</span>
			</a>
			
			<a href="/fighters" class:active={isActive('/fighters')}>
				<Users size={20} />
				<span class="nav-label">Fighters</span>
			</a>
			
			<a href="/scraper" class:active={isActive('/scraper')}>
				<Terminal size={20} />
				<span class="nav-label">Scraper Portal</span>
			</a>
		</nav>
	</aside>

	<main class="main-content">
		{@render children()}
	</main>
</div>
