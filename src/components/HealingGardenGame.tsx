import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Droplets, Flower2, RotateCcw } from 'lucide-react';
import { oceanAudio } from '../utils/oceanAudio';

type FlowerType = 'lavender' | 'teratai' | 'chamomile' | 'melati';

interface GardenPlot {
  id: number;
  type: FlowerType | null;
  stage: 0 | 1 | 2 | 3;
  watering: boolean;
}

const FLOWER_META: Record<
  FlowerType,
  { name: string; color: string; centerColor: string; whisper: string }
> = {
  lavender: {
    name: 'Lavender Tidur',
    color: '#C4B5FD',
    centerColor: '#FDE68A',
    whisper: 'Malam ini nggak harus mikirin besok dulu, istirahat ya.',
  },
  teratai: {
    name: 'Teratai Biru',
    color: '#93D5FF',
    centerColor: '#FEF08A',
    whisper: 'Di hari paling berat pun bunga tetap bisa mekar pelan.',
  },
  chamomile: {
    name: 'Chamomile Tenang',
    color: '#F0F9FF',
    centerColor: '#FDE68A',
    whisper: 'Tarik napas pelan, bahumu aman buat diturunin sekarang.',
  },
  melati: {
    name: 'Melati Harapan',
    color: '#FDA4AF',
    centerColor: '#FDE68A',
    whisper: 'Sekecil apa pun langkahmu hari ini tetap berharga banget.',
  },
};

const INITIAL_PLOTS: GardenPlot[] = Array.from({ length: 6 }, (_, i) => ({
  id: i,
  type: null,
  stage: 0,
  watering: false,
}));

