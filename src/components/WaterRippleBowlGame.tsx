import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Droplets, RotateCcw } from 'lucide-react';
import { oceanAudio } from '../utils/oceanAudio';

interface RippleRing {
  id: number;
  x: number;
  y: number;
  emoji: string;
  color: string;
}

const DROPPABLES = [
  { id: 'marble', label: 'Kelereng Kaca', emoji: '🫧', color: '#38bdf8', freq: 523.25 },
  { id: 'petal', label: 'Kelopak Bunga', emoji: '🌸', color: '#f472b6', freq: 587.33 },
  { id: 'shell', label: 'Kerang Mini', emoji: '🐚', color: '#60a5fa', freq: 659.25 },
  { id: 'star', label: 'Bintang Kertas', emoji: '⭐', color: '#fbbf24', freq: 783.99 },
];

export function WaterRippleBowlGame() {
  const [selectedItem, setSelectedItem] = useState(DROPPABLES[0]);
  const [ripples, setRipples] = useState<RippleRing[]>([]);
  const [floatingGems, setFloatingGems] = useState<Array<{ id: number; x: number; y: number; emoji: string }>>([]);

  const dropIntoBowl = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    const id = Date.now() + Math.random();

    oceanAudio.playWaterDrop();
    oceanAudio.playKalimbaNote(selectedItem.freq);

    setRipples((prev) => [...prev.slice(-8), { id, x, y, emoji: selectedItem.emoji, color: selectedItem.color }]);
    setFloatingGems((prev) => [...prev.slice(-11), { id, x, y, emoji: selectedItem.emoji }]);
  };

  const clearBowl = () => {
    oceanAudio.playWaveRelease();
    setRipples([]);
    setFloatingGems([]);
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
            <Droplets className="w-3.5 h-3.5" />
            Mangkuk riak air bening
          </span>
          <span className="font-mono text-[#285887] tabular-nums">{floatingGems.length} jatuhan</span>
        </div>
        <h3 className="font-hand text-3xl font-normal text-[#0c2d54] leading-tight">
          Jatuhkan kelereng &amp; kelopak ke air yang tenang
        </h3>
      </div>

      {/* Droppable choice bar */}
      <div className="flex flex-wrap items-center gap-1.5">
        {DROPPABLES.map((item) => {
          const active = selectedItem.id === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedItem(item)}
              className={`px-2.5 py-1 rounded-xl font-diary text-xs font-light transition-all flex items-center gap-1 cursor-pointer ${
                active
                  ? 'bg-[#1b6bb8] text-white shadow-sm'
                  : 'glass-inset text-[#163f6b] hover:bg-white/80'
              }`}
            >
              <span>{item.emoji}</span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Ceramic Bowl Interactive Pond */}
      <div className="flex justify-center py-1">
        <div
          onClick={dropIntoBowl}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              const id = Date.now();
              oceanAudio.playWaterDrop();
              oceanAudio.playKalimbaNote(selectedItem.freq);
              setRipples((prev) => [...prev.slice(-8), { id, x: 50, y: 50, emoji: selectedItem.emoji, color: selectedItem.color }]);
              setFloatingGems((prev) => [...prev.slice(-11), { id, x: 45 + (id % 15), y: 45 + ((id * 3) % 15), emoji: selectedItem.emoji }]);
            }
          }}
          aria-label="Ketuk permukaan air untuk menjatuhkan benda"
          className="relative w-52 h-52 rounded-full border-4 border-white/90 bg-gradient-to-br from-[#e0f4ff]/90 via-[#9fd8fb]/75 to-[#67bbf2]/75 shadow-[inset_0_10px_24px_rgba(255,255,255,0.9),0_14px_28px_rgba(27,107,184,0.18)] overflow-hidden cursor-pointer select-none"
        >
          {/* Glare shine */}
          <div className="absolute top-3 left-6 w-20 h-7 rounded-full bg-white/55 blur-[1px] -rotate-12 pointer-events-none" />

          {/* Floating resting objects */}
          {floatingGems.map((g) => (
            <motion.span
              key={`gem-${g.id}`}
              initial={{ scale: 1.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.9, y: [0, -2, 0] }}
              transition={{ y: { duration: 2.8, repeat: Infinity, ease: 'easeInOut' } }}
              style={{ left: `${g.x}%`, top: `${g.y}%`, transform: 'translate(-50%, -50%)' }}
              className="absolute text-lg pointer-events-none select-none"
            >
              {g.emoji}
            </motion.span>
          ))}

          {/* Expanding water rings */}
          <AnimatePresence>
            {ripples.map((r) => (
              <motion.span
                key={`ring-${r.id}`}
                initial={{ width: 8, height: 8, opacity: 0.9 }}
                animate={{ width: 120, height: 120, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.5, ease: 'easeOut' }}
                onAnimationComplete={() =>
                  setRipples((prev) => prev.filter((item) => item.id !== r.id))
                }
                style={{
                  left: `${r.x}%`,
                  top: `${r.y}%`,
                  borderColor: r.color,
                  transform: 'translate(-50%, -50%)',
                }}
                className="absolute rounded-full border-2 pointer-events-none"
              />
            ))}
          </AnimatePresence>

          {floatingGems.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="font-diary text-xs text-[#163f6b]/75 bg-white/55 px-3 py-1 rounded-full">
                Ketuk airnya pelan-pelan
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 pt-0.5">
        <p className="font-diary text-xs text-[#163f6b] font-light">
          Tiap riak bunyinya lembut banget buat menenangkan pikiran.
        </p>
        <button
          type="button"
          onClick={clearBowl}
          className="glass-inset px-2.5 py-1.5 rounded-xl text-xs font-diary text-[#163f6b] hover:bg-white/80 inline-flex items-center gap-1 shrink-0 cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Jernihkan</span>
        </button>
      </div>
    </motion.div>
  );
}
