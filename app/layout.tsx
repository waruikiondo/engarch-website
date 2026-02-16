import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Engarch Consultants Limited',
  description: 'Functional & Sustainable Human Settlements',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      {/* We use standard system fonts (font-sans) to avoid Google Font timeouts */}
      <body className="antialiased font-sans text-slate-900 bg-white">
        {children}
      </body>
    </html>
  );
}