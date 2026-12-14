import { PointerEvent, useEffect, useRef, useState } from 'react';
import { Download, Eraser, Sparkles, Undo2 } from 'lucide-react';
import { oceanAudio } from '../utils/oceanAudio';

const INK_COLORS = [
  { name: 'Biru Laut', hex: '#0F3460' },
  { name: 'Biru Cerah', hex: '#2972AD' },
  { name: 'Coral Hangat', hex: '#E16B7D' },
  { name: 'Emas Senja', hex: '#C7933B' },
  { name: 'Lavender', hex: '#7C6FB0' },
];

export function FreeDoodleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [inkColor, setInkColor] = useState(INK_COLORS[0].hex);
  const [brushSize, setBrushSize] = useState(4);
  const [isDrawing, setIsDrawing] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  const lastPosRef = useRef<{ x: number; y: number } | null>(null);

  const initPaper = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#F2F8FD';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#BAE6FD';
    for (let x = 24; x < canvas.width; x += 28) {
      for (let y = 24; y < canvas.height; y += 28) {
        ctx.beginPath();
        ctx.arc(x, y, 1.1, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = 960;
    canvas.height = 360;
    initPaper();
    setHistory([canvas.toDataURL()]);
  }, []);

  const getCoords = (e: PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const handlePointerDown = (e: PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const pos = getCoords(e);
    lastPosRef.current = pos;
    setIsDrawing(true);

    const ctx = canvasRef.current?.getContext('2d');
    if (ctx) {
      ctx.fillStyle = inkColor;
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, brushSize / 2, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const handlePointerMove = (e: PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !lastPosRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx) return;

    const pos = getCoords(e);
    ctx.strokeStyle = inkColor;
    ctx.lineWidth = brushSize;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    ctx.beginPath();
    ctx.moveTo(lastPosRef.current.x, lastPosRef.current.y);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();

    lastPosRef.current = pos;
  };

  const handlePointerUp = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    lastPosRef.current = null;
    const canvas = canvasRef.current;
    if (canvas) {
      setHistory((prev) => [...prev.slice(-14), canvas.toDataURL()]);
    }
  };

  const handleUndo = () => {
    if (history.length <= 1) return;
    const nextHistory = history.slice(0, -1);
    const prevImg = nextHistory[nextHistory.length - 1];
    setHistory(nextHistory);
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (canvas && ctx && prevImg) {
      const img = new Image();
      img.onload = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0);
      };
      img.src = prevImg;
    }
  };

  const handleClear = () => {
    oceanAudio.playPaperCrumple();
    initPaper();
    const canvas = canvasRef.current;
    if (canvas) {
      setHistory([canvas.toDataURL()]);
    }
  };

  const addDoodleSticker = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    oceanAudio.playWaterPop();

    const cx = 60 + Math.random() * (canvas.width - 120);
    const cy = 50 + Math.random() * (canvas.height - 100);
    const stickers = ['★', '♡', '✿', '☁', '☾', '✧'];
    const symbol = stickers[Math.floor(Math.random() * stickers.length)];

    ctx.save();
    ctx.font = '34px Caveat, cursive';
    ctx.fillStyle = inkColor;
    ctx.translate(cx, cy);
    ctx.rotate((Math.random() - 0.5) * 0.45);
    ctx.fillText(symbol, 0, 0);
    ctx.restore();

    setHistory((prev) => [...prev.slice(-14), canvas.toDataURL()]);
  };

  const downloadDoodle = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = 'coretan-biruku.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="glass-panel rounded-3xl p-4 sm:p-5 space-y-4 h-full flex flex-col justify-between">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="space-y-1 min-w-0">
          <p className="font-diary text-xs text-[#1b6bb8] font-light">
            Coretan bebas di kertas
          </p>
          <h3 className="font-hand text-3xl font-normal text-[#0c2d54]">
            Coret-coret apa saja sesukamu di kertas ini
          </h3>
          <p className="font-diary text-sm text-[#163f6b] font-light">
            Nggak harus rapi atau bagus, boleh gambar ombak, garis kusut, atau tempel stiker lucu.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={addDoodleSticker}
            className="glass-inset inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl font-diary text-xs text-[#0c2d54] hover:bg-white/85 cursor-pointer whitespace-nowrap"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#1b6bb8]" />
            <span>Stiker</span>
          </button>
          <button
            type="button"
            onClick={handleUndo}
            disabled={history.length <= 1}
            className="glass-inset inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl font-diary text-xs text-[#0c2d54] disabled:opacity-45 hover:bg-white/85 cursor-pointer whitespace-nowrap"
          >
            <Undo2 className="w-3.5 h-3.5" />
            <span>Urungkan</span>
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-rose-500 text-white font-diary text-xs hover:bg-rose-600 cursor-pointer whitespace-nowrap"
          >
            <Eraser className="w-3.5 h-3.5" />
            <span>Bersihin</span>
          </button>
          <button
            type="button"
            onClick={downloadDoodle}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#1b6bb8] text-white font-diary text-xs hover:bg-[#15599a] cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Simpan</span>
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-y border-[#1b6bb8]/15 py-2.5">
        <div className="flex items-center gap-2">
          <span className="font-diary text-xs text-[#163f6b] font-light">Tinta:</span>
          {INK_COLORS.map((c) => (
            <button
              key={c.hex}
              type="button"
              onClick={() => setInkColor(c.hex)}
              aria-label={`Pilih warna ${c.name}`}
              style={{ backgroundColor: c.hex }}
              className={`w-5 h-5 rounded-full border border-white transition-transform cursor-pointer ${
                inkColor === c.hex ? 'ring-2 ring-offset-2 ring-offset-white ring-[#1b6bb8] scale-110' : 'opacity-85 hover:opacity-100'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <span className="font-diary text-xs text-[#163f6b] font-light">Kuas:</span>
          {[
            { label: 'Tipis', size: 2.5 },
            { label: 'Sedang', size: 5 },
            { label: 'Tebal', size: 10 },
          ].map((b) => (
            <button
              key={b.label}
              type="button"
              onClick={() => setBrushSize(b.size)}
              className={`px-2.5 py-0.5 rounded-lg font-diary text-xs cursor-pointer ${
                brushSize === b.size
                  ? 'bg-[#1b6bb8] text-white'
                  : 'glass-inset text-[#163f6b]'
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>
      </div>

      <div className="relative rounded-2xl border-2 border-white/90 overflow-hidden bg-[#f2f8fd] shadow-inner">
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="w-full h-[240px] sm:h-[260px] touch-none cursor-crosshair block"
        />
      </div>
    </div>
  );
}
