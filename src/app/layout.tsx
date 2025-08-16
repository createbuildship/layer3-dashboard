import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ErrorBannerProvider from '../components/ErrorBannerProvider';
import TestBehaviorButton from '../components/TestBehaviorButton';

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Layer3 Leaderboard - Top Users & On-Chain Data",
  description: "Discover the top users of Layer3 and explore their on-chain activity, balances across multiple chains, and NFT collections.",
  keywords: ["Layer3", "Leaderboard", "Web3", "Blockchain", "NFTs", "Ethereum", "Polygon", "Arbitrum", "Optimism"],
  authors: [{ name: "Layer3 Team" }],
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
        <ErrorBannerProvider />
        <TestBehaviorButton />
      </body>
    </html>
  );
}
