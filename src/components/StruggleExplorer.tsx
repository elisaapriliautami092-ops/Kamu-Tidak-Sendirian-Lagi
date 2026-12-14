import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { STRUGGLES } from '../data/struggles';
import { HeartHandshake } from 'lucide-react';

function StruggleEmotionSketch({ id }: { id: string }) {
  if (id === 'overthinking' || id === 'anxiety') {
    return (
      <motion.svg
        viewBox="0 0 80 80"
        className="w-12 h-12 text-[#1b6bb8] shrink-0"
        fill="none"
        animate={{ rotate: [0, 8, -8, 0], scale: [0.96, 1.05, 0.96] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M40 40 C34 32, 48 28, 50 38 C52 50, 28 52, 26 38 C24 22, 56 20, 58 40 C60 62, 20 62, 18 38"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      </motion.svg>
    );
  }
  if (id === 'panic-attack') {
    return (
      <motion.svg
        viewBox="0 0 80 80"
        className="w-12 h-12 text-rose-500 shrink-0"
        fill="none"
        animate={{ scale: [0.95, 1.08, 0.95] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M8 42 L24 42 L31 20 L39 60 L47 28 L54 42 L72 42"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </motion.svg>
    );
  }
  if (id === 'depresi' || id === 'mood-swing') {
    return (
      <motion.svg
        viewBox="0 0 80 80"
        className="w-12 h-12 text-[#1b6bb8] shrink-0"
        fill="none"
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M22 36 C22 25, 36 22, 42 30 C48 22, 64 25, 64 36 C71 38, 70 48, 60 48 L24 48 C16 48, 15 38, 22 36 Z"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <motion.path
          d="M32 56 L29 66 M44 58 L41 68 M55 56 L52 66"
          stroke="#3898ec"
          strokeWidth="1.8"
          strokeLinecap="round"
          animate={{ opacity: [0.35, 1, 0.35], y: [0, 4, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.svg>
    );
  }
  if (id === 'burnout') {
    return (
      <motion.svg
        viewBox="0 0 80 80"
        className="w-12 h-12 text-amber-600 shrink-0"
        fill="none"
        animate={{ rotate: [-3, 3, -3] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <rect x="14" y="26" width="44" height="26" rx="6" stroke="currentColor" strokeWidth="1.9" />
        <path d="M58 34 H64 V44 H58" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
        <motion.path
          d="M24 33 L21 45"
          stroke="#e11d48"
          strokeWidth="2.2"
          strokeLinecap="round"
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.8, repeat: Infinity }}
        />
      </motion.svg>
    );
  }
  return (
    <motion.svg
      viewBox="0 0 80 80"
      className="w-12 h-12 text-[#1b6bb8] shrink-0"
      fill="none"
      animate={{ scale: [0.95, 1.07, 0.95], rotate: [-2, 2, -2] }}
      transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
    >
      <path
        d="M40 28 C34 18, 18 20, 20 35 C22 49, 40 60, 40 60 C40 60, 58 49, 60 35 C62 20, 46 18, 40 28 Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path d="M33 37 L47 43 M38 34 L42 46" stroke="#e11d48" strokeWidth="1.6" strokeLinecap="round" />
    </motion.svg>
  );
}

export function StruggleExplorer() {
  const [selectedId, setSelectedId] = useState<string>(STRUGGLES[0].id);
  const current = STRUGGLES.find((s) => s.id === selectedId) ?? STRUGGLES[0];

  return (
    <section id="kenali-rasamu" className="py-5 md:py-7">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-2">
          <div>
            <h2 className="font-hand text-3xl md:text-4xl font-normal text-[#0c2d54] leading-tight">
              Lagi berat banget ya hari ini? Cerita aja di sini.
            </h2>
            <p className="font-diary text-base text-[#163f6b] font-light">
              Pilih yang paling mirip sama isi hatimu sekarang, nggak usah sok tegar di depanku.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {STRUGGLES.map((item) => {
            const active = item.id === selectedId;
            return (
              <motion.button
                key={item.id}
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setSelectedId(item.id)}
                className={`px-3.5 py-1.5 rounded-xl font-diary text-sm transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#1b6bb8] text-white font-normal shadow-[0_6px_16px_rgba(27,107,184,0.28)]'
                    : 'glass-inset text-[#163f6b] hover:bg-white/80'
                }`}
              >
                {item.shortLabel}
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="glass-panel rounded-3xl p-4 sm:p-5 md:p-7"
          >
            <div className="grid gap-5 lg:grid-cols-12 items-start">
              <div className="lg:col-span-7 min-w-0 space-y-3">
                <div className="flex items-start sm:items-center gap-3.5">
                  <StruggleEmotionSketch id={current.id} />
                  <div className="min-w-0">
                    <p className="font-diary text-sm text-[#1b6bb8] font-light">
                      {current.subtitle}
                    </p>
                    <h3 className="font-hand text-3xl md:text-4xl font-normal text-[#0c2d54]">
                      {current.title}
                    </h3>
                  </div>
                </div>

                <p className="font-diary text-base md:text-lg text-[#0c2d54] font-light leading-relaxed">
                  {current.curhatMessage}
                </p>

                <p className="font-hand text-2xl md:text-3xl text-[#1b6bb8] font-normal leading-snug">
                  {current.reassurance}
                </p>
              </div>

              <div className="lg:col-span-5 min-w-0 glass-inset rounded-2xl p-4 sm:p-5 space-y-2.5">
                <div className="flex items-center gap-2 font-diary text-sm font-normal text-[#1b6bb8]">
                  <HeartHandshake className="w-4 h-4 shrink-0" />
                  <span>Coba lakuin hal kecil ini dulu bareng aku</span>
                </div>
                <p className="font-diary text-base text-[#0c2d54] font-light leading-relaxed">
                  {current.groundingAction}
                </p>
                <p className="pt-2 border-t border-[#1b6bb8]/15 font-diary text-xs text-[#285887] font-light">
                  Nggak usah buru-buru sembuh detik ini juga. Minum air putih dulu ya kalau masih sesak.
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
