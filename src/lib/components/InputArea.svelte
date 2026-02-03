<script lang="ts">
	interface Props {
		value: string;
		onsubmit: () => void;
		onsave: () => void;
		onclear: () => void;
	}

	let { value = $bindable(), onsubmit, onsave, onclear }: Props = $props();

	let show_copied = $state(false);
	let textarea_el: HTMLTextAreaElement | undefined = $state();

	async function handle_copy() {
		try {
			await navigator.clipboard.writeText(value);
			show_copied = true;
			setTimeout(() => {
				show_copied = false;
			}, 1500);
		} catch {
			// Clipboard API not available
		}
	}

	export function insert_at_cursor(text: string) {
		if (!textarea_el) {
			// Fallback: append to end
			value += text;
			return;
		}

		const start = textarea_el.selectionStart;
		const end = textarea_el.selectionEnd;

		// Insert text at cursor position (or replace selection)
		value = value.slice(0, start) + text + value.slice(end);

		// Move cursor to after inserted text
		const new_cursor_pos = start + text.length;
		// Need to wait for the DOM to update
		requestAnimationFrame(() => {
			textarea_el?.setSelectionRange(new_cursor_pos, new_cursor_pos);
			textarea_el?.focus();
		});
	}
</script>

<div class="input-area">
	<label class="input-label" for="ansi-input">Input (use \x1b for escape)</label>
	<textarea
		id="ansi-input"
		class="input-textarea"
		bind:this={textarea_el}
		bind:value
		placeholder="Enter ANSI escape sequences here..."
		spellcheck="false"
	></textarea>
	<div class="button-row">
		<button class="btn btn-primary" onclick={onsubmit}>Submit</button>
		<button class="btn btn-secondary" onclick={onsave}>Save to History</button>
		<button class="btn btn-secondary" onclick={handle_copy}>
			{#if show_copied}
				<span class="copied-text">Copied!</span>
			{:else}
				Copy
			{/if}
		</button>
		<button class="btn btn-danger" onclick={onclear}>Clear</button>
	</div>
</div>

<style>
	.input-area {
		display: flex;
		flex-direction: column;
		gap: var(--space-3);
		padding: var(--space-4);
		background: var(--crt-surface);
		border: var(--border-width) solid var(--crt-border);
		border-radius: var(--radius-lg);
	}

	.input-label {
		font-family: var(--font-mono);
		font-size: var(--text-sm);
		font-weight: var(--weight-medium);
		color: var(--phosphor);
		text-transform: uppercase;
		letter-spacing: 0.1em;
		text-shadow: 0 0 8px var(--phosphor);
	}

	.input-textarea {
		width: 100%;
		min-height: var(--input-height);
		padding: var(--space-3);
		border: var(--border-width) solid var(--crt-border);
		border-radius: var(--radius-md);
		background: var(--crt-black);
		color: var(--phosphor);
		caret-color: var(--phosphor);
		font-family: var(--font-mono);
		font-size: var(--text-base);
		line-height: var(--leading-relaxed);
		resize: vertical;
		transition:
			border-color var(--transition-fast),
			box-shadow var(--transition-fast);
	}

	.input-textarea::placeholder {
		color: var(--text-muted);
	}

	.input-textarea:hover {
		border-color: var(--phosphor-dim);
	}

	.input-textarea:focus {
		outline: none;
		border-color: var(--phosphor);
		box-shadow:
			0 0 10px var(--phosphor-glow),
			inset 0 0 5px var(--phosphor-glow);
	}

	.button-row {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2);
	}

	.btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		padding: var(--space-2) var(--space-4);
		border: var(--border-width) solid transparent;
		border-radius: var(--radius-md);
		font-family: var(--font-mono);
		font-size: var(--text-sm);
		font-weight: var(--weight-medium);
		text-transform: uppercase;
		letter-spacing: 0.05em;
		cursor: pointer;
		transition:
			background var(--transition-fast),
			border-color var(--transition-fast),
			color var(--transition-fast),
			box-shadow var(--transition-fast);
	}

	.btn-primary {
		background: var(--phosphor);
		color: var(--crt-black);
		border-color: var(--phosphor);
	}

	.btn-primary:hover {
		background: var(--phosphor-bright);
		border-color: var(--phosphor-bright);
		box-shadow:
			0 0 15px var(--phosphor-glow),
			0 0 30px var(--phosphor-glow);
	}

	.btn-primary:focus-visible {
		outline: 2px solid var(--phosphor);
		outline-offset: 2px;
		box-shadow: 0 0 10px var(--phosphor-glow);
	}

	.btn-secondary {
		background: transparent;
		border-color: var(--phosphor);
		color: var(--phosphor);
	}

	.btn-secondary:hover {
		background: var(--phosphor-glow);
		border-color: var(--phosphor-bright);
		color: var(--phosphor-bright);
		box-shadow: 0 0 10px var(--phosphor-glow);
	}

	.btn-secondary:focus-visible {
		outline: 2px solid var(--phosphor);
		outline-offset: 2px;
		box-shadow: 0 0 10px var(--phosphor-glow);
	}

	.btn-danger {
		background: transparent;
		border-color: var(--red);
		color: var(--red);
	}

	.btn-danger:hover {
		background: var(--red);
		color: var(--crt-black);
		box-shadow: 0 0 15px var(--red-glow);
	}

	.btn-danger:focus-visible {
		outline: 2px solid var(--red);
		outline-offset: 2px;
		box-shadow: 0 0 10px var(--red-glow);
	}

	.copied-text {
		color: var(--amber);
	}
</style>
