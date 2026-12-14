import { useState } from 'react';
import { motion } from 'motion/react';
import { Layers, RotateCcw } from 'lucide-react';
import { oceanAudio } from '../utils/oceanAudio';

interface ZenStone {
  id: number;
  width: number;
  height: number;
  color: string;
  word: string;
  offsetX: number;
}

const STONE_TEMPLATES = [
  { width: 148, height: 28, color: '#6E8F78', word: 'Napas' },
  { width: 128, height: 26, color: '#84A88E', word: 'Hadir' },
  { width: 110, height: 24, color: '#9FC2A7', word: 'Pelan' },
  { width: 92, height: 23, color: '#B8DEC0', word: 'Aman' },
  { width: 74, height: 21, color: '#C4B5FD', word: 'Sabar' },
  { width: 58, height: 20, color: '#E89E8C', word: 'Hangat' },
  { width: 44, height: 19, color: '#EAD29E', word: 'Lega' },
];

export function ZenStoneGame() {
  const [stones, setStones] = useState<ZenStone[]>([]);

  const stackNextStone = () => {
    if (stones.length >= STONE_TEMPLATES.length) return;
    const tpl = STONE_TEMPLATES[stones.length];
    oceanAudio.playSoftStoneTap(stones.length);
    setStones((prev) => [
      ...prev,
      {
        id: prev.length,
        width: tpl.width,
        height: tpl.height,
        color: tpl.color,
        word: tpl.word,
        offsetX: (Math.random() - 0.5) * 6,
      },
    ]);
  };

  const resetStones = () => {
    oceanAudio.playWaveRelease();
    setStones([]);
  };

  const complete = stones.length === STONE_TEMPLATES.length;

  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      className="rounded-3xl border border-[#d7e8d9]/22 bg-[#1a2e23]/38 backdrop-blur-md p-5 shadow-[0_10px_28px_rgba(10,22,15,0.22)] flex flex-col justify-between space-y-4 h-full"
    >
      <div className="space-y-1">
        <div className="flex items-center justify-between font-diary text-xs text-[#ead29e] font-light">
          <span className="inline-flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5" />
            Susun batu alam tenang
          </span>
          <span className="font-mono text-[#dceade]/75 tabular-nums">
            {stones.length}/{STONE_TEMPLATES.length} batu
          </span>
        </div>
        <h3 className="font-hand text-3xl font-normal text-white">
          Tumpuk batu keseimbangan pelan-pelan
        </h3>
      </div>

      <div className="relative h-48 rounded-2xl border border-[#d7e8d9]/16 bg-[#132219]/35 flex flex-col items-center justify-end pb-4 overflow-hidden">
        {complete && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            className="absolute inset-0 bg-[radial-gradient(circle,rgba(234,210,158,0.3),transparent_70%)] pointer-events-none"
          />
        )}

        {stones.length === 0 ? (
          <p className="font-diary text-sm text-[#dceade]/65 font-light mb-12 text-center px-4">
            Klik tombol di bawah buat naruh batu dasar pertamamu.
          </p>
        ) : (
          <div className="flex flex-col-reverse items-center gap-0.5 z-10">
            {stones.map((stone) => (
              <motion.div
                key={stone.id}
                initial={{ y: -32, opacity: 0, scale: 0.9 }}
                animate={{ y: 0, opacity: 1, scale: 1, x: stone.offsetX }}
                transition={{ type: 'spring', stiffness: 220, damping: 16 }}
                style={{
                  width: stone.width,
                  height: stone.height,
                  backgroundColor: stone.color,
                }}
                className="rounded-[999px] border border-white/30 shadow-sm flex items-center justify-center"
              >
                <span className="font-diary text-xs text-[#192b20] font-normal select-none">
                  {stone.word}
                </span>
              </motion.div>
            ))}
          </div>
        )}

        <div className="w-44 h-1.5 rounded-full bg-[#d7e8d9]/20 mt-1" />
      </div>

      <div>
        {!complete ? (
          <button
            type="button"
            onClick={stackNextStone}
            className="w-full py-2.5 px-4 rounded-xl bg-[#ead29e] text-[#1a2b21] font-diary text-base hover:bg-[#f2dfb4] transition-colors cursor-pointer"
          >
            Taruh Batu Pelan ({stones.length + 1} dari {STONE_TEMPLATES.length})
          </button>
        ) : (
          <button
            type="button"
            onClick={resetStones}
            className="w-full py-2.5 px-4 rounded-xl bg-[#b8dec0] text-[#1a2b21] font-diary text-base hover:bg-[#cde8d3] transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Seimbang Sempurna! Susun Ulang</span>
          </button>
        )}
      </div>
    </motion.div>
  );
}
