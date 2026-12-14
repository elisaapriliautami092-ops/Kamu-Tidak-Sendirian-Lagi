import { useState } from 'react';
import { motion } from 'motion/react';
import { Wind } from 'lucide-react';
import { oceanAudio } from '../utils/oceanAudio';

export function OrigamiPinwheelGame() {
  const [rotation, setRotation] = useState(0);
  const [blowCount, setBlowCount] = useState(0);

  const blowWind = () => {
    oceanAudio.playWaveRelease();
    setRotation((r) => r + 720);
    setBlowCount((c) => c + 1);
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
            <Wind className="w-3.5 h-3.5" />
            Kincir angin kertas origami
          </span>
          <span className="font-mono text-[#285887] tabular-nums">{blowCount}x tiupan</span>
        </div>
        <h3 className="font-hand text-3xl font-normal text-[#0c2d54] leading-tight">
          Tiup kincir kertasnya biar pikiranmu ikut berputar lega
        </h3>
      </div>

      <div className="glass-inset rounded-2xl p-4 flex flex-col items-center justify-center min-h-[168px] relative overflow-hidden">
        <motion.svg
          viewBox="0 0 120 120"
          className="w-28 h-28 cursor-pointer drop-shadow-sm"
          onClick={blowWind}
          animate={{ rotate: rotation }}
          transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <path d="M60 60 L60 14 C82 14, 92 34, 60 60 Z" fill="#60A5FA" stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M60 60 L106 60 C106 82, 86 92, 60 60 Z" fill="#FDE68A" stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M60 60 L60 106 C38 106, 28 86, 60 60 Z" fill="#93C5FD" stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M60 60 L14 60 C14 38, 34 28, 60 60 Z" fill="#F9A8D4" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="60" cy="60" r="6" fill="#FFFFFF" stroke="#1B6BB8" strokeWidth="2" />
        </motion.svg>
        <div className="w-1.5 h-10 bg-[#1b6bb8]/55 rounded-full -mt-4" />
      </div>

      <button
        type="button"
        onClick={blowWind}
        className="w-full py-2.5 px-4 rounded-xl bg-[#1b6bb8] text-white font-diary text-sm hover:bg-[#15599b] transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
      >
        <Wind className="w-4 h-4" />
        <span>Tiup Angin Pelan-Pelan</span>
      </button>
    </motion.div>
  );
}
