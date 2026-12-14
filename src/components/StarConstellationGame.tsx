import { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, RotateCcw } from 'lucide-react';
import { oceanAudio } from '../utils/oceanAudio';

interface SkyStar {
  id: number;
  x: number;
  y: number;
  word: string;
}

const CONSTELLATION_STARS: SkyStar[] = [
  { id: 0, x: 48, y: 42, word: 'Kamu aman' },
  { id: 1, x: 112, y: 28, word: 'Tarik napas' },
  { id: 2, x: 184, y: 48, word: 'Pelan-pelan' },
  { id: 3, x: 256, y: 32, word: 'Nggak sendiri' },
  { id: 4, x: 226, y: 102, word: 'Kamu berharga' },
  { id: 5, x: 146, y: 118, word: 'Boleh istirahat' },
  { id: 6, x: 74, y: 108, word: 'Besok membaik' },
];

export function StarConstellationGame() {
  const [connectedIds, setConnectedIds] = useState<number[]>([]);

  const handleStarClick = (starId: number) => {
    if (connectedIds.includes(starId)) return;
    oceanAudio.playSparkleChime();
    setConnectedIds((prev) => [...prev, starId]);
  };

  const resetSky = () => {
    oceanAudio.playWaterPop();
    setConnectedIds([]);
  };

  const latestWord =
    connectedIds.length > 0
      ? CONSTELLATION_STARS[connectedIds[connectedIds.length - 1]].word
      : 'Klik bintangnya satu per satu';

  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      className="rounded-3xl border border-[#d7e8d9]/22 bg-[#1a2e23]/38 backdrop-blur-md p-5 shadow-[0_10px_28px_rgba(10,22,15,0.22)] flex flex-col justify-between space-y-3.5 h-full"
    >
      <div className="space-y-1">
        <div className="flex items-center justify-between font-diary text-xs text-[#ead29e] font-light">
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            Rasi bintang pelindung
          </span>
          <span className="font-mono text-[#dceade]/75 tabular-nums">
            {connectedIds.length}/{CONSTELLATION_STARS.length} bintang
          </span>
        </div>
        <h3 className="font-hand text-3xl font-normal text-white leading-tight">
          Sambungin bintang di langit hijau ini
        </h3>
      </div>

      <div className="relative rounded-2xl border border-[#d7e8d9]/16 bg-[#132219]/35 p-2.5">
        <svg viewBox="0 0 304 150" className="w-full h-36 select-none">
          {connectedIds.map((id, idx) => {
            if (idx === 0) return null;
            const prevStar = CONSTELLATION_STARS[connectedIds[idx - 1]];
            const currStar = CONSTELLATION_STARS[id];
            return (
              <motion.line
                key={`line-${prevStar.id}-${currStar.id}`}
                x1={prevStar.x}
                y1={prevStar.y}
                x2={currStar.x}
                y2={currStar.y}
                stroke="#EAD29E"
                strokeWidth="1.8"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.9 }}
                transition={{ duration: 0.45 }}
              />
            );
          })}

          {CONSTELLATION_STARS.map((star) => {
            const isConnected = connectedIds.includes(star.id);
            return (
              <g
                key={star.id}
                onClick={() => handleStarClick(star.id)}
                className="cursor-pointer"
              >
                <circle cx={star.x} cy={star.y} r="18" fill="transparent" />
                <motion.circle
                  cx={star.x}
                  cy={star.y}
                  r={isConnected ? 7.5 : 5}
                  fill={isConnected ? '#EAD29E' : '#DCEADE'}
                  animate={isConnected ? { scale: [1, 1.22, 1] } : { opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                />
                {isConnected && (
                  <text
                    x={star.x}
                    y={star.y + 19}
                    textAnchor="middle"
                    fill="#EAF4EC"
                    fontSize="10"
                    fontFamily="Quicksand, sans-serif"
                  >
                    {star.word}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      <div className="flex items-center justify-between gap-2 rounded-xl border border-[#d7e8d9]/14 bg-[#132219]/35 px-3.5 py-2.5">
        <span className="font-diary text-sm text-[#dceade]/90 font-light">
          {connectedIds.length === CONSTELLATION_STARS.length
            ? 'Rasi bintangmu lengkap! Kamu aman di sini.'
            : latestWord}
        </span>
        {connectedIds.length > 0 && (
          <button
            type="button"
            onClick={resetSky}
            aria-label="Reset rasi bintang"
            className="p-1.5 rounded-lg text-[#dceade]/70 hover:text-[#ead29e] cursor-pointer shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </motion.div>
  );
}
