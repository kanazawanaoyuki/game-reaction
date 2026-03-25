import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '反射神経ゲーム',
  description: 'Next.js + React + TypeScript で作るシンプルな反射神経ゲーム',
};

type RootLayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
