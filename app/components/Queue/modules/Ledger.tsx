import { QUEUE_TEXT } from "../../../lib/constants";
import { short } from "../../../lib/helpers/format";
import { LedgerEntry, Score } from "../types/queue.types";

export default function Ledger({
  ledger,
  scores,
}: {
  ledger: LedgerEntry[];
  scores: Score[];
}) {
  return (
    <div className="flex relative w-full flex-col md:flex-row gap-12 md:gap-8">
      <div className="flex relative w-full flex-1 flex-col gap-4">
        <div className="flex relative font-dos text-2xl sm:text-4xl uppercase leading-none text-bright">
          {QUEUE_TEXT.scores}
        </div>
        <div className="flex relative w-full rule-code" />
        <div className="flex relative text-sm sm:text-base text-foreground/80">
          {QUEUE_TEXT.scoresNote}
        </div>
        <div className="flex relative w-full flex-col text-sm sm:text-base">
          <div className="flex relative w-full flex-row gap-4 py-1 text-xs uppercase tracking-widest text-foreground/70">
            <div className="flex relative flex-1"></div>
            <div className="flex relative w-20 justify-end">
              {QUEUE_TEXT.points}
            </div>
            <div className="flex relative w-20 justify-end">
              {QUEUE_TEXT.accepted}
            </div>
            <div className="flex relative w-20 justify-end">
              {QUEUE_TEXT.attempts}
            </div>
          </div>
          {scores.length === 0 && (
            <div className="flex relative py-2 text-xs uppercase tracking-widest text-foreground/50">
              {QUEUE_TEXT.empty}
            </div>
          )}
          {scores.map((score) => (
            <div
              key={score.worker}
              className="flex relative w-full flex-row gap-4 border-b border-ink/60 py-2"
            >
              <div className="flex relative flex-1 text-bright">
                {short(score.worker)}
              </div>
              <div className="flex relative w-20 justify-end text-bright">
                {score.points}
              </div>
              <div className="flex relative w-20 justify-end">
                {score.accepted}
              </div>
              <div className="flex relative w-20 justify-end">
                {score.attempts}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="flex relative w-full flex-1 flex-col gap-4">
        <div className="flex relative font-dos text-2xl sm:text-4xl uppercase leading-none text-bright">
          {QUEUE_TEXT.ledger}
        </div>
        <div className="flex relative w-full rule-code" />
        <div className="flex relative text-sm sm:text-base text-foreground/80">
          {QUEUE_TEXT.ledgerNote}
        </div>
        <div className="flex relative w-full flex-col text-sm sm:text-base">
          {ledger.length === 0 && (
            <div className="flex relative py-2 text-xs uppercase tracking-widest text-foreground/50">
              {QUEUE_TEXT.empty}
            </div>
          )}
          {ledger.map((entry) => (
            <div
              key={entry.submission}
              className="flex relative w-full flex-row flex-wrap gap-x-6 gap-y-1 border-b border-ink/60 py-2"
            >
              <div className="flex relative text-bright">
                {short(entry.worker)}
              </div>
              <div className="flex relative flex-1 break-all">{entry.piece}</div>
              <div className="flex relative text-bright">{entry.points}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
