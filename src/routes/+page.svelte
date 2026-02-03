<script lang="ts">
	import { onMount } from 'svelte';
	import type { HistoryEntry } from '$lib/types/ansi';
	import type { Component } from 'svelte';
	import InputArea from '$lib/components/InputArea.svelte';
	import AnsiReference from '$lib/components/AnsiReference.svelte';
	import HistoryPanel from '$lib/components/HistoryPanel.svelte';

	const HISTORY_STORAGE_KEY = 'learn-ansi-history';

	let input_value = $state('');
	let terminal_content = $state('');
	let history = $state<HistoryEntry[]>([]);
	let sidebar_open = $state(true);
	let Terminal = $state<Component<{ content: string }> | null>(null);
	let input_area: ReturnType<typeof InputArea> | undefined = $state();

	function parse_escapes(str: string): string {
		return str
			.replace(/\\x1b/gi, '\x1b')
			.replace(/\\033/g, '\x1b')
			.replace(/\\e/g, '\x1b')
			.replace(/\\n/g, '\n')
			.replace(/\\r/g, '\r')
			.replace(/\\t/g, '\t');
	}

	function handle_submit() {
		terminal_content = parse_escapes(input_value);
	}

	function handle_save() {
		if (!input_value.trim()) return;

		const entry: HistoryEntry = {
			id: crypto.randomUUID(),
			timestamp: Date.now(),
			value: input_value,
			label: input_value.slice(0, 50) + (input_value.length > 50 ? '...' : '')
		};

		history = [entry, ...history];
	}

	function handle_clear() {
		input_value = '';
	}

	function handle_sequence_add(sequence: string) {
		input_area?.insert_at_cursor(sequence);
	}

	function handle_restore(entry: HistoryEntry) {
		input_value = entry.value;
	}

	function handle_delete_history(id: string) {
		history = history.filter((entry) => entry.id !== id);
	}

	function toggle_sidebar() {
		sidebar_open = !sidebar_open;
	}

	onMount(() => {
		// Load history from localStorage
		try {
			const stored = localStorage.getItem(HISTORY_STORAGE_KEY);
			if (stored) {
				history = JSON.parse(stored);
			}
		} catch {
			// Ignore localStorage errors
		}

		// Dynamically import Terminal component
		import('$lib/components/Terminal.svelte').then((mod) => {
			Terminal = mod.default;
		});
	});

	// Persist history to localStorage - this is a legitimate side effect
	$effect(() => {
		const data = JSON.stringify(history);
		try {
			localStorage.setItem(HISTORY_STORAGE_KEY, data);
		} catch {
			// Ignore localStorage errors
		}
	});
</script>

