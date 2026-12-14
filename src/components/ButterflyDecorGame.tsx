import { MouseEvent, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, RotateCcw, Send, Wand2 } from 'lucide-react';
import { oceanAudio } from '../utils/oceanAudio';

type WingShape = 'peri' | 'klasik' | 'kristal';
type WingPattern = 'bintang' | 'lingkaran' | 'hati' | 'urat';

interface ButterflyStamp {
  id: number;
  x: number;
  y: number;
  symbol: string;
}

interface ReleasedButterfly {
  id: number;
  shape: WingShape;
  upperColor: string;
  lowerColor: string;
  accentColor: string;
  pattern: WingPattern;
  wish: string;
  startX: number;
  startY: number;
}

const PALETTE = [
  { name: 'Biru Embun', hex: '#93D5FF' },
  { name: 'Langit Cerah', hex: '#BAE6FD' },
  { name: 'Lavender Mimpi', hex: '#C4B5FD' },
  { name: 'Mutiara Bulan', hex: '#FDE68A' },
  { name: 'Coral Hangat', hex: '#FDA4AF' },
  { name: 'Mint Laut', hex: '#99F6E4' },
  { name: 'Putih Kristal', hex: '#F0F9FF' },
];

const STAMP_SYMBOLS = ['✦', '♡', '✿', '★'];

const QUICK_WISHES = [
  'Semoga malam ini hatiku lebih ringan',
  'Aku boleh istirahat tanpa rasa bersalah',
  'Pelan-pelan semua pasti membaik',
];

function ButterflySvg({
  shape,
  upperColor,
  lowerColor,
  accentColor,
  pattern,
  stamps = [],
  flapping = true,
  className = 'w-60 h-48',
  onWingClick,
}: {
  shape: WingShape;
  upperColor: string;
  lowerColor: string;
  accentColor: string;
  pattern: WingPattern;
  stamps?: ButterflyStamp[];
  flapping?: boolean;
  className?: string;
  onWingClick?: (e: MouseEvent<SVGSVGElement>) => void;
}) {
  const upperPath =
    shape === 'peri'
      ? 'M160 118 C132 62, 62 38, 44 74 C28 106, 68 144, 152 138 Z'
      : shape === 'kristal'
      ? 'M160 118 L86 48 L36 84 L68 134 L152 138 Z'
      : 'M160 116 C136 52, 56 44, 42 84 C32 114, 82 142, 152 136 Z';

  const lowerPath =
    shape === 'peri'
      ? 'M154 138 C98 142, 62 178, 86 206 C106 230, 146 204, 158 156 Z'
      : shape === 'kristal'
      ? 'M154 138 L78 152 L92 210 L144 192 L158 156 Z'
      : 'M154 136 C96 138, 66 172, 86 200 C106 224, 148 198, 158 156 Z';

  const renderHalfWing = (side: 'left' | 'right') => (
    <g transform={side === 'right' ? 'translate(320, 0) scale(-1, 1)' : undefined}>
      <path
        d={upperPath}
        fill={upperColor}
        fillOpacity={0.86}
        stroke="#F0F9FF"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d={lowerPath}
        fill={lowerColor}
        fillOpacity={0.84}
        stroke="#F0F9FF"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />

      {pattern === 'lingkaran' && (
        <g fill={accentColor} fillOpacity={0.85} stroke="#0c294d" strokeWidth="1">
          <circle cx="84" cy="86" r="14" />
          <circle cx="114" cy="108" r="8" />
          <circle cx="106" cy="176" r="10" />
        </g>
      )}

      {pattern === 'bintang' && (
        <g fill={accentColor}>
          <path d="M84 72 L88 82 L98 85 L88 88 L84 98 L80 88 L70 85 L80 82 Z" />
          <path d="M108 164 L111 171 L118 174 L111 177 L108 184 L105 177 L98 174 L105 171 Z" />
          <circle cx="116" cy="106" r="4" />
        </g>
      )}

      {pattern === 'hati' && (
        <g fill={accentColor} fillOpacity={0.9}>
          <path d="M88 82 C83 72, 68 74, 70 87 C72 98, 88 106, 88 106 C88 106, 104 98, 106 87 C108 74, 93 72, 88 82 Z" />
          <path d="M106 168 C103 162, 94 163, 95 171 C96 177, 106 182, 106 182 C106 182, 116 177, 117 171 C118 163, 109 162, 106 168 Z" />
        </g>
      )}

      {pattern === 'urat' && (
        <g stroke={accentColor} strokeWidth="1.8" strokeLinecap="round" fill="none" opacity={0.9}>
          <path d="M148 124 Q104 96 60 80" />
          <path d="M144 130 Q100 116 64 114" />
          <path d="M150 146 Q116 166 94 190" />
          <circle cx="72" cy="84" r="3" fill={accentColor} />
          <circle cx="76" cy="114" r="3" fill={accentColor} />
        </g>
      )}

      {stamps.map((st) => (
        <text
          key={`${side}-${st.id}`}
          x={st.x}
          y={st.y}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize="16"
          fill="#FFFFFF"
          stroke="#0c294d"
          strokeWidth="0.5"
        >
          {st.symbol}
        </text>
      ))}
    </g>
  );

  return (
    <svg
      viewBox="0 0 320 240"
      className={`${className} overflow-visible`}
      onClick={onWingClick}
    >
      <motion.g
        style={{ originX: '160px', originY: '132px' }}
        animate={flapping ? { scaleX: [1, 0.72, 1] } : undefined}
        transition={flapping ? { duration: 1.6, repeat: Infinity, ease: 'easeInOut' } : undefined}
      >
        {renderHalfWing('left')}
        {renderHalfWing('right')}
      </motion.g>

      <g>
        <path
          d="M156 96 Q142 64 128 56 M164 96 Q178 64 192 56"
          stroke="#BAE6FD"
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="127" cy="55" r="3" fill="#BAE6FD" />
        <circle cx="193" cy="55" r="3" fill="#BAE6FD" />
        <ellipse cx="160" cy="138" rx="6.5" ry="39" fill="#0F3460" stroke="#F0F9FF" strokeWidth="1.5" />
        <circle cx="160" cy="98" r="7.5" fill="#0F3460" stroke="#F0F9FF" strokeWidth="1.5" />
      </g>
    </svg>
  );
}

