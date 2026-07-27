'use client';

import { useEffect, useRef } from 'react';

export default function BackgroundMusic() {
  const bgmAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio('/sounds/bks.mp3');
    audio.loop = true;
    audio.volume = 0.3; // Volume 30%

    bgmAudioRef.current = audio;

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Trik autoplay browser: jalankan audio saat ada interaksi pertama
        const handleFirstInteraction = () => {
          audio.play();
          window.removeEventListener('click', handleFirstInteraction);
          window.removeEventListener('keydown', handleFirstInteraction);
        };
        window.addEventListener('click', handleFirstInteraction);
        window.addEventListener('keydown', handleFirstInteraction);
      });
    }

    return () => {
      if (bgmAudioRef.current) {
        bgmAudioRef.current.pause();
      }
    };
  }, []);

  return null; // Komponen ini hanya memutar suara di background, tidak menampilkan UI
}