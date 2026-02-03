<script lang="ts">
	import type { HistoryEntry } from '$lib/types/ansi';

	interface Props {
		history: HistoryEntry[];
		onrestore: (entry: HistoryEntry) => void;
		ondelete: (id: string) => void;
	}

	let { history, onrestore, ondelete }: Props = $props();

	function format_relative_time(timestamp: number): string {
		const now = Date.now();
		const diff_ms = now - timestamp;
		const diff_seconds = Math.floor(diff_ms / 1000);
		const diff_minutes = Math.floor(diff_seconds / 60);
		const diff_hours = Math.floor(diff_minutes / 60);
		const diff_days = Math.floor(diff_hours / 24);

		if (diff_seconds < 60) {
			return 'just now';
		} else if (diff_minutes < 60) {
			return `${diff_minutes} min ago`;
		} else if (diff_hours < 24) {
			return `${diff_hours} hour${diff_hours === 1 ? '' : 's'} ago`;
		} else {
			return `${diff_days} day${diff_days === 1 ? '' : 's'} ago`;
		}
	}

	function handle_restore(entry: HistoryEntry) {
		onrestore(entry);
	}

	function handle_delete(event: MouseEvent, id: string) {
		event.stopPropagation();
		ondelete(id);
	}
</script>

<aside class="history-panel">
	<header class="panel-header">
		<h2 class="panel-title">History</h2>
	</header>

	<div class="panel-content">
		{#if history.length === 0}
			<p class="empty-message">No saved entries yet</p>
		{:else}
			<ul class="history-list">
				{#each history as entry (entry.id)}
					<li class="history-item">
						<button class="history-entry" onclick={() => handle_restore(entry)} type="button">
							<span class="entry-label">{entry.label}</span>
							<span class="entry-time">{format_relative_time(entry.timestamp)}</span>
						</button>
						<button
							class="delete-button"
							onclick={(e) => handle_delete(e, entry.id)}
							type="button"
							aria-label="Delete entry"
						>
							×
						</button>
					</li>
				{/each}
			</ul>
		{/if}
	</div>
</aside>

<style>
	.history-panel {
		display: flex;
		flex-direction: column;
		height: 100%;
		background: var(--crt-surface);
		border: var(--border-width) solid var(--crt-border);
		border-radius: var(--radius-sm);
		overflow: hidden;
	}

	.panel-header {
		padding: var(--space-3) var(--space-4);
		border-bottom: var(--border-width) solid var(--crt-border);
		background: var(--crt-elevated);
	}

	.panel-title {
		font-size: var(--text-base);
		font-weight: var(--weight-semibold);
		font-family: var(--font-mono);
		color: var(--amber);
		text-transform: uppercase;
		letter-spacing: 0.1em;
		text-shadow: 0 0 8px var(--amber);
		margin: 0;
	}

	.panel-content {
		flex: 1;
		overflow-y: auto;
		padding: var(--space-2);
	}

	.empty-message {
		color: var(--text-muted);
		font-size: var(--text-sm);
		font-family: var(--font-mono);
		text-align: center;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		padding: var(--space-6) var(--space-4);
	}

	.history-list {
		list-style: none;
		display: flex;
		flex-direction: column;
		gap: var(--space-1);
	}

	.history-item {
		display: flex;
		align-items: center;
		gap: var(--space-1);
		border-radius: 0;
		background: transparent;
		transition: background var(--transition-fast);
	}

	.history-item:hover {
		background: var(--crt-elevated);
	}

	.history-entry {
		display: flex;
		align-items: center;
		gap: var(--space-2);
		flex: 1;
		min-width: 0;
		padding: var(--space-2) var(--space-3);
		border: none;
		border-radius: 0;
		background: transparent;
		color: var(--text-primary);
		font-family: var(--font-mono);
		font-size: var(--text-sm);
		cursor: pointer;
		text-align: left;
	}

	.history-entry:focus-visible {
		outline: 2px solid var(--phosphor);
		outline-offset: -2px;
	}

	.entry-label {
		flex: 1;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
		font-family: var(--font-mono);
		color: var(--phosphor);
		text-shadow: 0 0 6px var(--phosphor);
	}

	.entry-time {
		color: var(--text-muted);
		font-size: var(--text-xs);
		white-space: nowrap;
	}

	.delete-button {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 20px;
		height: 20px;
		margin-right: var(--space-2);
		border: none;
		border-radius: 0;
		background: transparent;
		color: var(--red);
		font-size: var(--text-lg);
		line-height: 1;
		cursor: pointer;
		opacity: 0;
		transition:
			opacity var(--transition-fast),
			background var(--transition-fast),
			box-shadow var(--transition-fast);
	}

	.history-item:hover .delete-button {
		opacity: 1;
	}

	.delete-button:hover {
		background: var(--red);
		color: var(--crt-black);
		box-shadow: 0 0 8px var(--red-glow);
	}

	.delete-button:focus-visible {
		opacity: 1;
		outline: 2px solid var(--phosphor);
		outline-offset: 2px;
	}
</style>
