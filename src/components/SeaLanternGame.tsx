import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Flame, Send } from 'lucide-react';
import { oceanAudio } from '../utils/oceanAudio';

interface FloatingLantern {
  id: number;
  wish: string;
  color: string;
  xPercent: number;
  yPercent: number;
}

const LANTERN_COLORS = [
  { name: 'Emas Hangat', hex: '#EAD29E' },
  { name: 'Coral Senja', hex: '#E89E8C' },
  { name: 'Mint Embun', hex: '#A7D7B8' },
  { name: 'Lavender Tenang', hex: '#C4B5FD' },
];

const LANTERN_WISHES = [
  'Tidur nyenyak malam ini',
  'Hatiku tenang lagi',
];

export function SeaLanternGame() {
  const [wish, setWish] = useState('');
  const [color, setColor] = useState('#EAD29E');
  const [lanterns, setLanterns] = useState<FloatingLantern[]>([]);

  const releaseLantern = () => {
    oceanAudio.playGlassChime();
    const item: FloatingLantern = {
      id: Date.now(),
      wish: wish.trim() || 'Cahaya tenang buat malam ini',
      color,
      xPercent: 12 + Math.random() * 76,
      yPercent: 16 + Math.random() * 52,
    };
    setLanterns((prev) => [item, ...prev].slice(0, 9));
    setWish('');
  };

  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      className="rounded-3xl border border-[#d7e8d9]/22 bg-[#1a2e23]/38 backdrop-blur-md p-5 shadow-[0_10px_28px_rgba(10,22,15,0.22)] flex flex-col justify-between space-y-3.5 h-full"
    >
      <div className="space-y-1">
        <div className="flex items-center justify-between font-diary text-xs text-[#ead29e] font-light">
          <span className="inline-flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5" />
            Lampion harapan di danau
          </span>
          <span className="font-mono text-[#dceade]/75 tabular-nums">{lanterns.length} lampion</span>
        </div>
        <h3 className="font-hand text-3xl font-normal text-white leading-tight">
          Nyalakan lampion dan apungkan ke alam
        </h3>
      </div>

      <div className="relative h-36 rounded-2xl border border-[#d7e8d9]/16 bg-[#132219]/35 overflow-hidden p-3">
        {lanterns.length === 0 ? (
          <div className="h-full flex items-center justify-center text-center">
            <p className="font-diary text-sm text-[#dceade]/65 font-light">
              Danau alamnya lagi nungguin lampion pertamamu menyala.
            </p>
          </div>
        ) : (
          <AnimatePresence>
            {lanterns.map((item, idx) => (
              <motion.div
                key={item.id}
                title={item.wish}
                initial={{ opacity: 0, y: 40, scale: 0.6 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: [0, -8, 0],
                  x: [0, idx % 2 === 0 ? 7 : -7, 0],
                }}
                transition={{
                  opacity: { duration: 0.4 },
                  scale: { duration: 0.4 },
                  y: { duration: 3.6 + (idx % 3), repeat: Infinity, ease: 'easeInOut' },
                  x: { duration: 4.5 + (idx % 2), repeat: Infinity, ease: 'easeInOut' },
                }}
                style={{ left: `${item.xPercent}%`, top: `${item.yPercent}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
              >
                <div
                  className="w-7 h-9 rounded-t-xl rounded-b-md border border-white/40 flex items-end justify-center pb-1"
                  style={{
                    backgroundColor: item.color,
                    boxShadow: `0 0 18px ${item.color}`,
                  }}
                >
                  <div className="w-2 h-2 rounded-full bg-white/90" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        )}
      </div>

      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {LANTERN_COLORS.map((c) => (
              <button
                key={c.hex}
                type="button"
                aria-label={`Warna lampion ${c.name}`}
                onClick={() => setColor(c.hex)}
                style={{ backgroundColor: c.hex }}
                className={`w-5 h-5 rounded-full border border-white/50 cursor-pointer ${
                  color === c.hex ? 'ring-2 ring-offset-2 ring-offset-[#1a2e23] ring-[#ead29e] scale-110' : 'opacity-80'
                }`}
              />
            ))}
          </div>

          <div className="flex flex-wrap gap-1">
            {LANTERN_WISHES.map((w) => (
              <button
                key={w}
                type="button"
                onClick={() => setWish(w)}
                className="px-2 py-0.5 rounded-lg border border-[#d7e8d9]/16 bg-[#132219]/30 font-diary text-xs text-[#dceade]/80 hover:border-[#ead29e]/50 cursor-pointer"
              >
                + {w}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={wish}
            onChange={(e) => setWish(e.target.value)}
            placeholder="Tulis doa hangat..."
            className="flex-1 min-w-0 rounded-xl border border-[#d7e8d9]/20 bg-[#132219]/35 px-3 py-2 font-diary text-sm text-white font-light placeholder:text-[#dceade]/45 focus:border-[#ead29e] focus:outline-none"
          />
          <button
            type="button"
            onClick={releaseLantern}
            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-[#ead29e] text-[#1a2b21] font-diary text-sm hover:bg-[#f2dfb4] cursor-pointer whitespace-nowrap shrink-0"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Apungkan</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
