import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  Bell,
  Bird,
  CloudDrizzle,
  CloudLightning,
  CloudRain,
  Droplets,
  Flame,
  HeartPulse,
  Home,
  Leaf,
  Moon,
  Music2,
  Sparkles,
  Trees,
  Volume2,
  VolumeX,
  Waves,
  Wind,
} from 'lucide-react';
import { ALL_AMBIENT_TRACK_IDS, AmbientTrackId, oceanAudio } from '../utils/oceanAudio';

type SoundCategory = 'semua' | 'hujan' | 'air' | 'alam' | 'rileks';

interface SoundOption {
  id: AmbientTrackId;
  category: Exclude<SoundCategory, 'semua'>;
  label: string;
  desc: string;
  icon: typeof Waves;
  isRain?: boolean;
}

const SOUND_OPTIONS: SoundOption[] = [
  // Ombak & Air (5)
  { id: 'ocean', category: 'air', label: 'Ombak Pantai', desc: 'Debur pasang surut pasir', icon: Waves },
  { id: 'deep_waves', category: 'air', label: 'Ombak Tengah Laut', desc: 'Alunan laut dalam tenang', icon: Waves },
  { id: 'river', category: 'air', label: 'Sungai Jernih', desc: 'Gemericik air mengalir', icon: Droplets },
  { id: 'waterfall', category: 'air', label: 'Air Terjun Lembut', desc: 'Embun kabut menyegarkan', icon: Droplets },
  { id: 'underwater', category: 'air', label: 'Bawah Laut Adem', desc: 'Hening hangat di kedalaman', icon: Waves },

  // Hujan: memicu animasi hujan tipis realistis di seluruh layar (4)
  { id: 'rain', category: 'hujan', label: 'Hujan Gerimis Tipis', desc: 'Gerimis halus sejuk + rintik', icon: CloudDrizzle, isRain: true },
  { id: 'rain_window', category: 'hujan', label: 'Hujan Kaca Jendela', desc: 'Rintik hangat dari kamar', icon: CloudRain, isRain: true },
  { id: 'rain_tent', category: 'hujan', label: 'Hujan Atap Tenda', desc: 'Bunyi kain tenda nyaman', icon: Home, isRain: true },
  { id: 'thunder_far', category: 'hujan', label: 'Guntur Jauh & Gerimis', desc: 'Gema lembut di kejauhan', icon: CloudLightning, isRain: true },

  // Alam & Angin (6)
  { id: 'wind', category: 'alam', label: 'Angin Lembah', desc: 'Hembusan sejuk pegunungan', icon: Wind },
  { id: 'leaves', category: 'alam', label: 'Desir Daun Pohon', desc: 'Ranting bambu tertiup angin', icon: Leaf },
  { id: 'fire', category: 'alam', label: 'Api Unggun Kayu', desc: 'Kreklet hangat malam hari', icon: Flame },
  { id: 'birds', category: 'alam', label: 'Kicau Burung Pagi', desc: 'Suasana taman fajar cerah', icon: Bird },
  { id: 'night_crickets', category: 'alam', label: 'Jangkrik Malam', desc: 'Suara teras kampung sepi', icon: Moon },
  { id: 'frogs', category: 'alam', label: 'Katak Sawah Senja', desc: 'Kolam tenang habis hujan', icon: Trees },

  // Rileks, Meditasi & Tidur (5)
  { id: 'cicada', category: 'rileks', label: 'Sore di Kebun', desc: 'Angin kebun & tonggeret pelan', icon: Sparkles },
  { id: 'heartbeat', category: 'rileks', label: 'Detak Jantung Hangat', desc: 'Ritme 60 BPM penenang cemas', icon: HeartPulse },
  { id: 'singing_bowl', category: 'rileks', label: 'Mangkuk Tibet', desc: 'Gema lembut penuh kedamaian', icon: Bell },
  { id: 'kalimba_breeze', category: 'rileks', label: 'Kalimba Angin', desc: 'Petikan kayu lembut santai', icon: Music2 },
  { id: 'chime', category: 'rileks', label: 'Harmoni 432Hz', desc: 'Nada kabut penenang pikiran', icon: Music2 },
];

const SOUND_CATEGORIES: { id: SoundCategory; label: string }[] = [
  { id: 'semua', label: 'Semua 20 Suara' },
  { id: 'hujan', label: 'Hujan (4)' },
  { id: 'air', label: 'Ombak & Air (5)' },
  { id: 'alam', label: 'Alam (6)' },
  { id: 'rileks', label: 'Tidur & Nada (5)' },
];

const RAIN_TRACK_IDS = new Set<AmbientTrackId>(
  SOUND_OPTIONS.filter((s) => s.isRain).map((s) => s.id)
);

const createInitialBoolMap = (): Record<AmbientTrackId, boolean> =>
  Object.fromEntries(ALL_AMBIENT_TRACK_IDS.map((id) => [id, false])) as Record<
    AmbientTrackId,
    boolean
  >;