export function HealingGardenGame() {
  const [selectedSeed, setSelectedSeed] = useState<FlowerType>('teratai');
  const [plots, setPlots] = useState<GardenPlot[]>(INITIAL_PLOTS);
  const [whisper, setWhisper] = useState('Pilih bibit bunga, terus klik tanah buat nanam dan nyiram pelan-pelan.');

  const handlePlotClick = (plotId: number) => {
    const target = plots.find((p) => p.id === plotId);
    if (!target) return;

    if (target.stage === 0) {
      oceanAudio.playWaterPop();
      setWhisper(`Bibit ${FLOWER_META[selectedSeed].name} ditanam. Klik lagi buat nyiram pakai air hujan lembut.`);
      setPlots((prev) =>
        prev.map((plot) =>
          plot.id === plotId ? { ...plot, type: selectedSeed, stage: 1, watering: true } : plot
        )
      );
    } else if (target.stage < 3) {
      const nextStage = (target.stage + 1) as 2 | 3;
      if (nextStage === 3 && target.type) {
        oceanAudio.playSparkleChime();
        setWhisper(`${FLOWER_META[target.type].name} mekar! "${FLOWER_META[target.type].whisper}"`);
      } else {
        oceanAudio.playWaterDrop();
        setWhisper('Tunasnya mulai tumbuh pelan-pelan. Siram sekali lagi biar mekar!');
      }
      setPlots((prev) =>
        prev.map((plot) =>
          plot.id === plotId ? { ...plot, stage: nextStage, watering: true } : plot
        )
      );
    } else {
      if (target.type) {
        oceanAudio.playWaterDrop();
        setWhisper(`${FLOWER_META[target.type].name}: "${FLOWER_META[target.type].whisper}"`);
      }
      setPlots((prev) =>
        prev.map((plot) => (plot.id === plotId ? { ...plot, watering: true } : plot))
      );
    }

    window.setTimeout(() => {
      setPlots((prev) => prev.map((p) => (p.id === plotId ? { ...p, watering: false } : p)));
    }, 550);
  };

  const resetGarden = () => {
    oceanAudio.playWaveRelease();
    setPlots(INITIAL_PLOTS);
    setWhisper('Taman biru siap ditanamin bunga harapan baru lagi.');
  };

  const bloomCount = plots.filter((p) => p.stage === 3).length;

  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      className="glass-panel rounded-3xl p-5 flex flex-col justify-between space-y-4 h-full"
    >
      <div className="space-y-1">
        <div className="flex items-center justify-between font-diary text-xs text-[#1b6bb8] font-light">
          <span className="inline-flex items-center gap-1.5">
            <Flower2 className="w-3.5 h-3.5" />
            Tanam &amp; siram taman biru
          </span>
          <span className="font-mono text-[#285887] tabular-nums">{bloomCount}/6 mekar</span>
        </div>
        <h3 className="font-hand text-3xl font-normal text-[#0c2d54]">
          Tumbuhin bunga tenang satu per satu
        </h3>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {(Object.keys(FLOWER_META) as FlowerType[]).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => {
              oceanAudio.playWaterPop();
              setSelectedSeed(key);
            }}
            className={`px-3 py-1 rounded-xl font-diary text-xs transition-colors cursor-pointer ${
              selectedSeed === key
                ? 'bg-[#1b6bb8] text-white'
                : 'glass-inset text-[#163f6b] hover:bg-white/80'
            }`}
          >
            {FLOWER_META[key].name}
          </button>
        ))}
      </div>

      <div className="glass-inset grid grid-cols-3 gap-2.5 rounded-2xl p-3">
        {plots.map((plot) => {
          const meta = plot.type ? FLOWER_META[plot.type] : null;
          return (
            <button
              key={plot.id}
              type="button"
              onClick={() => handlePlotClick(plot.id)}
              className="relative h-24 rounded-xl border border-white bg-white/65 hover:bg-white/90 flex flex-col items-center justify-end pb-2 overflow-hidden cursor-pointer transition-colors"
            >
              <AnimatePresence>
                {plot.watering && (
                  <motion.div
                    initial={{ opacity: 0.9, y: -10 }}
                    animate={{ opacity: 0, y: 20 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="absolute top-1.5 text-[#1b6bb8] pointer-events-none"
                  >
                    <Droplets className="w-4 h-4" />
                  </motion.div>
                )}
              </AnimatePresence>

              {plot.stage === 0 && (
                <span className="font-diary text-xs text-[#285887] font-light mb-1.5">+ Tanam</span>
              )}

              {plot.stage === 1 && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-2.5 h-2.5 rounded-full bg-[#1b6bb8] mb-1.5"
                />
              )}

              {plot.stage === 2 && (
                <motion.svg
                  viewBox="0 0 40 50"
                  className="w-9 h-11"
                  initial={{ scale: 0.6 }}
                  animate={{ scale: 1, rotate: [-3, 3, -3] }}
                  transition={{ rotate: { duration: 3, repeat: Infinity, ease: 'easeInOut' } }}
                >
                  <path d="M20 46 Q20 26 20 18" stroke="#1B6BB8" strokeWidth="2.2" strokeLinecap="round" fill="none" />
                  <path d="M20 30 Q10 24 11 18 Q18 18 20 28" fill="#3898EC" />
                  <path d="M20 26 Q30 20 29 14 Q22 14 20 24" fill="#3898EC" />
                </motion.svg>
              )}

              {plot.stage === 3 && meta && (
                <motion.svg
                  viewBox="0 0 60 66"
                  className="w-12 h-14"
                  initial={{ scale: 0.5 }}
                  animate={{ scale: 1, rotate: [-3, 3, -3] }}
                  transition={{ rotate: { duration: 4, repeat: Infinity, ease: 'easeInOut' } }}
                >
                  <path d="M30 62 Q28 42 30 26" stroke="#1B6BB8" strokeWidth="2.4" strokeLinecap="round" fill="none" />
                  <path d="M30 46 Q17 40 18 33 Q26 34 30 44" fill="#3898EC" />
                  <circle cx="30" cy="14" r="6" fill={meta.color} stroke="#1B6BB8" strokeWidth="0.6" />
                  <circle cx="38" cy="20" r="6" fill={meta.color} stroke="#1B6BB8" strokeWidth="0.6" />
                  <circle cx="35" cy="29" r="6" fill={meta.color} stroke="#1B6BB8" strokeWidth="0.6" />
                  <circle cx="25" cy="29" r="6" fill={meta.color} stroke="#1B6BB8" strokeWidth="0.6" />
                  <circle cx="22" cy="20" r="6" fill={meta.color} stroke="#1B6BB8" strokeWidth="0.6" />
                  <circle cx="30" cy="22" r="4.5" fill={meta.centerColor} />
                </motion.svg>
              )}

              <div className="w-4/5 h-1.5 rounded-full bg-[#7ec4f4]" />
            </button>
          );
        })}
      </div>

      <div className="glass-inset rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-2">
        <p className="font-diary text-sm text-[#163f6b] font-light leading-snug">{whisper}</p>
        {bloomCount > 0 && (
          <button
            type="button"
            onClick={resetGarden}
            aria-label="Reset taman bunga"
            className="p-1.5 rounded-lg text-[#285887] hover:text-[#0c2d54] cursor-pointer shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </motion.div>
  );
}
