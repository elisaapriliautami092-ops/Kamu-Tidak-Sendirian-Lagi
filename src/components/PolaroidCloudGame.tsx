import { useState } from 'react';
import { motion } from 'motion/react';
import { Camera, Sparkles } from 'lucide-react';
import { oceanAudio } from '../utils/oceanAudio';

interface SkySnapshot {
  id: number;
  title: string;
  caption: string;
  skyTop: string;
  skyBottom: string;
  accent: string;
  emoji: string;
}

const SNAPSHOTS: SkySnapshot[] = [
  {
    id: 1,
    title: 'Awan Pukul 10 Pagi',
    caption: 'Nggak perlu buru-buru hari ini, awan aja jalan santai.',
    skyTop: '#5cb3f5',
    skyBottom: '#e1f4ff',
    accent: '#fef08a',
    emoji: '☁️',
  },
  {
    id: 2,
    title: 'Kincir Angin Tepi Pantai',
    caption: 'Biarin angin bawa pergi pikiran yang bikin berat dada.',
    skyTop: '#38bdf8',
    skyBottom: '#dbeafe',
    accent: '#ffffff',
    emoji: '⛵',
  },
  {
    id: 3,
    title: 'Pelangi Habis Hujan Sebentar',
    caption: 'Badai kemarin udah selesai, sekarang giliran kamu bernapas lega.',
    skyTop: '#60a5fa',
    skyBottom: '#e0f2fe',
    accent: '#fbcfe8',
    emoji: '🌈',
  },
  {
    id: 4,
    title: 'Jendela Kereta Biru',
    caption: 'Setiap stasiun baru selalu bawa kesempatan hati pulih pelan-pelan.',
    skyTop: '#4ea7ed',
    skyBottom: '#f0f9ff',
    accent: '#bae6fd',
    emoji: '🫧',
  },
];

export function PolaroidCloudGame() {
  const [shotIndex, setShotIndex] = useState(0);
  const [developing, setDeveloping] = useState(false);
  const [takenCount, setTakenCount] = useState(1);

  const takePhoto = () => {
    oceanAudio.playReceiptTick(takenCount);
    oceanAudio.playGlassChime();
    setDeveloping(true);
    setShotIndex((i) => (i + 1) % SNAPSHOTS.length);
    setTakenCount((c) => c + 1);
    window.setTimeout(() => setDeveloping(false), 1100);
  };

  const current = SNAPSHOTS[shotIndex];

  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      className="glass-panel rounded-3xl p-5 flex flex-col justify-between space-y-3.5 h-full"
    >
      <div className="space-y-1">
        <div className="flex items-center justify-between font-diary text-xs text-[#1b6bb8] font-light">
          <span className="inline-flex items-center gap-1.5">
            <Camera className="w-3.5 h-3.5" />
            Kamera polaroid langit
          </span>
          <span className="font-mono text-[#285887] tabular-nums">#{takenCount} foto</span>
        </div>
        <h3 className="font-hand text-3xl font-normal text-[#0c2d54] leading-tight">
          Jepret momen langit biru &amp; tunggu muncul gambarnya
        </h3>
      </div>

      <div className="flex flex-col items-center justify-center py-1">
        <motion.div
          key={`${takenCount}-${current.id}`}
          initial={{ y: -18, opacity: 0.2, rotate: -3 }}
          animate={{ y: 0, opacity: 1, rotate: takenCount % 2 === 0 ? 1.5 : -1.5 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="bg-white p-3 pb-4 rounded-xl shadow-[0_14px_30px_rgba(12,45,84,0.16)] border border-[#dbeafe] w-48"
        >
          <div
            style={{
              background: `linear-gradient(180deg, ${current.skyTop} 0%, ${current.skyBottom} 100%)`,
            }}
            className="relative h-32 rounded-lg overflow-hidden flex items-center justify-center border border-white/80"
          >
            {/* Developing film overlay that fades to clear */}
            <motion.div
              initial={{ opacity: 0.92 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
              className="absolute inset-0 bg-[#cfe7f7] z-20 pointer-events-none"
            />
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 flex flex-col items-center gap-1"
            >
              <span className="text-4xl drop-shadow-sm">{current.emoji}</span>
              <span className="font-diary text-[11px] px-2 py-0.5 rounded-full bg-white/75 text-[#0c2d54]">
                {current.title}
              </span>
            </motion.div>
            <div
              style={{ backgroundColor: current.accent }}
              className="absolute -top-4 -right-4 w-12 h-12 rounded-full opacity-75 blur-sm"
            />
          </div>

          <p className="mt-2.5 font-hand text-lg text-[#0c2d54] text-center leading-tight">
            {current.caption}
          </p>
        </motion.div>
      </div>

      <button
        type="button"
        onClick={takePhoto}
        disabled={developing}
        className="w-full py-2 rounded-xl bg-[#1b6bb8] text-white font-diary text-sm hover:bg-[#15599a] transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-75"
      >
        <Sparkles className="w-3.5 h-3.5" />
        <span>{developing ? 'Lagi mencetak foto langit...' : 'Cekrek Polaroid Baru'}</span>
      </button>
    </motion.div>
  );
}
