import { useState } from 'react';
import { motion } from 'motion/react';
import { Coffee, Sparkles } from 'lucide-react';
import { oceanAudio } from '../utils/oceanAudio';

interface TeaBlend {
  name: string;
  color: string;
  vibe: string;
}

const TEAS: TeaBlend[] = [
  { name: 'Telang Biru', color: '#60A5FA', vibe: 'Bikin pikiran kusut perlahan jernih lagi.' },
  { name: 'Chamomile Madu', color: '#FCD34D', vibe: 'Hangat di tenggorokan, tenang buat tidur nyenyak.' },
  { name: 'Matcha Susu', color: '#86EFAC', vibe: 'Lembut pelan buat nemenin sore yang cerah.' },
  { name: 'Mawar Melati', color: '#F9A8D4', vibe: 'Wangi manis yang ngingetin kamu layak disayang.' },
];

export function TeaBrewGame() {
  const [tea, setTea] = useState<TeaBlend>(TEAS[0]);
  const [sweetness, setSweetness] = useState(0);
  const [stirAngle, setStirAngle] = useState(0);

  const addHoney = () => {
    oceanAudio.playWaterDrop();
    setSweetness((s) => Math.min(3, s + 1));
  };

  const stirCup = () => {
    oceanAudio.playGlassChime();
    setStirAngle((a) => a + 360);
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
            <Coffee className="w-3.5 h-3.5" />
            Seduh teh hangat penenang hati
          </span>
          <span className="font-mono text-[#285887] tabular-nums">{sweetness} sendok madu</span>
        </div>
        <h3 className="font-hand text-3xl font-normal text-[#0c2d54] leading-tight">
          Racik secangkir teh hangat buat dirimu sendiri
        </h3>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {TEAS.map((t) => (
          <button
            key={t.name}
            type="button"
            onClick={() => {
              oceanAudio.playWaterPop();
              setTea(t);
            }}
            className={`px-2.5 py-1 rounded-xl font-diary text-xs transition-colors cursor-pointer ${
              tea.name === t.name
                ? 'bg-[#1b6bb8] text-white'
                : 'bg-white/60 text-[#143d68] border border-white/80'
            }`}
          >
            {t.name}
          </button>
        ))}
      </div>

      <div className="glass-inset rounded-2xl p-3 flex flex-col items-center justify-center relative min-h-[138px]">
        {/* Rising Steam Lines */}
        <div className="flex gap-3 mb-1">
          {[0, 1, 2].map((s) => (
            <motion.div
              key={s}
              animate={{ y: [0, -10, -16], opacity: [0.15, 0.7, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, delay: s * 0.45 }}
              className="w-1 h-4 rounded-full bg-white"
            />
          ))}
        </div>

        {/* Top-down / Slight angle cup */}
        <motion.div
          animate={{ rotate: stirAngle }}
          transition={{ duration: 0.75, ease: 'easeInOut' }}
          style={{ backgroundColor: tea.color }}
          className="w-24 h-24 rounded-full border-4 border-white shadow-[0_8px_20px_rgba(27,107,184,0.2)] flex items-center justify-center relative"
        >
          <div className="w-16 h-16 rounded-full border border-white/45 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white/90" />
          </div>
        </motion.div>

        <p className="font-diary text-xs text-[#163f6b] font-light text-center mt-2">
          {tea.vibe}
        </p>
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={addHoney}
          className="flex-1 py-2 px-3 rounded-xl border border-white/85 bg-white/65 font-diary text-xs text-[#0c2d54] hover:bg-white cursor-pointer"
        >
          + Tetes Madu ({sweetness}/3)
        </button>
        <button
          type="button"
          onClick={stirCup}
          className="flex-1 py-2 px-3 rounded-xl bg-[#1b6bb8] text-white font-diary text-xs hover:bg-[#15599b] cursor-pointer"
        >
          Aduk Pelan
        </button>
      </div>
    </motion.div>
  );
}