export function ButterflyDecorGame() {
  const [shape, setShape] = useState<WingShape>('peri');
  const [upperColor, setUpperColor] = useState('#93D5FF');
  const [lowerColor, setLowerColor] = useState('#C4B5FD');
  const [accentColor, setAccentColor] = useState('#FDE68A');
  const [pattern, setPattern] = useState<WingPattern>('bintang');
  const [activeStamp, setActiveStamp] = useState('✦');
  const [stamps, setStamps] = useState<ButterflyStamp[]>([]);
  const [wish, setWish] = useState('');
  const [releasedList, setReleasedList] = useState<ReleasedButterfly[]>([]);

  const handleWingClick = (e: MouseEvent<SVGSVGElement>) => {
    const svg = e.currentTarget;
    const rect = svg.getBoundingClientRect();
    const rawX = ((e.clientX - rect.left) / rect.width) * 320;
    const rawY = ((e.clientY - rect.top) / rect.height) * 240;
    const mirroredX = rawX > 160 ? 320 - rawX : rawX;
    if (mirroredX < 28 || mirroredX > 150 || rawY < 45 || rawY > 215) return;

    oceanAudio.playWaterDrop();
    setStamps((prev) => [
      ...prev.slice(-11),
      { id: Date.now() + Math.random(), x: mirroredX, y: rawY, symbol: activeStamp },
    ]);
  };

  const handleReleaseButterfly = () => {
    oceanAudio.playSparkleChime();
    const newFly: ReleasedButterfly = {
      id: Date.now(),
      shape,
      upperColor,
      lowerColor,
      accentColor,
      pattern,
      wish: wish.trim() || 'Terbang tenang membawa doa baikmu',
      startX: 12 + Math.random() * 68,
      startY: 20 + Math.random() * 50,
    };
    setReleasedList((prev) => [newFly, ...prev].slice(0, 8));
    setWish('');
  };

  const handleReset = () => {
    oceanAudio.playWaterPop();
    setStamps([]);
    setWish('');
  };

  return (
    <div className="glass-panel rounded-3xl p-4 sm:p-5 md:p-6 space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="space-y-1 max-w-2xl min-w-0">
          <div className="inline-flex items-center gap-1.5 font-diary text-xs sm:text-sm text-[#1b6bb8] font-light">
            <Wand2 className="w-4 h-4 shrink-0" />
            <span>Hias kupu-kupu sendiri &amp; lepasin terbang ke langit biru</span>
          </div>
          <h3 className="font-hand text-3xl sm:text-4xl font-normal text-[#0c2d54]">
            Warnai dan hias kupu-kupu tenangnya versi kamu sendiri
          </h3>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="glass-inset inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-diary text-xs sm:text-sm text-[#163f6b] hover:bg-white/85 cursor-pointer shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Bersihin Hiasan</span>
        </button>
      </div>

      <div className="grid gap-5 lg:grid-cols-12 items-center">
        <div className="lg:col-span-6 min-w-0 space-y-3">
          <div className="glass-inset relative rounded-2xl p-4 min-h-[245px] flex flex-col items-center justify-center overflow-hidden">
            <p className="font-diary text-xs text-[#285887] mb-1 text-center font-light">
              Klik di sayap kupu-kupu buat nempelin stiker {activeStamp}
            </p>
            <ButterflySvg
              shape={shape}
              upperColor={upperColor}
              lowerColor={lowerColor}
              accentColor={accentColor}
              pattern={pattern}
              stamps={stamps}
              className="w-56 h-44 cursor-crosshair drop-shadow-[0_10px_22px_rgba(27,107,184,0.22)]"
              onWingClick={handleWingClick}
            />
          </div>

          <div className="glass-inset relative rounded-2xl p-3.5 min-h-[112px] overflow-hidden">
            <div className="flex items-center justify-between text-xs font-diary text-[#1b6bb8] font-light mb-1.5 relative z-10">
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Taman Terbang Biru ({releasedList.length} kupu-kupu bebas)
              </span>
            </div>

            {releasedList.length === 0 ? (
              <p className="font-diary text-sm text-[#285887] font-light text-center py-4">
                Kupu-kupu hiasanmu nanti bakal kepak sayap dan terbang di taman ini.
              </p>
            ) : (
              <div className="relative h-20 w-full">
                <AnimatePresence>
                  {releasedList.map((fly, idx) => (
                    <motion.div
                      key={fly.id}
                      title={fly.wish}
                      initial={{ opacity: 0, scale: 0.4, y: 20 }}
                      animate={{
                        opacity: 1,
                        scale: 1,
                        x: [0, (idx % 2 === 0 ? 1 : -1) * 28, 0],
                        y: [0, -12, 4, -8, 0],
                        rotate: [-8, 8, -5, 6, -8],
                      }}
                      transition={{
                        opacity: { duration: 0.4 },
                        scale: { duration: 0.4 },
                        x: { duration: 6 + idx, repeat: Infinity, ease: 'easeInOut' },
                        y: { duration: 4.2 + idx * 0.4, repeat: Infinity, ease: 'easeInOut' },
                        rotate: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
                      }}
                      style={{ left: `${fly.startX}%`, top: `${fly.startY}%` }}
                      className="absolute -translate-x-1/2 -translate-y-1/2"
                    >
                      <ButterflySvg
                        shape={fly.shape}
                        upperColor={fly.upperColor}
                        lowerColor={fly.lowerColor}
                        accentColor={fly.accentColor}
                        pattern={fly.pattern}
                        className="w-12 h-10"
                      />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-6 min-w-0 space-y-3.5">
          <div className="space-y-1.5">
            <span className="font-diary text-sm text-[#163f6b] font-light block">Bentuk Sayap</span>
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'peri' as WingShape, label: 'Sayap Peri' },
                { id: 'klasik' as WingShape, label: 'Sayap Klasik' },
                { id: 'kristal' as WingShape, label: 'Sayap Kristal' },
              ].map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    oceanAudio.playWaterPop();
                    setShape(s.id);
                  }}
                  className={`px-3 py-1 rounded-xl font-diary text-sm transition-colors cursor-pointer ${
                    shape === s.id
                      ? 'bg-[#1b6bb8] text-white'
                      : 'glass-inset text-[#163f6b] hover:bg-white/80'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-3">
            <div className="space-y-1">
              <span className="font-diary text-xs text-[#285887] font-light block">Sayap Atas</span>
              <div className="flex flex-wrap gap-1.5">
                {PALETTE.map((c) => (
                  <button
                    key={`u-${c.hex}`}
                    type="button"
                    aria-label={`Sayap atas ${c.name}`}
                    onClick={() => setUpperColor(c.hex)}
                    style={{ backgroundColor: c.hex }}
                    className={`w-5 h-5 rounded-full border border-[#1b6bb8]/35 cursor-pointer transition-transform ${
                      upperColor === c.hex ? 'ring-2 ring-offset-2 ring-offset-white ring-[#1b6bb8] scale-110' : 'opacity-85 hover:opacity-100'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="space-y-1">
              <span className="font-diary text-xs text-[#285887] font-light block">Sayap Bawah</span>
              <div className="flex flex-wrap gap-1.5">
                {PALETTE.map((c) => (
                  <button
                    key={`l-${c.hex}`}
                    type="button"
                    aria-label={`Sayap bawah ${c.name}`}
                    onClick={() => setLowerColor(c.hex)}
                    style={{ backgroundColor: c.hex }}
                    className={`w-5 h-5 rounded-full border border-[#1b6bb8]/35 cursor-pointer transition-transform ${
                      lowerColor === c.hex ? 'ring-2 ring-offset-2 ring-offset-white ring-[#1b6bb8] scale-110' : 'opacity-85 hover:opacity-100'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="space-y-1">
              <span className="font-diary text-xs text-[#285887] font-light block">Warna Corak</span>
              <div className="flex flex-wrap gap-1.5">
                {PALETTE.map((c) => (
                  <button
                    key={`a-${c.hex}`}
                    type="button"
                    aria-label={`Corak ${c.name}`}
                    onClick={() => setAccentColor(c.hex)}
                    style={{ backgroundColor: c.hex }}
                    className={`w-5 h-5 rounded-full border border-[#1b6bb8]/35 cursor-pointer transition-transform ${
                      accentColor === c.hex ? 'ring-2 ring-offset-2 ring-offset-white ring-[#1b6bb8] scale-110' : 'opacity-85 hover:opacity-100'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <span className="font-diary text-sm text-[#163f6b] font-light block">Corak &amp; Stiker Klik</span>
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { id: 'bintang' as WingPattern, label: 'Bintang' },
                { id: 'lingkaran' as WingPattern, label: 'Lingkaran' },
                { id: 'hati' as WingPattern, label: 'Hati' },
                { id: 'urat' as WingPattern, label: 'Kristal' },
              ].map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    oceanAudio.playWaterPop();
                    setPattern(p.id);
                  }}
                  className={`px-2.5 py-1 rounded-lg font-diary text-xs cursor-pointer ${
                    pattern === p.id
                      ? 'bg-[#1b6bb8] text-white'
                      : 'glass-inset text-[#163f6b] hover:bg-white/80'
                  }`}
                >
                  {p.label}
                </button>
              ))}

              <div className="flex items-center gap-1 ml-auto">
                {STAMP_SYMBOLS.map((sym) => (
                  <button
                    key={sym}
                    type="button"
                    onClick={() => setActiveStamp(sym)}
                    className={`w-7 h-7 rounded-lg font-hand text-lg cursor-pointer ${
                      activeStamp === sym
                        ? 'bg-[#1b6bb8] text-white'
                        : 'glass-inset text-[#163f6b]'
                    }`}
                  >
                    {sym}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex flex-wrap gap-1.5">
              {QUICK_WISHES.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setWish(preset)}
                  className="glass-inset px-2.5 py-1 rounded-lg font-diary text-xs text-[#163f6b] hover:bg-white/85 cursor-pointer"
                >
                  + {preset}
                </button>
              ))}
            </div>
            <input
              type="text"
              value={wish}
              onChange={(e) => setWish(e.target.value)}
              placeholder="Tulis doa kecil buat kupu-kupumu (opsional)..."
              className="w-full rounded-xl border border-white bg-white/75 px-3.5 py-2 font-diary text-base text-[#0c2d54] font-light placeholder:text-[#527da8] focus:border-[#1b6bb8] focus:outline-none"
            />
          </div>

          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleReleaseButterfly}
            className="w-full py-2.5 px-5 rounded-xl bg-[#1b6bb8] text-white font-diary text-base hover:bg-[#15599a] transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
          >
            <Send className="w-4 h-4" />
            <span>Lepasin Kupu-Kupu Terbang ke Taman</span>
          </motion.button>
        </div>
      </div>
    </div>
  );
}
