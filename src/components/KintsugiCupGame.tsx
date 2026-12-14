import { useState } from 'react';
import { motion } from 'motion/react';
import { RotateCcw, Sparkles } from 'lucide-react';
import { oceanAudio } from '../utils/oceanAudio';

interface CrackLine {
  id: number;
  d: string;
  label: string;
}

const CRACKS: CrackLine[] = [
  { id: 0, d: 'M82 38 L94 64 L84 88', label: 'Retak lelah' },
  { id: 1, d: 'M122 36 L112 68 L128 96', label: 'Retak kecewa' },
  { id: 2, d: 'M94 64 L112 68 L104 108', label: 'Retak cemas' },
  { id: 3, d: 'M66 56 L84 88 L74 114', label: 'Retak ragu' },
];

export function KintsugiCupGame() {
  const [mended, setMended] = useState<number[]>([]);

  const mendCrack = (id: number) => {
    if (mended.includes(id)) return;
    oceanAudio.playKalimbaNote(523.25 + id * 110);
    const next = [...mended, id];
    setMended(next);
    if (next.length === CRACKS.length) {
      window.setTimeout(() => oceanAudio.playSparkleChime(), 180);
    }
  };

  const allMended = mended.length === CRACKS.length;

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
            Cangkir emas Kintsugi
          </span>
          <span className="font-mono text-[#285887] tabular-nums">{mended.length}/{CRACKS.length} disambung</span>
        </div>
        <h3 className="font-hand text-3xl font-normal text-[#0c2d54] leading-tight">
          Sambung retakan cangkirnya pakai tinta emas
        </h3>
      </div>

      <div className="glass-inset rounded-2xl p-3 flex flex-col items-center justify-center min-h-[168px]">
        <svg viewBox="0 0 200 140" className="w-48 h-32 overflow-visible" fill="none">
          {/* Teacup Handle */}
          <path
            d="M142 52 C168 52, 168 92, 138 92"
            stroke="#1B6BB8"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            d="M142 52 C164 52, 164 88, 138 88"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Porcelain Cup Body */}
          <path
            d="M52 34 H144 C144 92, 128 122, 98 122 C68 122, 52 92, 52 34 Z"
            fill="#F8FCFF"
            stroke="#1B6BB8"
            strokeWidth="2.2"
          />
          <ellipse cx="98" cy="34" rx="46" ry="8" fill="#BAE6FD" stroke="#1B6BB8" strokeWidth="2" />

          {/* Saucer */}
          <ellipse cx="98" cy="126" rx="58" ry="8" fill="#E0F2FE" stroke="#1B6BB8" strokeWidth="1.8" />

          {/* Clickable Cracks -> Turn Shimmering Gold */}
          {CRACKS.map((c) => {
            const isGold = mended.includes(c.id);
            return (
              <g
                key={c.id}
                onClick={() => mendCrack(c.id)}
                className="cursor-pointer"
              >
                <path d={c.d} stroke="transparent" strokeWidth="16" strokeLinecap="round" />
                <motion.path
                  d={c.d}
                  stroke={isGold ? '#F59E0B' : '#475569'}
                  strokeWidth={isGold ? 3.5 : 2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  animate={isGold ? { opacity: [0.85, 1, 0.85] } : undefined}
                  transition={{ duration: 2.4, repeat: Infinity }}
                />
              </g>
            );
          })}
        </svg>
      </div>

      <div className="flex items-center justify-between gap-2 glass-inset rounded-xl px-3.5 py-2.5">
        <span className="font-diary text-xs text-[#163f6b] font-light">
          {allMended
            ? 'Retakmu justru bikin kamu makin berkilau dan berharga.'
            : 'Klik garis retak di cangkirnya buat nyambung pakai emas.'}
        </span>
        {mended.length > 0 && (
          <button
            type="button"
            onClick={() => setMended([])}
            aria-label="Ulangi cangkir"
            className="p-1 text-[#285887] hover:text-[#0c2d54] cursor-pointer shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </motion.div>
  );
}
