import type { Metadata } from 'next';
import './globals.css';
import BackgroundMusic from './BackgroundMusic';

export const metadata: Metadata = {
  title: 'BrainRush - Game Edukasi Anak',
  description: 'Game tebak kata dan gambar untuk anak-anak',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="antialiased select-none font-sans bg-[#BCE4F0]">
        <BackgroundMusic />
        {children}
      </body>
    </html>
  );
}