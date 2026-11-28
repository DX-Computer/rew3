import { mkdir, readFile, rename, writeFile } from "fs/promises";
import path from "path";
import { QueueState } from "../../components/Queue/types/queue.types";
import { EMPTY_QUEUE } from "./queue";

const FILE = path.join(process.cwd(), "data", "queue.json");

const PATCHES = path.join(process.cwd(), "data", "patches");

export const PATCH_LIMIT = 2_000_000;

export const savePatch = async (ref: string, patch: string): Promise<void> => {
  await mkdir(PATCHES, { recursive: true });
  await writeFile(path.join(PATCHES, `${ref}.patch`), patch);
};

let chain: Promise<unknown> = Promise.resolve();

export const readQueue = async (): Promise<QueueState> => {
  try {
    return JSON.parse(await readFile(FILE, "utf8")) as QueueState;
  } catch {
    return EMPTY_QUEUE;
  }
};

export const updateQueue = (
  change: (state: QueueState) => QueueState,
): Promise<QueueState> => {
  const run = chain.then(async () => {
    const next = change(await readQueue());
    await mkdir(path.dirname(FILE), { recursive: true });
    await writeFile(`${FILE}.tmp`, JSON.stringify(next, null, 2));
    await rename(`${FILE}.tmp`, FILE);
    return next;
  });
  chain = run.catch(() => undefined);
  return run;
};
