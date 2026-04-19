import type { Metadata } from 'next';
import './globals.css';
import { GameShell } from '@/components/game-shell';

export const metadata: Metadata = {
  title: 'Life Gamifier',
  description: 'Turn your real life into an RPG. Earn XP, level up, and become the hero of your own story.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'><rect x='2' y='2' width='12' height='12' fill='%23f59e0b' rx='2'/><rect x='6' y='4' width='2' height='2' fill='%230f0f13'/><rect x='8' y='4' width='2' height='2' fill='%230f0f13'/><rect x='5' y='8' width='6' height='2' fill='%230f0f13' rx='1'/></svg>" />
      </head>
      <body className="font-body antialiased">
        <GameShell>{children}</GameShell>
      </body>
    </html>
  );
}
