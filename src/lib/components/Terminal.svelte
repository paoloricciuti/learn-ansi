<script lang="ts">
	import { Terminal } from '@xterm/xterm';
	import { FitAddon } from '@xterm/addon-fit';
	import '@xterm/xterm/css/xterm.css';

	interface Props {
		content: string;
	}

	let { content }: Props = $props();

	function terminal_attachment(get_content: () => string) {
		let terminal_instance = new Terminal({
			theme: {
				background: '#0a0a0a',
				foreground: '#33ff33',
				cursor: '#33ff33',
				cursorAccent: '#0a0a0a',
				selectionBackground: 'rgba(51, 255, 51, 0.25)',
				black: '#1a1a1a',
				red: '#ff4444',
				green: '#33ff33',
				yellow: '#ffcc00',
				blue: '#4488ff',
				magenta: '#ff44ff',
				cyan: '#44ffff',
				white: '#33ff33',
				brightBlack: '#2a2a2a',
				brightRed: '#ff6666',
				brightGreen: '#66ff66',
				brightYellow: '#ffdd44',
				brightBlue: '#66aaff',
				brightMagenta: '#ff66ff',
				brightCyan: '#66ffff',
				brightWhite: '#ffffff'
			},
			fontFamily: "'IBM Plex Mono', monospace",
			fontSize: 14,
			lineHeight: 1.5,
			cursorBlink: false,
			disableStdin: true,
			convertEol: true
		});
		let fit_addon = new FitAddon();

		terminal_instance.loadAddon(fit_addon);

		return (node: HTMLDivElement) => {
			terminal_instance.open(node);

			// Single fit after layout settles - no resize observer to prevent feedback loops
			setTimeout(() => {
				fit_addon.fit();
			}, 100);

			$effect(() => {
				terminal_instance.clear();
				terminal_instance.reset();
				if (content) {
					terminal_instance.write(get_content());
				}
			});

			return () => {
				terminal_instance?.dispose();
			};
		};
	}
</script>

<div class="terminal-wrapper">
	<header class="terminal-header">
		<span class="status-indicator"></span>
		<span class="terminal-title">OUTPUT</span>
	</header>
	<div class="terminal-container" {@attach terminal_attachment(() => content)}>
		<div class="scanlines"></div>
	</div>
</div>

<style>
	.terminal-wrapper {
		border: 1px solid var(--crt-border);
		border-radius: var(--radius-md);
		overflow: hidden;
		background: var(--crt-black);
		box-shadow: 0 0 20px rgba(51, 255, 51, 0.1);
		display: flex;
		flex-direction: column;
		height: 400px;
	}

	.terminal-header {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.5rem 0.75rem;
		background: linear-gradient(180deg, var(--crt-elevated) 0%, var(--crt-dark) 100%);
		border-bottom: 1px solid var(--crt-border);
	}

	.status-indicator {
		width: 8px;
		height: 8px;
		border-radius: 50%;
		background: var(--phosphor);
		box-shadow: 0 0 6px var(--phosphor-glow);
	}

	.terminal-title {
		font-family: var(--font-mono);
		font-size: 0.75rem;
		font-weight: 500;
		color: var(--phosphor-dim);
		letter-spacing: 0.1em;
		text-transform: uppercase;
	}

	.terminal-container {
		flex: 1;
		min-height: 0;
		padding: 1rem;
		background: var(--crt-black);
		position: relative;
		overflow: hidden;
	}

	.scanlines {
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		pointer-events: none;
		background: repeating-linear-gradient(
			0deg,
			transparent,
			transparent 2px,
			rgba(0, 0, 0, 0.15) 2px,
			rgba(0, 0, 0, 0.15) 4px
		);
		z-index: 10;
	}

	.terminal-container :global(.xterm),
	.terminal-container :global(.xterm-screen) {
		height: 100%;
	}

	.terminal-container :global(.xterm) {
		padding: 0;
	}

	.terminal-container :global(.xterm-viewport) {
		overflow-y: auto;
	}

	.terminal-container :global(.xterm-viewport::-webkit-scrollbar) {
		width: 8px;
	}

	.terminal-container :global(.xterm-viewport::-webkit-scrollbar-track) {
		background: var(--crt-black);
	}

	.terminal-container :global(.xterm-viewport::-webkit-scrollbar-thumb) {
		background: var(--crt-surface);
		border-radius: var(--radius-sm);
	}

	.terminal-container :global(.xterm-viewport::-webkit-scrollbar-thumb:hover) {
		background: var(--crt-border);
	}
</style>
