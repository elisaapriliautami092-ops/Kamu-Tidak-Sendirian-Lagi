import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, Gift, Sparkles } from 'lucide-react';
import { oceanAudio } from '../utils/oceanAudio';

interface PlushieItem {
  id: number;
  emoji: string;
  name: string;
  color: string;
  affirmation: string;
}

const PLUSHIES: PlushieItem[] = [
  {
    id: 0,
    emoji: '🧸',
    name: 'Beruang Selimut',
    color: '#FDE68A',
    affirmation: 'Hari ini nggak harus produktif, cukup bernapas tenang aja udah hebat banget.',
  },
  {
    id: 1,
    emoji: '🐳',
    name: 'Paus Biru Tenang',
    color: '#93C5FD',
    affirmation: 'Sama kayak paus di laut dalam, hatimu pelan-pelan bakal nemuin damainya lagi.',
  },
  {
    id: 2,
    emoji: '☁️',
    name: 'Awan Empuk',
    color: '#E0F2FE',
    affirmation: 'Sini taruh beban beratmu di awan empuk ini, bahumu boleh turun sekarang.',
  },
  {
    id: 3,
    emoji: '🐱',
    name: 'Kucing Tidur Siang',
    color: '#FDA4AF',
    affirmation: 'Kalau lagi capek, gulung badan sebentar kayak kucing ini nggak ada salahnya kok.',
  },
  {
    id: 4,
    emoji: '🧋',
    name: 'Minuman Manis',
    color: '#C4B5FD',
    affirmation: 'Kamu layak dapet hadiah kecil yang manis buat ngerayain dirimu hari ini.',
  },
];

