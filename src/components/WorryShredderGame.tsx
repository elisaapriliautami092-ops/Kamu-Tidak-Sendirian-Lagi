import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Scissors, Sparkles } from 'lucide-react';
import { oceanAudio } from '../utils/oceanAudio';

const RIBBON_COLORS = ['#7dd3fc', '#93c5fd', '#bae6fd', '#fbcfe8', '#fde68a', '#a5f3fc'];

export function WorryShredderGame() {
  const [worry, setWorry] = useState('');
  const [shreddingText, setShreddingText] = useState<string | null>(null);
  const [shredCount, setShredCount] = useState(0);

  const handleShred = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = worry.trim() || 'Pikiran yang muter-muter nggak jelas sejak tadi';
    oceanAudio.playPaperTear();
    setShreddingText(cleaned);
    setWorry('');
    setShredCount((c) => c + 1);
    window.setTimeout(() => {
      oceanAudio.playSparkleChime();
      setShreddingText(null);
    }, 1700);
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
            <Scissors className="w-3.5 h-3.5" />
            Penghancur pikiran penuh jadi pita confetti
          </span>
          <span className="font-mono text-[#285887] tabular-nums">{shredCount}x dilepas</span>
        </div>
        <h3 className="font-hand text-3xl font-normal text-[#0c2d54] leading-tight">
          Masukkan pikiran berisikmu ke mesin pita langit
        </h3>
      </div>

      <form onSubmit={handleShred} className="space-y-2.5">
        <input
          type="text"
          value={worry}
          onChange={(e) => setWorry(e.target.value)}
          placeholder="Tulis pikiran yang lagi mengganggu kepala kamu..."
          className="w-full rounded-xl bg-white/80 border border-white px-3.5 py-2 font-diary text-sm text-[#0c2d54] placeholder-[#527da8] focus:outline-none focus:border-[#1b6bb8]"
        />

        {/* Pastel Glass Shredder Box */}
        <div className="glass-inset rounded-2xl p-3 relative overflow-hidden min-h-[116px] flex flex-col items-center justify-center">
          <div className="w-full max-w-[230px] h-2.5 rounded-full bg-[#1b6bb8]/25 border border-white/80 mb-2" />

          <AnimatePresence mode="wait">
            {shreddingText ? (
              <div className="flex flex-col items-center space-y-2">
                <motion.div
                  initial={{ y: -12, opacity: 1, scaleY: 1 }}
                  animate={{ y: 26, opacity: 0, scaleY: 0.2 }}
                  transition={{ duration: 0.7 }}
                  className="bg-white/95 border border-[#bae6fd] rounded-md px-3 py-1 font-diary text-xs text-[#0c2d54] max-w-[210px] truncate"
                >
                  {shreddingText}
                </motion.div>
                <div className="flex items-center gap-1.5">
                  {Array.from({ length: 10 }, (_, idx) => (
                    <motion.span
                      key={idx}
                      initial={{ y: -6, opacity: 1, rotate: 0 }}
                      animate={{
                        y: [0, 34, 52],
                        x: (idx - 4.5) * 6,
                        rotate: (idx % 2 === 0 ? 1 : -1) * 140,
                        opacity: [1, 0.9, 0],
                      }}
                      transition={{ duration: 1.4, delay: idx * 0.03 }}
                      style={{ backgroundColor: RIBBON_COLORS[idx % RIBBON_COLORS.length] }}
                      className="w-2 h-6 rounded-full inline-block"
                    />
                  ))}
                </div>
              </div>
            ) : (
              <p className="font-diary text-xs text-[#163f6b]/85 text-center px-2">
                {shredCount > 0
                  ? 'Semua pikiran tadi udah berubah jadi pita warna yang hilang di angin.'
                  : 'Tulis satu kalimat apa aja, habis itu giling sampai jadi pita ringan.'}
              </p>
            )}
          </AnimatePresence>
        </div>

        <button
          type="submit"
          disabled={Boolean(shreddingText)}
          className="w-full py-2 rounded-xl bg-[#1b6bb8] text-white font-diary text-sm hover:bg-[#15599a] transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-70"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>{shreddingText ? 'Sedang diubah jadi pita ringan...' : 'Ubah Jadi Pita Ringan'}</span>
        </button>
      </form>
    </motion.div>
  );
}
