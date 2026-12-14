import { FormEvent, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, RotateCcw } from 'lucide-react';
import { oceanAudio } from '../utils/oceanAudio';

interface ReleasedRecord {
  id: string;
  heaviestThought: string;
  selfKindness: string;
  time: string;
}

export function ReleaseNoteGame() {
  const [heaviestThought, setHeaviestThought] = useState('');
  const [selfKindness, setSelfKindness] = useState('');
  const [sailing, setSailing] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [releasedCount, setReleasedCount] = useState<number>(() => {
    try {
      return Number(localStorage.getItem('kts_paper_boats_count') || '0');
    } catch {
      return 0;
    }
  });
  const [lastBoat, setLastBoat] = useState<ReleasedRecord | null>(null);

  const handleRelease = (e: FormEvent) => {
    e.preventDefault();
    if (!heaviestThought.trim()) return;

    setSailing(true);
    oceanAudio.playWaveRelease();

    const record: ReleasedRecord = {
      id: String(Date.now()),
      heaviestThought: heaviestThought.trim(),
      selfKindness: selfKindness.trim() || 'Aku tetap layak disayang hari ini.',
      time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
    };

    const nextCount = releasedCount + 1;
    setReleasedCount(nextCount);
    try {
      localStorage.setItem('kts_paper_boats_count', String(nextCount));
    } catch {
      // ignore
    }

    window.setTimeout(() => {
      setSailing(false);
      setCompleted(true);
      setLastBoat(record);
      setHeaviestThought('');
      setSelfKindness('');
    }, 900);
  };

  return (
    <div id="surat-ombak" className="glass-panel rounded-3xl p-5 md:p-6 flex flex-col justify-between space-y-4 h-full">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2 font-diary text-sm text-[#1b6bb8] font-light">
            <motion.svg
              viewBox="0 0 60 36"
              className="w-10 h-6 shrink-0"
              fill="none"
              animate={{ y: [0, -3, 0], rotate: [-3, 3, -3] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path d="M8 22L16 30H44L52 22H8Z" fill="#BAE6FD" stroke="#1B6BB8" strokeWidth="1.6" />
              <path d="M18 22L30 6L42 22H18Z" fill="#FFFFFF" stroke="#1B6BB8" strokeWidth="1.6" />
            </motion.svg>
            <span>Perahu kertas pikiranmu</span>
          </div>
          <h3 className="font-hand text-3xl font-normal text-[#0c2d54] leading-tight">
            Tulis yang bikin ribut, lipat jadi perahu kertas
          </h3>
        </div>
        <span className="font-mono text-xs text-[#1b6bb8] tabular-nums shrink-0">{releasedCount} berlayar</span>
      </div>

      <AnimatePresence mode="wait">
        {completed && lastBoat ? (
          <motion.div
            key="boat-sailed"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="glass-inset rounded-2xl p-5 space-y-3"
          >
            <p className="text-xs text-[#1b6bb8] font-mono">
              Berlayar jam {lastBoat.time} · Perahu #{releasedCount}
            </p>
            <h4 className="font-hand text-3xl text-[#0c2d54] font-normal">
              Perahumu udah berlayar tenang di laut biru.
            </h4>
            <p className="font-diary text-base text-[#163f6b] font-light leading-relaxed">
              Aku denger betapa beratnya “{lastBoat.heaviestThought}”. Simpen janji kecilmu ya: <span className="font-hand text-2xl text-[#1b6bb8]">“{lastBoat.selfKindness}”</span>.
            </p>
            <button
              type="button"
              onClick={() => setCompleted(false)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1b6bb8] text-white font-diary text-sm hover:bg-[#15599a] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Tulis Perahu Baru</span>
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="boat-form"
            onSubmit={handleRelease}
            animate={sailing ? { opacity: 0.25, x: 35, scale: 0.96 } : { opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.55 }}
            className="space-y-3.5"
          >
            <div className="space-y-1.5">
              <label htmlFor="heavy-thought" className="block font-diary text-sm text-[#163f6b] font-light">
                1. Apa yang paling bikin dada sesak atau kepalamu penuh hari ini?
              </label>
              <textarea
                id="heavy-thought"
                rows={3}
                required
                value={heaviestThought}
                onChange={(e) => setHeaviestThought(e.target.value)}
                placeholder="Misalnya: Capek banget pura-pura kuat padahal lagi cemas terus..."
                className="w-full rounded-xl border border-white bg-white/75 px-3.5 py-2.5 font-diary text-base text-[#0c2d54] font-light placeholder:text-[#527da8] focus:border-[#1b6bb8] focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="self-kindness" className="block font-diary text-sm text-[#163f6b] font-light">
                2. Satu kalimat lembut buat dirimu sendiri:
              </label>
              <input
                id="self-kindness"
                type="text"
                value={selfKindness}
                onChange={(e) => setSelfKindness(e.target.value)}
                placeholder="Misalnya: Nggak apa-apa istirahat dulu..."
                className="w-full rounded-xl border border-white bg-white/75 px-3.5 py-2.5 font-diary text-base text-[#0c2d54] font-light placeholder:text-[#527da8] focus:border-[#1b6bb8] focus:outline-none"
              />
            </div>

            <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
              <span className="font-diary text-xs text-[#285887] font-light">
                Aman, nggak dikirim ke mana-mana.
              </span>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                disabled={sailing || !heaviestThought.trim()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1b6bb8] text-white font-diary text-sm hover:bg-[#15599a] disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{sailing ? 'Menghanyutkan...' : 'Lipat & Lepas'}</span>
              </motion.button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
