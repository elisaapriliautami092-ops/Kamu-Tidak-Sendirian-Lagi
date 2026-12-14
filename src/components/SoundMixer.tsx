import { useState } from 'react';
import { motion } from 'motion/react';
import { CloudRain, Flame, Music2, Trees, Volume2, VolumeX, Waves, Droplets } from 'lucide-react';
import { AmbientTrackId, oceanAudio } from '../utils/oceanAudio';

interface SoundOption {
  id: AmbientTrackId;
  label: string;
  desc: string;
  icon: typeof Waves;
}

const SOUND_OPTIONS: SoundOption[] = [
  { id: 'ocean', label: 'Ombak Laut Biru', desc: 'Deburan tenang tepi pantai', icon: Waves },
  { id: 'rain', label: 'Hujan Rintik', desc: 'Gerimis lembut di kaca jendela', icon: CloudRain },
  { id: 'wind', label: 'Angin Malam', desc: 'Hembusan sejuk bikin rileks', icon: Trees },
  { id: 'river', label: 'Sungai Mengalir', desc: 'Gemericik air jernih', icon: Droplets },
  { id: 'fire', label: 'Api Unggun', desc: 'Hangat kayu di pinggir laut', icon: Flame },
  { id: 'chime', label: 'Nada 432Hz', desc: 'Harmoni lembut penenang hati', icon: Music2 },
];

interface SoundMixerProps {
  onRainToggle: (active: boolean) => void;
}

export function SoundMixer({ onRainToggle }: SoundMixerProps) {
  const [activeTracks, setActiveTracks] = useState<Record<AmbientTrackId, boolean>>({
    ocean: false,
    rain: false,
    wind: false,
    river: false,
    fire: false,
    chime: false,
  });

  const [volumes, setVolumes] = useState<Record<AmbientTrackId, number>>({
    ocean: 0.44,
    rain: 0.36,
    wind: 0.32,
    river: 0.3,
    fire: 0.34,
    chime: 0.24,
  });

  const toggleTrack = (opt: SoundOption) => {
    const nextState = !activeTracks[opt.id];
    if (nextState) {
      const ok = oceanAudio.startTrack(opt.id, volumes[opt.id]);
      if (!ok) return;
    } else {
      oceanAudio.stopTrack(opt.id);
    }

    setActiveTracks((prev) => ({ ...prev, [opt.id]: nextState }));
    if (opt.id === 'rain') {
      onRainToggle(nextState);
    }
  };

  const handleVolumeChange = (id: AmbientTrackId, val: number) => {
    setVolumes((prev) => ({ ...prev, [id]: val }));
    oceanAudio.setTrackVolume(id, val);
  };

  const anyActive = Object.values(activeTracks).some(Boolean);

  const stopAll = () => {
    oceanAudio.stopAllTracks();
    setActiveTracks({
      ocean: false,
      rain: false,
      wind: false,
      river: false,
      fire: false,
      chime: false,
    });
    onRainToggle(false);
  };

  return (
    <div className="glass-panel rounded-3xl p-5 space-y-3.5 h-full flex flex-col justify-between">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="space-y-0.5">
          <p className="font-hand text-2xl text-[#1b6bb8] font-normal">
            Suara alam penenang hati
          </p>
          <p className="font-diary text-sm text-[#163f6b] font-light">
            Gabungin beberapa suara sekaligus, misalnya Ombak Laut Biru + Hujan Rintik + Nada 432Hz.
          </p>
        </div>

        {anyActive && (
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={stopAll}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-rose-300 bg-rose-500 text-white font-diary text-sm hover:bg-rose-600 cursor-pointer whitespace-nowrap"
          >
            <VolumeX className="w-3.5 h-3.5" />
            <span>Diamin Semua</span>
          </motion.button>
        )}
      </div>

      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {SOUND_OPTIONS.map((opt) => {
          const Icon = opt.icon;
          const isOn = activeTracks[opt.id];
          return (
            <motion.div
              key={opt.id}
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2 }}
              className={`rounded-2xl border p-3 transition-all space-y-2 ${
                isOn
                  ? 'border-[#1b6bb8]/55 bg-white/80 shadow-[0_6px_18px_rgba(27,107,184,0.16)]'
                  : 'border-white/80 bg-white/45 hover:bg-white/70'
              }`}
            >
              <button
                type="button"
                onClick={() => toggleTrack(opt)}
                className="w-full flex items-center justify-between gap-2 text-left cursor-pointer"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <motion.div
                    animate={isOn ? { rotate: [-6, 6, -6], scale: [1, 1.08, 1] } : { rotate: 0, scale: 1 }}
                    transition={isOn ? { duration: 2.2, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.2 }}
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                      isOn ? 'bg-[#1b6bb8] text-white' : 'bg-[#dbeeff] text-[#163f6b]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </motion.div>
                  <div className="min-w-0">
                    <div className="font-diary text-sm text-[#0c2d54] font-normal truncate">{opt.label}</div>
                    <div className="font-diary text-xs text-[#285887] font-light truncate">{opt.desc}</div>
                  </div>
                </div>

                {isOn ? (
                  <div className="flex items-end gap-0.5 h-3.5 shrink-0" aria-hidden="true">
                    {[0, 1, 2].map((bar) => (
                      <motion.span
                        key={bar}
                        className="w-1 rounded-full bg-[#1b6bb8]"
                        animate={{ height: ['35%', '100%', '45%'] }}
                        transition={{
                          duration: 0.8 + bar * 0.18,
                          repeat: Infinity,
                          ease: 'easeInOut',
                          delay: bar * 0.15,
                        }}
                      />
                    ))}
                  </div>
                ) : (
                  <Volume2 className="w-3.5 h-3.5 shrink-0 text-[#527da8]" />
                )}
              </button>

              {isOn && (
                <div className="flex items-center gap-2 pt-0.5">
                  <span className="text-[11px] font-mono text-[#1b6bb8] w-8 tabular-nums">
                    {Math.round(volumes[opt.id] * 100)}%
                  </span>
                  <input
                    type="range"
                    aria-label={`Volume ${opt.label}`}
                    min={0.05}
                    max={0.85}
                    step={0.02}
                    value={volumes[opt.id]}
                    onChange={(e) => handleVolumeChange(opt.id, Number(e.target.value))}
                    className="w-full accent-[#1b6bb8] cursor-pointer"
                  />
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
