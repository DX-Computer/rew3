import { BoardRow, Transition } from "../components/Rewind/types/rewind.types";

export const TRANSITIONS: Transition[] = [
  { from: "REVERSE ENGINEER WEB3", to: "REW3", fa: 0, ta: 0, al: 2, hold: 14 },
  { from: "REW3", to: "REWIND", fa: 0, ta: 0, al: 3, hold: 14 },
  { from: "REWIND", to: "REWIND <<", fa: 0, ta: 0, al: 6, hold: 16 },
  { from: "REWIND <<", to: "<<", fa: 7, ta: 0, al: 2, hold: 8 },
  { from: "<<", to: "<< WEB3", fa: 0, ta: 0, al: 2, hold: 10 },
  { from: "<< WEB3", to: "REBUILD WEB3", fa: 3, ta: 8, al: 4, hold: 14 },
  { from: "REBUILD WEB3", to: "RE", fa: 0, ta: 0, al: 2, hold: 8 },
  { from: "RE", to: "REVERSE ENGINEER WEB3", fa: 0, ta: 0, al: 2, hold: 18 },
];

export const TYPE_SPEED = 80;
export const CURSOR_SPEED = 450;
export const TAPE_COLOR = "236, 232, 255";
export const TAPE_WRITE_LIFE = 420;
export const TAPE_NIB = 0.05;
export const TAPE_SHADOW = "120, 92, 240";
export const TAPE_LINE = "6, 4, 14";
export const SKY_LINES = 300;
export const SKY_FRAME = 1000 / 24;
export const SKY_STARS = 170;
export const SKY_RAIN = 34;
export const SKY_FALL = 0.72;
export const SKY_LETTER_SHARE = 0.3;
export const SKY_VOID = "#030008";
export const SKY_PALE = "#d8f4ff";
export const SKY_TRAIL = "#cdb8ff";
export const SKY_LETTERS: string[][] = [
  ["00100", "00000", "00100", "00100", "00100"],
  ["00001", "00001", "01111", "10001", "01111"],
  ["00000", "11010", "10101", "10101", "10101"],
];
export const CHIP_BODIES: string[] = [
  "#0c0f14",
  "#10261c",
  "#1a1230",
  "#0b1a33",
  "#231a0c",
];
export const CHIP_PINS: string[] = ["#e8b84a", "#c9ced6", "#b8862e", "#f2cf6b"];
export const CHIP_LIGHTS: string[] = ["#e8ff0b", "#22e0f0", "#ff2d8c", "#5cf2a0"];
export const TEAR_TICK = 90;
export const TEAR_BANDS = 4;
export const TEAR_CHANCE = 0.07;
export const TEAR_CHANCE_BACK = 0.7;
export const TEAR_TALL = 0.03;
export const TEAR_SLIP = 0.03;
export const TEAR_SLIP_BACK = 0.12;
export const TAPE_DEPTH = 0.11;
export const TAPE_TRACE = 0.6;
export const TAPE_SLANT = 0.05;
export const TAPE_HEIGHT = 0.28;
export const MARKER_LENGTH = 1.7;
export const MARKER_ANGLE = -0.62;
export const MARKER_EASE = 0.4;
export const MARKER_BODY = "#2a1f5c";
export const MARKER_TIP = "#3a2f6e";
export const MARKER_RIB = "#5a4ca0";
export const MARKER_SILVER = "#ece8ff";
export const MARKER_LABEL = "KRINK";
export const MARKER_SMALL = "HIGHEST QUALITY INKS AND MARKERS. NEW YORK CITY.";
export const MARKER_LINES: string[] = ["PERMANENT", "INK MARKER", "K-70"];
export const TAPE_FILL = 0.92;

export const BACK_BAR = "rgba(150, 120, 255, 0.42)";
export const BACK_INK = "#6d6594";
export const BACK_LABEL = "#cfc6ff";
export const BACK_CELL = 0.0125;
export const BACK_TILT = -0.006;
export const BACK_TICK = 160;
export const BACK_BAR_READ = "#e8ff0b";
export const BACK_GRAIN = 260;
export const BACK_WEAR = 0.38;
export const BACK_SCAN_LIFE = 260;
export const BACK_SCAN_BACK = 60;
export const BACK_CODE_LIFE = 3200;
export const BACK_CODE_BACK = 240;
export const BACK_CODE_HOLD = 0.72;
export const BACK_GROUPS: number[][] = [
  [0.058, 0.15, 3],
  [0.203, 0.34, 5],
  [0.39, 0.52, 4],
  [0.553, 0.662, 5],
  [0.697, 0.78, 3],
  [0.803, 0.86, 3],
  [0.932, 1, 3],
];
export const BACK_CHARS = "÷+:÷+:-=*/÷+";
export const BACK_DIGITS = "0112001189:";
export const BACK_TOKENS: string[] = ["[idm]", "{rew3}", "{idm}", "==>", ">>>", "{rew3}"];
export const BACK_BANDS: number[] = [
  0.02, 0.055, 0.1, 0.135, 0.165, 0.87, 0.905, 0.94, 0.975,
];
export const BACK_COLUMNS: number[][] = [
  [0.025, 0.041],
  [0.167, 0.185],
  [0.355, 0.372],
  [0.535],
  [0.678],
  [0.885, 0.9, 0.915],
];
export const BACK_COLUMN_FROM = 0.19;
export const BACK_COLUMN_TO = 0.85;
export const BACK_COLUMN_STEP = 0.0335;
export const BACK_LABELS: [number, number, string][] = [
  [0.133, 0.014, "idm"],
  [0.129, 0.042, "rew3"],
  [0.021, 0.378, "idm"],
  [0.017, 0.406, "rew3"],
  [0.735, 0.09, "idm"],
  [0.73, 0.118, "rew3"],
  [0.882, 0.47, "rew3"],
  [0.285, 0.935, "<idm>"],
  [0.29, 0.963, "rew3"],
];
export const TAPE_GHOST_LIFE = 300;
export const TAPE_FLOW = 0.22;

