export const short = (address: string): string =>
  `${address.slice(0, 6)}…${address.slice(-4)}`;
