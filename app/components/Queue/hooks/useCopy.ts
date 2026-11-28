import { useEffect, useState } from "react";
import { COPY_HOLD } from "../../../lib/constants";
import { CopyState } from "../types/queue.types";

const useCopy = (): CopyState => {
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), COPY_HOLD);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = (text: string) => {
    navigator.clipboard
      .writeText(text)
      .then(() => setCopied(true))
      .catch((err) => console.log(err));
  };

  return { copied, copy };
};

export default useCopy;
