import { MouseEvent, useState } from 'react';
import { motion } from 'motion/react';
import { Cloud, RotateCcw, Sparkles } from 'lucide-react';
import { oceanAudio } from '../utils/oceanAudio';

interface CloudPuff {
  id: number;
  x: number;
  y: number;
  r: number;
}

const PRESET_SHAPES: { label: string; puffs: Omit<CloudPuff, 'id'>[] }[] = [
  {
    label: 'Hati Awan',
    puffs: [
      { x: 38, y: 40, r: 22 },
      { x: 62, y: 40, r: 22 },
      { x: 50, y: 50, r: 24 },
      { x: 43, y: 58, r: 18 },
      { x: 57, y: 58, r: 18 },
      { x: 50, y: 68, r: 14 },
    ],
  },
  {
    label: 'Paus Langit',
    puffs: [
      { x: 36, y: 55, r: 24 },
      { x: 52, y: 52, r: 26 },
      { x: 66, y: 58, r: 18 },
      { x: 75, y: 48, r: 14 },
      { x: 48, y: 36, r: 12 },
    ],
  },
  {
    label: 'Beruang Gemas',
    puffs: [
      { x: 50, y: 56, r: 28 },
      { x: 34, y: 36, r: 14 },
      { x: 66, y: 36, r: 14 },
      { x: 50, y: 62, r: 16 },
    ],
  },
];

export function CloudSculptorGame() {
  const [puffs, setPuffs] = useState<CloudPuff[]>([
    { id: 1, x: 42, y: 52, r: 24 },
    { id: 2, x: 56, y: 48, r: 26 },
    { id: 3, x: 66, y: 56, r: 18 },
  ]);

  const addPuff = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    oceanAudio.playWaterPop();
    setPuffs((prev) => [...prev.slice(-24), { id: Date.now() + Math.random(), x, y, r: 16 + Math.random() * 14 }]);
  };

  const applyPreset = (preset: (typeof PRESET_SHAPES)[number]) => {
    oceanAudio.playSparkleChime();
    setPuffs(preset.puffs.map((p, idx) => ({ ...p, id: Date.now() + idx })));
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
            <Cloud className="w-3.5 h-3.5" />
            Pahat awan kapas sesuka hati
          </span>
          <span className="font-mono text-[#285887] tabular-nums">{puffs.length} gumpalan</span>
        </div>
        <h3 className="font-hand text-3xl font-normal text-[#0c2d54] leading-tight">
          Klik langitnya buat bikin bentuk awan lucu
        </h3>
      </div>

      <div
        onClick={addPuff}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter') applyPreset(PRESET_SHAPES[0]);
        }}
        className="relative h-40 rounded-2xl border border-white/80 bg-gradient-to-b from-[#69b8f2] to-[#b5e3ff] overflow-hidden cursor-crosshair select-none shadow-inner"
      >
        {puffs.map((p, idx) => (
          <motion.div
            key={p.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.94, y: [0, idx % 2 === 0 ? -3 : 3, 0] }}
            transition={{
              scale: { type: 'spring', stiffness: 260, damping: 16 },
              y: { duration: 4 + (idx % 3), repeat: Infinity, ease: 'easeInOut' },
            }}
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.r * 2,
              height: p.r * 2,
            }}
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_6px_16px_rgba(255,255,255,0.65)] pointer-events-none"
          />
        ))}
        <span className="absolute bottom-2 left-3 font-diary text-[11px] text-[#0c2d54]/75 pointer-events-none">
          Klik di mana aja buat nambah awan empuk
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-1.5">
        <div className="flex flex-wrap gap-1.5">
          {PRESET_SHAPES.map((s) => (
            <button
              key={s.label}
              type="button"
              onClick={() => applyPreset(s)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl border border-white/80 bg-white/60 font-diary text-xs text-[#143d68] hover:bg-white cursor-pointer"
            >
              <Sparkles className="w-3 h-3 text-[#1b6bb8]" />
              <span>{s.label}</span>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setPuffs([])}
          aria-label="Kosongkan langit awan"
          className="p-1.5 rounded-lg text-[#285887] hover:text-[#0c2d54] cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>
    </motion.div>
  );
}
