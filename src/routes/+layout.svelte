<script lang="ts">
	import 'maplibre-gl/dist/maplibre-gl.css';
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();
</script>

{@render children()}

<style>
	:global(body) {
		margin: 0;
		padding: 0;
		font-family: system-ui, -apple-system, sans-serif;
		height: 100vh;
		overflow: hidden;
	}

	:global(html) {
		height: 100vh;
	}
</style>
