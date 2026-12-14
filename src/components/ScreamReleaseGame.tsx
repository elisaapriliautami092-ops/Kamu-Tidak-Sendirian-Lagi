import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Mic, MicOff, RotateCcw, Volume2 } from 'lucide-react';
import { oceanAudio } from '../utils/oceanAudio';

interface ScreamReleaseGameProps {
  onIntensityChange: (boost: number) => void;
}

const BURDENS = [
  'Sesak Panic Attack',
  'Penat Burnout Kuliah & Kerja',
  'Bisingnya Overthinking',
  'Lelah Jadi People Pleaser',
  'Rasa Nggak Percaya Diri',
];

export function ScreamReleaseGame({ onIntensityChange }: ScreamReleaseGameProps) {
  const [selectedBurden, setSelectedBurden] = useState(BURDENS[0]);
  const [listening, setListening] = useState(false);
  const [micError, setMicError] = useState<string | null>(null);
  const [level, setLevel] = useState(0);
  const [peakLevel, setPeakLevel] = useState(0);
  const [releaseCharge, setReleaseCharge] = useState(0);
  const [released, setReleased] = useState(false);
  const [isHoldingFallback, setIsHoldingFallback] = useState(false);
  const [bars, setBars] = useState<number[]>(Array(18).fill(8));

  const streamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const rafRef = useRef<number>(0);

  const stopMic = () => {
    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
      void audioCtxRef.current.close();
    }
    audioCtxRef.current = null;
    setListening(false);
    setLevel(0);
    onIntensityChange(0);
  };

  useEffect(() => {
    return () => {
      stopMic();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!isHoldingFallback || released) return;
    const interval = window.setInterval(() => {
      const sim = 68 + Math.random() * 28;
      setLevel(Math.round(sim));
      setPeakLevel((p) => Math.max(p, Math.round(sim)));
      onIntensityChange(sim / 100);
      setBars(Array.from({ length: 18 }, () => Math.round(25 + Math.random() * 75)));
      setReleaseCharge((prev) => {
        const next = Math.min(100, prev + 4.5);
        if (next >= 100) {
          setReleased(true);
          setIsHoldingFallback(false);
          onIntensityChange(0);
          oceanAudio.playWaveRelease();
        }
        return next;
      });
    }, 80);

    return () => {
      window.clearInterval(interval);
      if (!listening) {
        setLevel(0);
        onIntensityChange(0);
        setBars(Array(18).fill(8));
      }
    };
  }, [isHoldingFallback, released, listening, onIntensityChange]);

  const startMic = async () => {
    setMicError(null);
    if (released) {
      setReleaseCharge(0);
      setReleased(false);
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;

      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 128;
      source.connect(analyser);

      const dataArray = new Uint8Array(analyser.frequencyBinCount);
      setListening(true);

      const tick = () => {
        analyser.getByteFrequencyData(dataArray);
        let sum = 0;
        for (let i = 0; i < dataArray.length; i++) {
          sum += dataArray[i];
        }
        const avg = sum / dataArray.length;
        const normalized = Math.min(100, Math.round((avg / 95) * 100));

        setLevel(normalized);
        setPeakLevel((p) => Math.max(p, normalized));
        onIntensityChange(normalized / 100);

        const nextBars = Array.from({ length: 18 }, (_, idx) => {
          const val = dataArray[idx * 2] ?? 0;
          return Math.max(8, Math.min(100, Math.round((val / 210) * 100)));
        });
        setBars(nextBars);

        if (normalized >= 32) {
          setReleaseCharge((prev) => {
            const gain = normalized >= 65 ? 2.4 : 1.1;
            const next = Math.min(100, prev + gain);
            if (next >= 100) {
              setReleased(true);
              oceanAudio.playWaveRelease();
              stopMic();
            }
            return next;
          });
        }

        if (streamRef.current) {
          rafRef.current = window.requestAnimationFrame(tick);
        }
      };

      tick();
    } catch {
      setMicError('Mikrofonnya belum kebuka nih. Kamu tetap bisa pakai tombol tahan suara di bawah ya!');
      setListening(false);
    }
  };

  const resetGame = () => {
    stopMic();
    setReleaseCharge(0);
    setPeakLevel(0);
    setReleased(false);
    setBars(Array(18).fill(8));
  };

  const isHighVibration = level >= 55 || isHoldingFallback;

  return (
    <div id="teriak-lepas" className="glass-panel rounded-3xl p-5 md:p-6 flex flex-col justify-between space-y-4 h-full">
      <div className="space-y-1.5">
        <div className="flex items-center justify-between font-diary text-sm text-[#1b6bb8] font-light">
          <span>Speaker pelampiasan sesakmu</span>
          <span className="font-mono text-xs tabular-nums text-[#285887]">
            {level}% · Puncak {peakLevel}%
          </span>
        </div>
        <h3 className="font-hand text-3xl font-normal text-[#0c2d54] leading-tight">
          Teriak ke speaker biar ombak biru yang nampung
        </h3>
        <p className="font-diary text-sm text-[#163f6b] font-light">
          Pilih bebanmu, nyalain mic (atau tahan tombol), terus keluarin suaramu sampai tembus 100%.
        </p>
      </div>

      <div className="glass-inset rounded-2xl p-4 space-y-4">
        <div className="flex items-center justify-center py-1 relative">
          <motion.div
            animate={{ scale: [1, 1.22, 1], opacity: [0.2, 0.5, 0.2] }}
            transition={{ duration: isHighVibration ? 0.6 : 3.2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute w-36 h-36 rounded-full border border-[#1b6bb8]/35 pointer-events-none"
          />
          <div
            className={`relative w-32 h-32 rounded-full border-2 flex items-center justify-center transition-colors ${
              released
                ? 'border-[#1b6bb8] bg-[#bae6fd]/75'
                : isHighVibration
                  ? 'border-[#1b6bb8] bg-[#e0f2fe] animate-speaker-shake'
                  : 'border-white bg-white/65'
            }`}
          >
            <div
              style={{ transform: `scale(${1 + (level / 100) * 0.14})` }}
              className="w-20 h-20 rounded-full border border-[#1b6bb8]/25 bg-white/90 flex flex-col items-center justify-center gap-0.5 transition-transform duration-75 shadow-sm"
            >
              <Volume2 className={`w-6 h-6 ${isHighVibration ? 'text-[#1b6bb8]' : 'text-[#0c2d54]'}`} />
              <span className="text-[10px] font-mono text-[#0c2d54] tabular-nums">
                {released ? 'PLONG' : isHighVibration ? 'TINGGI' : listening ? 'SUARA...' : 'SIAP'}
              </span>
            </div>
          </div>
        </div>

        <div className="w-full h-10 flex items-end justify-center gap-1" aria-hidden="true">
          {bars.map((height, idx) => (
            <div
              key={idx}
              style={{ height: `${height}%` }}
              className={`w-1.5 rounded-t transition-all duration-75 ${
                height > 65 ? 'bg-[#1b6bb8]' : 'bg-[#67aee3]'
              }`}
            />
          ))}
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between font-diary text-xs text-[#163f6b] font-light">
            <span>Sesak yang udah kelepas</span>
            <span className="font-mono text-[#1b6bb8] tabular-nums">{Math.round(releaseCharge)}%</span>
          </div>
          <div className="w-full h-2 rounded-full bg-white/75 border border-white overflow-hidden">
            <div
              style={{ width: `${releaseCharge}%` }}
              className="h-full bg-gradient-to-r from-[#3898ec] to-[#1b6bb8] transition-all duration-150"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {BURDENS.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setSelectedBurden(item)}
            className={`px-2.5 py-1 rounded-lg font-diary text-xs transition-colors cursor-pointer ${
              selectedBurden === item
                ? 'bg-[#1b6bb8] text-white'
                : 'glass-inset text-[#163f6b] hover:bg-white/80'
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {released ? (
        <div className="glass-inset rounded-2xl p-4 space-y-2.5">
          <h4 className="font-hand text-2xl text-[#0c2d54] font-normal">
            Plong! “{selectedBurden}” udah ditenangin ombak biru.
          </h4>
          <button
            type="button"
            onClick={resetGame}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1b6bb8] text-white font-diary text-sm hover:bg-[#15599a] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Main Lagi</span>
          </button>
        </div>
      ) : (
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2.5">
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              onClick={listening ? stopMic : startMic}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl font-diary text-sm transition-colors cursor-pointer ${
                listening
                  ? 'bg-rose-500 text-white'
                  : 'bg-[#1b6bb8] text-white hover:bg-[#15599a]'
              }`}
            >
              {listening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              <span>{listening ? 'Matikan Mic' : 'Nyalain Speaker & Teriak'}</span>
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onPointerDown={() => setIsHoldingFallback(true)}
              onPointerUp={() => setIsHoldingFallback(false)}
              onPointerLeave={() => setIsHoldingFallback(false)}
              className="glass-inset px-3.5 py-2 rounded-xl font-diary text-sm text-[#163f6b] hover:bg-white/85 transition-colors cursor-pointer select-none"
            >
              Tahan Tombol (Tanpa Mic)
            </motion.button>
          </div>

          {micError && (
            <p className="font-diary text-xs text-amber-800 font-light">{micError}</p>
          )}
        </div>
      )}
    </div>
  );
}
