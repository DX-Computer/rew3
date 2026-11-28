export interface Transition {
  from: string;
  to: string;
  fa: number;
  ta: number;
  al: number;
  hold: number;
}

export interface TypeFrame {
  text: string;
  cursorPos: number;
}

export interface TypeState extends TypeFrame {
  cursorOn: boolean;
}

export interface Letter {
  id: number;
  char: string;
  born: number;
  gone: number | null;
}

export interface TapeLayout {
  unit: number;
  x: number;
  y: number;
  slots: number[];
}

export interface RawGlyph {
  width: number;
  outer: number[];
  holes: number[][];
}

export interface Script {
  width: number;
  loops: number[][][];
  samples: number;
}

export interface BlockShapes {
  width: number;
  outers: string[];
  holes: string[];
  depths: string[];
}

export interface Bar {
  x: number;
  width: number;
}

export interface BoardRow {
  name: string;
  note?: string;
  replaces?: string;
  test?: string;
}
