import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "REWIND",
  description: "Reverse engineering web3 and rebuilding it.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full">
      <body className="flex relative min-h-full flex-col">{children}</body>
    </html>
  );
}
