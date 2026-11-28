import { timingSafeEqual } from "crypto";
import { OperatorAction } from "../../components/Queue/types/queue.types";
import { addPiece, drop, order, settle } from "../../lib/helpers/queue";
import { updateQueue } from "../../lib/helpers/store";

const allowed = (request: Request): boolean => {
  const key = process.env.QUEUE_KEY;
  const sent = request.headers.get("x-queue-key");
  if (!key || !sent) return false;
  const a = Buffer.from(key);
  const b = Buffer.from(sent);
  return a.length === b.length && timingSafeEqual(a, b);
};

export async function POST(request: Request) {
  if (!allowed(request))
    return Response.json({ error: "Not allowed" }, { status: 401 });

  try {
    const body = (await request.json()) as OperatorAction;
    const at = Date.now();
    const next = await updateQueue((state) => {
      switch (body.action) {
        case "piece":
          return addPiece(state, body.input, at);
        case "settle":
          return settle(state, body.submission, body.passed, at);
        case "drop":
          return drop(state, body.piece);
        default:
          throw new Error("Unknown action");
      }
    });
    return Response.json({ queue: order(next) });
  } catch (err) {
    return Response.json({ error: (err as Error).message }, { status: 400 });
  }
}