export function ClawPlushieGame() {
  const [clawIndex, setClawIndex] = useState(2);
  const [phase, setPhase] = useState<'idle' | 'dropping' | 'lifting'>('idle');
  const [caughtPlushie, setCaughtPlushie] = useState<PlushieItem | null>(null);
  const [collection, setCollection] = useState<PlushieItem[]>([]);

  const moveClaw = (dir: -1 | 1) => {
    if (phase !== 'idle') return;
    oceanAudio.playWaterPop();
    setClawIndex((prev) => Math.max(0, Math.min(PLUSHIES.length - 1, prev + dir)));
  };

  const dropClaw = () => {
    if (phase !== 'idle') return;
    setPhase('dropping');
    oceanAudio.playReceiptTick(1);

    window.setTimeout(() => {
      setPhase('lifting');
      const grabbed = PLUSHIES[clawIndex];
      oceanAudio.playSparkleChime();

      window.setTimeout(() => {
        setCaughtPlushie(grabbed);
        setCollection((prev) => [grabbed, ...prev].slice(0, 6));
        setPhase('idle');
      }, 650);
    }, 620);
  };

  const clawLeftPercent = 12 + clawIndex * 19;

  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      className="glass-panel rounded-3xl p-5 flex flex-col justify-between space-y-4 h-full"
    >
      <div className="space-y-1">
        <div className="flex items-center justify-between font-diary text-xs text-[#1b6bb8] font-light">
          <span className="inline-flex items-center gap-1.5">
            <Gift className="w-3.5 h-3.5" />
            Mesin capit boneka peluk · 100% pasti dapat
          </span>
          <span className="font-mono text-[#285887] tabular-nums">{collection.length} boneka</span>
        </div>
        <h3 className="font-hand text-3xl font-normal text-[#0c2d54] leading-tight">
          Geser capitnya &amp; ambil boneka penyemangatmu
        </h3>
      </div>

      {/* Glass Claw Machine Box */}
      <div className="relative h-48 glass-inset rounded-2xl overflow-hidden px-3 pt-2 pb-3 flex flex-col justify-between">
        {/* Top Track Rail */}
        <div className="h-1.5 w-full rounded-full bg-[#1b6bb8]/20 relative">
          <motion.div
            animate={{ left: `${clawLeftPercent}%` }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            className="absolute -top-1 -translate-x-1/2 flex flex-col items-center"
          >
            <div className="w-4 h-2.5 rounded bg-[#1b6bb8] shadow-sm" />
            <motion.div
              animate={{ height: phase === 'dropping' ? 88 : phase === 'lifting' ? 28 : 22 }}
              transition={{ duration: 0.55, ease: 'easeInOut' }}
              className="w-0.5 bg-[#1b6bb8]/75"
            />
            <div className="text-sm leading-none text-[#1b6bb8]">⚓</div>
          </motion.div>
        </div>

        {/* Plushie Row */}
        <div className="grid grid-cols-5 gap-1.5 items-end pt-10">
          {PLUSHIES.map((plush, idx) => {
            const isTarget = idx === clawIndex;
            const liftingThis = isTarget && phase === 'lifting';
            return (
              <motion.button
                key={plush.id}
                type="button"
                onClick={() => {
                  if (phase === 'idle') setClawIndex(idx);
                }}
                animate={
                  liftingThis
                    ? { y: -62, scale: 1.15 }
                    : isTarget
                      ? { y: [0, -4, 0], scale: 1.06 }
                      : { y: 0, scale: 0.96 }
                }
                transition={{ duration: liftingThis ? 0.5 : 2.2, repeat: isTarget && !liftingThis ? Infinity : 0 }}
                className={`rounded-xl py-2 flex flex-col items-center justify-center border transition-colors cursor-pointer ${
                  isTarget
                    ? 'border-[#1b6bb8] bg-white/90 shadow-[0_6px_14px_rgba(27,107,184,0.2)]'
                    : 'border-white/90 bg-white/55 opacity-85 hover:opacity-100'
                }`}
              >
                <span className="text-2xl leading-none">{plush.emoji}</span>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Caught Result */}
      <AnimatePresence mode="wait">
        {caughtPlushie ? (
          <motion.div
            key={`${caughtPlushie.id}-${collection.length}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-inset rounded-xl px-3.5 py-2.5 flex items-start gap-2.5"
          >
            <span className="text-2xl leading-none shrink-0">{caughtPlushie.emoji}</span>
            <div className="space-y-0.5">
              <div className="font-hand text-xl text-[#1b6bb8] leading-none">
                Dapat {caughtPlushie.name}!
              </div>
              <p className="font-diary text-xs text-[#0c2d54] font-light leading-relaxed">
                {caughtPlushie.affirmation}
              </p>
            </div>
          </motion.div>
        ) : (
          <div className="glass-inset rounded-xl px-3.5 py-2.5 font-diary text-xs text-[#163f6b] font-light flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-[#1b6bb8] shrink-0" />
            <span>Pilih boneka atau geser capit, mesin ini nggak pernah bikin kecewa!</span>
          </div>
        )}
      </AnimatePresence>

      {/* Controls */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => moveClaw(-1)}
          disabled={phase !== 'idle' || clawIndex === 0}
          aria-label="Geser capit ke kiri"
          className="glass-inset px-3.5 py-2 rounded-xl text-[#0c2d54] disabled:opacity-40 hover:bg-white/85 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={dropClaw}
          disabled={phase !== 'idle'}
          className="flex-1 py-2 px-4 rounded-xl bg-[#1b6bb8] text-white font-diary text-sm font-normal hover:bg-[#15599a] disabled:opacity-60 transition-colors cursor-pointer"
        >
          {phase === 'idle' ? 'Turunkan Capit Sekarang' : 'Lagi Ngambil Boneka...'}
        </button>

        <button
          type="button"
          onClick={() => moveClaw(1)}
          disabled={phase !== 'idle' || clawIndex === PLUSHIES.length - 1}
          aria-label="Geser capit ke kanan"
          className="glass-inset px-3.5 py-2 rounded-xl text-[#0c2d54] disabled:opacity-40 hover:bg-white/85 cursor-pointer"
        >
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
}
