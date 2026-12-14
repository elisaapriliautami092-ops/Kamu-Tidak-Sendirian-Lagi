import { FormEvent, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, RotateCcw } from 'lucide-react';
import { oceanAudio } from '../utils/oceanAudio';

export function SkyLetterGame() {
  const [message, setMessage] = useState('');
  const [recipient, setRecipient] = useState('Untuk Langit & Masa Depanku');
  const [flying, setFlying] = useState(false);
  const [sentCount, setSentCount] = useState(0);

  const handleLaunch = (e: FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    oceanAudio.playWaveRelease();
    setFlying(true);
    setSentCount((c) => c + 1);
  };

  const resetLetter = () => {
    setMessage('');
    setFlying(false);
  };

  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      className="glass-panel rounded-3xl p-5 flex flex-col justify-between space-y-4 overflow-hidden h-full"
    >
      <div className="space-y-1">
        <div className="flex items-center justify-between font-diary text-xs text-[#1b6bb8] font-light">
          <span>Kirim surat terbang ke langit</span>
          <span className="font-mono text-[#285887] tabular-nums">{sentCount} surat terbang</span>
        </div>
        <h3 className="font-hand text-3xl font-normal text-[#0c2d54] leading-tight">
          Kirim doa atau harapanmu biar terbang ke langit biru
        </h3>
        <p className="font-diary text-sm text-[#163f6b] font-light">
          Tulis satu hal yang pengen kamu titipin ke langit biru ini, terus lihat suratmu terbang naik.
        </p>
      </div>

      <AnimatePresence mode="wait">
        {flying ? (
          <motion.div
            key="sky-animation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="glass-inset relative rounded-2xl p-5 min-h-[195px] flex flex-col items-center justify-between overflow-hidden text-center"
          >
            <motion.div
              animate={{ x: [-12, 16, -12], opacity: [0.65, 1, 0.65] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="font-diary text-sm text-[#1b6bb8]"
            >
              ✦ · · · ☁ · · · ✦
            </motion.div>

            <motion.div
              initial={{ y: 60, x: -24, scale: 1.2, opacity: 1, rotate: -8 }}
              animate={{
                y: [-18, -26, -18],
                x: [18, 26, 18],
                scale: 0.8,
                opacity: 0.95,
                rotate: [4, 9, 4],
              }}
              transition={{
                duration: 3.4,
                repeat: Infinity,
                repeatType: 'mirror',
                ease: 'easeInOut',
              }}
              className="my-1"
            >
              <svg viewBox="0 0 96 72" className="w-20 h-16 drop-shadow-md" fill="none">
                <path
                  d="M8 38 L86 10 L56 64 L42 44 Z"
                  fill="#FFFFFF"
                  stroke="#1B6BB8"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
                <path d="M86 10 L42 44 L44 58" stroke="#1B6BB8" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </motion.div>

            <div className="space-y-2.5 relative z-10">
              <p className="font-hand text-2xl text-[#0c2d54] font-normal">
                Suratmu “{recipient}” udah terbang tinggi!
              </p>
              <button
                type="button"
                onClick={resetLetter}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1b6bb8] text-white font-diary text-sm hover:bg-[#15599a] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Tulis Surat Langit Lagi</span>
              </button>
            </div>
          </motion.div>
        ) : (
          <form onSubmit={handleLaunch} className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {[
                'Untuk Langit & Masa Depanku',
                'Untuk Diriku Sendiri',
                'Untuk Seseorang yang Dirindukan',
              ].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setRecipient(opt)}
                  className={`px-2.5 py-1 rounded-lg font-diary text-xs transition-colors cursor-pointer ${
                    recipient === opt
                      ? 'bg-[#1b6bb8] text-white'
                      : 'glass-inset text-[#163f6b] hover:bg-white/80'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>

            <textarea
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tulis doa, harapan, atau hal yang pengen kamu titipin ke langit..."
              className="w-full rounded-2xl border border-white bg-white/80 p-3.5 font-diary text-base text-[#0c2d54] font-light placeholder:text-[#527da8] focus:border-[#1b6bb8] focus:outline-none"
            />

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              disabled={!message.trim()}
              className="w-full py-2.5 px-4 rounded-xl bg-[#1b6bb8] text-white font-diary text-base hover:bg-[#15599a] disabled:opacity-45 transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>Terbangkan Surat ke Langit</span>
            </motion.button>
          </form>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
