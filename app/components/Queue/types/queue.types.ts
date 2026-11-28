export type PieceStatus = "open" | "accepted" | "dropped";
export type SubmissionResult = "pending" | "passed" | "failed" | "late";

export interface Piece {
  id: string;
  row: number;
  title: string;
  repo: string;
  spec: string;
  check: string;
  points: number;
  status: PieceStatus;
  at: number;
}

export interface Submission {
  id: string;
  piece: string;
  worker: string;
  ref: string;
  signature: string;
  result: SubmissionResult;
  at: number;
}

export interface LedgerEntry {
  piece: string;
  submission: string;
  worker: string;
  signature: string;
  points: number;
  at: number;
}

export interface Seal {
  root: string;
  count: number;
}

export interface QueueState {
  pieces: Piece[];
  submissions: Submission[];
  ledger: LedgerEntry[];
}

export interface QueuedPiece extends Piece {
  attempts: number;
}

export interface Score {
  worker: string;
  points: number;
  accepted: number;
  attempts: number;
}

export interface PieceInput {
  id: string;
  row: number;
  title: string;
  repo: string;
  spec: string;
  check: string;
  points: number;
}

export interface SubmissionInput {
  piece: string;
  worker: string;
  ref: string;
  signature: string;
}

export interface SignedSubmission {
  piece: string;
  worker: string;
  ref: string;
  signature: `0x${string}`;
  patch: string;
}

export interface QueueData {
  queue: QueuedPiece[];
  ledger: LedgerEntry[];
  scores: Score[];
  seal: Seal;
}

export interface ZipFile {
  name: string;
  text: string;
}

export interface CopyState {
  copied: boolean;
  copy: (text: string) => void;
}

export type OperatorAction =
  | { action: "piece"; input: PieceInput }
  | { action: "settle"; submission: string; passed: boolean }
  | { action: "drop"; piece: string };
