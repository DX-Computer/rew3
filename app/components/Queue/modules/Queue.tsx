"use client";

import { useState } from "react";
import {
  BOARD,
  QUEUE_TEXT,
  SEAL_ADDRESS,
  SEAL_EXPLORER,
} from "../../../lib/constants";
import Block from "../../Rewind/modules/Block";
import useQueue from "../hooks/useQueue";
import Agents from "./Agents";
import Ledger from "./Ledger";

export default function Queue() {
  const { queue, ledger, scores, seal } = useQueue();
  const [picked, setPicked] = useState<string | null>(null);

  return (
    <div className="flex relative w-full max-w-6xl flex-col gap-16 px-5 py-20 font-mono glow">
      <div className="flex relative w-full flex-col gap-4">
        <div className="flex relative font-dos text-2xl sm:text-4xl uppercase leading-none text-bright">
          {QUEUE_TEXT.board}
        </div>
        <div className="flex relative w-full max-w-3xl flex-col gap-1 text-sm sm:text-base text-foreground/80">
          <div className="flex relative">{QUEUE_TEXT.boardNote}</div>
          <div className="flex relative">{QUEUE_TEXT.pieceNote}</div>
        </div>
        <div className="flex relative w-full flex-col">
          {BOARD.map((row, index) => {
            const pieces = queue.filter((piece) => piece.row === index);
            const total = pieces.reduce((sum, piece) => sum + piece.points, 0);
            return (
              <div key={row.name} className="flex relative w-full flex-col">
                <div className="flex relative w-full rule-code" />
                <div className="flex relative w-full flex-row items-start gap-5 py-6">
                  <div className="flex relative w-16 sm:w-20 shrink-0 justify-start">
                    <Block text={String(index)} className="h-12 sm:h-16" />
                  </div>
                  <div className="flex relative flex-1 flex-col gap-1">
                    <div className="flex relative font-dos text-2xl sm:text-4xl uppercase leading-none">
                      {row.name}
                    </div>
                    <div className="flex relative flex-col sm:flex-row gap-x-8 gap-y-1 text-sm sm:text-base">
                      {row.note && (
                        <div className="flex relative text-foreground/80">
                          {row.note}
                        </div>
                      )}
                      {row.replaces && (
                        <div className="flex relative text-foreground/80">
                          {row.replaces}
                        </div>
                      )}
                      {row.test && (
                        <div className="flex relative text-bright">
                          {row.test}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex relative shrink-0 flex-col items-end">
                    <div className="flex relative text-xs uppercase tracking-widest text-foreground/70">
                      {QUEUE_TEXT.points}
                    </div>
                    <div className="flex relative font-dos text-2xl sm:text-3xl leading-none text-bright">
                      {total}
                    </div>
                  </div>
                </div>
                {pieces.length === 0 && (
                  <div className="flex relative ml-16 sm:ml-24 mb-4 pl-4 text-xs uppercase tracking-widest text-foreground/50">
                    {QUEUE_TEXT.none}
                  </div>
                )}
                {pieces.map((piece) => {
                  const open = picked === piece.id;
                  return (
                    <div
                      key={piece.id}
                      className={`flex relative flex-col ml-16 sm:ml-24 mb-3 border-l-4 ${
                        open ? "border-bright bg-ink/40" : "border-ink"
                      }`}
                    >
                      <button
                        onClick={() => setPicked(open ? null : piece.id)}
                        className="flex relative w-full flex-col sm:flex-row gap-x-6 gap-y-2 py-3 pl-4 text-left cursor-pointer"
                      >
                        <div className="flex relative flex-1 flex-col gap-1">
                          <div className="flex relative uppercase text-bright">
                            {open ? "[-] " : "[+] "}
                            {piece.title}
                          </div>
                          <div className="flex relative text-xs break-all text-foreground/70">
                            {piece.id}
                          </div>
                        </div>
                        <div className="flex relative shrink-0 flex-row gap-5 pr-4 text-sm">
                          {[
                            [QUEUE_TEXT.points, piece.points],
                            [QUEUE_TEXT.attempts, piece.attempts],
                          ].map(([label, value]) => (
                            <div
                              key={label}
                              className="flex relative flex-col"
                            >
                              <div className="flex relative text-xs uppercase tracking-widest text-foreground/70">
                                {label}
                              </div>
                              <div className="flex relative text-bright">
                                {value}
                              </div>
                            </div>
                          ))}
                        </div>
                      </button>
                      {open && (
                        <div className="flex relative w-full flex-col gap-3 pl-4 pr-4 pb-4 text-sm">
                          {[
                            [QUEUE_TEXT.spec, piece.spec],
                            [QUEUE_TEXT.check, piece.check],
                            [QUEUE_TEXT.repo, piece.repo],
                          ].map(([label, value]) => (
                            <div
                              key={label}
                              className="flex relative w-full flex-col"
                            >
                              <div className="flex relative text-xs uppercase tracking-widest text-foreground/70">
                                {label}
                              </div>
                              <div className="flex relative break-all">
                                {value}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            );
          })}
          <div className="flex relative w-full rule-code" />
        </div>
      </div>

      <Agents piece={picked} />

      <Ledger ledger={ledger} scores={scores} />

      <div className="flex relative w-full flex-col gap-4">
        <div className="flex relative font-dos text-2xl sm:text-4xl uppercase leading-none text-bright">
          {QUEUE_TEXT.seal}
        </div>
        <div className="flex relative w-full rule-code" />
        <div className="flex relative w-full max-w-3xl text-sm sm:text-base text-foreground/80">
          {QUEUE_TEXT.sealNote}
        </div>
        <div className="flex relative w-full flex-col gap-2 text-sm sm:text-base">
          <div className="flex relative break-all text-bright">{seal.root}</div>
          <div className="flex relative w-full flex-row flex-wrap gap-x-8 gap-y-1">
            <div className="flex relative flex-row gap-2">
              <div className="flex relative text-xs uppercase tracking-widest text-foreground/70">
                {QUEUE_TEXT.sealCount}
              </div>
              <div className="flex relative text-bright">{seal.count}</div>
            </div>
            <div className="flex relative flex-row gap-2">
              <div className="flex relative text-xs uppercase tracking-widest text-foreground/70">
                {QUEUE_TEXT.sealContract}
              </div>
              {SEAL_ADDRESS ? (
                <a
                  href={`${SEAL_EXPLORER}${SEAL_ADDRESS}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex relative break-all underline text-bright"
                >
                  {SEAL_ADDRESS}
                </a>
              ) : (
                <div className="flex relative text-foreground/50">
                  {QUEUE_TEXT.sealUnset}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
