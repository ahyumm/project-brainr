'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, Suspense } from 'react';

// === GLOBAL AUDIO SYSTEM (Untuk Efek Suara Klik) ===
let globalAudioCtx: AudioContext | null = null;

const getAudioContext = () => {
  if (typeof window === 'undefined') return null;
  if (!globalAudioCtx) {
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    if (AudioCtx) globalAudioCtx = new AudioCtx();
  }
  if (globalAudioCtx && globalAudioCtx.state === 'suspended') {
    globalAudioCtx.resume();
  }
  return globalAudioCtx;
};

const playClickSound = () => {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(400, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.08);

    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.08);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.08);
  } catch (e) {}
};

function SkorContent() {
  const searchParams = useSearchParams();
  const score = searchParams.get('score') || '0';

  // === EFEK SUARA KEMENANGAN (VICTORY FANFARE) PAS HALAMAN DIBUKA ===
  useEffect(() => {
    const ctx = getAudioContext();
    if (!ctx) return;

    const fanfareNotes = [
      { freq: 261.63, duration: 0.1, delay: 0 },   // Do
      { freq: 329.63, duration: 0.1, delay: 100 }, // Mi
      { freq: 392.00, duration: 0.1, delay: 200 }, // Sol
      { freq: 523.25, duration: 0.4, delay: 300 }, // Do Tinggi!
    ];

    fanfareNotes.forEach((note) => {
      setTimeout(() => {
        try {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();

          osc.type = 'triangle';
          osc.frequency.setValueAtTime(note.freq, ctx.currentTime);

          gain.gain.setValueAtTime(0.15, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + note.duration);

          osc.connect(gain);
          gain.connect(ctx.destination);

          osc.start();
          osc.stop(ctx.currentTime + note.duration);
        } catch (e) {}
      }, note.delay);
    });
  }, []);

  return (
    <main className="min-h-screen flex flex-col justify-between items-center p-6 bg-[#BCE4F0]">
      <header className="w-full max-w-2xl text-center">
        <span className="font-black text-lg text-[#0B7285]"></span>
      </header>

      <div className="flex-1 flex flex-col items-center justify-center w-full max-w-md my-auto text-center bg-white/40 p-8 rounded-3xl border-4 border-white shadow-md">
        <div className="text-7xl mb-4 animate-bounce">🏆</div>
        
        <h2 className="text-3xl font-black text-white drop-shadow-[0_2px_0_#2B93A5] uppercase mb-2">
          PERMAINAN SELESAI!
        </h2>

        <p className="text-sm font-bold text-[#0B7285] mb-6">
          Kerja bagus! Kamu hebat sekali! 🎉
        </p>

        <div className="bg-white px-8 py-4 rounded-2xl border-4 border-[#FFE066] shadow-sm mb-8">
          <span className="text-xs font-black text-gray-400 block uppercase">TOTAL SKOR</span>
          <span className="text-5xl font-black text-[#0B7285]">{score}</span>
        </div>

        <div className="flex flex-col gap-3 w-full">
          <Link
            href="/pilih-tebak-kata-atau-gambar"
            onClick={playClickSound}
            className="w-full py-4 bg-[#FFE066] hover:bg-[#ffd633] text-[#0B7285] font-black text-lg rounded-2xl border-2 border-white shadow-md hover:scale-105 active:scale-95 transition-all text-center cursor-pointer"
          >
            🔄 MAIN LAGI YUK!
          </Link>

          <Link
            href="/"
            onClick={playClickSound}
            className="w-full py-4 bg-white/80 hover:bg-white text-[#0B7285] font-black text-sm rounded-2xl border-2 border-white shadow-sm hover:scale-105 active:scale-95 transition-all text-center cursor-pointer"
          >
            🏠 KELUAR KE MENU UTAMA
          </Link>
        </div>
      </div>

      <footer className="text-center py-2 text-xs font-black text-[#0B7285]/80">
      </footer>
    </main>
  );
}

export default function SkorPage() {
  return (
    <Suspense fallback={
      <main className="min-h-screen flex items-center justify-center bg-[#BCE4F0]">
        <div className="text-[#0B7285] font-black text-xl animate-pulse">Memuat Skor...</div>
      </main>
    }>
      <SkorContent />
    </Suspense>
  );
}