import { useState } from 'react';
import { motion } from 'motion/react';
import { Disc, FastForward, RefreshCw, Rewind } from 'lucide-react';
import { oceanAudio } from '../utils/oceanAudio';

interface TapeTrack {
  side: 'A' | 'B';
  trackNo: string;
  title: string;
  note: string;
}

const TAPE_TRACKS: TapeTrack[] = [
  {
    side: 'A',
    trackNo: '01',
    title: 'Nggak Apa-Apa Nangis Malam Ini',
    note: 'Air mata itu bukan tanda lemah, itu cara hatimu ngeluarin sesak yang kelamaan ditahan.',
  },
  {
    side: 'A',
    trackNo: '02',
    title: 'Berhenti Dengerin Suara Jahat di Kepala',
    note: 'Pikiran insecure yang bilang kamu kurang terus itu bohong, kamu udah berjuang sekuat tenaga.',
  },
  {
    side: 'A',
    trackNo: '03',
    title: 'Jeda Dari Standar Dunia',
    note: 'Kecepatan orang lain bukan patokanmu. Nggak apa-apa banget kalau hari ini kamu jalan pelan.',
  },
  {
    side: 'B',
    trackNo: '04',
    title: 'Pelukan Tenang Setelah Badai',
    note: 'Tutup mata bentar, rasain napasmu pelan-pelan melambat dan dadamu mulai terasa lapang.',
  },
  {
    side: 'B',
    trackNo: '05',
    title: 'Kamu Masih Di Sini & Itu Hebat',
    note: 'Besok nggak harus langsung beres semuanya, cukup tau kamu nggak lagi sendirian.',
  },
  {
    side: 'B',
    trackNo: '06',
    title: 'Selamat Istirahat Sahabatku',
    note: 'Taruh semua cemasmu di pita kaset ini. Malam ini waktunya kamu berhak tidur nyenyak.',
  },
];

export function CassetteTapeGame() {
  const [trackIndex, setTrackIndex] = useState(0);
  const [reelAngle, setReelAngle] = useState(0);

  const current = TAPE_TRACKS[trackIndex];

  const spinTape = (delta: number) => {
    oceanAudio.playReceiptTick(Math.abs(trackIndex + delta));
    setReelAngle((a) => a + delta * 140);
    setTrackIndex((prev) => (prev + delta + TAPE_TRACKS.length) % TAPE_TRACKS.length);
  };

  const flipSide = () => {
    oceanAudio.playWaterPop();
    const targetSide = current.side === 'A' ? 'B' : 'A';
    const nextIdx = TAPE_TRACKS.findIndex((t) => t.side === targetSide);
    setReelAngle((a) => a + 180);
    if (nextIdx >= 0) setTrackIndex(nextIdx);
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
            <Disc className="w-3.5 h-3.5" />
            Kaset pita kenangan &amp; penguat hati
          </span>
          <span className="font-mono text-[#285887]">SIDE {current.side} · TRACK {current.trackNo}</span>
        </div>
        <h3 className="font-hand text-3xl font-normal text-[#0c2d54] leading-tight">
          Putar pita kasetnya &amp; balik ke sisi tenang
        </h3>
      </div>

      {/* Translucent Glass Cassette */}
      <div className="glass-inset rounded-2xl p-4 space-y-3 relative overflow-hidden">
        <div className="rounded-xl bg-white/95 text-[#0c2d54] px-3.5 py-2 border border-[#bae6fd]">
          <div className="flex items-center justify-between font-mono text-[10px] text-[#1b6bb8]">
            <span>MEMORI TENANG · SIDE {current.side}</span>
            <span>{current.trackNo}/06</span>
          </div>
          <div className="font-hand text-2xl text-[#0c2d54] leading-tight truncate">
            {current.title}
          </div>
        </div>

        {/* Spinning Tape Spools */}
        <div className="flex items-center justify-center gap-7 py-1">
          {[0, 1].map((spool) => (
            <motion.div
              key={spool}
              animate={{ rotate: reelAngle }}
              transition={{ type: 'spring', stiffness: 120, damping: 14 }}
              className="w-11 h-11 rounded-full border-2 border-[#1b6bb8]/55 bg-white/85 flex items-center justify-center shadow-sm"
            >
              <div className="w-4 h-4 rounded-full border border-dashed border-[#1b6bb8]" />
            </motion.div>
          ))}
        </div>

        <p className="font-diary text-xs text-[#163f6b] font-light leading-relaxed text-center min-h-[36px]">
          “{current.note}”
        </p>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => spinTape(-1)}
          aria-label="Putar pita mundur"
          className="glass-inset px-3 py-2 rounded-xl text-[#0c2d54] hover:bg-white/85 cursor-pointer"
        >
          <Rewind className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={flipSide}
          className="flex-1 py-2 px-3 rounded-xl bg-[#1b6bb8] text-white font-diary text-sm font-normal hover:bg-[#15599a] transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Balik Kaset (Side {current.side === 'A' ? 'B' : 'A'})</span>
        </button>

        <button
          type="button"
          onClick={() => spinTape(1)}
          aria-label="Putar pita maju"
          className="glass-inset px-3 py-2 rounded-xl text-[#0c2d54] hover:bg-white/85 cursor-pointer"
        >
          <FastForward className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
}
