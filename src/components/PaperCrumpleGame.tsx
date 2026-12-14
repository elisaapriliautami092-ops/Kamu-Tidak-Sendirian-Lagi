import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trash2, RotateCcw } from 'lucide-react';
import { oceanAudio } from '../utils/oceanAudio';

const QUICK_STRESSORS = [
  'Pikiran cemas muter terus',
  'Komentar yang bikin sakit hati',
  'Capek karena burnout',
];

export function PaperCrumpleGame() {
  const [text, setText] = useState('');
  const [crumpleStage, setCrumpleStage] = useState<0 | 1 | 2 | 3>(0);
  const [thrown, setThrown] = useState(false);
  const [thrownCount, setThrownCount] = useState(0);

  const handleCrumple = () => {
    if (!text.trim()) return;
    oceanAudio.playPaperCrumple();
    setCrumpleStage((prev) => (prev < 3 ? ((prev + 1) as 0 | 1 | 2 | 3) : 3));
  };

  const handleThrow = () => {
    oceanAudio.playWaveRelease();
    setThrown(true);
    setThrownCount((c) => c + 1);
  };

  const handleReset = () => {
    setText('');
    setCrumpleStage(0);
    setThrown(false);
  };

  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      className="glass-panel rounded-3xl p-5 flex flex-col justify-between space-y-4 h-full"
    >
      <div className="space-y-1">
        <div className="flex items-center justify-between font-diary text-xs text-[#1b6bb8] font-light">
          <span>Remas kertas &amp; buang beban</span>
          <span className="font-mono text-[#285887] tabular-nums">{thrownCount} dibuang</span>
        </div>
        <h3 className="font-hand text-3xl font-normal text-[#0c2d54] leading-tight">
          Tulis yang bikin kesel, remas kertasnya, buang jauh-jauh
        </h3>
      </div>

      <AnimatePresence mode="wait">
        {thrown ? (
          <motion.div
            key="paper-thrown"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="glass-inset rounded-2xl p-5 text-center space-y-3 min-h-[190px] flex flex-col items-center justify-center"
          >
            <motion.div
              initial={{ y: -32, scale: 1.15 }}
              animate={{ y: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 220, damping: 16 }}
              className="w-12 h-12 rounded-2xl bg-[#1b6bb8] border border-white flex items-center justify-center text-white shadow-sm"
            >
              <Trash2 className="w-5 h-5" />
            </motion.div>
            <div className="space-y-1">
              <h4 className="font-hand text-3xl text-[#0c2d54] font-normal">
                Plong! Kertasnya udah dibuang.
              </h4>
              <p className="font-diary text-sm text-[#163f6b] font-light">
                Beban tadi nggak usah kamu pungut lagi ya.
              </p>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1b6bb8] text-white font-diary text-sm hover:bg-[#15599a] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Ambil Kertas Baru</span>
            </button>
          </motion.div>
        ) : (
          <motion.div key="paper-active" className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {QUICK_STRESSORS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    setText(s);
                    setCrumpleStage(0);
                  }}
                  className="glass-inset px-2.5 py-1 rounded-lg font-diary text-xs text-[#163f6b] hover:bg-white/85 cursor-pointer"
                >
                  + {s}
                </button>
              ))}
            </div>

            <div className="relative min-h-[145px] flex items-center justify-center">
              {crumpleStage === 0 ? (
                <textarea
                  rows={4}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Tulis apa saja yang bikin dadamu sesak hari ini..."
                  className="w-full rounded-2xl border border-white bg-white/80 p-3.5 font-diary text-base text-[#0c2d54] font-light placeholder:text-[#527da8] focus:border-[#1b6bb8] focus:outline-none"
                />
              ) : (
                <motion.div
                  key={`crumple-${crumpleStage}`}
                  initial={{ scale: 1.08, rotate: -6 }}
                  animate={{
                    scale: crumpleStage === 1 ? 0.9 : crumpleStage === 2 ? 0.72 : 0.56,
                    rotate: crumpleStage === 1 ? -4 : crumpleStage === 2 ? 8 : -12,
                  }}
                  transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                  className="flex flex-col items-center justify-center p-3"
                >
                  <svg viewBox="0 0 120 120" className="w-28 h-28 drop-shadow-md" fill="none">
                    <path
                      d="M25 45 L42 18 L78 14 L104 38 L102 78 L76 105 L36 102 L16 74 Z"
                      fill="#FFFFFF"
                      stroke="#1B6BB8"
                      strokeWidth="2.4"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M42 18 L58 56 L104 38 M16 74 L58 56 L76 105 M36 102 L48 64 L25 45"
                      stroke="#2972AD"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {crumpleStage >= 2 && (
                      <path
                        d="M52 34 L72 72 M34 62 L86 58"
                        stroke="#F472B6"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        opacity="0.8"
                      />
                    )}
                  </svg>
                  <span className="font-hand text-2xl text-[#0c2d54]">
                    {crumpleStage < 3
                      ? `Diremas tahap ${crumpleStage} dari 3, klik remas lagi!`
                      : 'Udah penyet banget! Siap dibuang!'}
                  </span>
                </motion.div>
              )}
            </div>

            {crumpleStage < 3 ? (
              <button
                type="button"
                onClick={handleCrumple}
                disabled={!text.trim()}
                className="w-full py-2.5 px-4 rounded-xl bg-rose-500 text-white font-diary text-base hover:bg-rose-600 disabled:opacity-45 transition-colors cursor-pointer"
              >
                {crumpleStage === 0
                  ? 'Remas Kertas Ini'
                  : `Remas Lebih Kencang (${crumpleStage + 1} dari 3)`}
              </button>
            ) : (
              <button
                type="button"
                onClick={handleThrow}
                className="w-full py-2.5 px-4 rounded-xl bg-[#1b6bb8] text-white font-diary text-base hover:bg-[#15599a] transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
              >
                <Trash2 className="w-4 h-4" />
                <span>Lempar &amp; Buang Jauh ke Laut Biru!</span>
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
