import { order, scores } from "../../lib/helpers/queue";
import { sealOf } from "../../lib/helpers/seal";
import { readQueue } from "../../lib/helpers/store";

export async function GET() {
  const state = await readQueue();
  return Response.json({
    queue: order(state),
    ledger: state.ledger,
    scores: scores(state),
    seal: sealOf(state.ledger),
  });
}
