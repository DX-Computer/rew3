import {
  PieceInput,
  QueueState,
  QueuedPiece,
  Score,
  SubmissionInput,
} from "../../components/Queue/types/queue.types";

export const EMPTY_QUEUE: QueueState = {
  pieces: [],
  submissions: [],
  ledger: [],
};

export const submitMessage = (piece: string, ref: string): string =>
  `rewind:submit:${piece}:${ref}`;

const openPiece = (state: QueueState, id: string) => {
  const piece = state.pieces.find((item) => item.id === id);
  if (!piece) throw new Error("Piece not found");
  if (piece.status !== "open") throw new Error("Piece is closed");
  return piece;
};

export const order = (state: QueueState): QueuedPiece[] =>
  state.pieces
    .filter((piece) => piece.status === "open")
    .map((piece) => ({
      ...piece,
      attempts: state.submissions.filter((item) => item.piece === piece.id)
        .length,
    }))
    .sort((a, b) => b.points - a.points || a.row - b.row || a.at - b.at);

export const scores = (state: QueueState): Score[] => {
  const table = new Map<string, Score>();
  const entry = (worker: string): Score => {
    const key = worker.toLowerCase();
    const found = table.get(key);
    if (found) return found;
    const fresh: Score = { worker, points: 0, accepted: 0, attempts: 0 };
    table.set(key, fresh);
    return fresh;
  };
  state.submissions.forEach((item) => {
    entry(item.worker).attempts += 1;
  });
  state.ledger.forEach((item) => {
    const score = entry(item.worker);
    score.points += item.points;
    score.accepted += 1;
  });
  return [...table.values()].sort(
    (a, b) => b.points - a.points || b.attempts - a.attempts,
  );
};

export const addPiece = (
  state: QueueState,
  input: PieceInput,
  at: number,
): QueueState => {
  if (state.pieces.some((piece) => piece.id === input.id))
    throw new Error("Piece already exists");
  if (!Number.isFinite(input.points) || input.points <= 0)
    throw new Error("Points are empty");
  return {
    ...state,
    pieces: [...state.pieces, { ...input, status: "open", at }],
  };
};

export const submit = (
  state: QueueState,
  input: SubmissionInput,
  at: number,
): QueueState => {
  openPiece(state, input.piece);
  const id = `${input.piece}:${input.ref}`;
  if (state.submissions.some((submission) => submission.id === id))
    throw new Error("Already submitted");
  return {
    ...state,
    submissions: [...state.submissions, { ...input, id, result: "pending", at }],
  };
};

export const settle = (
  state: QueueState,
  id: string,
  passed: boolean,
  at: number,
): QueueState => {
  const submission = state.submissions.find((item) => item.id === id);
  if (!submission) throw new Error("Submission not found");
  if (submission.result !== "pending") throw new Error("Already settled");

  if (!passed) {
    return {
      ...state,
      submissions: state.submissions.map((item) =>
        item.id === id ? { ...item, result: "failed" } : item,
      ),
    };
  }

  const piece = openPiece(state, submission.piece);

  return {
    pieces: state.pieces.map((item) =>
      item.id === piece.id ? { ...item, status: "accepted" } : item,
    ),
    submissions: state.submissions.map((item) => {
      if (item.id === id) return { ...item, result: "passed" };
      if (item.piece === piece.id && item.result === "pending")
        return { ...item, result: "late" };
      return item;
    }),
    ledger: [
      ...state.ledger,
      {
        piece: piece.id,
        submission: id,
        worker: submission.worker,
        signature: submission.signature,
        points: piece.points,
        at,
      },
    ],
  };
};

export const drop = (state: QueueState, id: string): QueueState => {
  openPiece(state, id);
  return {
    ...state,
    pieces: state.pieces.map((item) =>
      item.id === id ? { ...item, status: "dropped" } : item,
    ),
    submissions: state.submissions.map((item) =>
      item.piece === id && item.result === "pending"
        ? { ...item, result: "late" }
        : item,
    ),
  };
};
