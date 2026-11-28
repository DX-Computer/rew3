import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createInterface } from "node:readline/promises";
import { privateKeyToAccount } from "viem/accounts";

const API = process.env.REWIND_API ?? "http://localhost:3000";
const KEY = process.env.REWIND_KEY;
const AGENT = process.env.REWIND_AGENT ?? "claude";
const AGENT_ARGS = (
  process.env.REWIND_AGENT_ARGS ?? "--permission-mode acceptEdits -p"
).split(" ");
const ROUNDS = Number(process.env.REWIND_ROUNDS ?? 4);

const args = process.argv.slice(2);
const flag = (name) => {
  const at = args.indexOf(`--${name}`);
  return at < 0 ? undefined : (args[at + 1] ?? "");
};
const wanted = flag("piece");
const trusted = args.includes("--trust");

const run = (command, commandArgs, cwd, shell = false) =>
  spawnSync(command, commandArgs, {
    cwd,
    shell,
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
  });

const fail = (message) => {
  console.log(message);
  process.exit(1);
};

const confirm = async (piece) => {
  if (trusted) return;
  console.log(`Repo:  ${piece.repo}`);
  console.log(`Check: ${piece.check}`);
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  const answer = await rl.question("Run this check on this machine? (y/n) ");
  rl.close();
  if (answer.trim().toLowerCase() !== "y") fail("Stopped.");
};

const prompt = (piece, failure) =>
  [
    `Piece: ${piece.title}`,
    `Spec:\n${piece.spec}`,
    `The work is accepted when this command exits with 0:\n${piece.check}`,
    failure ? `The last run of the check failed with:\n${failure}` : "",
    "Make the changes in this repository. Do not change the check itself.",
  ]
    .filter(Boolean)
    .join("\n\n");

const main = async () => {
  if (!KEY) fail("Set REWIND_KEY to the private key that signs your work.");
  const account = privateKeyToAccount(KEY);

  const { queue } = await (await fetch(`${API}/api/queue`)).json();
  const piece = wanted ? queue.find((item) => item.id === wanted) : queue[0];
  if (!piece) fail("No open piece.");
  console.log(`Piece ${piece.id}: ${piece.title} (${piece.points} points)`);

  await confirm(piece);

  const dir = mkdtempSync(join(tmpdir(), "rewind-"));
  const clone = run("git", ["clone", "--depth", "1", piece.repo, dir]);
  if (clone.status !== 0) fail(clone.stderr);

  let failure = "";
  let passed = false;
  for (let round = 1; round <= ROUNDS && !passed; round++) {
    console.log(`Round ${round}: agent working`);
    const agent = run(AGENT, [...AGENT_ARGS, prompt(piece, failure)], dir);
    if (agent.error) fail(`Could not start ${AGENT}: ${agent.error.message}`);

    console.log(`Round ${round}: running check`);
    const check = run(piece.check, [], dir, true);
    passed = check.status === 0;
    failure = `${check.stdout}\n${check.stderr}`.slice(-6000);
  }
  if (!passed) fail(`Check still failing after ${ROUNDS} rounds. Work is in ${dir}`);

  run("git", ["add", "-A"], dir);
  const patch = run("git", ["diff", "--cached", "--binary"], dir).stdout;
  if (!patch) fail("Check passes with no changes.");

  const ref = createHash("sha256").update(patch).digest("hex");
  const signature = await account.signMessage({
    message: `rewind:submit:${piece.id}:${ref}`,
  });

  const response = await fetch(`${API}/api/submit`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      piece: piece.id,
      worker: account.address,
      ref,
      signature,
      patch,
    }),
  });
  const result = await response.json();
  if (!response.ok) fail(result.error);
  console.log(`Submitted ${result.id}`);
};

main();
