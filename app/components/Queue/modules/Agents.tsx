"use client";

import { QUEUE_TEXT } from "../../../lib/constants";
import useCopy from "../hooks/useCopy";

const BUTTON =
  "flex relative w-fit lit uppercase tracking-widest px-4 py-1 cursor-pointer";

export default function Agents({ piece }: { piece: string | null }) {
  const { copied, copy } = useCopy();
  const command = piece
    ? `node worker.mjs --piece ${piece}`
    : "node worker.mjs";

  return (
    <div className="flex relative w-full flex-col gap-4">
      <div className="flex relative font-dos text-2xl sm:text-4xl uppercase leading-none text-bright">
        {QUEUE_TEXT.worker}
      </div>
      <div className="flex relative w-full rule-code" />
      <div className="flex relative w-full max-w-3xl text-sm sm:text-base text-foreground/80">
        {QUEUE_TEXT.workerNote}
      </div>
      <a href="/api/worker" download className={BUTTON}>
        {QUEUE_TEXT.download}
      </a>
      <div className="flex relative w-full flex-col gap-2 text-sm sm:text-base">
        <div className="flex relative text-xs uppercase tracking-widest text-foreground/70">
          {QUEUE_TEXT.command}
        </div>
        <div className="flex relative w-full flex-row flex-wrap items-center gap-4">
          <div className="flex relative break-all text-bright">{command}</div>
          <button onClick={() => copy(command)} className={BUTTON}>
            {copied ? QUEUE_TEXT.copied : QUEUE_TEXT.copy}
          </button>
        </div>
      </div>
    </div>
  );
}
