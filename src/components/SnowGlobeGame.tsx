import { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { oceanAudio } from '../utils/oceanAudio';

interface SnowFlake {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
}

const FLAKES: SnowFlake[] = Array.from({ length: 24 }, (_, idx) => ({
  id: idx,
  x: 15 + ((idx * 19) % 70),
  y: 18 + ((idx * 23) % 62),
  size: 2.5 + (idx % 3) * 1.4,
  delay: (idx % 6) * 0.08,
}));

const GLOBE_NOTES = [
  'Biarin pikiranmu berputar sebentar, habis itu pelan-pelan mengendap tenang.',
  'Di dalam kaca ini, badai salju selalu berakhir jadi langit bening.',
  'Tarik napas pelan sambil lihat salju turun sampai dasar ya.',
];

export function SnowGlobeGame() {
  const [shakeCount, setShakeCount] = useState(0);
  const [settling, setSettling] = useState(false);

  const shakeGlobe = () => {
    if (settling) return;
    oceanAudio.playSparkleChime();
    setShakeCount((c) => c + 1);
    setSettling(true);
    window.setTimeout(() => setSettling(false), 2600);
  };

  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      className="glass-panel rounded-3xl p-5 flex flex-col justify-between space-y-3.5 h-full"
    >
      <div className="space-y-1">
        <div className="flex items-center justify-between font-diary text-xs text-[#1b6bb8] font-light">
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            Bola salju awan tenang
          </span>
          <span className="font-mono text-[#285887] tabular-nums">{shakeCount}x digoyang</span>
        </div>
        <h3 className="font-hand text-3xl font-normal text-[#0c2d54] leading-tight">
          Goyang bola kacanya &amp; lihat salju mengendap
        </h3>
      </div>

      <div className="flex flex-col items-center justify-center py-1">
        <motion.button
          type="button"
          onClick={shakeGlobe}
          animate={
            settling
              ? { rotate: [-10, 10, -8, 8, 0], scale: [1, 1.05, 1] }
              : { rotate: 0, scale: 1 }
          }
          transition={{ duration: 0.6 }}
          className="relative w-40 h-40 rounded-full border-2 border-white/90 bg-gradient-to-b from-[#bae6fd]/75 via-[#e0f2fe]/65 to-white/75 shadow-[inset_0_8px_20px_rgba(255,255,255,0.9),0_12px_26px_rgba(27,107,184,0.18)] overflow-hidden flex items-end justify-center pb-4 cursor-pointer"
          aria-label="Goyang bola salju kaca"
        >
          {/* Tiny cloud cottage inside globe */}
          <div className="relative z-10 flex flex-col items-center">
            <div className="text-2xl leading-none">🏠</div>
            <div className="w-24 h-4 rounded-full bg-white/90 border border-[#bae6fd] -mt-1" />
          </div>

          {/* Swirling snow particles */}
          {FLAKES.map((f) => (
            <motion.span
              key={`${shakeCount}-${f.id}`}
              style={{ left: `${f.x}%`, top: `${f.y}%`, width: f.size, height: f.size }}
              initial={settling ? { y: -45, x: (f.id % 2 === 0 ? 1 : -1) * 28, opacity: 1 } : undefined}
              animate={
                settling
                  ? { y: [ -35, 38 ], x: [ (f.id % 2 === 0 ? -18 : 18), 0 ], opacity: [1, 0.85, 0.35] }
                  : { y: [0, 5, 0], opacity: [0.45, 0.85, 0.45] }
              }
              transition={{
                duration: settling ? 2.4 : 3.5 + f.delay,
                repeat: settling ? 0 : Infinity,
                ease: 'easeOut',
              }}
              className="absolute rounded-full bg-white shadow-[0_0_6px_#fff] pointer-events-none"
            />
          ))}
        </motion.button>
        <div className="w-24 h-4 rounded-b-xl bg-[#1b6bb8] border-t border-white/70 -mt-1 shadow-sm" />
      </div>

      <p className="glass-inset rounded-xl px-3.5 py-2.5 font-diary text-xs text-[#163f6b] font-light text-center leading-relaxed">
        {GLOBE_NOTES[shakeCount % GLOBE_NOTES.length]}
      </p>
    </motion.div>
  );
}
