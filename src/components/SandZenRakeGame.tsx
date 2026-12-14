import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, RotateCcw } from 'lucide-react';
import { oceanAudio } from '../utils/oceanAudio';

interface Pebble {
  id: number;
  x: number;
  y: number;
  color: string;
}

const PEBBLE_COLORS = ['#7dd3fc', '#93c5fd', '#bae6fd', '#fde68a', '#fbcfe8'];

export function SandZenRakeGame() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const lastPosRef = useRef<{ x: number; y: number } | null>(null);
  const [strokeCount, setStrokeCount] = useState(0);
  const [pebbles, setPebbles] = useState<Pebble[]>([
    { id: 1, x: 24, y: 34, color: '#93c5fd' },
    { id: 2, x: 75, y: 66, color: '#bae6fd' },
  ]);

  const initSand = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { width, height } = canvas;
    ctx.clearRect(0, 0, width, height);

    // Bright pearl cloud-sand surface
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#f4fbff');
    grad.addColorStop(0.5, '#eaf6fe');
    grad.addColorStop(1, '#dff1fd');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Subtle calm initial horizontal rake lines
    ctx.strokeStyle = 'rgba(125, 185, 232, 0.28)';
    ctx.lineWidth = 1.5;
    for (let y = 14; y < height; y += 14) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }
  };

  useEffect(() => {
    initSand();
  }, []);

  const getCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const drawRakeLine = (from: { x: number; y: number }, to: { x: number; y: number }) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;

    // 4-tine rake pattern with soft highlight + groove shadow
    [-9, -3, 3, 9].forEach((offset) => {
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.moveTo(from.x + nx * offset - 0.8, from.y + ny * offset - 0.8);
      ctx.lineTo(to.x + nx * offset - 0.8, to.y + ny * offset - 0.8);
      ctx.stroke();

      ctx.beginPath();
      ctx.strokeStyle = 'rgba(116, 178, 228, 0.52)';
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.moveTo(from.x + nx * offset, from.y + ny * offset);
      ctx.lineTo(to.x + nx * offset, to.y + ny * offset);
      ctx.stroke();
    });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    const pos = getCoords(e);
    lastPosRef.current = pos;
    oceanAudio.playSoftStoneTap(strokeCount);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current || !lastPosRef.current) return;
    const next = getCoords(e);
    drawRakeLine(lastPosRef.current, next);
    lastPosRef.current = next;
  };

  const handlePointerUp = () => {
    if (drawingRef.current) {
      setStrokeCount((c) => c + 1);
    }
    drawingRef.current = false;
    lastPosRef.current = null;
  };

  const addPebble = () => {
    oceanAudio.playSoftStoneTap(pebbles.length);
    setPebbles((prev) => [
      ...prev.slice(-6),
      {
        id: Date.now(),
        x: 18 + ((prev.length * 23) % 64),
        y: 22 + ((prev.length * 29) % 56),
        color: PEBBLE_COLORS[prev.length % PEBBLE_COLORS.length],
      },
    ]);
  };

  const resetSand = () => {
    oceanAudio.playWaveRelease();
    initSand();
    setStrokeCount(0);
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
            <Sparkles className="w-3.5 h-3.5" />
            Nampan pasir zen biru
          </span>
          <span className="font-mono text-[#285887] tabular-nums">{strokeCount} garis sapuan</span>
        </div>
        <h3 className="font-hand text-3xl font-normal text-[#0c2d54] leading-tight">
          Seret garis ombak di atas pasir mutiara
        </h3>
      </div>

      <div className="relative rounded-2xl overflow-hidden border-2 border-white/90 shadow-inner bg-[#eaf6fe]">
        <canvas
          ref={canvasRef}
          width={420}
          height={210}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="w-full h-44 block touch-none cursor-crosshair"
        />

        {/* Smooth floating river pebbles */}
        {pebbles.map((p) => (
          <motion.span
            key={p.id}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              backgroundColor: p.color,
            }}
            className="absolute w-6 h-5 rounded-full border border-white/90 shadow-sm pointer-events-none"
          />
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={addPebble}
          className="glass-inset px-3 py-1.5 rounded-xl font-diary text-xs text-[#163f6b] hover:bg-white/80 cursor-pointer"
        >
          + Taruh Batu Halus
        </button>
        <button
          type="button"
          onClick={resetSand}
          className="px-3 py-1.5 rounded-xl bg-[#1b6bb8] text-white font-diary text-xs hover:bg-[#15599a] inline-flex items-center gap-1 cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Ratakan Pasir</span>
        </button>
      </div>
    </motion.div>
  );
}
