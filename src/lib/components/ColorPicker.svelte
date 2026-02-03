<script lang="ts">
	import type { AnsiCode } from '$lib/types/ansi';
	import { get_256_color } from '$lib/data/ansi_codes';

	interface Props {
		code: AnsiCode;
		onconfirm: (resolved_sequence: string) => void;
		oncancel: () => void;
	}

	let { code, onconfirm, oncancel }: Props = $props();

	// Initialize param values from defaults - code prop is stable for this modal's lifetime
	function get_initial_params(): Record<string, number> {
		return Object.fromEntries(code.params?.map((p) => [p.name, p.default]) ?? []);
	}

	let param_values = $state<Record<string, number>>(get_initial_params());

	// Resolve the sequence with current param values
	let resolved_sequence = $derived.by(() => {
		let result = code.sequence;
		for (const [name, value] of Object.entries(param_values)) {
			result = result.replace(`{${name}}`, String(value));
		}
		return result;
	});

	// Check if this is a 256-color param
	function is_256_color_param(param_name: string): boolean {
		return (
			param_name === 'n' &&
			(code.id.includes('256') ||
				code.sequence.includes('38;5;') ||
				code.sequence.includes('48;5;') ||
				code.sequence.includes('58;5;'))
		);
	}

	// Get RGB preview color from param values
	let preview_color = $derived.by(() => {
		if (code.type === 'rgb') {
			const r = param_values['r'] ?? 0;
			const g = param_values['g'] ?? 0;
			const b = param_values['b'] ?? 0;
			return `rgb(${r}, ${g}, ${b})`;
		}
		if (code.type === 'parameterized' && code.params?.some((p) => is_256_color_param(p.name))) {
			const n = param_values['n'] ?? 0;
			return get_256_color(n);
		}
		return null;
	});

	function handle_backdrop_click(event: MouseEvent) {
		if (event.target === event.currentTarget) {
			oncancel();
		}
	}

	function handle_keydown(event: KeyboardEvent) {
		if (event.key === 'Escape') {
			oncancel();
		}
	}

	function handle_confirm() {
		onconfirm(resolved_sequence);
	}

	function handle_color_select(index: number) {
		param_values['n'] = index;
	}

	function clamp_value(name: string, value: number): number {
		const param = code.params?.find((p) => p.name === name);
		if (!param) return value;
		return Math.max(param.min, Math.min(param.max, value));
	}

	function handle_input_change(name: string, event: Event) {
		const target = event.target as HTMLInputElement;
		const value = parseInt(target.value, 10);
		if (!isNaN(value)) {
			param_values[name] = clamp_value(name, value);
		}
	}
</script>

<div
	class="modal-backdrop"
	role="dialog"
	aria-modal="true"
	tabindex="-1"
	onclick={handle_backdrop_click}
	onkeydown={handle_keydown}
