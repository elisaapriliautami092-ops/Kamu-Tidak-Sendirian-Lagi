import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Wind } from 'lucide-react';
import { FriendsSketchIllustration } from './HandDrawnDoodles';

type BreathPhase = 'idle' | 'inhale' | 'hold' | 'exhale';

const PHASE_COPY: Record<BreathPhase, { title: string; guide: string }> = {
  idle: {
    title: 'Tarik napas dulu bareng aku',
    guide: 'Kalau dada lagi sesak atau kepala muter, berhenti bentar yuk. Ikutin ayunan ombak biru ini.',
  },
  inhale: {
    title: 'Tarik napas pelan lewat hidung...',
    guide: 'Pelan-pelan 4 detik. Rasain aku lagi duduk di sebelahmu, jagain kamu.',
  },
  hold: {
    title: 'Tahan bentar ya...',
    guide: 'Diam 4 detik. Turunin bahumu, nggak ada yang ngeburu-buru kamu sekarang.',
  },
  exhale: {
    title: 'Buang napasnya ke arah laut...',
    guide: 'Hembusin pelan lewat mulut 6 detik. Biarin angin laut biru ini bawa sesakmu pergi.',
  },
};

export function BreathingCompanion() {
  const [active, setActive] = useState(false);
  const [phase, setPhase] = useState<BreathPhase>('idle');
  const [cycles, setCycles] = useState(0);

  useEffect(() => {
    if (!active) {
      setPhase('idle');
      return;
    }

    let timeoutId: number;
    const runCycle = (current: BreathPhase) => {
      setPhase(current);
      if (current === 'inhale') {
        timeoutId = window.setTimeout(() => runCycle('hold'), 4000);
      } else if (current === 'hold') {
        timeoutId = window.setTimeout(() => runCycle('exhale'), 4000);
      } else {
        timeoutId = window.setTimeout(() => {
          setCycles((c) => c + 1);
          runCycle('inhale');
        }, 6000);
      }
    };

    runCycle('inhale');
    return () => window.clearTimeout(timeoutId);
  }, [active]);

  const orbScale = phase === 'inhale' ? 1.1 : phase === 'hold' ? 1.1 : phase === 'exhale' ? 0.94 : 1;

  return (
    <div className="glass-panel relative overflow-hidden rounded-3xl p-5 h-full flex flex-col justify-between space-y-3">
      <motion.div
        animate={{ scale: orbScale }}
        transition={{ duration: phase === 'exhale' ? 6 : 4, ease: 'easeInOut' }}
        className="glass-inset relative w-full rounded-2xl p-3 flex flex-col items-center"
      >
        <FriendsSketchIllustration />
        <p className="font-diary text-xs text-[#285887] tabular-nums font-light">
          Napas tenang bareng aku: {cycles} kali
        </p>
      </motion.div>

      <div className="space-y-2.5">
        <div className="inline-flex items-center gap-1.5 font-diary text-xs text-[#1b6bb8] font-light">
          <Wind className="w-3.5 h-3.5 shrink-0" />
          <span>Teman bernapas pas panik</span>
        </div>

        <h3 className="font-hand text-3xl font-normal text-[#0c2d54] leading-snug">
          {PHASE_COPY[phase].title}
        </h3>

        <p className="font-diary text-sm text-[#163f6b] font-light leading-relaxed">
          {PHASE_COPY[phase].guide}
        </p>

        <div className="pt-1 flex flex-wrap items-center justify-between gap-2">
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setActive((prev) => !prev)}
            className="px-4 py-2 rounded-xl bg-[#1b6bb8] text-white font-diary text-sm font-normal hover:bg-[#15599a] transition-colors cursor-pointer whitespace-nowrap"
          >
            {active ? 'Berhenti Sebentar' : 'Ayo Napas Bareng'}
          </motion.button>
          <span className="font-diary text-xs text-[#285887] font-light">
            4d tarik · 4d tahan · 6d buang
          </span>
        </div>
      </div>
    </div>
  );
}
