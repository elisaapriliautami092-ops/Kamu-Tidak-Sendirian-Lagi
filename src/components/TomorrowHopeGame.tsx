import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sun, Sparkles } from 'lucide-react';
import { oceanAudio } from '../utils/oceanAudio';

interface HopeForecast {
  title: string;
  message: string;
  anchor: string;
}

const HOPE_FORECASTS: HopeForecast[] = [
  {
    title: 'Besok bakal lebih lembut dari hari ini',
    message:
      'Mungkin pagi besok masih agak mendung di kepalamu, tapi di tengah hari bakal ada satu momen kecil, entah angin sejuk, lagu favorit, atau tawa singkat, yang ngingetin kamu kalau hidup masih punya sisi hangatnya.',
    anchor: 'Ada jeda tenang buat napasmu besok',
  },
  {
    title: 'Besok langkahmu mulai terasa agak ringan',
    message:
      'Semua beban yang hari ini kamu taruh ke laut biru nggak bakal ikut membebani pundakmu sebesar tadi. Besok kamu bangun sebagai versi dirimu yang udah berhasil melewati hari berat ini.',
    anchor: 'Pundak lebih rileks, hati lebih lapang',
  },
  {
    title: 'Besok kamu bakal ketemu alasan kecil buat senyum',
    message:
      'Kadang keajaiban bukan hal besar, tapi minuman hangat favorit, langit sore yang biru cerah, atau pesan baik yang nggak terduga. Besok hal-hal kecil itu lagi jalan ke arahmu.',
    anchor: 'Keberuntungan kecil lagi nungguin kamu',
  },
  {
    title: 'Besok pikiran berisiknya pelan-pelan mereda',
    message:
      'Overthinking yang bikin kamu capek malam ini bakal kehabisan tenaganya besok pagi. Kamu bakal sadar kalau banyak hal yang kamu takutin sebenarnya nggak seburuk bayangan.',
    anchor: 'Kepala lebih hening dan jernih',
  },
  {
    title: 'Besok kamu berani lebih sayang sama diri sendiri',
    message:
      'Besok pas kamu ngaca, kamu bakal nyadar betapa hebatnya dirimu udah bertahan sampai detik ini. Kamu mulai berani milih ketenanganmu sendiri tanpa rasa bersalah.',
    anchor: 'Pelukan damai buat dirimu besok',
  },
  {
    title: 'Besok pintu baru pelan-pelan terbuka',
    message:
      'Yang kemarin terasa buntu bukan berarti selamanya tertutup. Besok ada satu ide segar, bantuan nggak terduga, atau rasa lega yang bikin kamu bilang: ternyata aku bisa ya.',
    anchor: 'Cahaya baru di ujung dermaga',
  },
];

export function TomorrowHopeGame() {
  const [forecast, setForecast] = useState<HopeForecast | null>(null);
  const [spinning, setSpinning] = useState(false);
  const [checkedCount, setCheckedCount] = useState(0);

  const checkTomorrow = () => {
    if (spinning) return;
    setSpinning(true);
    oceanAudio.playGlassChime();

    let ticks = 0;
    const timer = window.setInterval(() => {
      setForecast(HOPE_FORECASTS[Math.floor(Math.random() * HOPE_FORECASTS.length)]);
      ticks += 1;
      if (ticks >= 10) {
        window.clearInterval(timer);
        const pick = HOPE_FORECASTS[Math.floor(Math.random() * HOPE_FORECASTS.length)];
        setForecast(pick);
        setSpinning(false);
        setCheckedCount((c) => c + 1);
        oceanAudio.playWaveRelease();
      }
    }, 85);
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
            <motion.span
              animate={{ rotate: [0, 20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Sun className="w-3.5 h-3.5" />
            </motion.span>
            Cek kata harimu besok
          </span>
          <span className="font-mono text-[#285887] tabular-nums">{checkedCount}x dicek</span>
        </div>
        <h3 className="font-hand text-3xl font-normal text-[#0c2d54] leading-tight">
          Besok harimu bakal gimana ya?
        </h3>
      </div>

      <div className="glass-inset rounded-2xl p-4 min-h-[155px] flex flex-col justify-center">
        <AnimatePresence mode="wait">
          {!forecast ? (
            <motion.div
              key="hope-sealed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center space-y-2 py-2"
            >
              <motion.div
                animate={{ y: [0, -6, 0], rotate: [-5, 5, -5] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                className="inline-block"
              >
                <Sparkles className="w-6 h-6 text-[#1b6bb8] mx-auto" />
              </motion.div>
              <p className="font-diary text-sm text-[#163f6b] font-light">
                Masih rahasia nih. Klik tombol di bawah buat intip harapan besok ya!
              </p>
            </motion.div>
          ) : (
            <motion.div
              key={`${forecast.title}-${spinning ? 'spin' : 'done'}`}
              initial={{ opacity: 0.4, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0.2, y: -6 }}
              transition={{ duration: spinning ? 0.06 : 0.28 }}
              className="space-y-2"
            >
              <div className="inline-flex items-center gap-1.5 font-diary text-xs text-[#1b6bb8] font-light">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{forecast.anchor}</span>
              </div>
              <h4 className="font-hand text-2xl font-normal text-[#0c2d54] leading-snug">
                {forecast.title}
              </h4>
              <p className="font-diary text-sm text-[#163f6b] font-light leading-relaxed">
                {forecast.message}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <button
        type="button"
        onClick={checkTomorrow}
        disabled={spinning}
        className="w-full py-2.5 px-4 rounded-xl bg-[#1b6bb8] text-white font-diary text-base hover:bg-[#15599a] disabled:opacity-60 transition-colors cursor-pointer"
      >
        {spinning ? 'Lagi ngintip langit besok...' : 'Cek Kata Hariku Besok'}
      </button>
    </motion.div>
  );
}
