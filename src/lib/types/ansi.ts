export type AnsiCodeType = 'simple' | 'parameterized' | 'rgb' | 'coordinate';

export interface AnsiParam {
	name: string;
	label: string;
	min: number;
	max: number;
	default: number;
}

export interface AnsiCode {
	id: string;
	name: string;
	description: string;
	type: AnsiCodeType;
	sequence: string;
	preview?: string;
	params?: AnsiParam[];
}

export interface AnsiCategory {
	id: string;
	name: string;
	icon: string;
	color_var: string;
	codes: AnsiCode[];
}

export interface HistoryEntry {
	id: string;
	timestamp: number;
	value: string;
	label: string;
}
