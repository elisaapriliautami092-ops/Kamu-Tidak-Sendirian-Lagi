import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bookmark, Check, Sparkles } from 'lucide-react';
import {
  BottleQuote,
  drawUniqueBottleQuote,
  getSavedQuotes,
  saveFavoriteQuote,
} from '../data/quotes';
import { oceanAudio } from '../utils/oceanAudio';

interface PaperRoll {
  x: number;
  y: number;
  rotate: number;
  fill: string;
}

const PAPER_ROLLS_INSIDE: PaperRoll[] = [
  { x: 54, y: 158, rotate: -18, fill: '#F0F9FF' },
  { x: 76, y: 164, rotate: 12, fill: '#E0F2FE' },
  { x: 96, y: 155, rotate: -8, fill: '#DBEAFE' },
  { x: 64, y: 140, rotate: 24, fill: '#FFFDF7' },
  { x: 88, y: 138, rotate: -22, fill: '#BAE6FD' },
  { x: 74, y: 124, rotate: 8, fill: '#F0F9FF' },
  { x: 52, y: 126, rotate: -14, fill: '#E0F2FE' },
  { x: 98, y: 124, rotate: 19, fill: '#FFF9EC' },
  { x: 66, y: 108, rotate: -11, fill: '#DBEAFE' },
  { x: 86, y: 108, rotate: 15, fill: '#FFFFFF' },
  { x: 75, y: 94, rotate: -6, fill: '#BAE6FD' },
];

