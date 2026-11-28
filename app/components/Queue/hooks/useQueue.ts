import { useEffect, useState } from "react";
import { QUEUE_REFRESH, SEAL_START } from "../../../lib/constants";
import { QueueData } from "../types/queue.types";

const useQueue = (): QueueData => {
  const [data, setData] = useState<QueueData>({
    queue: [],
    ledger: [],
    scores: [],
    seal: { root: SEAL_START, count: 0 },
  });

  useEffect(() => {
    let live = true;
    const load = async () => {
      try {
        const response = await fetch("/api/queue", { cache: "no-store" });
        if (!response.ok) return;
        const next = (await response.json()) as QueueData;
        if (live) setData(next);
      } catch (err) {
        console.log(err);
      }
    };
    load();
    const timer = setInterval(load, QUEUE_REFRESH);
    return () => {
      live = false;
      clearInterval(timer);
    };
  }, []);

  return data;
};

export default useQueue;
