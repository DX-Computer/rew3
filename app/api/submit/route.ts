import { createHash } from "crypto";
import { isAddress, verifyMessage } from "viem";
import { SignedSubmission } from "../../components/Queue/types/queue.types";
import { submit, submitMessage } from "../../lib/helpers/queue";
import { PATCH_LIMIT, savePatch, updateQueue } from "../../lib/helpers/store";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as SignedSubmission;
    if (
      !body.piece ||
      !body.patch ||
      body.patch.length > PATCH_LIMIT ||
      !isAddress(body.worker)
    )
      return Response.json({ error: "Bad request" }, { status: 400 });

    const ref = createHash("sha256").update(body.patch).digest("hex");
    if (ref !== body.ref)
      return Response.json({ error: "Patch does not match" }, { status: 400 });

    const valid = await verifyMessage({
      address: body.worker,
      message: submitMessage(body.piece, ref),
      signature: body.signature,
    });
    if (!valid)
      return Response.json({ error: "Bad signature" }, { status: 401 });

    await updateQueue((state) =>
      submit(
        state,
        {
          piece: body.piece,
          worker: body.worker,
          ref,
          signature: body.signature,
        },
        Date.now(),
      ),
    );
    await savePatch(ref, body.patch);
    return Response.json({ id: `${body.piece}:${ref}` });
  } catch (err) {
    return Response.json({ error: (err as Error).message }, { status: 400 });
  }
}
