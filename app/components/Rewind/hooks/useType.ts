import { useEffect, useState } from "react";
import { CURSOR_SPEED, TRANSITIONS, TYPE_SPEED } from "../../../lib/constants";
import { Transition, TypeFrame, TypeState } from "../types/rewind.types";

const parts = (t: Transition) => {
  const anchor = t.from.slice(t.fa, t.fa + t.al);
  const aPre = t.from.slice(0, t.fa);
  const aSuf = t.from.slice(t.fa + t.al);
  const bPre = t.to.slice(0, t.ta);
  const bSuf = t.to.slice(t.ta + t.al);
  return { anchor, aPre, aSuf, bPre, bSuf };
};

const totalLen = (t: Transition): number => {
  const { anchor, aPre, aSuf, bPre, bSuf } = parts(t);
  const travel = aPre.length > 0 || bPre.length > 0 ? anchor.length : 0;
  return (
    aSuf.length + aPre.length + bPre.length + bSuf.length + travel * 2 + t.hold
  );
};

const frame = (t: Transition, k: number): TypeFrame => {
  const { anchor, aPre, aSuf, bPre, bSuf } = parts(t);
  const aLen = anchor.length;
  const travel = aPre.length > 0 || bPre.length > 0 ? aLen : 0;
  const s1 = aSuf.length;
  const s2 = s1 + travel;
  const s3 = s2 + aPre.length;
  const s4 = s3 + bPre.length;
  const s5 = s4 + travel;
  const s6 = s5 + bSuf.length;

  if (k <= s1) {
    const text = aPre + anchor + aSuf.slice(0, aSuf.length - k);
    return { text, cursorPos: text.length };
  }
  if (k <= s2) {
    return {
      text: aPre + anchor,
      cursorPos: aPre.length + aLen - (k - s1),
    };
  }
  if (k <= s3) {
    const pre = aPre.slice(0, aPre.length - (k - s2));
    return { text: pre + anchor, cursorPos: pre.length };
  }
  if (k <= s4) {
    const pre = bPre.slice(0, k - s3);
    return { text: pre + anchor, cursorPos: pre.length };
  }
  if (k <= s5) {
    return { text: bPre + anchor, cursorPos: bPre.length + (k - s4) };
  }
  if (k <= s6) {
    const text = bPre + anchor + bSuf.slice(0, k - s5);
    return { text, cursorPos: text.length };
  }
  return { text: t.to, cursorPos: t.to.length };
};

const useType = (): TypeState => {
  const [ti, setTi] = useState<number>(0);
  const [k, setK] = useState<number>(0);
  const [cursorOn, setCursorOn] = useState<boolean>(true);

  useEffect(() => {
    const id = setInterval(() => {
      if (k < totalLen(TRANSITIONS[ti])) setK(k + 1);
      else {
        setTi((ti + 1) % TRANSITIONS.length);
        setK(0);
      }
    }, TYPE_SPEED);
    return () => clearInterval(id);
  }, [ti, k]);

  useEffect(() => {
    const id = setInterval(() => setCursorOn((v) => !v), CURSOR_SPEED);
    return () => clearInterval(id);
  }, []);

  const { text, cursorPos } = frame(TRANSITIONS[ti], k);

  return { text, cursorPos, cursorOn };
};

export default useType;
