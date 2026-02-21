import type { Metadata } from 'next';
import { Outfit, Inter } from 'next/font/google';
import './globals.css';

const outfit = Outfit({ subsets: ['latin'], variable: '--font-heading' });
const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: 'Pure Desi Haryanvi | Best Haryanvi Music Studio & Publishing Platform',
  description: 'Professional music production studio and music publishing company dedicated to creating, distributing, and promoting original Desi and Haryanvi music.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable}`}>
      <body className={`font-sans antialiased text-white bg-black min-h-screen flex flex-col`}>
        {children}
      </body>
    </html>
  );
}
