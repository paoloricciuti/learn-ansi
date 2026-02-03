import type { AnsiCategory } from '$lib/types/ansi';

export const ANSI_CATEGORIES: AnsiCategory[] = [
	// ===== TEXT STYLES =====
	{
		id: 'text_styles',
		name: 'Text Styles',
		icon: '✦',
		color_var: '--cat-style',
		codes: [
			{
				id: 'reset',
				name: 'Reset All',
				description: 'Reset all attributes to default',
				type: 'simple',
				sequence: '\\x1b[0m'
			},
			{
				id: 'bold',
				name: 'Bold',
				description: 'Bold or increased intensity',
				type: 'simple',
				sequence: '\\x1b[1m'
			},
			{
				id: 'dim',
				name: 'Dim',
				description: 'Faint or decreased intensity',
				type: 'simple',
				sequence: '\\x1b[2m'
			},
			{
				id: 'italic',
				name: 'Italic',
				description: 'Italic text (not widely supported)',
				type: 'simple',
				sequence: '\\x1b[3m'
			},
			{
				id: 'underline',
				name: 'Underline',
				description: 'Underlined text',
				type: 'simple',
				sequence: '\\x1b[4m'
			},
			{
				id: 'slow_blink',
				name: 'Slow Blink',
				description: 'Blink less than 150/min',
				type: 'simple',
				sequence: '\\x1b[5m'
			},
			{
				id: 'rapid_blink',
				name: 'Rapid Blink',
				description: 'Blink 150+/min (rarely supported)',
				type: 'simple',
				sequence: '\\x1b[6m'
			},
			{
				id: 'inverse',
				name: 'Inverse',
				description: 'Swap foreground and background',
				type: 'simple',
				sequence: '\\x1b[7m'
			},
			{
				id: 'hidden',
				name: 'Hidden',
				description: 'Conceal text (invisible)',
				type: 'simple',
				sequence: '\\x1b[8m'
			},
			{
				id: 'strikethrough',
				name: 'Strikethrough',
				description: 'Crossed-out text',
				type: 'simple',
				sequence: '\\x1b[9m'
			},
			{
				id: 'primary_font',
				name: 'Primary Font',
				description: 'Select primary font',
				type: 'simple',
				sequence: '\\x1b[10m'
			},
			{
				id: 'alt_font_1',
				name: 'Alt Font 1',
				description: 'Select alternative font 1',
				type: 'simple',
				sequence: '\\x1b[11m'
			},
			{
				id: 'alt_font_2',
				name: 'Alt Font 2',
				description: 'Select alternative font 2',
				type: 'simple',
				sequence: '\\x1b[12m'
			},
			{
				id: 'alt_font_3',
				name: 'Alt Font 3',
				description: 'Select alternative font 3',
				type: 'simple',
				sequence: '\\x1b[13m'
			},
			{
				id: 'alt_font_4',
				name: 'Alt Font 4',
				description: 'Select alternative font 4',
				type: 'simple',
				sequence: '\\x1b[14m'
			},
			{
				id: 'alt_font_5',
				name: 'Alt Font 5',
				description: 'Select alternative font 5',
				type: 'simple',
				sequence: '\\x1b[15m'
			},
			{
				id: 'alt_font_6',
				name: 'Alt Font 6',
				description: 'Select alternative font 6',
				type: 'simple',
				sequence: '\\x1b[16m'
			},
			{
				id: 'alt_font_7',
				name: 'Alt Font 7',
				description: 'Select alternative font 7',
				type: 'simple',
				sequence: '\\x1b[17m'
			},
			{
				id: 'alt_font_8',
				name: 'Alt Font 8',
				description: 'Select alternative font 8',
				type: 'simple',
				sequence: '\\x1b[18m'
			},
			{
				id: 'alt_font_9',
				name: 'Alt Font 9',
				description: 'Select alternative font 9',
				type: 'simple',
				sequence: '\\x1b[19m'
			},
			{
				id: 'fraktur',
				name: 'Fraktur',
				description: 'Gothic/Fraktur font (rarely supported)',
				type: 'simple',
				sequence: '\\x1b[20m'
			},
			{
				id: 'double_underline',
				name: 'Double Underline',
				description: 'Doubly underlined (or bold off)',
				type: 'simple',
				sequence: '\\x1b[21m'
			},
			{
				id: 'normal_intensity',
				name: 'Normal Intensity',
				description: 'Neither bold nor dim',
				type: 'simple',
				sequence: '\\x1b[22m'
			},
			{
				id: 'not_italic',
				name: 'Not Italic',
				description: 'Disable italic and fraktur',
				type: 'simple',
				sequence: '\\x1b[23m'
			},
			{
				id: 'not_underlined',
				name: 'Not Underlined',
				description: 'Disable underline',
				type: 'simple',
				sequence: '\\x1b[24m'
			},
			{
				id: 'not_blinking',
				name: 'Not Blinking',
				description: 'Disable blink',
				type: 'simple',
				sequence: '\\x1b[25m'
			},
			{
				id: 'proportional_spacing',
				name: 'Proportional Spacing',
				description: 'Enable proportional spacing',
				type: 'simple',
				sequence: '\\x1b[26m'
			},
			{
				id: 'not_reversed',
				name: 'Not Reversed',
				description: 'Disable inverse/reverse',
				type: 'simple',
				sequence: '\\x1b[27m'
			},
			{
				id: 'reveal',
				name: 'Reveal',
				description: 'Disable conceal (show hidden text)',
				type: 'simple',
				sequence: '\\x1b[28m'
			},
			{
				id: 'not_crossed_out',
				name: 'Not Crossed Out',
				description: 'Disable strikethrough',
				type: 'simple',
				sequence: '\\x1b[29m'
			},
			{
				id: 'disable_proportional',
				name: 'Disable Proportional',
				description: 'Disable proportional spacing',
				type: 'simple',
				sequence: '\\x1b[50m'
			},
			{
				id: 'framed',
				name: 'Framed',
				description: 'Draw frame around text',
				type: 'simple',
				sequence: '\\x1b[51m'
			},
			{
				id: 'encircled',
				name: 'Encircled',
				description: 'Draw circle around text',
				type: 'simple',
				sequence: '\\x1b[52m'
			},
			{
				id: 'overlined',
				name: 'Overlined',
				description: 'Line above text',
				type: 'simple',
				sequence: '\\x1b[53m'
			},
			{
				id: 'not_framed',
				name: 'Not Framed/Encircled',
				description: 'Disable frame and circle',
				type: 'simple',
				sequence: '\\x1b[54m'
			},
			{
				id: 'not_overlined',
				name: 'Not Overlined',
				description: 'Disable overline',
				type: 'simple',
				sequence: '\\x1b[55m'
			},
			{
				id: 'ideogram_underline',
				name: 'Ideogram Underline',
				description: 'Ideogram underline or right side line',
				type: 'simple',
				sequence: '\\x1b[60m'
			},
			{
				id: 'ideogram_double_underline',
				name: 'Ideogram Double Underline',
				description: 'Ideogram double underline',
				type: 'simple',
				sequence: '\\x1b[61m'
			},
			{
				id: 'ideogram_overline',
				name: 'Ideogram Overline',
				description: 'Ideogram overline or left side line',
				type: 'simple',
				sequence: '\\x1b[62m'
			},
			{
				id: 'ideogram_double_overline',
				name: 'Ideogram Double Overline',
				description: 'Ideogram double overline',
				type: 'simple',
				sequence: '\\x1b[63m'
			},
			{
				id: 'ideogram_stress',
				name: 'Ideogram Stress',
				description: 'Ideogram stress marking',
				type: 'simple',
				sequence: '\\x1b[64m'
			},
			{
				id: 'ideogram_off',
				name: 'Ideogram Off',
				description: 'Disable all ideogram attributes',
				type: 'simple',
				sequence: '\\x1b[65m'
			},
			{
				id: 'superscript',
				name: 'Superscript',
				description: 'Superscript text',
				type: 'simple',
				sequence: '\\x1b[73m'
			},
			{
				id: 'subscript',
				name: 'Subscript',
				description: 'Subscript text',
				type: 'simple',
				sequence: '\\x1b[74m'
			},
			{
				id: 'not_super_sub',
				name: 'Not Super/Subscript',
				description: 'Disable super/subscript',
				type: 'simple',
				sequence: '\\x1b[75m'
			}
		]
	},

	// ===== UNDERLINE STYLE =====
	{
		id: 'underline_style',
		name: 'Underline Style',
		icon: '﹏',
		color_var: '--cat-style',
		codes: [
			{
				id: 'underline_single',
				name: 'Single Underline',
				description: 'Single underline style',
				type: 'simple',
				sequence: '\\x1b[4:1m'
			},
			{
				id: 'underline_double',
				name: 'Double Underline',
				description: 'Double underline style',
				type: 'simple',
				sequence: '\\x1b[4:2m'
			},
			{
				id: 'underline_curly',
				name: 'Curly Underline',
				description: 'Curly/wavy underline style',
				type: 'simple',
				sequence: '\\x1b[4:3m'
			},
			{
				id: 'underline_dotted',
				name: 'Dotted Underline',
				description: 'Dotted underline style',
				type: 'simple',
				sequence: '\\x1b[4:4m'
			},
			{
				id: 'underline_dashed',
				name: 'Dashed Underline',
				description: 'Dashed underline style',
				type: 'simple',
				sequence: '\\x1b[4:5m'
			},
			{
				id: 'underline_off',
				name: 'Underline Off',
				description: 'Disable underline',
				type: 'simple',
				sequence: '\\x1b[4:0m'
			}
		]
	},

	// ===== BASIC FOREGROUND COLORS =====
	{
		id: 'fg_basic',
		name: 'Foreground (Basic 8)',
		icon: '◐',
		color_var: '--cat-color-fg',
		codes: [
			{
				id: 'fg_black',
				name: 'Black',
				description: 'Black foreground (30)',
				type: 'simple',
				sequence: '\\x1b[30m',
				preview: '#000000'
			},
			{
				id: 'fg_red',
				name: 'Red',
				description: 'Red foreground (31)',
				type: 'simple',
				sequence: '\\x1b[31m',
				preview: '#cc0000'
			},
			{
				id: 'fg_green',
				name: 'Green',
				description: 'Green foreground (32)',
				type: 'simple',
				sequence: '\\x1b[32m',
				preview: '#00cc00'
			},
			{
				id: 'fg_yellow',
				name: 'Yellow',
				description: 'Yellow foreground (33)',
				type: 'simple',
				sequence: '\\x1b[33m',
				preview: '#cccc00'
			},
			{
				id: 'fg_blue',
				name: 'Blue',
				description: 'Blue foreground (34)',
				type: 'simple',
				sequence: '\\x1b[34m',
				preview: '#0000cc'
			},
			{
				id: 'fg_magenta',
				name: 'Magenta',
				description: 'Magenta foreground (35)',
				type: 'simple',
				sequence: '\\x1b[35m',
				preview: '#cc00cc'
			},
			{
				id: 'fg_cyan',
				name: 'Cyan',
				description: 'Cyan foreground (36)',
				type: 'simple',
				sequence: '\\x1b[36m',
				preview: '#00cccc'
			},
			{
				id: 'fg_white',
				name: 'White',
				description: 'White foreground (37)',
				type: 'simple',
				sequence: '\\x1b[37m',
				preview: '#cccccc'
			},
			{
				id: 'fg_default',
				name: 'Default',
				description: 'Default foreground color (39)',
				type: 'simple',
				sequence: '\\x1b[39m'
			}
		]
	},

	// ===== BRIGHT FOREGROUND COLORS =====
	{
		id: 'fg_bright',
		name: 'Foreground (Bright 8)',
		icon: '◑',
		color_var: '--cat-color-fg',
		codes: [
			{
				id: 'fg_bright_black',
				name: 'Bright Black',
				description: 'Bright black/gray foreground (90)',
				type: 'simple',
				sequence: '\\x1b[90m',
				preview: '#666666'
			},
			{
				id: 'fg_bright_red',
				name: 'Bright Red',
				description: 'Bright red foreground (91)',
				type: 'simple',
				sequence: '\\x1b[91m',
				preview: '#ff0000'
			},
			{
				id: 'fg_bright_green',
				name: 'Bright Green',
				description: 'Bright green foreground (92)',
				type: 'simple',
				sequence: '\\x1b[92m',
				preview: '#00ff00'
			},
			{
				id: 'fg_bright_yellow',
				name: 'Bright Yellow',
				description: 'Bright yellow foreground (93)',
				type: 'simple',
				sequence: '\\x1b[93m',
				preview: '#ffff00'
			},
			{
				id: 'fg_bright_blue',
				name: 'Bright Blue',
				description: 'Bright blue foreground (94)',
				type: 'simple',
				sequence: '\\x1b[94m',
				preview: '#0000ff'
			},
			{
				id: 'fg_bright_magenta',
				name: 'Bright Magenta',
				description: 'Bright magenta foreground (95)',
				type: 'simple',
				sequence: '\\x1b[95m',
				preview: '#ff00ff'
			},
			{
				id: 'fg_bright_cyan',
				name: 'Bright Cyan',
				description: 'Bright cyan foreground (96)',
				type: 'simple',
				sequence: '\\x1b[96m',
				preview: '#00ffff'
			},
			{
				id: 'fg_bright_white',
				name: 'Bright White',
				description: 'Bright white foreground (97)',
				type: 'simple',
				sequence: '\\x1b[97m',
				preview: '#ffffff'
			}
		]
	},

	// ===== BASIC BACKGROUND COLORS =====
	{
		id: 'bg_basic',
		name: 'Background (Basic 8)',
		icon: '■',
		color_var: '--cat-color-bg',
		codes: [
			{
				id: 'bg_black',
				name: 'Black',
				description: 'Black background (40)',
				type: 'simple',
				sequence: '\\x1b[40m',
				preview: '#000000'
			},
			{
				id: 'bg_red',
				name: 'Red',
				description: 'Red background (41)',
				type: 'simple',
				sequence: '\\x1b[41m',
				preview: '#cc0000'
			},
			{
				id: 'bg_green',
				name: 'Green',
				description: 'Green background (42)',
				type: 'simple',
				sequence: '\\x1b[42m',
				preview: '#00cc00'
			},
			{
				id: 'bg_yellow',
				name: 'Yellow',
				description: 'Yellow background (43)',
				type: 'simple',
				sequence: '\\x1b[43m',
				preview: '#cccc00'
			},
			{
				id: 'bg_blue',
				name: 'Blue',
				description: 'Blue background (44)',
				type: 'simple',
				sequence: '\\x1b[44m',
				preview: '#0000cc'
			},
			{
				id: 'bg_magenta',
				name: 'Magenta',
				description: 'Magenta background (45)',
				type: 'simple',
				sequence: '\\x1b[45m',
				preview: '#cc00cc'
			},
			{
				id: 'bg_cyan',
				name: 'Cyan',
				description: 'Cyan background (46)',
				type: 'simple',
				sequence: '\\x1b[46m',
				preview: '#00cccc'
			},
			{
				id: 'bg_white',
				name: 'White',
				description: 'White background (47)',
				type: 'simple',
				sequence: '\\x1b[47m',
				preview: '#cccccc'
			},
			{
				id: 'bg_default',
				name: 'Default',
				description: 'Default background color (49)',
				type: 'simple',
				sequence: '\\x1b[49m'
			}
		]
	},

	// ===== BRIGHT BACKGROUND COLORS =====
	{
		id: 'bg_bright',
		name: 'Background (Bright 8)',
		icon: '□',
		color_var: '--cat-color-bg',
		codes: [
			{
				id: 'bg_bright_black',
				name: 'Bright Black',
				description: 'Bright black/gray background (100)',
				type: 'simple',
				sequence: '\\x1b[100m',
				preview: '#666666'
			},
			{
				id: 'bg_bright_red',
				name: 'Bright Red',
				description: 'Bright red background (101)',
				type: 'simple',
				sequence: '\\x1b[101m',
				preview: '#ff0000'
			},
			{
				id: 'bg_bright_green',
				name: 'Bright Green',
				description: 'Bright green background (102)',
				type: 'simple',
				sequence: '\\x1b[102m',
				preview: '#00ff00'
			},
			{
				id: 'bg_bright_yellow',
				name: 'Bright Yellow',
				description: 'Bright yellow background (103)',
				type: 'simple',
				sequence: '\\x1b[103m',
				preview: '#ffff00'
			},
			{
				id: 'bg_bright_blue',
				name: 'Bright Blue',
				description: 'Bright blue background (104)',
				type: 'simple',
				sequence: '\\x1b[104m',
				preview: '#0000ff'
			},
			{
				id: 'bg_bright_magenta',
				name: 'Bright Magenta',
				description: 'Bright magenta background (105)',
				type: 'simple',
				sequence: '\\x1b[105m',
				preview: '#ff00ff'
			},
			{
				id: 'bg_bright_cyan',
				name: 'Bright Cyan',
				description: 'Bright cyan background (106)',
				type: 'simple',
				sequence: '\\x1b[106m',
				preview: '#00ffff'
			},
			{
				id: 'bg_bright_white',
				name: 'Bright White',
				description: 'Bright white background (107)',
				type: 'simple',
				sequence: '\\x1b[107m',
				preview: '#ffffff'
			}
		]
	},

	// ===== 256-COLOR MODE =====
	{
		id: 'color_256',
		name: '256-Color Mode',
		icon: '◈',
		color_var: '--cat-color-256',
		codes: [
			{
				id: 'fg_256',
				name: 'Foreground 256',
				description: 'Set foreground to 256-color palette (38;5;n)',
				type: 'parameterized',
				sequence: '\\x1b[38;5;{n}m',
				params: [{ name: 'n', label: 'Color Index', min: 0, max: 255, default: 196 }]
			},
			{
				id: 'bg_256',
				name: 'Background 256',
				description: 'Set background to 256-color palette (48;5;n)',
				type: 'parameterized',
				sequence: '\\x1b[48;5;{n}m',
				params: [{ name: 'n', label: 'Color Index', min: 0, max: 255, default: 21 }]
			},
			{
				id: 'underline_256',
				name: 'Underline 256',
				description: 'Set underline color to 256-color palette (58;5;n)',
				type: 'parameterized',
				sequence: '\\x1b[58;5;{n}m',
				params: [{ name: 'n', label: 'Color Index', min: 0, max: 255, default: 196 }]
			},
			{
				id: 'underline_color_default',
				name: 'Underline Default',
				description: 'Reset underline color to default (59)',
				type: 'simple',
				sequence: '\\x1b[59m'
			}
		]
	},

	// ===== RGB/TRUE COLOR MODE =====
	{
		id: 'color_rgb',
		name: 'RGB True Color',
		icon: '▣',
		color_var: '--cat-color-rgb',
		codes: [
			{
				id: 'fg_rgb',
				name: 'Foreground RGB',
				description: 'Set foreground to RGB color (38;2;r;g;b)',
				type: 'rgb',
				sequence: '\\x1b[38;2;{r};{g};{b}m',
				params: [
					{ name: 'r', label: 'Red', min: 0, max: 255, default: 255 },
					{ name: 'g', label: 'Green', min: 0, max: 255, default: 100 },
					{ name: 'b', label: 'Blue', min: 0, max: 255, default: 50 }
				]
			},
			{
				id: 'bg_rgb',
				name: 'Background RGB',
				description: 'Set background to RGB color (48;2;r;g;b)',
				type: 'rgb',
				sequence: '\\x1b[48;2;{r};{g};{b}m',
				params: [
					{ name: 'r', label: 'Red', min: 0, max: 255, default: 30 },
					{ name: 'g', label: 'Green', min: 0, max: 255, default: 30 },
					{ name: 'b', label: 'Blue', min: 0, max: 255, default: 80 }
				]
			},
			{
				id: 'underline_rgb',
				name: 'Underline RGB',
				description: 'Set underline color to RGB (58;2;r;g;b)',
				type: 'rgb',
				sequence: '\\x1b[58;2;{r};{g};{b}m',
				params: [
					{ name: 'r', label: 'Red', min: 0, max: 255, default: 255 },
					{ name: 'g', label: 'Green', min: 0, max: 255, default: 0 },
					{ name: 'b', label: 'Blue', min: 0, max: 255, default: 0 }
				]
			}
		]
	},

	// ===== CURSOR MOVEMENT =====
	{
		id: 'cursor_movement',
		name: 'Cursor Movement',
		icon: '↕',
		color_var: '--cat-cursor',
		codes: [
			{
				id: 'cursor_up',
				name: 'Cursor Up',
				description: 'Move cursor up n lines (CUU)',
				type: 'parameterized',
				sequence: '\\x1b[{n}A',
				params: [{ name: 'n', label: 'Lines', min: 1, max: 999, default: 1 }]
			},
			{
				id: 'cursor_down',
				name: 'Cursor Down',
				description: 'Move cursor down n lines (CUD)',
				type: 'parameterized',
				sequence: '\\x1b[{n}B',
				params: [{ name: 'n', label: 'Lines', min: 1, max: 999, default: 1 }]
			},
			{
				id: 'cursor_forward',
				name: 'Cursor Forward',
				description: 'Move cursor forward n columns (CUF)',
				type: 'parameterized',
				sequence: '\\x1b[{n}C',
				params: [{ name: 'n', label: 'Columns', min: 1, max: 999, default: 1 }]
			},
			{
				id: 'cursor_back',
				name: 'Cursor Back',
				description: 'Move cursor back n columns (CUB)',
				type: 'parameterized',
				sequence: '\\x1b[{n}D',
				params: [{ name: 'n', label: 'Columns', min: 1, max: 999, default: 1 }]
			},
			{
				id: 'cursor_next_line',
				name: 'Cursor Next Line',
				description: 'Move to beginning of line n lines down (CNL)',
				type: 'parameterized',
				sequence: '\\x1b[{n}E',
				params: [{ name: 'n', label: 'Lines', min: 1, max: 999, default: 1 }]
			},
			{
				id: 'cursor_prev_line',
				name: 'Cursor Prev Line',
				description: 'Move to beginning of line n lines up (CPL)',
				type: 'parameterized',
				sequence: '\\x1b[{n}F',
				params: [{ name: 'n', label: 'Lines', min: 1, max: 999, default: 1 }]
			},
			{
				id: 'cursor_column',
				name: 'Cursor to Column',
				description: 'Move cursor to column n (CHA)',
				type: 'parameterized',
				sequence: '\\x1b[{n}G',
				params: [{ name: 'n', label: 'Column', min: 1, max: 999, default: 1 }]
			},
			{
				id: 'cursor_position',
				name: 'Cursor Position',
				description: 'Move cursor to row, column (CUP)',
				type: 'coordinate',
				sequence: '\\x1b[{row};{col}H',
				params: [
					{ name: 'row', label: 'Row', min: 1, max: 999, default: 1 },
					{ name: 'col', label: 'Column', min: 1, max: 999, default: 1 }
				]
			},
			{
				id: 'cursor_position_f',
				name: 'Cursor Position (f)',
				description: 'Move cursor to row, column (HVP)',
				type: 'coordinate',
				sequence: '\\x1b[{row};{col}f',
				params: [
					{ name: 'row', label: 'Row', min: 1, max: 999, default: 1 },
					{ name: 'col', label: 'Column', min: 1, max: 999, default: 1 }
				]
			},
			{
				id: 'cursor_vertical',
				name: 'Cursor Vertical Pos',
				description: 'Move cursor to row n (VPA)',
				type: 'parameterized',
				sequence: '\\x1b[{n}d',
				params: [{ name: 'n', label: 'Row', min: 1, max: 999, default: 1 }]
			},
			{
				id: 'cursor_save_sco',
				name: 'Save Cursor (SCO)',
				description: 'Save cursor position (SCO style)',
				type: 'simple',
				sequence: '\\x1b[s'
			},
			{
				id: 'cursor_restore_sco',
				name: 'Restore Cursor (SCO)',
				description: 'Restore cursor position (SCO style)',
				type: 'simple',
				sequence: '\\x1b[u'
			},
			{
				id: 'cursor_save_dec',
				name: 'Save Cursor (DEC)',
				description: 'Save cursor position (DEC style)',
				type: 'simple',
				sequence: '\\x1b7'
			},
			{
				id: 'cursor_restore_dec',
				name: 'Restore Cursor (DEC)',
				description: 'Restore cursor position (DEC style)',
				type: 'simple',
				sequence: '\\x1b8'
			},
			{
				id: 'cursor_request',
				name: 'Request Position',
				description: 'Request cursor position (DSR)',
				type: 'simple',
				sequence: '\\x1b[6n'
			}
		]
	},

	// ===== CURSOR VISIBILITY & STYLE =====
	{
		id: 'cursor_style',
		name: 'Cursor Style',
		icon: '▮',
		color_var: '--cat-cursor',
		codes: [
			{
				id: 'cursor_hide',
				name: 'Hide Cursor',
				description: 'Make cursor invisible',
				type: 'simple',
				sequence: '\\x1b[?25l'
			},
			{
				id: 'cursor_show',
				name: 'Show Cursor',
				description: 'Make cursor visible',
				type: 'simple',
				sequence: '\\x1b[?25h'
			},
			{
				id: 'cursor_blink_on',
				name: 'Cursor Blink On',
				description: 'Enable cursor blinking',
				type: 'simple',
				sequence: '\\x1b[?12h'
			},
			{
				id: 'cursor_blink_off',
				name: 'Cursor Blink Off',
				description: 'Disable cursor blinking',
				type: 'simple',
				sequence: '\\x1b[?12l'
			},
			{
				id: 'cursor_style_block_blink',
				name: 'Block Blinking',
				description: 'Blinking block cursor',
				type: 'simple',
				sequence: '\\x1b[1 q'
			},
			{
				id: 'cursor_style_block',
				name: 'Block Steady',
				description: 'Steady block cursor',
				type: 'simple',
				sequence: '\\x1b[2 q'
			},
			{
				id: 'cursor_style_underline_blink',
				name: 'Underline Blinking',
				description: 'Blinking underline cursor',
				type: 'simple',
				sequence: '\\x1b[3 q'
			},
			{
				id: 'cursor_style_underline',
				name: 'Underline Steady',
				description: 'Steady underline cursor',
				type: 'simple',
				sequence: '\\x1b[4 q'
			},
			{
				id: 'cursor_style_bar_blink',
				name: 'Bar Blinking',
				description: 'Blinking bar cursor',
				type: 'simple',
				sequence: '\\x1b[5 q'
			},
			{
				id: 'cursor_style_bar',
				name: 'Bar Steady',
				description: 'Steady bar cursor',
				type: 'simple',
				sequence: '\\x1b[6 q'
			},
			{
				id: 'cursor_style_default',
				name: 'Default Style',
				description: 'Reset cursor to default style',
				type: 'simple',
				sequence: '\\x1b[0 q'
			}
		]
	},

	// ===== ERASE FUNCTIONS =====
	{
		id: 'erase',
		name: 'Erase Functions',
		icon: '⌫',
		color_var: '--cat-erase',
		codes: [
			{
				id: 'erase_display_end',
				name: 'Erase to End',
				description: 'Erase from cursor to end of screen (ED 0)',
				type: 'simple',
				sequence: '\\x1b[0J'
			},
			{
				id: 'erase_display_start',
				name: 'Erase to Start',
				description: 'Erase from cursor to start of screen (ED 1)',
				type: 'simple',
				sequence: '\\x1b[1J'
			},
			{
				id: 'erase_display_all',
				name: 'Erase Screen',
				description: 'Erase entire screen (ED 2)',
				type: 'simple',
				sequence: '\\x1b[2J'
			},
			{
				id: 'erase_display_scrollback',
				name: 'Erase Scrollback',
				description: 'Erase screen and scrollback buffer (ED 3)',
				type: 'simple',
				sequence: '\\x1b[3J'
			},
			{
				id: 'erase_line_end',
				name: 'Erase Line End',
				description: 'Erase from cursor to end of line (EL 0)',
				type: 'simple',
				sequence: '\\x1b[0K'
			},
			{
				id: 'erase_line_start',
				name: 'Erase Line Start',
				description: 'Erase from cursor to start of line (EL 1)',
				type: 'simple',
				sequence: '\\x1b[1K'
			},
			{
				id: 'erase_line_all',
				name: 'Erase Line',
				description: 'Erase entire line (EL 2)',
				type: 'simple',
				sequence: '\\x1b[2K'
			},
			{
				id: 'delete_char',
				name: 'Delete Character',
				description: 'Delete n characters at cursor (DCH)',
				type: 'parameterized',
				sequence: '\\x1b[{n}P',
				params: [{ name: 'n', label: 'Count', min: 1, max: 999, default: 1 }]
			},
			{
				id: 'erase_char',
				name: 'Erase Character',
				description: 'Erase n characters at cursor (ECH)',
				type: 'parameterized',
				sequence: '\\x1b[{n}X',
				params: [{ name: 'n', label: 'Count', min: 1, max: 999, default: 1 }]
			},
			{
				id: 'insert_line',
				name: 'Insert Line',
				description: 'Insert n blank lines at cursor (IL)',
				type: 'parameterized',
				sequence: '\\x1b[{n}L',
				params: [{ name: 'n', label: 'Lines', min: 1, max: 999, default: 1 }]
			},
			{
				id: 'delete_line',
				name: 'Delete Line',
				description: 'Delete n lines at cursor (DL)',
				type: 'parameterized',
				sequence: '\\x1b[{n}M',
				params: [{ name: 'n', label: 'Lines', min: 1, max: 999, default: 1 }]
			},
			{
				id: 'insert_char',
				name: 'Insert Character',
				description: 'Insert n blank characters at cursor (ICH)',
				type: 'parameterized',
				sequence: '\\x1b[{n}@',
				params: [{ name: 'n', label: 'Count', min: 1, max: 999, default: 1 }]
			}
		]
	},

	// ===== SCROLL FUNCTIONS =====
	{
		id: 'scroll',
		name: 'Scrolling',
		icon: '⇅',
		color_var: '--cat-scroll',
		codes: [
			{
				id: 'scroll_up',
				name: 'Scroll Up',
				description: 'Scroll viewport up n lines (SU)',
				type: 'parameterized',
				sequence: '\\x1b[{n}S',
				params: [{ name: 'n', label: 'Lines', min: 1, max: 999, default: 1 }]
			},
			{
				id: 'scroll_down',
				name: 'Scroll Down',
				description: 'Scroll viewport down n lines (SD)',
				type: 'parameterized',
				sequence: '\\x1b[{n}T',
				params: [{ name: 'n', label: 'Lines', min: 1, max: 999, default: 1 }]
			},
			{
				id: 'scroll_region',
				name: 'Set Scroll Region',
				description: 'Set scrolling region from top to bottom (DECSTBM)',
				type: 'coordinate',
				sequence: '\\x1b[{top};{bottom}r',
				params: [
					{ name: 'top', label: 'Top Row', min: 1, max: 999, default: 1 },
					{ name: 'bottom', label: 'Bottom Row', min: 1, max: 999, default: 24 }
				]
			},
			{
				id: 'scroll_region_reset',
				name: 'Reset Scroll Region',
				description: 'Reset scroll region to full screen',
				type: 'simple',
				sequence: '\\x1b[r'
			},
			{
				id: 'scroll_left',
				name: 'Scroll Left',
				description: 'Scroll viewport left n columns (SL)',
				type: 'parameterized',
				sequence: '\\x1b[{n} @',
				params: [{ name: 'n', label: 'Columns', min: 1, max: 999, default: 1 }]
			},
			{
				id: 'scroll_right',
				name: 'Scroll Right',
				description: 'Scroll viewport right n columns (SR)',
				type: 'parameterized',
				sequence: '\\x1b[{n} A',
				params: [{ name: 'n', label: 'Columns', min: 1, max: 999, default: 1 }]
			}
		]
	},

	// ===== SCREEN MODES =====
	{
		id: 'screen_modes',
		name: 'Screen Modes',
		icon: '⊞',
		color_var: '--cat-screen',
		codes: [
			{
				id: 'alt_buffer_on',
				name: 'Alt Buffer On',
				description: 'Switch to alternate screen buffer',
				type: 'simple',
				sequence: '\\x1b[?1049h'
			},
			{
				id: 'alt_buffer_off',
				name: 'Alt Buffer Off',
				description: 'Switch back to main screen buffer',
				type: 'simple',
				sequence: '\\x1b[?1049l'
			},
			{
				id: 'alt_buffer_simple_on',
				name: 'Alt Buffer (Simple) On',
				description: 'Alternate buffer (simpler version)',
				type: 'simple',
				sequence: '\\x1b[?47h'
			},
			{
				id: 'alt_buffer_simple_off',
				name: 'Alt Buffer (Simple) Off',
				description: 'Main buffer (simpler version)',
				type: 'simple',
				sequence: '\\x1b[?47l'
			},
			{
				id: 'line_wrap_on',
				name: 'Line Wrap On',
				description: 'Enable automatic line wrapping',
				type: 'simple',
				sequence: '\\x1b[?7h'
			},
			{
				id: 'line_wrap_off',
				name: 'Line Wrap Off',
				description: 'Disable automatic line wrapping',
				type: 'simple',
				sequence: '\\x1b[?7l'
			},
			{
				id: 'origin_mode_on',
				name: 'Origin Mode On',
				description: 'Cursor addressing relative to scroll region',
				type: 'simple',
				sequence: '\\x1b[?6h'
			},
			{
				id: 'origin_mode_off',
				name: 'Origin Mode Off',
				description: 'Cursor addressing absolute',
				type: 'simple',
				sequence: '\\x1b[?6l'
			},
			{
				id: 'insert_mode_on',
				name: 'Insert Mode On',
				description: 'Characters inserted, not overwritten',
				type: 'simple',
				sequence: '\\x1b[4h'
			},
			{
				id: 'insert_mode_off',
				name: 'Insert Mode Off',
				description: 'Characters overwrite',
				type: 'simple',
				sequence: '\\x1b[4l'
			},
			{
				id: 'auto_newline_on',
				name: 'Auto Newline On',
				description: 'LF also does CR (LNM)',
				type: 'simple',
				sequence: '\\x1b[20h'
			},
			{
				id: 'auto_newline_off',
				name: 'Auto Newline Off',
				description: 'LF only moves down',
				type: 'simple',
				sequence: '\\x1b[20l'
			},
			{
				id: 'reverse_video_on',
				name: 'Reverse Video On',
				description: 'Swap screen colors (DECSCNM)',
				type: 'simple',
				sequence: '\\x1b[?5h'
			},
			{
				id: 'reverse_video_off',
				name: 'Reverse Video Off',
				description: 'Normal screen colors',
				type: 'simple',
				sequence: '\\x1b[?5l'
			},
			{
				id: 'smooth_scroll_on',
				name: 'Smooth Scroll On',
				description: 'Smooth scrolling (DECSCLM)',
				type: 'simple',
				sequence: '\\x1b[?4h'
			},
			{
				id: 'smooth_scroll_off',
				name: 'Smooth Scroll Off',
				description: 'Jump scrolling',
				type: 'simple',
				sequence: '\\x1b[?4l'
			}
		]
	},

	// ===== TAB CONTROL =====
	{
		id: 'tab_control',
		name: 'Tab Control',
		icon: '⇥',
		color_var: '--cat-tab',
		codes: [
			{
				id: 'tab_set',
				name: 'Set Tab Stop',
				description: 'Set tab stop at current column (HTS)',
				type: 'simple',
				sequence: '\\x1bH'
			},
			{
				id: 'tab_clear',
				name: 'Clear Tab Stop',
				description: 'Clear tab stop at current column (TBC 0)',
				type: 'simple',
				sequence: '\\x1b[0g'
			},
			{
				id: 'tab_clear_all',
				name: 'Clear All Tabs',
				description: 'Clear all tab stops (TBC 3)',
				type: 'simple',
				sequence: '\\x1b[3g'
			},
			{
				id: 'tab_forward',
				name: 'Tab Forward',
				description: 'Move cursor forward n tab stops (CHT)',
				type: 'parameterized',
				sequence: '\\x1b[{n}I',
				params: [{ name: 'n', label: 'Stops', min: 1, max: 999, default: 1 }]
			},
			{
				id: 'tab_backward',
				name: 'Tab Backward',
				description: 'Move cursor backward n tab stops (CBT)',
				type: 'parameterized',
				sequence: '\\x1b[{n}Z',
				params: [{ name: 'n', label: 'Stops', min: 1, max: 999, default: 1 }]
			}
		]
	},

	// ===== CHARACTER SETS =====
	{
		id: 'charset',
		name: 'Character Sets',
		icon: '⌘',
		color_var: '--cat-charset',
		codes: [
			{
				id: 'charset_line_drawing',
				name: 'DEC Line Drawing',
				description: 'Select DEC line drawing character set (G0)',
				type: 'simple',
				sequence: '\\x1b(0'
			},
			{
				id: 'charset_ascii',
				name: 'ASCII Default',
				description: 'Select ASCII character set (G0)',
				type: 'simple',
				sequence: '\\x1b(B'
			},
			{
				id: 'charset_uk',
				name: 'UK Character Set',
				description: 'Select UK character set (G0)',
				type: 'simple',
				sequence: '\\x1b(A'
			},
			{
				id: 'charset_line_g1',
				name: 'Line Drawing G1',
				description: 'Select DEC line drawing (G1)',
				type: 'simple',
				sequence: '\\x1b)0'
			},
			{
				id: 'charset_ascii_g1',
				name: 'ASCII G1',
				description: 'Select ASCII (G1)',
				type: 'simple',
				sequence: '\\x1b)B'
			},
			{
				id: 'shift_in',
				name: 'Shift In',
				description: 'Select G0 character set (SI)',
				type: 'simple',
				sequence: '\\x0f'
			},
			{
				id: 'shift_out',
				name: 'Shift Out',
				description: 'Select G1 character set (SO)',
				type: 'simple',
				sequence: '\\x0e'
			}
		]
	},

	// ===== BRACKETED PASTE & FOCUS =====
	{
		id: 'bracket_focus',
		name: 'Bracketed Paste & Focus',
		icon: '⟦',
		color_var: '--cat-bracket',
		codes: [
			{
				id: 'bracketed_paste_on',
				name: 'Bracketed Paste On',
				description: 'Enable bracketed paste mode',
				type: 'simple',
				sequence: '\\x1b[?2004h'
			},
			{
				id: 'bracketed_paste_off',
				name: 'Bracketed Paste Off',
				description: 'Disable bracketed paste mode',
				type: 'simple',
				sequence: '\\x1b[?2004l'
			},
			{
				id: 'focus_events_on',
				name: 'Focus Events On',
				description: 'Enable focus event reporting',
				type: 'simple',
				sequence: '\\x1b[?1004h'
			},
			{
				id: 'focus_events_off',
				name: 'Focus Events Off',
				description: 'Disable focus event reporting',
				type: 'simple',
				sequence: '\\x1b[?1004l'
			}
		]
	},

	// ===== MOUSE TRACKING =====
	{
		id: 'mouse',
		name: 'Mouse Tracking',
		icon: '🖱',
		color_var: '--cat-mouse',
		codes: [
			{
				id: 'mouse_x10_on',
				name: 'X10 Mouse On',
				description: 'Enable X10 mouse reporting (clicks only)',
				type: 'simple',
				sequence: '\\x1b[?9h'
			},
			{
				id: 'mouse_x10_off',
				name: 'X10 Mouse Off',
				description: 'Disable X10 mouse reporting',
				type: 'simple',
				sequence: '\\x1b[?9l'
			},
			{
				id: 'mouse_vt200_on',
				name: 'VT200 Mouse On',
				description: 'Enable VT200 mouse reporting',
				type: 'simple',
				sequence: '\\x1b[?1000h'
			},
			{
				id: 'mouse_vt200_off',
				name: 'VT200 Mouse Off',
				description: 'Disable VT200 mouse reporting',
				type: 'simple',
				sequence: '\\x1b[?1000l'
			},
			{
				id: 'mouse_cell_on',
				name: 'Cell Motion Mouse On',
				description: 'Enable cell motion mouse tracking',
				type: 'simple',
				sequence: '\\x1b[?1002h'
			},
			{
				id: 'mouse_cell_off',
				name: 'Cell Motion Mouse Off',
				description: 'Disable cell motion mouse tracking',
				type: 'simple',
				sequence: '\\x1b[?1002l'
			},
			{
				id: 'mouse_all_on',
				name: 'All Motion Mouse On',
				description: 'Enable all motion mouse tracking',
				type: 'simple',
				sequence: '\\x1b[?1003h'
			},
			{
				id: 'mouse_all_off',
				name: 'All Motion Mouse Off',
				description: 'Disable all motion mouse tracking',
				type: 'simple',
				sequence: '\\x1b[?1003l'
			},
			{
				id: 'mouse_sgr_on',
				name: 'SGR Mouse Format On',
				description: 'Enable SGR extended mouse format',
				type: 'simple',
				sequence: '\\x1b[?1006h'
			},
			{
				id: 'mouse_sgr_off',
				name: 'SGR Mouse Format Off',
				description: 'Disable SGR extended mouse format',
				type: 'simple',
				sequence: '\\x1b[?1006l'
			},
			{
				id: 'mouse_urxvt_on',
				name: 'URXVT Mouse On',
				description: 'Enable URXVT mouse format',
				type: 'simple',
				sequence: '\\x1b[?1015h'
			},
			{
				id: 'mouse_urxvt_off',
				name: 'URXVT Mouse Off',
				description: 'Disable URXVT mouse format',
				type: 'simple',
				sequence: '\\x1b[?1015l'
			},
			{
				id: 'mouse_pixel_on',
				name: 'Pixel Mouse On',
				description: 'Enable pixel mouse positioning',
				type: 'simple',
				sequence: '\\x1b[?1016h'
			},
			{
				id: 'mouse_pixel_off',
				name: 'Pixel Mouse Off',
				description: 'Disable pixel mouse positioning',
				type: 'simple',
				sequence: '\\x1b[?1016l'
			}
		]
	},

	// ===== OSC - OPERATING SYSTEM COMMANDS =====
	{
		id: 'osc',
		name: 'OSC Commands',
		icon: '⚙',
		color_var: '--cat-osc',
		codes: [
			{
				id: 'osc_title',
				name: 'Set Window Title',
				description: 'Set window/icon title (OSC 0)',
				type: 'simple',
				sequence: '\\x1b]0;Title\\x07'
			},
			{
				id: 'osc_icon',
				name: 'Set Icon Name',
				description: 'Set icon name only (OSC 1)',
				type: 'simple',
				sequence: '\\x1b]1;Name\\x07'
			},
			{
				id: 'osc_window',
				name: 'Set Window Title Only',
				description: 'Set window title only (OSC 2)',
				type: 'simple',
				sequence: '\\x1b]2;Title\\x07'
			},
			{
				id: 'osc_hyperlink_start',
				name: 'Hyperlink Start',
				description: 'Start hyperlink (OSC 8)',
				type: 'simple',
				sequence: '\\x1b]8;;https://example.com\\x1b\\\\'
			},
			{
				id: 'osc_hyperlink_end',
				name: 'Hyperlink End',
				description: 'End hyperlink (OSC 8)',
				type: 'simple',
				sequence: '\\x1b]8;;\\x1b\\\\'
			},
			{
				id: 'osc_clipboard',
				name: 'Set Clipboard',
				description: 'Set clipboard content (OSC 52)',
				type: 'simple',
				sequence: '\\x1b]52;c;SGVsbG8=\\x07'
			},
			{
				id: 'osc_cursor_color',
				name: 'Set Cursor Color',
				description: 'Set cursor color (OSC 12)',
				type: 'simple',
				sequence: '\\x1b]12;#ff0000\\x07'
			},
			{
				id: 'osc_fg_color',
				name: 'Set FG Color',
				description: 'Set default foreground color (OSC 10)',
				type: 'simple',
				sequence: '\\x1b]10;#ffffff\\x07'
			},
			{
				id: 'osc_bg_color',
				name: 'Set BG Color',
				description: 'Set default background color (OSC 11)',
				type: 'simple',
				sequence: '\\x1b]11;#000000\\x07'
			},
			{
				id: 'osc_notify',
				name: 'Desktop Notify',
				description: 'Send desktop notification (OSC 9)',
				type: 'simple',
				sequence: '\\x1b]9;Message\\x07'
			}
		]
	},

	// ===== SPECIAL CHARACTERS =====
	{
		id: 'special',
		name: 'Special Characters',
		icon: '␛',
		color_var: '--cat-special',
		codes: [
			{
				id: 'newline',
				name: 'Newline (LF)',
				description: 'Line feed / new line',
				type: 'simple',
				sequence: '\\n'
			},
			{
				id: 'carriage_return',
				name: 'Carriage Return',
				description: 'Return to start of line',
				type: 'simple',
				sequence: '\\r'
			},
			{
				id: 'crlf',
				name: 'CRLF',
				description: 'Carriage return + line feed',
				type: 'simple',
				sequence: '\\r\\n'
			},
			{ id: 'tab', name: 'Tab', description: 'Horizontal tab', type: 'simple', sequence: '\\t' },
			{
				id: 'vertical_tab',
				name: 'Vertical Tab',
				description: 'Vertical tab',
				type: 'simple',
				sequence: '\\x0b'
			},
			{
				id: 'form_feed',
				name: 'Form Feed',
				description: 'Form feed / page break',
				type: 'simple',
				sequence: '\\x0c'
			},
			{
				id: 'bell',
				name: 'Bell',
				description: 'Terminal bell (beep)',
				type: 'simple',
				sequence: '\\x07'
			},
			{
				id: 'backspace',
				name: 'Backspace',
				description: 'Move cursor back one',
				type: 'simple',
				sequence: '\\x08'
			},
			{
				id: 'escape',
				name: 'Escape',
				description: 'Escape character',
				type: 'simple',
				sequence: '\\x1b'
			},
			{
				id: 'null',
				name: 'Null',
				description: 'Null character',
				type: 'simple',
				sequence: '\\x00'
			},
			{
				id: 'delete',
				name: 'Delete',
				description: 'Delete character',
				type: 'simple',
				sequence: '\\x7f'
			}
		]
	},

	// ===== TERMINAL RESET =====
	{
		id: 'terminal_reset',
		name: 'Terminal Reset',
		icon: '↺',
		color_var: '--cat-erase',
		codes: [
			{
				id: 'soft_reset',
				name: 'Soft Reset',
				description: 'Soft terminal reset (DECSTR)',
				type: 'simple',
				sequence: '\\x1b[!p'
			},
			{
				id: 'full_reset',
				name: 'Full Reset',
				description: 'Full terminal reset (RIS)',
				type: 'simple',
				sequence: '\\x1bc'
			}
		]
	},

	// ===== DEVICE STATUS =====
	{
		id: 'device_status',
		name: 'Device Status',
		icon: '?',
		color_var: '--cat-cursor',
		codes: [
			{
				id: 'device_status_report',
				name: 'Device Status',
				description: 'Request device status (DSR)',
				type: 'simple',
				sequence: '\\x1b[5n'
			},
			{
				id: 'device_attrs_primary',
				name: 'Primary DA',
				description: 'Request primary device attributes',
				type: 'simple',
				sequence: '\\x1b[c'
			},
			{
				id: 'device_attrs_secondary',
				name: 'Secondary DA',
				description: 'Request secondary device attributes',
				type: 'simple',
				sequence: '\\x1b[>c'
			},
			{
				id: 'device_attrs_tertiary',
				name: 'Tertiary DA',
				description: 'Request tertiary device attributes',
				type: 'simple',
				sequence: '\\x1b[=c'
			}
		]
	}
];

// Helper to get 256-color palette hex color
export function get_256_color(index: number): string {
	// Standard colors 0-15
	const standard = [
		'#000000',
		'#cc0000',
		'#00cc00',
		'#cccc00',
		'#0000cc',
		'#cc00cc',
		'#00cccc',
		'#cccccc',
		'#666666',
		'#ff0000',
		'#00ff00',
		'#ffff00',
		'#0000ff',
		'#ff00ff',
		'#00ffff',
		'#ffffff'
	];
	if (index < 16) return standard[index];

	// Color cube 16-231 (6×6×6)
	if (index < 232) {
		const i = index - 16;
		const r = Math.floor(i / 36);
		const g = Math.floor((i % 36) / 6);
		const b = i % 6;
		const to_hex = (v: number) => (v === 0 ? 0 : 55 + v * 40).toString(16).padStart(2, '0');
		return `#${to_hex(r)}${to_hex(g)}${to_hex(b)}`;
	}

	// Grayscale 232-255
	const gray = 8 + (index - 232) * 10;
	const hex = gray.toString(16).padStart(2, '0');
	return `#${hex}${hex}${hex}`;
}
