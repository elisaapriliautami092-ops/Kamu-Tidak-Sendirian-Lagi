import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Music, Play, Square } from 'lucide-react';
import { oceanAudio } from '../utils/oceanAudio';

interface CrystalKey {
  note: string;
  freq: number;
  heightClass: string;
}

const CRYSTAL_KEYS: CrystalKey[] = [
  { note: 'Do', freq: 523.25, heightClass: 'h-24' },
  { note: 'Re', freq: 587.33, heightClass: 'h-22' },
  { note: 'Mi', freq: 659.25, heightClass: 'h-20' },
  { note: 'Sol', freq: 783.99, heightClass: 'h-18' },
  { note: 'La', freq: 880.0, heightClass: 'h-20' },
  { note: 'Do+', freq: 1046.5, heightClass: 'h-22' },
  { note: 'Re+', freq: 1174.66, heightClass: 'h-24' },
];

const LULLABY_SEQUENCE = [0, 2, 3, 4, 3, 2, 0, 1, 2, 4, 5, 4, 3, 2];

export function MusicBoxGame() {
  const [activeKey, setActiveKey] = useState<number | null>(null);
  const [playingLullaby, setPlayingLullaby] = useState(false);
  const [notesPlayed, setNotesPlayed] = useState(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, []);

  const hitKey = (idx: number) => {
    const key = CRYSTAL_KEYS[idx];
    if (!key) return;
    oceanAudio.playKalimbaNote(key.freq);
    setActiveKey(idx);
    setNotesPlayed((n) => n + 1);
    window.setTimeout(() => {
      setActiveKey((prev) => (prev === idx ? null : prev));
    }, 260);
  };

  const toggleLullaby = () => {
    if (playingLullaby) {
      if (timerRef.current) window.clearInterval(timerRef.current);
      setPlayingLullaby(false);
      return;
    }

    setPlayingLullaby(true);
    let step = 0;
    hitKey(LULLABY_SEQUENCE[0]);

    timerRef.current = window.setInterval(() => {
      step = (step + 1) % LULLABY_SEQUENCE.length;
      hitKey(LULLABY_SEQUENCE[step]);
    }, 430);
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
            <Music className="w-3.5 h-3.5" />
            Kotak musik kalimba kaca
          </span>
          <span className="font-mono text-[#285887] tabular-nums">{notesPlayed} nada</span>
        </div>
        <h3 className="font-hand text-3xl font-normal text-[#0c2d54] leading-tight">
          Petik bilah kaca biru buat nada pengantar tidur
        </h3>
      </div>

      {/* Crystal Kalimba Bars */}
      <div className="glass-inset rounded-2xl p-4 flex items-center justify-center gap-2 min-h-[144px]">
        {CRYSTAL_KEYS.map((item, idx) => {
          const isLit = activeKey === idx;
          return (
            <motion.button
              key={item.note}
              type="button"
              onClick={() => hitKey(idx)}
              whileTap={{ scale: 0.92, y: 3 }}
              animate={isLit ? { y: -4, scale: 1.05 } : { y: 0, scale: 1 }}
              className={`w-9 ${item.heightClass} rounded-xl border flex flex-col items-center justify-end pb-2 transition-colors cursor-pointer ${
                isLit
                  ? 'border-[#1b6bb8] bg-[#1b6bb8] text-white shadow-[0_6px_18px_rgba(27,107,184,0.35)]'
                  : 'border-white bg-white/75 text-[#0c2d54] hover:bg-white'
              }`}
            >
              <span className="font-mono text-[10px]">{item.note}</span>
            </motion.button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={toggleLullaby}
        className="w-full py-2.5 px-4 rounded-xl bg-[#1b6bb8] text-white font-diary text-sm font-normal hover:bg-[#15599a] transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
      >
        {playingLullaby ? <Square className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5" />}
        <span>{playingLullaby ? 'Berhenti Putar Melodi' : 'Putar Kunci Pengantar Tidur'}</span>
      </button>
    </motion.div>
  );
}