<div class="app-layout">
	<header class="app-header">
		<div class="header-content">
			<div class="title-group">
				<h1 class="app-title">
					<span class="title-text">Learn ANSI</span><span class="cursor">_</span>
				</h1>
				<p class="app-subtitle">Interactive ANSI Escape Code Explorer</p>
			</div>
			<button
				class="sidebar-toggle"
				onclick={toggle_sidebar}
				aria-label={sidebar_open ? 'Close reference panel' : 'Open reference panel'}
				aria-expanded={sidebar_open}
			>
				<span class="toggle-icon" class:open={sidebar_open}>
					<span class="bar"></span>
					<span class="bar"></span>
					<span class="bar"></span>
				</span>
				<span class="toggle-label">{sidebar_open ? 'HIDE' : 'REF'}</span>
			</button>
		</div>
	</header>

	<main class="app-main">
		<div class="terminal-area">
			<div class="terminal-wrapper">
				<div class="terminal-bezel">
					<div class="terminal-screen">
						{#if Terminal}
							<Terminal content={terminal_content} />
						{:else}
							<div class="terminal-loading">
								<span class="loading-text">INITIALIZING...</span>
							</div>
						{/if}
						<div class="vignette"></div>
					</div>
				</div>
			</div>

			<div class="input-section">
				<InputArea
					bind:this={input_area}
					bind:value={input_value}
					onsubmit={handle_submit}
					onsave={handle_save}
					onclear={handle_clear}
				/>
			</div>
		</div>

		<aside class="sidebar" class:open={sidebar_open}>
			<div class="sidebar-inner">
				<div class="reference-section">
					<AnsiReference onsequence_add={handle_sequence_add} />
				</div>
				<div class="history-section">
					<HistoryPanel {history} onrestore={handle_restore} ondelete={handle_delete_history} />
				</div>
			</div>
		</aside>
	</main>
</div>

<style>
	.app-layout {
		display: flex;
		flex-direction: column;
		height: 100vh;
		overflow: hidden;
		background: var(--crt-black);
	}

	/* ===== ENTRANCE ANIMATIONS ===== */
	@keyframes fade-slide-up {
		from {
			opacity: 0;
			transform: translateY(20px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	@keyframes fade-slide-down {
		from {
			opacity: 0;
			transform: translateY(-20px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	/* ===== HEADER ===== */
	.app-header {
		flex-shrink: 0;
		padding: var(--space-4) var(--space-6);
		background: linear-gradient(180deg, var(--crt-elevated) 0%, var(--crt-dark) 100%);
		border-bottom: 1px solid var(--crt-border-bright);
		box-shadow:
			0 2px 20px rgba(0, 0, 0, 0.5),
			inset 0 1px 0 rgba(255, 255, 255, 0.03);
		animation: fade-slide-down 0.5s ease-out;
	}

	.header-content {
		max-width: 1800px;
		margin: 0 auto;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-4);
	}

	.title-group {
		display: flex;
		flex-direction: column;
		gap: var(--space-1);
	}

	.app-title {
		font-family: var(--font-display);
		font-size: var(--text-3xl);
		font-weight: var(--weight-bold);
		margin: 0;
		display: flex;
		align-items: center;
		gap: 2px;
		letter-spacing: 2px;
	}

	.title-text {
		color: var(--phosphor);
		text-shadow:
			0 0 10px var(--phosphor-glow),
			0 0 20px var(--phosphor-glow),
			0 0 40px var(--phosphor-subtle),
			0 0 80px var(--phosphor-subtle);
		animation: pulse-glow 4s ease-in-out infinite;
	}

	.cursor {
		color: var(--phosphor-bright);
		animation: blink 1s step-end infinite;
		text-shadow:
			0 0 10px var(--phosphor-glow),
			0 0 20px var(--phosphor-glow);
	}

	.app-subtitle {
		font-family: var(--font-mono);
		font-size: var(--text-sm);
		color: var(--text-secondary);
		margin: 0;
		letter-spacing: 1px;
		text-transform: uppercase;
	}

	/* ===== SIDEBAR TOGGLE BUTTON ===== */
	.sidebar-toggle {
		display: flex;
		align-items: center;
		gap: var(--space-2);
		padding: var(--space-2) var(--space-3);
		background: var(--crt-surface);
		border: 1px solid var(--crt-border-bright);
		border-radius: var(--radius-md);
		color: var(--phosphor);
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		cursor: pointer;
		transition:
			background var(--transition-fast),
			border-color var(--transition-fast),
			box-shadow var(--transition-fast);
	}

	.sidebar-toggle:hover {
		background: var(--crt-elevated);
		border-color: var(--phosphor-dim);
		box-shadow: 0 0 10px var(--phosphor-subtle);
	}

	.toggle-icon {
		display: flex;
		flex-direction: column;
		gap: 3px;
		width: 16px;
		height: 12px;
		justify-content: center;
	}

	.toggle-icon .bar {
		width: 100%;
		height: 2px;
		background: var(--phosphor);
		transition:
			transform var(--transition-normal),
			opacity var(--transition-normal);
		transform-origin: center;
	}

	.toggle-icon.open .bar:nth-child(1) {
		transform: translateY(5px) rotate(45deg);
	}

	.toggle-icon.open .bar:nth-child(2) {
		opacity: 0;
	}

	.toggle-icon.open .bar:nth-child(3) {
		transform: translateY(-5px) rotate(-45deg);
	}

	.toggle-label {
		letter-spacing: 1px;
	}

	/* ===== MAIN CONTENT ===== */
	.app-main {
		flex: 1;
		display: flex;
		min-height: 0;
		overflow: hidden;
		position: relative;
	}

	.terminal-area {
		flex: 1;
		display: flex;
		flex-direction: column;
		padding: var(--space-6);
		gap: var(--space-4);
		min-height: 0;
		overflow: auto;
	}

	/* ===== TERMINAL WRAPPER ===== */
	.terminal-wrapper {
		flex: 0 0 auto;
		display: flex;
		align-items: center;
		justify-content: center;
		animation: fade-slide-up 0.6s ease-out 0.1s both;
	}

	.terminal-bezel {
		width: 100%;
		max-width: 1000px;
		background: linear-gradient(145deg, #1a1a1a 0%, #0d0d0d 50%, #1a1a1a 100%);
		border-radius: var(--radius-xl);
		padding: var(--space-4);
		box-shadow:
			0 4px 30px rgba(0, 0, 0, 0.8),
			inset 0 1px 0 rgba(255, 255, 255, 0.05),
			inset 0 -1px 0 rgba(0, 0, 0, 0.5);
	}

	.terminal-screen {
		position: relative;
		background: var(--crt-black);
		border-radius: var(--radius-md);
		overflow: hidden;
		height: 400px;
		box-shadow:
			inset 0 0 50px rgba(0, 0, 0, 0.5),
			inset 0 0 10px rgba(51, 255, 51, 0.05);
	}

	.terminal-screen :global(.terminal) {
		height: 100%;
		border: none;
		border-radius: 0;
	}

	/* ===== VIGNETTE EFFECT ===== */
	.vignette {
		position: absolute;
		inset: 0;
		pointer-events: none;
		background: radial-gradient(ellipse at center, transparent 50%, rgba(0, 0, 0, 0.4) 100%);
		border-radius: inherit;
	}

	/* ===== LOADING STATE ===== */
	.terminal-loading {
		display: flex;
		align-items: center;
		justify-content: center;
		height: 400px;
		color: var(--phosphor);
		font-family: var(--font-mono);
		font-size: var(--text-lg);
		letter-spacing: 2px;
	}

	.loading-text {
		animation: blink 1s step-end infinite;
		text-shadow:
			0 0 10px var(--phosphor-glow),
			0 0 20px var(--phosphor-glow);
	}

	/* ===== INPUT SECTION ===== */
	.input-section {
		flex-shrink: 0;
		max-width: 1000px;
		width: 100%;
		margin: 0 auto;
		animation: fade-slide-up 0.6s ease-out 0.2s both;
	}

	/* ===== SIDEBAR ===== */
	.sidebar {
		width: var(--sidebar-width);
		flex-shrink: 0;
		display: flex;
		flex-direction: column;
		background: var(--crt-surface);
		border-left: 1px solid var(--crt-border-bright);
		min-height: 0;
		overflow: hidden;
		transform: translateX(0);
		transition:
			transform var(--transition-slow),
			width var(--transition-slow),
			opacity var(--transition-slow);
	}

	.sidebar:not(.open) {
		width: 0;
		transform: translateX(100%);
		opacity: 0;
		border-left: none;
	}

	.sidebar-inner {
		display: flex;
		flex-direction: column;
		min-height: 0;
		height: 100%;
		width: var(--sidebar-width);
	}

	.reference-section {
		flex: 1;
		min-height: 0;
		overflow: hidden;
	}

	.reference-section :global(.ansi-reference) {
		border-right: none;
	}

	.history-section {
		flex-shrink: 0;
		max-height: 250px;
		padding: var(--space-4);
		border-top: 1px solid var(--crt-border);
		background: var(--crt-elevated);
	}

	.history-section :global(.history-panel) {
		border: none;
		border-radius: 0;
	}

	/* ===== MOBILE LAYOUT ===== */
	@media (max-width: 1024px) {
		.sidebar {
			position: absolute;
			right: 0;
			top: 0;
			bottom: 0;
			z-index: 100;
			box-shadow: -4px 0 30px rgba(0, 0, 0, 0.5);
		}

		.sidebar:not(.open) {
			transform: translateX(100%);
		}
	}

	@media (max-width: 768px) {
		.app-header {
			padding: var(--space-3) var(--space-4);
		}

		.app-title {
			font-size: var(--text-xl);
		}

		.app-subtitle {
			font-size: var(--text-xs);
		}

		.terminal-area {
			padding: var(--space-4);
		}

		.terminal-bezel {
			padding: var(--space-2);
			border-radius: var(--radius-md);
		}

		.terminal-screen {
			height: 300px;
		}

		.terminal-screen :global(.terminal) {
			height: 100%;
		}

		.terminal-loading {
			height: 300px;
		}

		.sidebar {
			width: 100%;
		}

		.sidebar-inner {
			width: 100%;
		}
	}
</style>
