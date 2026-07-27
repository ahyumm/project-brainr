'use client';

import Link from 'next/link';

// === GLOBAL AUDIO SYSTEM (Untuk Efek Klik - Bebas Lag) ===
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

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col justify-between items-center p-6 bg-[#BCE4F0] relative overflow-hidden select-none">
      {/* Maskot Melayang */}
      <div className="absolute top-10 left-8 text-5xl md:text-9xl animate-bounce duration-1000 pointer-events-none">🍎</div>
      <div className="absolute top-16 right-10 text-5xl md:text-9xl animate-bounce delay-100 pointer-events-none">🐱</div>
      <div className="absolute bottom-20 left-12 text-4xl md:text-9xl animate-pulse pointer-events-none">🍉</div>
      <div className="absolute bottom-24 right-12 text-5xl md:text-9xl animate-bounce delay-300 pointer-events-none">🦁</div>
      <div className="absolute top-1/2 left-4 text-4xl md:text-9xl -translate-y-1/2 pointer-events-none">🍌</div>
      <div className="absolute top-1/2 right-4 text-4xl md:text-9xl -translate-y-1/2 pointer-events-none">🐼</div>

      <div className="flex-1 flex flex-col items-center justify-center text-center z-10 my-auto">
        {/* Teks LET'S PLAY Melengkung Pas & Tidak Terpotong */}
        <div className="relative w-full max-w-lg h-32 md:h-40 mb-2 flex justify-center items-center">
          <svg viewBox="0 0 600 180" className="w-full h-full overflow-visible">
            <path id="curve" d="M 30 140 Q 300 20 570 140" fill="transparent" />
            <text className="fill-white font-black text-5xl md:text-6xl tracking-widest drop-shadow-[0_5px_0_#2B93A5]">
              <textPath href="#curve" startOffset="50%" textAnchor="middle">
                LET'S PLAY
              </textPath>
            </text>
          </svg>
        </div>

        {/* Judul BrainRush */}
        <h1 className="text-6xl md:text-8xl font-black text-[#0B7285] drop-shadow-md mb-10 tracking-wide">
          BrainRush
        </h1>

        {/* Tombol Play */}
        <Link
          href="/pilih-tebak-kata-atau-gambar"
          onClick={playClickSound}
          className="group relative inline-flex items-center justify-center px-12 py-5 text-2xl md:text-3xl font-black text-[#0B7285] bg-[#FFE066] rounded-3xl border-4 border-white shadow-[0_8px_0_#2B93A5] hover:bg-[#ffd633] hover:scale-105 active:translate-y-2 active:shadow-none transition-all cursor-pointer"
        >
          AYO MAIN
        </Link>
      </div>

      <footer className="text-center py-2 text-xs font-black text-[#0B7285]/80 z-10">
      </footer>
    </main>
  );
}