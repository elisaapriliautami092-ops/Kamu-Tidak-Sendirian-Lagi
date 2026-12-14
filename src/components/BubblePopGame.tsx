import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RotateCcw, Sparkles } from 'lucide-react';
import { oceanAudio } from '../utils/oceanAudio';

interface ThoughtBubble {
  id: number;
  negative: string;
  positive: string;
  popped: boolean;
}

const BUBBLE_SETS: [string, string][] = [
  ['Aku gagal terus', 'Kamu lagi belajar & bertumbuh'],
  ['Semua orang kecewa', 'Yang sayang tulus tetap ngerti kamu'],
  ['Aku nggak cukup baik', 'Kamu berharga apa adanya'],
  ['Nanti gimana kalau salah?', 'Salah itu wajar banget kok'],
  ['Aku sendirian lagi', 'Aku di sini, kamu nggak sendirian'],
  ['Capek banget nggak kuat', 'Boleh istirahat dulu sekarang'],
];

function createInitialBubbles(): ThoughtBubble[] {
  return BUBBLE_SETS.map(([negative, positive], idx) => ({
    id: idx + 1,
    negative,
    positive,
    popped: false,
  }));
}

export function BubblePopGame() {
  const [bubbles, setBubbles] = useState<ThoughtBubble[]>(() => createInitialBubbles());
  const [totalPopped, setTotalPopped] = useState(0);

  const poppedCount = bubbles.filter((b) => b.popped).length;
  const allPopped = poppedCount === bubbles.length;

  const popBubble = (id: number) => {
    oceanAudio.playWaterPop();
    setTotalPopped((c) => c + 1);
    setBubbles((prev) =>
      prev.map((b) => (b.id === id ? { ...b, popped: true } : b))
    );
  };

  const resetBubbles = () => {
    oceanAudio.playGlassChime();
    setBubbles(createInitialBubbles());
  };

  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      className="rounded-3xl border border-[#d7e8d9]/22 bg-[#1a2e23]/38 backdrop-blur-md p-5 shadow-[0_10px_28px_rgba(10,22,15,0.22)] flex flex-col justify-between space-y-4 h-full"
    >
      <div className="space-y-1">
        <div className="flex items-center justify-between font-diary text-xs text-[#b8dec0] font-light">
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#ead29e]" />
            Pecahin pikiran yang bikin sesak
          </span>
          <span className="font-mono text-[#dceade]/75 tabular-nums">
            {poppedCount}/{bubbles.length} ({totalPopped} total)
          </span>
        </div>
        <h3 className="font-hand text-3xl font-normal text-white leading-tight">
          Ketuk gelembung cemas biar jadi adem
        </h3>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        {bubbles.map((b, idx) => (
          <AnimatePresence mode="wait" key={b.id}>
            {!b.popped ? (
              <motion.button
                key={`neg-${b.id}`}
                type="button"
                onClick={() => popBubble(b.id)}
                animate={{
                  y: [0, idx % 2 === 0 ? -4 : 4, 0],
                  scale: [1, 1.02, 1],
                }}
                transition={{ duration: 3 + idx * 0.35, repeat: Infinity, ease: 'easeInOut' }}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.85 }}
                className="min-h-[78px] rounded-2xl border border-[#b8dec0]/35 bg-[#294333]/45 p-2.5 text-center flex items-center justify-center hover:border-[#ead29e] cursor-pointer"
              >
                <span className="font-diary text-sm text-[#f3f7f2] font-light leading-snug">
                  “{b.negative}”
                </span>
              </motion.button>
            ) : (
              <motion.div
                key={`pos-${b.id}`}
                initial={{ scale: 0.65, opacity: 0, rotate: -4 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 280, damping: 18 }}
                className="min-h-[78px] rounded-2xl border border-[#ead29e]/45 bg-[#132219]/40 p-2.5 text-center flex items-center justify-center"
              >
                <span className="font-hand text-xl font-normal text-[#ead29e] leading-tight">
                  {b.positive}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        ))}
      </div>

      <div className="flex items-center justify-between gap-2">
        <span className="font-diary text-xs text-[#dceade]/80 font-light">
          {allPopped ? 'Semua gelembung cemas udah pecah!' : 'Ketuk gelembungnya ya.'}
        </span>
        <button
          type="button"
          onClick={resetBubbles}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-[#d7e8d9]/22 bg-[#132219]/35 font-diary text-xs text-white hover:border-[#ead29e]/60 transition-colors cursor-pointer whitespace-nowrap"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Tiup Baru</span>
        </button>
      </div>
    </motion.div>
  );
}
