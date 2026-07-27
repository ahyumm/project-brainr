'use client';

import { useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

function LoadingContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const mode = searchParams.get('mode') || 'gambar';
  const category = searchParams.get('category') || 'buah';

  useEffect(() => {
    // Pindah otomatis ke /gameplay setelah 2 detik
    const timer = setTimeout(() => {
      router.push(`/gameplay?mode=${mode}&category=${category}`);
    }, 2000);

    return () => clearTimeout(timer);
  }, [router, mode, category]);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-[#BCE4F0] p-6 text-center">
      <div className="text-8xl animate-bounce mb-6">⏳</div>
      <h2 className="text-3xl md:text-4xl font-black text-white drop-shadow-[0_3px_0_#2B93A5] mb-2 uppercase">
        MENYIAPKAN SOAL...
      </h2>
      <p className="text-sm font-bold text-[#0B7285]">Siapkan dirimu ya!</p>
    </main>
  );
}

export default function LoadingPage() {
  return (
    <Suspense fallback={
      <main className="min-h-screen flex flex-col items-center justify-center bg-[#BCE4F0] p-6 text-center">
        <div className="text-8xl animate-bounce mb-6">⏳</div>
        <h2 className="text-3xl md:text-4xl font-black text-white drop-shadow-[0_3px_0_#2B93A5] mb-2 uppercase">
          MEMUAT...
        </h2>
      </main>
    }>
      <LoadingContent />
    </Suspense>
  );
}