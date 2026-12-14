import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Wind } from 'lucide-react';
import { oceanAudio } from '../utils/oceanAudio';

interface ChimeBell {
  id: number;
  note: string;
  freq: number;
  color: string;
  tag: string;
  cordHeight: number;
}

const CHIMES: ChimeBell[] = [
  { id: 0, note: 'Do', freq: 523.25, color: '#7dd3fc', tag: 'Lega', cordHeight: 22 },
  { id: 1, note: 'Re', freq: 587.33, color: '#93c5fd', tag: 'Lembut', cordHeight: 34 },
  { id: 2, note: 'Mi', freq: 659.25, color: '#a5f3fc', tag: 'Damai', cordHeight: 18 },
  { id: 3, note: 'Sol', freq: 783.99, color: '#bae6fd', tag: 'Tenang', cordHeight: 30 },
  { id: 4, note: 'La', freq: 880.0, color: '#fbcfe8', tag: 'Hangat', cordHeight: 24 },
];

export function WindChimeGame() {
  const [swayingId, setSwayingId] = useState<number | null>(null);
  const [breezeMode, setBreezeMode] = useState(false);
  const [lastTag, setLastTag] = useState('Sentuh lonceng kaca mana aja buat dengar dentingnya');

  const ringBell = (bell: ChimeBell) => {
    oceanAudio.playKalimbaNote(bell.freq);
    setSwayingId(bell.id);
    setLastTag(`Nada ${bell.note} berbunyi pelan, rasanya hati jadi lebih ${bell.tag.toLowerCase()}.`);
    window.setTimeout(() => {
      setSwayingId((curr) => (curr === bell.id ? null : curr));
    }, 900);
  };

  useEffect(() => {
    if (!breezeMode) return;
    const timer = window.setInterval(() => {
      const pick = CHIMES[Math.floor(Math.random() * CHIMES.length)];
      ringBell(pick);
    }, 1600);
    return () => window.clearInterval(timer);
  }, [breezeMode]);

  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      className="glass-panel rounded-3xl p-5 flex flex-col justify-between space-y-3.5 h-full"
    >
      <div className="space-y-1">
        <div className="flex items-center justify-between font-diary text-xs text-[#1b6bb8] font-light">
          <span className="inline-flex items-center gap-1.5">
            <Wind className="w-3.5 h-3.5" />
            Lonceng angin kaca (Furin)
          </span>
          <button
            type="button"
            onClick={() => setBreezeMode((v) => !v)}
            className={`px-2.5 py-0.5 rounded-lg text-[11px] font-diary transition-colors cursor-pointer ${
              breezeMode ? 'bg-[#1b6bb8] text-white' : 'glass-inset text-[#163f6b]'
            }`}
          >
            {breezeMode ? 'Angin Aktif' : 'Mode Angin Sepoi'}
          </button>
        </div>
        <h3 className="font-hand text-3xl font-normal text-[#0c2d54] leading-tight">
          Goyang lonceng kaca langit buat denting syahdu
        </h3>
      </div>

      {/* Hanging bar + 5 glass chimes */}
      <div className="glass-inset rounded-2xl p-4 relative overflow-hidden">
        <div className="h-2 rounded-full bg-gradient-to-r from-[#7dd3fc] via-[#ffffff] to-[#7dd3fc] border border-white/80 mb-1" />
        <div className="grid grid-cols-5 gap-2 items-start pt-1">
          {CHIMES.map((bell) => {
            const isSwaying = swayingId === bell.id;
            return (
              <div key={bell.id} className="flex flex-col items-center">
                <div
                  style={{ height: bell.cordHeight }}
                  className="w-0.5 bg-[#5da9e9]/65"
                />
                <motion.button
                  type="button"
                  onClick={() => ringBell(bell)}
                  onMouseEnter={() => {
                    if (!breezeMode) ringBell(bell);
                  }}
                  animate={
                    isSwaying
                      ? { rotate: [-14, 14, -9, 9, 0] }
                      : { rotate: [-2, 2, -2] }
                  }
                  transition={
                    isSwaying
                      ? { duration: 0.85 }
                      : { duration: 4 + bell.id * 0.4, repeat: Infinity, ease: 'easeInOut' }
                  }
                  className="flex flex-col items-center origin-top cursor-pointer group"
                >
                  <div
                    style={{ backgroundColor: bell.color }}
                    className="w-10 h-10 rounded-t-full rounded-b-lg border-2 border-white/95 shadow-[0_6px_14px_rgba(27,107,184,0.2)] flex items-center justify-center font-hand text-base text-[#0c2d54] group-hover:scale-105 transition-transform"
                  >
                    {bell.note}
                  </div>
                  <div className="w-0.5 h-3 bg-[#5da9e9]/70" />
                  <div className="w-5 h-9 rounded-sm bg-white/85 border border-[#bae6fd] flex items-center justify-center shadow-sm">
                    <span className="font-diary text-[9px] text-[#163f6b] leading-none [writing-mode:vertical-rl]">
                      {bell.tag}
                    </span>
                  </div>
                </motion.button>
              </div>
            );
          })}
        </div>
      </div>

      <p className="font-diary text-xs text-[#163f6b] font-light text-center">
        {lastTag}
      </p>
    </motion.div>
  );
}