>
	<div class="modal-content">
		<header class="modal-header">
			<h2 class="modal-title">{code.name}</h2>
			<p class="modal-description">{code.description}</p>
		</header>

		<div class="modal-body">
			{#each code.params ?? [] as param (param.name)}
				<div class="param-section">
					<label class="param-label" for="param-{param.name}">
						{param.label}
						<span class="param-range">({param.min}–{param.max})</span>
					</label>
					<input
						type="number"
						id="param-{param.name}"
						class="param-input"
						min={param.min}
						max={param.max}
						value={param_values[param.name]}
						oninput={(e) => handle_input_change(param.name, e)}
					/>

					{#if is_256_color_param(param.name)}
						<div class="color-palette">
							{#each Array(256), i (i)}
								<button
									type="button"
									class="color-cell"
									class:selected={param_values[param.name] === i}
									style:background={get_256_color(i)}
									onclick={() => handle_color_select(i)}
									title="Color {i}"
								>
									<span class="visually-hidden">Color {i}</span>
								</button>
							{/each}
						</div>
					{/if}
				</div>
			{/each}

			<div class="preview-section">
				<span class="preview-label">Preview:</span>
				<code class="preview-sequence">{resolved_sequence}</code>
				{#if preview_color}
					<span class="preview-color-swatch" style:background={preview_color}></span>
				{/if}
			</div>
		</div>

		<footer class="modal-footer">
			<button type="button" class="btn btn-cancel" onclick={oncancel}>Cancel</button>
			<button type="button" class="btn btn-confirm" onclick={handle_confirm}>Add</button>
		</footer>
	</div>
</div>

<style>
	.modal-backdrop {
		position: fixed;
		inset: 0;
		display: flex;
		align-items: center;
		justify-content: center;
		background: rgba(0, 10, 0, 0.85);
		z-index: 1000;
	}

	.modal-content {
		background: var(--crt-surface);
		border: var(--border-width) solid var(--crt-border-bright);
		border-radius: var(--radius-md);
		box-shadow:
			var(--shadow-lg),
			0 0 30px var(--phosphor-subtle),
			0 0 60px rgba(51, 255, 51, 0.05);
		max-width: 480px;
		width: 90%;
		max-height: 90vh;
		overflow-y: auto;
	}

	.modal-header {
		padding: var(--space-5) var(--space-5) var(--space-3);
		border-bottom: var(--border-width) solid var(--crt-border);
	}

	.modal-title {
		font-size: var(--text-lg);
		font-weight: var(--weight-bold);
		font-family: var(--font-mono);
		color: var(--phosphor);
		text-transform: uppercase;
		letter-spacing: 0.1em;
		margin: 0;
		text-shadow: 0 0 8px var(--phosphor-glow);
	}

	.modal-description {
		font-size: var(--text-sm);
		color: var(--text-secondary);
		margin-top: var(--space-1);
	}

	.modal-body {
		padding: var(--space-5);
		display: flex;
		flex-direction: column;
		gap: var(--space-5);
	}

	.param-section {
		display: flex;
		flex-direction: column;
		gap: var(--space-2);
	}

	.param-label {
		font-size: var(--text-sm);
		font-weight: var(--weight-bold);
		font-family: var(--font-mono);
		color: var(--text-primary);
	}

	.param-range {
		color: var(--text-secondary);
		font-weight: var(--weight-normal);
	}

	.param-input {
		width: 100%;
		padding: var(--space-2) var(--space-3);
		border: var(--border-width) solid var(--crt-border);
		border-radius: var(--radius-md);
		background: var(--crt-black);
		color: var(--phosphor);
		font-family: var(--font-mono);
		font-size: var(--text-base);
		caret-color: var(--phosphor);
		transition:
			border-color var(--transition-fast),
			box-shadow var(--transition-fast);
	}

	.param-input:focus {
		outline: none;
		border-color: var(--phosphor);
		box-shadow: 0 0 8px var(--phosphor-glow);
	}

	.color-palette {
		display: grid;
		grid-template-columns: repeat(16, 1fr);
		gap: 2px;
		padding: var(--space-2);
		background: var(--crt-black);
		border-radius: var(--radius-md);
		margin-top: var(--space-2);
	}

	.color-cell {
		aspect-ratio: 1;
		border: none;
		border-radius: 2px;
		cursor: pointer;
		padding: 0;
		transition: transform var(--transition-fast);
	}

	.color-cell:hover {
		transform: scale(1.3);
		z-index: 1;
	}

	.color-cell.selected {
		outline: 2px solid var(--phosphor);
		outline-offset: 1px;
		box-shadow: 0 0 8px var(--phosphor-glow);
		z-index: 2;
	}

	.preview-section {
		display: flex;
		align-items: center;
		gap: var(--space-3);
		padding: var(--space-3);
		background: var(--crt-elevated);
		border-radius: var(--radius-md);
	}

	.preview-label {
		font-size: var(--text-sm);
		font-family: var(--font-mono);
		color: var(--text-secondary);
	}

	.preview-sequence {
		flex: 1;
		font-family: var(--font-mono);
		font-size: var(--text-sm);
		color: var(--cyan);
		word-break: break-all;
	}

	.preview-color-swatch {
		width: 24px;
		height: 24px;
		border-radius: var(--radius-sm);
		border: var(--border-width) solid var(--crt-border);
		flex-shrink: 0;
	}

	.modal-footer {
		display: flex;
		justify-content: flex-end;
		gap: var(--space-3);
		padding: var(--space-4) var(--space-5);
		border-top: var(--border-width) solid var(--crt-border);
	}

	.btn {
		padding: var(--space-2) var(--space-4);
		border-radius: var(--radius-md);
		font-family: var(--font-mono);
		font-size: var(--text-sm);
		font-weight: var(--weight-bold);
		text-transform: uppercase;
		letter-spacing: 0.05em;
		cursor: pointer;
		transition:
			background var(--transition-fast),
			border-color var(--transition-fast),
			box-shadow var(--transition-fast),
			color var(--transition-fast);
	}

	.btn-cancel {
		background: transparent;
		border: var(--border-width) solid var(--crt-border);
		color: var(--text-secondary);
	}

	.btn-cancel:hover {
		border-color: var(--text-secondary);
		color: var(--text-primary);
		box-shadow: 0 0 8px rgba(136, 136, 136, 0.3);
	}

	.btn-confirm {
		background: var(--phosphor);
		border: var(--border-width) solid var(--phosphor);
		color: var(--crt-black);
	}

	.btn-confirm:hover {
		background: var(--phosphor-bright);
		border-color: var(--phosphor-bright);
		box-shadow: 0 0 12px var(--phosphor-glow);
	}

	.btn:focus-visible {
		outline: 2px solid var(--phosphor);
		outline-offset: 2px;
	}
</style>
