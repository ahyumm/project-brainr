'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

// === GLOBAL AUDIO SYSTEM (SFX Klik) ===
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

function TebakBuahAtauHewanContent() {
  const searchParams = useSearchParams();
  const mode = searchParams.get('mode') || 'gambar';

  return (
    <main className="min-h-screen flex flex-col justify-between items-center p-6 bg-[#BCE4F0]">
      <header className="w-full max-w-2xl flex justify-between items-center">
        <Link 
          href="/pilih-tebak-kata-atau-gambar" 
          onClick={playClickSound}
          className="px-4 py-2 bg-white/80 hover:bg-white text-[#0B7285] text-xs font-black rounded-xl border-2 border-white shadow-sm transition-all active:scale-95"
        >
          ← KEMBALI
        </Link>
        <span className="font-black text-lg text-[#0B7285]">BrainRush</span>
      </header>

      <div className="flex-1 flex flex-col items-center justify-center w-full max-w-2xl my-auto">
        <h2 className="text-3xl md:text-4xl font-black text-white drop-shadow-[0_3px_0_#2B93A5] mb-8 text-center uppercase">
          PILIH KATEGORI
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
          <Link
            href={`/menyiapkan-soal?mode=${mode}&category=buah`}
            onClick={playClickSound}
            className="bg-[#FF99C8] hover:bg-[#f088b7] border-4 border-white rounded-3xl p-8 md:p-10 min-h-[260px] flex flex-col items-center justify-center shadow-[0_8px_0_#2B93A5] hover:scale-105 active:scale-95 transition-all text-center group cursor-pointer"
          >
            <div className="text-7xl mb-4 group-hover:scale-110 transition-transform">🍉</div>
            <span className="text-2xl md:text-3xl font-black text-white uppercase">
              BUAH
            </span>
          </Link>

          <Link
            href={`/menyiapkan-soal?mode=${mode}&category=hewan`}
            onClick={playClickSound}
            className="bg-[#FCF6BD] hover:bg-[#ebd082] border-4 border-white rounded-3xl p-8 md:p-10 min-h-[260px] flex flex-col items-center justify-center shadow-[0_8px_0_#2B93A5] hover:scale-105 active:scale-95 transition-all text-center group cursor-pointer"
          >
            <div className="text-7xl mb-4 group-hover:scale-110 transition-transform">🐱</div>
            <span className="text-2xl md:text-3xl font-black text-[#0B7285] uppercase">
              HEWAN
            </span>
          </Link>
        </div>
      </div>

      <footer className="text-center py-2 text-xs font-black text-[#0B7285]/80">
      </footer>
    </main>
  );
}

export default function TebakBuahAtauHewanPage() {
  return (
    <Suspense fallback={
      <main className="min-h-screen flex items-center justify-center bg-[#BCE4F0]">
        <div className="text-[#0B7285] font-black text-xl animate-pulse">Memuat...</div>
      </main>
    }>
      <TebakBuahAtauHewanContent />
    </Suspense>
  );
}