<script lang="ts">
	import type { AnsiCode } from '$lib/types/ansi';

	interface Props {
		code: AnsiCode;
		color_var: string;
		onadd: (sequence: string) => void;
	}

	let { code, color_var, onadd }: Props = $props();

	// Track param values - initialize with defaults immediately
	let param_values = $state<Record<string, number>>(get_defaults());

	// Get default param values for current code
	function get_defaults(): Record<string, number> {
		const defaults: Record<string, number> = {};
		if (code.params) {
			for (const param of code.params) {
				defaults[param.name] = param.default;
			}
		}
		return defaults;
	}

	// Compute the resolved sequence based on current param values
	let resolved_sequence = $derived.by(() => {
		if (code.type === 'simple' || !code.params) {
			return code.sequence;
		}

		let result = code.sequence;
		for (const param of code.params) {
			const value = param_values[param.name] ?? param.default;
			result = result.replace(`{${param.name}}`, String(value));
		}
		return result;
	});

	function handle_add() {
		onadd(resolved_sequence);
	}

	function update_param(name: string, value: number) {
		param_values[name] = value;
	}

	function format_sequence_display(seq: string): string {
		// Replace escape character with visible representation
		// eslint-disable-next-line no-control-regex
		return seq.replace(/\x1b/g, '\\x1b');
	}
</script>

<article class="command-card" style:--card-color="var({color_var})">
	<header class="card-header">
		<h3 class="command-name">{code.name}</h3>
		{#if code.preview}
			<span class="color-preview" style:background={code.preview}></span>
		{/if}
	</header>

	<p class="command-description">{code.description}</p>

	<div class="example-section">
		<span class="example-label">Example</span>
		<div class="sequence-display">
			<code class="sequence-code">{format_sequence_display(resolved_sequence)}</code>
		</div>
	</div>

	{#if code.type !== 'simple' && code.params && code.params.length > 0}
		<div class="params-section">
			<span class="params-label">Arguments</span>
			<div class="params-grid">
				{#each code.params as param (param.name)}
					<label class="param-field">
						<span class="param-label">{param.label}</span>
						<div class="param-input-wrapper">
							<input
								type="number"
								class="param-input"
								min={param.min}
								max={param.max}
								value={param_values[param.name]}
								oninput={(e) => update_param(param.name, Number(e.currentTarget.value))}
							/>
							<span class="param-range">{param.min}-{param.max}</span>
						</div>
					</label>
				{/each}
			</div>
		</div>
	{/if}

	<button class="add-button" onclick={handle_add}>
		<span class="add-icon">+</span>
		Add to Input
	</button>
</article>

<style>
	.command-card {
		display: flex;
		flex-direction: column;
		gap: var(--space-3);
		padding: var(--space-4);
		background: var(--crt-surface);
		border: var(--border-width) solid var(--crt-border);
		border-radius: var(--radius-md);
		transition:
			border-color var(--transition-fast),
			box-shadow var(--transition-fast);
	}

	.command-card:hover {
		border-color: var(--card-color);
		box-shadow: 0 0 12px color-mix(in srgb, var(--card-color) 30%, transparent);
	}

	.card-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-2);
	}

	.command-name {
		font-family: var(--font-mono);
		font-size: var(--text-lg);
		font-weight: var(--weight-bold);
		color: var(--card-color);
		text-transform: uppercase;
		letter-spacing: 0.05em;
		text-shadow: 0 0 8px var(--card-color);
		margin: 0;
	}

	.color-preview {
		width: 16px;
		height: 16px;
		border-radius: var(--radius-sm);
		border: var(--border-width) solid var(--crt-border-bright);
		flex-shrink: 0;
	}

	.command-description {
		font-family: var(--font-mono);
		font-size: var(--text-sm);
		color: var(--text-secondary);
		line-height: var(--leading-relaxed);
		margin: 0;
	}

	.example-section {
		display: flex;
		flex-direction: column;
		gap: var(--space-1);
	}

	.example-label {
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		font-weight: var(--weight-bold);
		color: var(--text-muted);
		text-transform: uppercase;
		letter-spacing: 0.1em;
	}

	.sequence-display {
		padding: var(--space-2) var(--space-3);
		background: var(--crt-black);
		border: var(--border-width) solid var(--crt-border);
		border-radius: var(--radius-sm);
	}

	.sequence-code {
		font-family: var(--font-mono);
		font-size: var(--text-sm);
		color: var(--phosphor);
		text-shadow: 0 0 6px var(--phosphor-glow);
		word-break: break-all;
	}

	.params-section {
		display: flex;
		flex-direction: column;
		gap: var(--space-2);
	}

	.params-label {
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		font-weight: var(--weight-bold);
		color: var(--text-muted);
		text-transform: uppercase;
		letter-spacing: 0.1em;
	}

	.params-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
		gap: var(--space-2);
	}

	.param-field {
		display: flex;
		flex-direction: column;
		gap: var(--space-1);
	}

	.param-label {
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		color: var(--card-color);
		text-transform: uppercase;
		letter-spacing: 0.05em;
	}

	.param-input-wrapper {
		display: flex;
		align-items: center;
		gap: var(--space-2);
	}

	.param-input {
		flex: 1;
		min-width: 0;
		padding: var(--space-1) var(--space-2);
		border: var(--border-width) solid var(--crt-border);
		border-radius: var(--radius-sm);
		background: var(--crt-black);
		color: var(--phosphor);
		caret-color: var(--phosphor);
		font-family: var(--font-mono);
		font-size: var(--text-sm);
		transition:
			border-color var(--transition-fast),
			box-shadow var(--transition-fast);
	}

	.param-input:hover {
		border-color: var(--phosphor-dim);
	}

	.param-input:focus {
		outline: none;
		border-color: var(--phosphor);
		box-shadow:
			0 0 8px var(--phosphor-glow),
			inset 0 0 4px var(--phosphor-glow);
	}

	/* Remove spinner arrows */
	.param-input::-webkit-outer-spin-button,
	.param-input::-webkit-inner-spin-button {
		-webkit-appearance: none;
		margin: 0;
	}

	.param-input[type='number'] {
		appearance: textfield;
		-moz-appearance: textfield;
	}

	.param-range {
		font-family: var(--font-mono);
		font-size: var(--text-xs);
		color: var(--text-muted);
		white-space: nowrap;
	}

	.add-button {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: var(--space-2);
		padding: var(--space-2) var(--space-4);
		border: var(--border-width) solid var(--card-color);
		border-radius: var(--radius-md);
		background: transparent;
		color: var(--card-color);
		font-family: var(--font-mono);
		font-size: var(--text-sm);
		font-weight: var(--weight-bold);
		text-transform: uppercase;
		letter-spacing: 0.05em;
		cursor: pointer;
		transition:
			background var(--transition-fast),
			color var(--transition-fast),
			box-shadow var(--transition-fast);
	}

	.add-button:hover {
		background: var(--card-color);
		color: var(--crt-black);
		box-shadow:
			0 0 15px color-mix(in srgb, var(--card-color) 50%, transparent),
			0 0 30px color-mix(in srgb, var(--card-color) 30%, transparent);
	}

	.add-button:focus-visible {
		outline: 2px solid var(--card-color);
		outline-offset: 2px;
		box-shadow: 0 0 10px color-mix(in srgb, var(--card-color) 40%, transparent);
	}

	.add-icon {
		font-size: var(--text-lg);
		line-height: 1;
	}
</style>
