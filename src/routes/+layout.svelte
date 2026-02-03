<script lang="ts">
	import favicon from '$lib/assets/favicon.svg';
	import '@fontsource/ibm-plex-mono/400.css';
	import '@fontsource/ibm-plex-mono/700.css';
	import '@fontsource/space-mono/400.css';
	import '@fontsource/space-mono/700.css';
	import '../app.css';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Learn ANSI - Interactive Escape Code Explorer</title>
	<meta
		name="description"
		content="Learn and experiment with ANSI escape codes in a retro CRT-style terminal emulator"
	/>
</svelte:head>

{@render children()}
