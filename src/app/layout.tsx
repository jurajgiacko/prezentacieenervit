import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ENERVIT B2B Prezentace',
  description: 'Vytvořte profesionální B2B prezentaci pro vaše partnery — ENERVIT sportovní výživa',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="cs">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