const createInitialVolumeMap = (): Record<AmbientTrackId, number> =>
  Object.fromEntries(
    ALL_AMBIENT_TRACK_IDS.map((id) => [id, id === 'chime' || id === 'heartbeat' ? 0.3 : 0.42])
  ) as Record<AmbientTrackId, number>;

interface SoundMixerProps {
  onRainToggle: (active: boolean) => void;
}

export function SoundMixer({ onRainToggle }: SoundMixerProps) {
  const [category, setCategory] = useState<SoundCategory>('semua');
  const [activeTracks, setActiveTracks] = useState<Record<AmbientTrackId, boolean>>(
    createInitialBoolMap
  );
  const [volumes, setVolumes] = useState<Record<AmbientTrackId, number>>(
    createInitialVolumeMap
  );

  const visibleSounds = useMemo(
    () =>
      category === 'semua'
        ? SOUND_OPTIONS
        : SOUND_OPTIONS.filter((s) => s.category === category),
    [category]
  );

  const syncRainFlag = (nextMap: Record<AmbientTrackId, boolean>) => {
    const anyRainOn = ALL_AMBIENT_TRACK_IDS.some(
      (id) => RAIN_TRACK_IDS.has(id) && nextMap[id]
    );
    onRainToggle(anyRainOn);
  };

  const toggleTrack = (opt: SoundOption) => {
    const nextState = !activeTracks[opt.id];
    if (nextState) {
      const ok = oceanAudio.startTrack(opt.id, volumes[opt.id]);
      if (!ok) return;
    } else {
      oceanAudio.stopTrack(opt.id);
    }

    const updated = { ...activeTracks, [opt.id]: nextState };
    setActiveTracks(updated);
    syncRainFlag(updated);
  };

  const handleVolumeChange = (id: AmbientTrackId, val: number) => {
    setVolumes((prev) => ({ ...prev, [id]: val }));
    oceanAudio.setTrackVolume(id, val);
  };

  const activeCount = useMemo(
    () => ALL_AMBIENT_TRACK_IDS.filter((id) => activeTracks[id]).length,
    [activeTracks]
  );

  const stopAll = () => {
    oceanAudio.stopAllTracks();
    setActiveTracks(createInitialBoolMap());
    onRainToggle(false);
  };

  return (
    <div className="glass-panel rounded-3xl p-4 sm:p-5 space-y-3 h-full flex flex-col justify-between min-w-0">
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="space-y-0.5 min-w-0">
            <p className="font-hand text-2xl sm:text-[1.75rem] text-[#1b6bb8] font-normal leading-tight">
              20 suara alam realistis penenang hati
            </p>
            <p className="font-diary text-xs sm:text-sm text-[#163f6b] font-light">
              Pilih &amp; gabungin bebas. Klik suara hujan apa aja buat munculin hujan gerimis tipis di seluruh layar.
            </p>
          </div>

          {activeCount > 0 && (
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={stopAll}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-rose-300 bg-rose-500 text-white font-diary text-xs sm:text-sm hover:bg-rose-600 cursor-pointer whitespace-nowrap shrink-0"
            >
              <VolumeX className="w-3.5 h-3.5" />
              <span>Diamin ({activeCount})</span>
            </motion.button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {SOUND_CATEGORIES.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`px-2.5 py-1 rounded-lg font-diary text-xs transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#1b6bb8] text-white'
                    : 'glass-inset text-[#163f6b] hover:bg-white/80'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3 max-h-[310px] sm:max-h-[330px] overflow-y-auto pr-1">
        {visibleSounds.map((opt) => {
          const Icon = opt.icon;
          const isOn = activeTracks[opt.id];
          return (
            <motion.div
              key={opt.id}
              whileHover={{ y: -1 }}
              transition={{ duration: 0.16 }}
              className={`rounded-2xl border p-2.5 transition-all space-y-2 min-w-0 ${
                isOn
                  ? 'border-[#1b6bb8]/55 bg-white/85 shadow-[0_6px_18px_rgba(27,107,184,0.16)]'
                  : 'border-white/80 bg-white/45 hover:bg-white/70'
              }`}
            >
              <button
                type="button"
                onClick={() => toggleTrack(opt)}
                className="w-full flex items-center justify-between gap-2 text-left cursor-pointer min-w-0"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <motion.div
                    animate={
                      isOn
                        ? { rotate: [-5, 5, -5], scale: [1, 1.07, 1] }
                        : { rotate: 0, scale: 1 }
                    }
                    transition={
                      isOn
                        ? { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
                        : { duration: 0.2 }
                    }
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                      isOn ? 'bg-[#1b6bb8] text-white' : 'bg-[#dbeeff] text-[#163f6b]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </motion.div>
                  <div className="min-w-0">
                    <div className="font-diary text-xs sm:text-sm text-[#0c2d54] font-normal truncate">
                      {opt.label}
                    </div>
                    <div className="font-diary text-[11px] text-[#285887] font-light truncate">
                      {opt.desc}
                    </div>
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
                  <span className="text-[11px] font-mono text-[#1b6bb8] w-8 tabular-nums shrink-0">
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
                    className="w-full min-w-0 accent-[#1b6bb8] cursor-pointer"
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
