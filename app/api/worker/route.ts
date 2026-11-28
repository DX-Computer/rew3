import { readFile } from "fs/promises";
import path from "path";
import {
  WORKER_FILE,
  WORKER_GUIDE,
  WORKER_LOCAL,
  WORKER_PACKAGE,
} from "../../lib/constants";
import { zip } from "../../lib/helpers/zip";

export async function GET(request: Request) {
  const site = new URL(request.url).origin;
  const code = await readFile(
    path.join(process.cwd(), "worker", "worker.mjs"),
    "utf8",
  );
  const body = zip([
    { name: "README.txt", text: WORKER_GUIDE.join("\n").replaceAll("{site}", site) },
    { name: "worker.mjs", text: code.replace(WORKER_LOCAL, site) },
    { name: "package.json", text: JSON.stringify(WORKER_PACKAGE, null, 2) },
  ]);
  return new Response(body, {
    headers: {
      "content-type": "application/zip",
      "content-disposition": `attachment; filename="${WORKER_FILE}"`,
      "cache-control": "no-store",
    },
  });
}
