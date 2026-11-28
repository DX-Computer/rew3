import { encodePacked, keccak256 } from "viem";
import { LedgerEntry, Seal } from "../../components/Queue/types/queue.types";
import { SEAL_START } from "../constants";

export const sealOf = (ledger: LedgerEntry[]): Seal => {
  let root: `0x${string}` = SEAL_START;
  ledger.forEach((entry) => {
    root = keccak256(
      encodePacked(
        ["bytes32", "string", "string", "address", "uint256", "uint256"],
        [
          root,
          entry.piece,
          entry.submission,
          entry.worker as `0x${string}`,
          BigInt(entry.points),
          BigInt(entry.at),
        ],
      ),
    );
  });
  return { root, count: ledger.length };
};
