import { PointerEvent, useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { CloudRain, RotateCcw } from 'lucide-react';
import { oceanAudio } from '../utils/oceanAudio';

const WINDOW_MESSAGES = [
  'Hujannya boleh deras di luar, tapi hatimu aman di dalam sini.',
  'Nggak ada badai yang betah tinggal selamanya di atas kepalamu.',
  'Aku tetap di sebelahmu sampai embun di jendela ini bening lagi.',
  'Hari ini cukup kamu lewatin pelan-pelan aja, nggak usah sempurna.',
];

export function RainyWindowGame() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isWipingRef = useRef(false);
  const strokeCountRef = useRef(0);
  const [msgIndex, setMsgIndex] = useState(0);
  const [clarityBoost, setClarityBoost] = useState(0);

  const fogUpWindow = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.globalCompositeOperation = 'source-over';
    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, 'rgba(186, 224, 250, 0.88)');
    grad.addColorStop(1, 'rgba(147, 197, 238, 0.84)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle frosty condensation droplets
    for (let i = 0; i < 65; i++) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.32)';
      ctx.beginPath();
      ctx.arc(
        Math.random() * canvas.width,
        Math.random() * canvas.height,
        1 + Math.random() * 2.5,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }

    ctx.fillStyle = 'rgba(15, 48, 86, 0.6)';
    ctx.font = '24px Caveat, cursive';
    ctx.textAlign = 'center';
    ctx.fillText('Usap kaca berembun ini pelan-pelan...', canvas.width / 2, canvas.height / 2);

    strokeCountRef.current = 0;
    setClarityBoost(0);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = 520;
    canvas.height = 220;
    fogUpWindow();
  }, [fogUpWindow]);

  const wipeAt = (e: PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * canvas.width;
    const y = ((e.clientY - rect.top) / rect.height) * canvas.height;

    ctx.globalCompositeOperation = 'destination-out';
    const radial = ctx.createRadialGradient(x, y, 4, x, y, 28);
    radial.addColorStop(0, 'rgba(0,0,0,0.95)');
    radial.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = radial;
    ctx.beginPath();
    ctx.arc(x, y, 28, 0, Math.PI * 2);
    ctx.fill();

    strokeCountRef.current += 1;
    if (strokeCountRef.current % 8 === 0) {
      oceanAudio.playWaterDrop();
      setClarityBoost((c) => Math.min(100, c + 7));
    }
  };

  const resetWindow = () => {
    oceanAudio.playWaveRelease();
    setMsgIndex((prev) => (prev + 1) % WINDOW_MESSAGES.length);
    fogUpWindow();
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
            <CloudRain className="w-3.5 h-3.5" />
            Usap embun di kaca jendela hujan
          </span>
          <span className="font-mono text-[#285887] tabular-nums">{clarityBoost}% bening</span>
        </div>
        <h3 className="font-hand text-3xl font-normal text-[#0c2d54] leading-tight">
          Bersihin embun kacanya buat baca pesan rahasia
        </h3>
      </div>

      {/* Behind-the-glass view + interactive condensation canvas */}
      <div className="relative rounded-2xl border-2 border-white/90 overflow-hidden h-40 bg-gradient-to-b from-[#4da3e8] via-[#7cc5f8] to-[#c7e9ff] select-none">
        {/* Hidden Sky View Under Fog */}
        <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center pointer-events-none">
          <div className="flex items-center gap-4 mb-2 opacity-90">
            <span className="w-2.5 h-2.5 rounded-full bg-[#fef08a] shadow-[0_0_12px_#fef08a]" />
            <span className="w-2 h-2 rounded-full bg-white shadow-[0_0_10px_#fff]" />
            <span className="w-3 h-3 rounded-full bg-white shadow-[0_0_14px_#fff]" />
            <span className="w-2 h-2 rounded-full bg-[#fef08a] shadow-[0_0_10px_#fef08a]" />
          </div>
          <p className="font-hand text-2xl text-[#0c2d54] leading-snug drop-shadow-[0_1px_4px_rgba(255,255,255,0.8)]">
            “{WINDOW_MESSAGES[msgIndex]}”
          </p>
        </div>

        <canvas
          ref={canvasRef}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            isWipingRef.current = true;
            wipeAt(e);
          }}
          onPointerMove={(e) => {
            if (isWipingRef.current) wipeAt(e);
          }}
          onPointerUp={() => {
            isWipingRef.current = false;
          }}
          onPointerCancel={() => {
            isWipingRef.current = false;
          }}
          className="relative z-10 w-full h-full touch-none cursor-grab active:cursor-grabbing block"
        />
      </div>

      <div className="flex items-center justify-between gap-2">
        <span className="font-diary text-xs text-[#163f6b] font-light">
          Gesek kacanya pakai jarimu atau mouse ya.
        </span>
        <button
          type="button"
          onClick={resetWindow}
          className="glass-inset inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-diary text-xs text-[#0c2d54] hover:bg-white/85 transition-colors cursor-pointer whitespace-nowrap"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Embunin Lagi</span>
        </button>
      </div>
    </motion.div>
  );
}
