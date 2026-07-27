'use client';

import { useState, useEffect, useRef, useCallback, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';

// === GLOBAL AUDIO SYSTEM (SFX) ===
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

const playCorrectSound = () => {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(523.25, ctx.currentTime);
    osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.1);
    osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.2);
    gain.gain.setValueAtTime(0.2, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.35);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.35);
  } catch (e) {}
};

const playWrongSound = () => {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(220, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(110, ctx.currentTime + 0.25);
    gain.gain.setValueAtTime(0.2, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.25);
  } catch (e) {}
};

const quizData: any = {
  buah: {
    gambar: [
      { question: "Yang manakah buah NANAS?", options: ["🍎", "🍍", "🍉"], answer: "🍍" },
      { question: "Yang manakah buah SEMANGKA?", options: ["🍉", "🍇", "🍌"], answer: "🍉" },
      { question: "Yang manakah buah APEL?", options: ["🍒", "🍊", "🍎"], answer: "🍎" },
      { question: "Yang manakah buah PISANG?", options: ["🍌", "🍋", "🥭"], answer: "🍌" },
      { question: "Yang manakah buah ANGGUR?", options: ["🍓", "🍇", "🥝"], answer: "🍇" },
      { question: "Yang manakah buah STROBERI?", options: ["🍓", "🍅", "🍒"], answer: "🍓" },
      { question: "Yang manakah buah JERUK?", options: ["🍋", "🍊", "🍑"], answer: "🍊" },
      { question: "Yang manakah buah CERI?", options: ["🍒", "🍓", "🍎"], answer: "🍒" },
      { question: "Yang manakah buah MANGGA?", options: ["🥭", "🍐", "🥑"], answer: "🥭" },
      { question: "Yang manakah buah ALPUKAT?", options: ["🥝", "🥑", "🍏"], answer: "🥑" }
    ],
    kata: [
      { clue: "Buah berduri dan baunya sangat menyengat", displayImage: "https://cdn.jsdelivr.net/gh/twitter/twemoji@latest/assets/72x72/1f348.png", placeholders: ["D", "U", "", "I", "A", "N"], answer: "durian" },
      { clue: "Buah kecil berwarna merah, sering ada di atas kue tart", displayImage: "https://cdn.jsdelivr.net/gh/twitter/twemoji@latest/assets/72x72/1f352.png", placeholders: ["C", "", "R", "I"], answer: "ceri" },
      { clue: "Buah berkulit kuning panjang, makanan favorit monyet", displayImage: "https://cdn.jsdelivr.net/gh/twitter/twemoji@latest/assets/72x72/1f34c.png", placeholders: ["P", "I", "", "A", "N", "G"], answer: "pisang" },
      { clue: "Buah berwarna merah dan renyah saat digigit", displayImage: "https://cdn.jsdelivr.net/gh/twitter/twemoji@latest/assets/72x72/1f34e.png", placeholders: ["A", "", "E", "L"], answer: "apel" },
      { clue: "Buah berbentuk bulat besar, dalamnya merah segar banyak air", displayImage: "https://cdn.jsdelivr.net/gh/twitter/twemoji@latest/assets/72x72/1f349.png", placeholders: ["S", "E", "", "A", "N", "G", "K", "A"], answer: "semangka" },
      { clue: "Buah asam manis berwarna oranye kaya vitamin C", displayImage: "https://cdn.jsdelivr.net/gh/twitter/twemoji@latest/assets/72x72/1f34a.png", placeholders: ["J", "", "R", "U", "K"], answer: "jeruk" },
      { clue: "Buah kecil berkelompok berwarna ungu atau hijau", displayImage: "https://cdn.jsdelivr.net/gh/twitter/twemoji@latest/assets/72x72/1f347.png", placeholders: ["A", "N", "", "G", "U", "R"], answer: "anggur" },
      { clue: "Buah berdaging mentega yang biasanya dijadikan jus berlemak baik", displayImage: "https://cdn.jsdelivr.net/gh/twitter/twemoji@latest/assets/72x72/1f951.png", placeholders: ["A", "L", "", "U", "K", "A", "T"], answer: "alpukat" },
      { clue: "Buah tropis berserat madu berwarna kuning jika matang", displayImage: "https://cdn.jsdelivr.net/gh/twitter/twemoji@latest/assets/72x72/1f9ad.png", placeholders: ["M", "A", "", "G", "G", "A"], answer: "mangga" },
      { clue: "Buah berkulit kasar cokelat dengan mahkota daun tajam", displayImage: "https://cdn.jsdelivr.net/gh/twitter/twemoji@latest/assets/72x72/1f34d.png", placeholders: ["N", "", "N", "A", "S"], answer: "nanas" }
    ]
  },
  hewan: {
    gambar: [
      { question: "Yang manakah hewan PANDA?", options: ["🐶", "🐼", "🐨"], answer: "🐼" },
      { question: "Yang manakah hewan SINGA?", options: ["🐱", "🦁", "🐰"], answer: "🦁" },
      { question: "Yang manakah hewan GAJAH?", options: ["🐷", "🐮", "🐘"], answer: "🐘" },
      { question: "Yang manakah hewan JERAPAH?", options: ["🦒", "🦌", "🐎"], answer: "🦒" },
      { question: "Yang manakah hewan MONYET?", options: ["🦊", "🐵", "🐻"], answer: "🐵" },
      { question: "Yang manakah hewan PENGUIN?", options: ["🐔", "🦆", "🐧"], answer: "🐧" },
      { question: "Yang manakah hewan KELINCI?", options: ["🐰", "🐹", "🐭"], answer: "🐰" },
      { question: "Yang manakah hewan BUAYA?", options: ["🦎", "🐊", "🐢"], answer: "🐊" },
      { question: "Yang manakah hewan KATAK?", options: ["🐸", "🐍", "🐛"], answer: "🐸" },
      { question: "Yang manakah hewan AYAM?", options: ["🦆", "🦅", "🐔"], answer: "🐔" }
    ],
    kata: [
      { clue: "Hewan mamalia besar berbelalai panjang", displayImage: "https://cdn.jsdelivr.net/gh/twitter/twemoji@latest/assets/72x72/1f418.png", placeholders: ["G", "A", "", "A", ""], answer: "gajah" },
      { clue: "Burung kutub yang tidak bisa terbang tapi jago berenang", displayImage: "https://cdn.jsdelivr.net/gh/twitter/twemoji@latest/assets/72x72/1f427.png", placeholders: ["P", "E", "N", "", "U", "", "N"], answer: "penguin" },
      { clue: "Hewan pemakan bambu berbulu hitam dan putih asal Tiongkok", displayImage: "https://cdn.jsdelivr.net/gh/twitter/twemoji@latest/assets/72x72/1f43c.png", placeholders: ["P", "", "N", "", "A"], answer: "panda" },
      { clue: "Raja hutan berambut lebat dan bersuara ngauman keras", displayImage: "https://cdn.jsdelivr.net/gh/twitter/twemoji@latest/assets/72x72/1f981.png", placeholders: ["S", "", "N", "", "A"], answer: "singa" },
      { clue: "Hewan berleher sangat panjang untuk memakan daun tinggi", displayImage: "https://cdn.jsdelivr.net/gh/twitter/twemoji@latest/assets/72x72/1f992.png", placeholders: ["J", "E", "", "A", "", "A", ""], answer: "jerapah" },
      { clue: "Hewan melompat berkuping panjang yang suka makan wortel", displayImage: "https://cdn.jsdelivr.net/gh/twitter/twemoji@latest/assets/72x72/1f430.png", placeholders: ["K", "E", "", "I", "N", "", "I"], answer: "kelinci" },
      { clue: "Hewan reptil purba rawa berdarah dingin dan bergigi tajam", displayImage: "https://cdn.jsdelivr.net/gh/twitter/twemoji@latest/assets/72x72/1f40a.png", placeholders: ["B", "", "A", "", "A"], answer: "buaya" },
      { clue: "Hewan kecil amfibi bersuara kung-kek yang jago melompat", displayImage: "https://cdn.jsdelivr.net/gh/twitter/twemoji@latest/assets/72x72/1f438.png", placeholders: ["K", "A", "", "A", ""], answer: "katak" },
      { clue: "Hewan peliharaan yang suka mengeong dan mengejar tikus", displayImage: "https://cdn.jsdelivr.net/gh/twitter/twemoji@latest/assets/72x72/1f431.png", placeholders: ["K", "", "C", "", "N", "G"], answer: "kucing" },
      { clue: "Serangga terbang madu bergaris kuning hitam yang punya sengat", displayImage: "https://cdn.jsdelivr.net/gh/twitter/twemoji@latest/assets/72x72/1f41d.png", placeholders: ["L", "E", "", "", "H"], answer: "lebah" }
    ]
  }
};

function GameplayContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const rawMode = searchParams.get('mode') || 'gambar';
  const rawCategory = searchParams.get('category') || 'buah';
  const mode = rawMode.toLowerCase();
  const category = rawCategory.toLowerCase();

  const [questions, setQuestions] = useState<any[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [timeLeft, setTimeLeft] = useState(15);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [feedback, setFeedback] = useState('');

  const [currentSlots, setCurrentSlots] = useState<string[]>([]);
  const [availableLetters, setAvailableLetters] = useState<{ id: number; char: string; used: boolean }[]>([]);

  const timerRef = useRef<any>(null);

  const finishGame = useCallback((finalScore: number, remainingLives: number) => {
    setTimeout(() => {
      router.push(`/skor?score=${finalScore}&lives=${remainingLives}`);
    }, 1200);
  }, [router]);

  useEffect(() => {
    const selectedCategory = quizData[category] ? category : 'buah';
    const selectedMode = quizData[selectedCategory][mode] ? mode : 'gambar';

    setQuestions(quizData[selectedCategory][selectedMode]);
  }, [category, mode]);

  useEffect(() => {
    if (questions.length > 0 && mode === 'kata') {
      const q = questions[currentIndex];
      if (!q) return;

      setCurrentSlots([...q.placeholders]);

      const fullAnswer = q.answer.toUpperCase().split('');
      const missingChars: string[] = [];

      q.placeholders.forEach((char: string, idx: number) => {
        if (char === "") {
          missingChars.push(fullAnswer[idx]);
        }
      });

      const randomAlphabet = ['A', 'B', 'C', 'D', 'E', 'G', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'R', 'S', 'T', 'U'];
      const extraChars = randomAlphabet
        .filter((c) => !missingChars.includes(c))
        .sort(() => 0.5 - Math.random())
        .slice(0, 3);

      const allChoices = [...missingChars, ...extraChars].sort(() => 0.5 - Math.random());

      setAvailableLetters(
        allChoices.map((char, index) => ({
          id: index,
          char: char,
          used: false
        }))
      );
    }
  }, [currentIndex, questions, mode]);

  const currentQ = questions[currentIndex];

  const handleTimeout = useCallback(() => {
    if (!currentQ) return;
    setHasAnswered(true);
    playWrongSound();
    setFeedback(`Waktu habis! Kunci jawaban: ${currentQ.answer.toUpperCase()} ⏰`);
    setLives((prev) => {
      const next = prev - 1;
      if (next <= 0) finishGame(score, 0);
      return next;
    });
  }, [currentQ, score, finishGame]);

  useEffect(() => {
    if (!hasAnswered && questions.length > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            handleTimeout();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [currentIndex, hasAnswered, questions, handleTimeout]);

  const checkAnswer = (userAns: string) => {
    if (hasAnswered || !currentQ) return;
    clearInterval(timerRef.current);
    setHasAnswered(true);

    const isCorrect = userAns.toLowerCase().trim() === currentQ.answer.toLowerCase();
    if (isCorrect) {
      playCorrectSound();
      const newScore = score + 10;
      setScore(newScore);
      setFeedback('Benar! Poin +10 🎉');
    } else {
      playWrongSound();
      setFeedback(`Salah! Jawaban yang betul: ${currentQ.answer.toUpperCase()} ❌`);
      setLives((prev) => {
        const next = prev - 1;
        if (next <= 0) finishGame(score, 0);
        return next;
      });
    }
  };

  const handleSelectLetter = (letterItem: { id: number; char: string; used: boolean }) => {
    if (hasAnswered || letterItem.used) return;
    playClickSound();

    const emptySlotIndex = currentSlots.findIndex((slot) => slot === "");
    if (emptySlotIndex === -1) return;

    const updatedSlots = [...currentSlots];
    updatedSlots[emptySlotIndex] = letterItem.char;
    setCurrentSlots(updatedSlots);

    setAvailableLetters((prev) =>
      prev.map((item) => (item.id === letterItem.id ? { ...item, used: true } : item))
    );

    if (!updatedSlots.includes("")) {
      checkAnswer(updatedSlots.join(""));
    }
  };

  const handleRemoveLetterFromSlot = (index: number) => {
    if (hasAnswered || !currentQ) return;
    if (currentQ.placeholders[index] !== "") return;

    const charToRemove = currentSlots[index];
    if (!charToRemove) return;
    playClickSound();

    const updatedSlots = [...currentSlots];
    updatedSlots[index] = "";
    setCurrentSlots(updatedSlots);

    setAvailableLetters((prev) => {
      const targetIndex = prev.findIndex((item) => item.char === charToRemove && item.used);
      if (targetIndex !== -1) {
        const copy = [...prev];
        copy[targetIndex] = { ...copy[targetIndex], used: false };
        return copy;
      }
      return prev;
    });
  };

  const handleNext = () => {
    playClickSound();
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(currentIndex + 1);
      setHasAnswered(false);
      setFeedback('');
      setTimeLeft(15);
    } else {
      finishGame(score, lives);
    }
  };

  if (!currentQ) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#BCE4F0]">
        <div className="text-[#0B7285] font-black text-xl animate-pulse">Memuat Permainan...</div>
      </main>
    );
  }

  return (
    <main className="min-h-screen flex flex-col justify-between items-center p-6 bg-[#BCE4F0]">
      <header className="w-full max-w-2xl flex justify-between items-center">
        <Link 
          href="/tebak-buah-atau-hewan" 
          onClick={playClickSound}
          className="px-4 py-2 bg-white/80 hover:bg-white text-[#0B7285] text-xs font-black rounded-xl border-2 border-white shadow-sm transition-all"
        >
          ← KELUAR
        </Link>

        <div className="flex items-center gap-4 bg-white/70 px-4 py-2 rounded-2xl border-2 border-white shadow-sm">
          <div className="flex gap-1">
            {Array.from({ length: 3 }).map((_, i) => (
              <span key={i} className={i < lives ? 'opacity-100' : 'opacity-20 grayscale'}>❤️</span>
            ))}
          </div>
          <span className="font-black text-sm text-[#0B7285]">SKOR: {score}</span>
          <span className="text-xs font-bold text-gray-600">⏱️ {timeLeft}s</span>
        </div>
      </header>

      <div className="flex-1 flex flex-col items-center justify-center w-full max-w-lg my-auto">
        <div className="mb-2 text-xs font-black text-[#0B7285]/70 uppercase tracking-widest">
          SOAL {currentIndex + 1} DARI {questions.length}
        </div>

        {mode === 'gambar' ? (
          <div className="w-full text-center">
            <h2 className="text-2xl md:text-3xl font-black text-white drop-shadow-[0_2px_0_#2B93A5] mb-8 uppercase">
              {currentQ.question}
            </h2>
            <div className="grid grid-cols-3 gap-4">
              {currentQ.options.map((opt: string, idx: number) => (
                <button
                  key={idx}
                  disabled={hasAnswered}
                  onClick={() => checkAnswer(opt)}
                  className="bg-[#FFE066] hover:bg-[#ffd633] border-4 border-white rounded-3xl p-6 text-5xl md:text-6xl shadow-md transition-all hover:scale-105 active:scale-95 disabled:opacity-50 cursor-pointer"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="w-full flex flex-col items-center">
            <div className="bg-white/50 p-4 rounded-3xl border-4 border-white mb-3 shadow-sm flex items-center justify-center min-w-[120px] min-h-[120px]">
              <img 
                src={currentQ.displayImage} 
                alt={currentQ.answer || "Petunjuk Gambar"} 
                className="w-24 h-24 object-contain"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
            </div>
            
            <p className="text-xs md:text-sm font-bold text-[#0B7285] bg-white/70 px-4 py-1.5 rounded-xl mb-6 shadow-sm text-center italic max-w-md">
              "{currentQ.clue}"
            </p>

            <div className="flex gap-2 mb-8 flex-wrap justify-center">
              {currentSlots.map((char: string, idx: number) => {
                const isOriginalEmpty = currentQ.placeholders[idx] === "";
                return (
                  <button
                    key={idx}
                    disabled={!isOriginalEmpty || hasAnswered}
                    onClick={() => handleRemoveLetterFromSlot(idx)}
                    className={`w-11 h-11 md:w-13 md:h-13 border-4 border-white font-black text-xl md:text-2xl rounded-2xl flex items-center justify-center uppercase shadow-md transition-all ${
                      isOriginalEmpty
                        ? 'bg-[#FFE066] text-[#0B7285] hover:scale-105 active:scale-95 cursor-pointer'
                        : 'bg-[#38B6FF] text-white cursor-default'
                    }`}
                  >
                    {char}
                  </button>
                );
              })}
            </div>

            <p className="text-xs font-black text-[#0B7285] uppercase tracking-wider mb-2">
              PILIH HURUF UNTUK MENGISI:
            </p>
            <div className="flex gap-2.5 flex-wrap justify-center">
              {availableLetters.map((item) => (
                <button
                  key={item.id}
                  disabled={item.used || hasAnswered}
                  onClick={() => handleSelectLetter(item)}
                  className="w-11 h-11 bg-white text-[#0B7285] hover:bg-[#FFE066] border-4 border-[#38B6FF] font-black text-xl rounded-2xl shadow-md transition-all hover:scale-110 active:scale-95 disabled:opacity-30 disabled:scale-100 cursor-pointer"
                >
                  {item.char}
                </button>
              ))}
            </div>
          </div>
        )}

        {feedback && (
          <div className="mt-6 font-black text-[#0B7285] bg-white/90 px-6 py-2 rounded-2xl shadow-sm text-center animate-bounce">
            {feedback}
          </div>
        )}

        {hasAnswered && lives > 0 && (
          <button
            onClick={handleNext}
            className="mt-6 bg-[#0B7285] text-white font-black px-8 py-3 rounded-2xl shadow-lg border-b-4 border-[#074753] hover:scale-105 active:scale-95 transition-all text-sm tracking-wide cursor-pointer"
          >
            {currentIndex + 1 === questions.length ? 'SELESAI 🏁' : 'SOAL BERIKUTNYA →'}
          </button>
        )}
      </div>

      <footer className="text-center py-2 text-xs font-black text-[#0B7285]/80">
      </footer>
    </main>
  );
}

export default function GameplayPage() {
  return (
    <Suspense fallback={
      <main className="min-h-screen flex items-center justify-center bg-[#BCE4F0]">
        <div className="text-[#0B7285] font-black text-xl">Loading...</div>
      </main>
    }>
      <GameplayContent />
    </Suspense>
  );
}