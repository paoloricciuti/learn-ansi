<script lang="ts">
	import type { AnsiCode } from '$lib/types/ansi';
	import { ANSI_CATEGORIES } from '$lib/data/ansi_codes';
	import ColorPicker from './ColorPicker.svelte';
	import AnsiCommandCard from './AnsiCommandCard.svelte';

	interface Props {
		onsequence_add: (sequence: string) => void;
	}

	let { onsequence_add }: Props = $props();

	// Search state
	let search_query = $state('');

	// Modal state: which code is currently being edited, or null
	let editing_code = $state<AnsiCode | null>(null);

	// Flatten all codes with their category info
	let all_codes = $derived.by(() => {
		const results: Array<{ code: AnsiCode; category_name: string; color_var: string }> = [];

		for (const category of ANSI_CATEGORIES) {
			for (const code of category.codes) {
				results.push({
					code,
					category_name: category.name,
					color_var: category.color_var
				});
			}
		}

		return results;
	});

	// Filter codes based on search query
	let filtered_codes = $derived.by(() => {
		if (!search_query.trim()) {
			return all_codes;
		}

		const query = search_query.toLowerCase().trim();

		return all_codes.filter(({ code, category_name }) => {
			const name_match = code.name.toLowerCase().includes(query);
			const desc_match = code.description.toLowerCase().includes(query);
			const category_match = category_name.toLowerCase().includes(query);
			const sequence_match = code.sequence.toLowerCase().includes(query);

			return name_match || desc_match || category_match || sequence_match;
		});
	});

	function handle_picker_confirm(resolved_sequence: string) {
		onsequence_add(resolved_sequence);
		editing_code = null;
	}

	function handle_picker_cancel() {
		editing_code = null;
	}
</script>

<aside class="ansi-reference">
	<header class="reference-header">
		<h2 class="reference-title">ANSI Reference</h2>
		<div class="search-container">
			<input
				type="text"
				class="search-input"
				placeholder="Search commands..."
				bind:value={search_query}
			/>
			{#if search_query}
				<button class="search-clear" onclick={() => (search_query = '')} aria-label="Clear search">
					×
				</button>
			{/if}
		</div>
		<div class="results-count">
			{filtered_codes.length} command{filtered_codes.length !== 1 ? 's' : ''}
			{#if search_query.trim()}
				<span class="results-filter">matching "{search_query}"</span>
			{/if}
		</div>
	</header>

	<div class="reference-content">
		{#if filtered_codes.length > 0}
			<div class="cards-grid">
				{#each filtered_codes as { code, color_var } (code.id)}
					<AnsiCommandCard {code} {color_var} onadd={onsequence_add} />
				{/each}
			</div>
		{:else}
			<div class="no-results">
				<span class="no-results-icon">⌀</span>
				<p class="no-results-text">No commands found for "{search_query}"</p>
			</div>
		{/if}
	</div>
</aside>

{#if editing_code}
	<ColorPicker
		code={editing_code}
		onconfirm={handle_picker_confirm}
		oncancel={handle_picker_cancel}
	/>
{/if}

<style>
	.ansi-reference {
		display: flex;
		flex-direction: column;
		height: 100%;
		overflow: hidden;
		background: var(--crt-dark);
	}

	.reference-header {
		flex-shrink: 0;
		padding: var(--space-4) var(--space-5);
		background: linear-gradient(180deg, var(--crt-elevated) 0%, var(--crt-dark) 100%);
		border-bottom: 1px solid var(--crt-border);
		box-shadow: 0 1px 4px rgba(var(--phosphor-rgb, 0, 255, 136), 0.1);
		display: flex;
		flex-direction: column;
		gap: var(--space-3);
	}

	.reference-title {
		font-family: var(--font-mono);
		font-size: var(--text-lg);
		font-weight: var(--weight-semibold);
		color: var(--phosphor);
		text-transform: uppercase;
		letter-spacing: 0.1em;
		text-shadow: 0 0 8px var(--phosphor-glow);
		margin: 0;
	}

	.search-container {
		position: relative;
		display: flex;
		align-items: center;
	}

	.search-input {
		width: 100%;
		padding: var(--space-2) var(--space-3);
		padding-right: var(--space-8);
		border: var(--border-width) solid var(--crt-border);
		border-radius: var(--radius-md);
		background: var(--crt-black);
		color: var(--phosphor);
		caret-color: var(--phosphor);
		font-family: var(--font-mono);
		font-size: var(--text-sm);
		transition:
			border-color var(--transition-fast),
			box-shadow var(--transition-fast);
	}

	.search-input::placeholder {
		color: var(--text-muted);
	}

	.search-input:hover {
		border-color: var(--phosphor-dim);
	}

	.search-input:focus {
		outline: none;
		border-color: var(--phosphor);
		box-shadow:
			0 0 12px var(--phosphor-glow),
			inset 0 0 6px var(--phosphor-glow);
	}

	.search-clear {
		position: absolute;
		right: var(--space-2);
		display: flex;
		align-items: center;
		justify-content: center;
		width: 24px;
		height: 24px;
		padding: 0;
		border: none;
		border-radius: var(--radius-sm);
		background: transparent;
		color: var(--text-muted);
		font-size: var(--text-lg);
		cursor: pointer;
		transition:
			color var(--transition-fast),
			background var(--transition-fast);
	}

	.search-clear:hover {
		color: var(--phosphor);
		background: var(--crt-surface);
	}

	.search-clear:focus-visible {
		outline: 2px solid var(--phosphor);
		outline-offset: 1px;
	}

	.results-count {
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		color: var(--text-secondary);
		text-transform: uppercase;
		letter-spacing: 0.05em;
	}

	.results-filter {
		color: var(--phosphor-dim);
	}

	.reference-content {
		flex: 1;
		min-height: 0;
		overflow-y: auto;
		padding: var(--space-4);
		background: var(--crt-dark);
	}

	.cards-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: var(--space-4);
	}

	.no-results {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: var(--space-3);
		padding: var(--space-8);
		text-align: center;
	}

	.no-results-icon {
		font-size: var(--text-4xl);
		color: var(--text-muted);
		opacity: 0.5;
	}

	.no-results-text {
		font-family: var(--font-mono);
		font-size: var(--text-sm);
		color: var(--text-muted);
		margin: 0;
	}
</style>