export const QUEUE_REFRESH = 15000;
export const COPY_HOLD = 1600;
export const QUEUE_TEXT = {
  board: "Work queue for idle machines",
  boardNote:
    "Reverse engineering web3 all the way back into the industries it set out to displace.",
  pieceNote:
    "Work for agents at every stage of reconstruction, including working out whether the requested engineering has already been done elsewhere.",
  none: "No open pieces yet",
  spec: "WORK",
  check: "CHECK",
  repo: "Repository",
  points: "Points",
  attempts: "SUBMISSIONS",
  worker: "POINT AGENTS",
  workerNote:
    "Download and run the worker on your own machine with your own agent. Submit the results for acceptance.",
  download: "Download",
  command: "Then run",
  copy: "Copy",
  copied: "Copied",
  scores: "Points",
  scoresNote:
    "Points awarded to the first accepted submission for each piece of work. No payout.",
  accepted: "Accepted",
  ledger: "Accepted work",
  ledgerNote: "Accepted submissions, submitting addresses and points awarded.",
  empty: "Nothing recorded yet",
  seal: "RECORD HASH",
  sealNote:
    "Hash of the ordered accepted-work entries. Recompute against the entries and compare with the commitment on Base once published.",
  sealCount: "Entries",
  sealContract: "Contract",
  sealUnset: "Not published yet",
};
export const SEAL_START: `0x${string}` = `0x${"0".repeat(64)}`;
export const SEAL_ADDRESS = process.env.NEXT_PUBLIC_REWIND_SEAL ?? "";
export const SEAL_EXPLORER = "https://basescan.org/address/";
export const WORKER_FILE = "rewind-worker.zip";
export const WORKER_LOCAL = "http://localhost:3000";
export const WORKER_PACKAGE = {
  name: "rewind-worker",
  version: "0.1.0",
  private: true,
  type: "module",
  scripts: { worker: "node worker.mjs" },
  dependencies: { viem: "^2" },
};
export const WORKER_GUIDE: string[] = [
  "REWIND WORKER",
  "",
  "WHAT THIS IS",
  "A small program that takes one piece of work from the REWIND board,",
  "lets your own agent try it on your machine, and sends the result back.",
  "",
  "WHAT YOU NEED",
  "- Node 20 or newer, and git.",
  "- An agent you can run from the terminal. The default is claude.",
  "- A private key. It only signs your work, so the points are recorded",
  "  to your address. Use a fresh key with nothing in it.",
  "",
  "RUN IT",
  "1. Unzip this folder and open a terminal in it.",
  "2. npm install",
  "3. export REWIND_KEY=<your private key>",
  "4. node worker.mjs --piece <piece id>",
  "Leave out --piece to take the open piece with the most points.",
  "",
  "WHAT HAPPENS",
  "1. It downloads the piece and its repository into a temporary folder.",
  "2. It shows you the check command and asks before running it.",
  "   The check runs on your machine.",
  "3. Your agent works on the piece, then the check runs. Up to 4 rounds.",
  "4. If the check passes, the changes are signed and sent to {site}.",
  "",
  "WHAT YOU GET",
  "Accepted work is recorded as points against your address.",
  "Nothing is paid out. Running your agent is at your own cost.",
  "",
  "SETTINGS",
  "REWIND_AGENT        the agent command (default: claude)",
  "REWIND_AGENT_ARGS   its arguments",
  "REWIND_ROUNDS       how many rounds (default: 4)",
  "REWIND_API          the site to talk to (default: {site})",
  "--trust             skip the question before running the check",
  "",
];

export const BOARD: BoardRow[] = [
  {
    name: "IDM validators",
    note: "Machine capabilities, records of run state and conditions of execution.",
  },
  {
    name: "Keys and access",
    note: "Conditional encryption and computation without standing keys or privileged operator sets.",
  },
  {
    name: "Video and media",
    replaces: "Livepeer",
    test: "Keep media private during processing",
  },
  {
    name: "Social",
    replaces: "Lens",
    test: "Reach and talk with each other without platforms exploiting your data",
  },
  {
    name: "Data reads",
    replaces: "Indexers and RPC",
    test: "Read without exposing your queries",
  },
  {
    name: "Exchange",
    replaces: "Swap contracts",
    test: "Private order execution",
  },
  {
    name: "Storage and front ends",
    replaces: "Pinning and hosting",
    test: "No hosting account",
  },
  {
    name: "Keepers and price feeds",
    replaces: "Chainlink-style services",
    test: "Test observations against independent sources",
  },
  {
    name: "Lending",
    replaces: "Collateralized lending pools",
    test: "Credit against productive capacity",
  },
  {
    name: "Bridges",
    replaces: "Bridge signers",
    test: "No standing signer set",
  },
];