export function BottleQuoteGame() {
  const [currentQuote, setCurrentQuote] = useState<BottleQuote | null>(null);
  const [savedQuotes, setSavedQuotes] = useState<BottleQuote[]>(() => getSavedQuotes());
  const [justSaved, setJustSaved] = useState(false);
  const [openedCount, setOpenedCount] = useState(0);
  const [bottlePulse, setBottlePulse] = useState(0);
  const [isOpening, setIsOpening] = useState(false);

  const handleOpenSingleBottle = () => {
    if (isOpening) return;
    setJustSaved(false);
    setIsOpening(true);
    setBottlePulse((p) => p + 1);
    oceanAudio.playGlassChime();

    window.setTimeout(() => {
      const nextQuote = drawUniqueBottleQuote();
      setCurrentQuote(nextQuote);
      setOpenedCount((c) => c + 1);
      setIsOpening(false);
      oceanAudio.playWaveRelease();
    }, 520);
  };

  const handleSave = () => {
    if (!currentQuote) return;
    const updated = saveFavoriteQuote(currentQuote);
    setSavedQuotes(updated);
    setJustSaved(true);
  };

  return (
    <section id="botol-kaca" className="py-5 md:py-7">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid gap-5 lg:grid-cols-12 items-center">
          {/* Left: Single Crystal Glass Bottle */}
          <div className="lg:col-span-5 min-w-0">
            <div className="glass-panel w-full rounded-3xl p-4 sm:p-5 md:p-6 flex flex-col items-center text-center space-y-3">
              <div className="w-full flex items-center justify-between font-diary text-sm text-[#163f6b] font-light">
                <span>Satu botol penuh surat kecil</span>
                <span className="font-mono text-xs tabular-nums text-[#1b6bb8]">{openedCount} diambil</span>
              </div>

              <button
                type="button"
                onClick={handleOpenSingleBottle}
                aria-label="Klik botol kaca untuk menarik satu kertas kutipan unik"
                className="group relative cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1b6bb8] rounded-2xl p-2"
              >
                <motion.div
                  animate={{ opacity: [0.25, 0.7, 0.25], scale: [0.95, 1.07, 0.95] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.75),transparent_70%)] pointer-events-none"
                />

                <motion.div
                  key={bottlePulse}
                  animate={
                    isOpening
                      ? { y: [0, -22, -6], rotate: [0, -10, 8, 0], scale: [1, 1.1, 1] }
                      : { y: [0, -8, 0], rotate: [-2, 2, -2] }
                  }
                  transition={
                    isOpening
                      ? { duration: 0.5, ease: 'easeOut' }
                      : {
                          y: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' },
                          rotate: { duration: 5.5, repeat: Infinity, ease: 'easeInOut' },
                        }
                  }
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <svg
                    viewBox="0 0 160 220"
                    className="w-40 h-52 sm:w-44 sm:h-56 drop-shadow-[0_12px_22px_rgba(27,107,184,0.22)]"
                    fill="none"
                  >
                    <motion.g
                      animate={isOpening ? { y: -15, rotate: -14 } : { y: 0, rotate: 0 }}
                      transition={{ duration: 0.35 }}
                    >
                      <rect
                        x="64"
                        y="10"
                        width="32"
                        height="22"
                        rx="5"
                        fill="#D6B288"
                        stroke="#163F6B"
                        strokeWidth="1.6"
                      />
                      <path
                        d="M70 16V26 M80 15V27 M90 16V26"
                        stroke="#8C673D"
                        strokeWidth="1.3"
                        strokeLinecap="round"
                      />
                    </motion.g>

                    <path
                      d="M58 32H102V54C102 65 130 74 130 100V182C130 198 117 208 100 208H60C43 208 30 198 30 182V100C30 74 58 65 58 54V32Z"
                      fill="rgba(255, 255, 255, 0.52)"
                      stroke="#1B6BB8"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />

                    {PAPER_ROLLS_INSIDE.map((roll, idx) => (
                      <motion.g
                        key={idx}
                        animate={
                          isOpening
                            ? { y: [0, -8, 0], rotate: [0, idx % 2 === 0 ? 10 : -10, 0] }
                            : { y: [0, idx % 2 === 0 ? -2.5 : 2.5, 0], rotate: [0, idx % 2 === 0 ? 2 : -2, 0] }
                        }
                        transition={
                          isOpening
                            ? { duration: 0.45, delay: idx * 0.02 }
                            : { duration: 3.2 + (idx % 4) * 0.6, repeat: Infinity, ease: 'easeInOut' }
                        }
                      >
                        <g transform={`translate(${roll.x}, ${roll.y}) rotate(${roll.rotate})`}>
                          <rect
                            x="-15"
                            y="-7"
                            width="30"
                            height="14"
                            rx="4"
                            fill={roll.fill}
                            stroke="#1D4E89"
                            strokeWidth="1.2"
                          />
                          <line x1="0" y1="-7" x2="0" y2="7" stroke="#F472B6" strokeWidth="1.8" />
                        </g>
                      </motion.g>
                    ))}

                    {[48, 80, 108].map((bx, bIdx) => (
                      <motion.circle
                        key={`bubble-${bx}`}
                        cx={bx}
                        r={2 + (bIdx % 2)}
                        fill="#38BDF8"
                        animate={{ cy: [188, 82], opacity: [0, 0.75, 0] }}
                        transition={{
                          duration: 2.8 + bIdx * 0.7,
                          repeat: Infinity,
                          delay: bIdx * 0.9,
                          ease: 'easeInOut',
                        }}
                      />
                    ))}

                    <path
                      d="M42 106V178"
                      stroke="#FFFFFF"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      opacity="0.9"
                    />
                    <motion.path
                      d="M32 178 Q60 170 80 178 T128 178"
                      stroke="#3898EC"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      opacity="0.7"
                      animate={{ y: [0, -2, 0] }}
                      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                    />
                  </svg>
                </motion.div>

                <span className="mt-1 inline-block font-hand text-2xl font-normal text-[#1b6bb8] group-hover:text-[#0c2d54] transition-colors">
                  {isOpening ? 'Lagi narik satu kertas...' : 'Klik botol ini buat buka suratnya'}
                </span>
              </button>

              <p className="font-diary text-sm text-[#163f6b] font-light leading-relaxed max-w-xs">
                Cuma ada satu botol kaca, tapi isinya banyak banget gulungan kertas unik khusus buat tiap orang.
              </p>
            </div>
          </div>

          {/* Right: Sealed Mystery OR Unfurled Quote */}
          <div className="lg:col-span-7 min-w-0 space-y-4">
            <h2 className="font-hand text-3xl md:text-4xl font-normal text-[#0c2d54] leading-tight">
              Satu kalimat kecil yang cuma aku titipin buat kamu
            </h2>

            <AnimatePresence mode="wait">
              {!currentQuote ? (
                <motion.div
                  key="mystery-envelope"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  className="glass-panel rounded-3xl border-dashed p-6 md:p-8 text-center space-y-4"
                >
                  <motion.div
                    animate={{ rotate: [-3, 3, -3], y: [0, -5, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                    className="mx-auto w-16 h-12 rounded-xl border border-white bg-white/75 flex items-center justify-center shadow-sm"
                  >
                    <Sparkles className="w-6 h-6 text-[#1b6bb8]" />
                  </motion.div>

                  <div className="space-y-1.5 max-w-md mx-auto">
                    <h3 className="font-hand text-3xl font-normal text-[#0c2d54]">
                      Kertasnya masih kegulung rapi di dalam botol
                    </h3>
                    <p className="font-diary text-base text-[#163f6b] font-light leading-relaxed">
                      Klik botol kacanya dulu ya, nanti baru keluar pesan penyemangat yang nggak bakal sama sama orang lain.
                    </p>
                  </div>

                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={handleOpenSingleBottle}
                    disabled={isOpening}
                    className="px-5 py-2.5 rounded-xl bg-[#1b6bb8] text-white font-diary text-base font-normal hover:bg-[#15599a] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {isOpening ? 'Membuka Gulungan...' : 'Ambil Kertas Pertamaku'}
                  </motion.button>
                </motion.div>
              ) : (
                <motion.article
                  key={currentQuote.serial}
                  initial={{ opacity: 0, scale: 0.9, y: 16, rotate: -1.5 }}
                  animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.92, y: -10 }}
                  transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                  className="glass-panel relative rounded-3xl p-6 md:p-7 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#285887] border-b border-[#1b6bb8]/15 pb-2.5">
                    <div className="flex items-center gap-2 font-diary text-sm font-light">
                      <Sparkles className="w-4 h-4 text-[#1b6bb8]" />
                      <span className="font-mono text-xs text-[#1b6bb8]">{currentQuote.serial}</span>
                      <span>{currentQuote.moodLabel}</span>
                    </div>
                    <span className="font-diary text-xs font-light">{currentQuote.timestamp}</span>
                  </div>

                  <div className="space-y-2.5">
                    <p className="font-diary text-lg text-[#1b6bb8] font-light">
                      {currentQuote.opening}
                    </p>
                    <blockquote className="font-hand text-3xl text-[#0c2d54] font-normal leading-snug">
                      {currentQuote.coreMessage}
                    </blockquote>
                    <p className="font-diary text-lg text-[#163f6b] font-light">
                      {currentQuote.closingNote}
                    </p>
                  </div>

                  <div className="pt-2.5 flex flex-wrap items-center justify-between gap-3 border-t border-[#1b6bb8]/15">
                    <button
                      type="button"
                      onClick={handleOpenSingleBottle}
                      disabled={isOpening}
                      className="px-4 py-2 rounded-xl bg-[#1b6bb8] text-white font-diary text-sm font-normal hover:bg-[#15599a] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {isOpening ? 'Menarik Kertas...' : 'Ambil Kertas Lain'}
                    </button>

                    <button
                      type="button"
                      onClick={handleSave}
                      className="glass-inset inline-flex items-center gap-1.5 px-4 py-2 rounded-xl font-diary text-sm text-[#0c2d54] hover:bg-white/85 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {justSaved ? <Check className="w-4 h-4 text-[#1b6bb8]" /> : <Bookmark className="w-4 h-4" />}
                      <span>{justSaved ? 'Sudah Disimpan' : 'Simpan Kertas Ini'}</span>
                    </button>
                  </div>
                </motion.article>
              )}
            </AnimatePresence>

            {savedQuotes.length > 0 && (
              <div className="glass-inset rounded-2xl p-4 space-y-2.5">
                <div className="flex items-center justify-between font-diary text-sm text-[#163f6b] font-light">
                  <span>Kertas yang udah kamu simpan</span>
                  <span className="font-mono text-xs tabular-nums text-[#1b6bb8]">{savedQuotes.length} kertas</span>
                </div>
                <div className="grid gap-2 sm:grid-cols-2 max-h-32 overflow-y-auto pr-1">
                  {savedQuotes.slice(0, 4).map((item) => (
                    <button
                      key={item.serial}
                      type="button"
                      onClick={() => setCurrentQuote(item)}
                      className="text-left rounded-xl border border-white/90 bg-white/65 px-3 py-2 hover:bg-white/90 transition-colors cursor-pointer"
                    >
                      <div className="text-[11px] font-mono text-[#1b6bb8]">{item.serial}</div>
                      <p className="font-diary text-sm text-[#0c2d54] font-light line-clamp-1 mt-0.5">{item.coreMessage}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
