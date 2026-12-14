import { motion } from 'motion/react';

interface FloatingMoodItem {
  id: string;
  emoji: string;
  label: string;
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
  sizeClass: string;
  duration: number;
  delay: number;
}

const FLOATING_MOODS: FloatingMoodItem[] = [
  { id: 'm1', emoji: '🥹', label: 'Terharu', top: '6%', left: '3%', sizeClass: 'text-2xl', duration: 7.5, delay: 0 },
  { id: 'm2', emoji: '🤯', label: 'Overthinking', top: '13%', right: '4%', sizeClass: 'text-2xl', duration: 8.2, delay: 0.4 },
  { id: 'm3', emoji: '😭', label: 'Nangis Lega', top: '22%', left: '6%', sizeClass: 'text-xl', duration: 6.8, delay: 0.9 },
  { id: 'm4', emoji: '🫠', label: 'Burnout', top: '27%', right: '8%', sizeClass: 'text-2xl', duration: 9.1, delay: 0.2 },
  { id: 'm5', emoji: '😰', label: 'Cemas', top: '36%', left: '2%', sizeClass: 'text-2xl', duration: 7.9, delay: 1.1 },
  { id: 'm6', emoji: '🫂', label: 'Peluk', top: '42%', right: '3%', sizeClass: 'text-2xl', duration: 8.6, delay: 0.6 },
  { id: 'm7', emoji: '😔', label: 'Sedih', top: '52%', left: '5%', sizeClass: 'text-xl', duration: 8.0, delay: 0.3 },
  { id: 'm8', emoji: '😶‍🌫️', label: 'Berkabut', top: '58%', right: '6%', sizeClass: 'text-2xl', duration: 9.4, delay: 1.4 },
  { id: 'm9', emoji: '🦋', label: 'Kupu Biru', top: '66%', left: '3%', sizeClass: 'text-2xl', duration: 6.5, delay: 0.7 },
  { id: 'm10', emoji: '🫶', label: 'Sayang Diri', top: '73%', right: '4%', sizeClass: 'text-2xl', duration: 7.2, delay: 0.5 },
  { id: 'm11', emoji: '😴', label: 'Capek', top: '81%', left: '7%', sizeClass: 'text-xl', duration: 8.8, delay: 1.2 },
  { id: 'm12', emoji: '😌', label: 'Mulai Lega', top: '87%', right: '7%', sizeClass: 'text-2xl', duration: 7.4, delay: 0.8 },
  { id: 'm13', emoji: '☁️', label: 'Awan Cerah', top: '18%', left: '47%', sizeClass: 'text-xl', duration: 9.6, delay: 0.5 },
  { id: 'm14', emoji: '🌧️', label: 'Hujan Hati', top: '47%', left: '92%', sizeClass: 'text-xl', duration: 8.4, delay: 1.0 },
  { id: 'm15', emoji: '🌈', label: 'Harapan', bottom: '6%', left: '14%', sizeClass: 'text-2xl', duration: 7.8, delay: 0.3 },
  { id: 'm16', emoji: '🫧', label: 'Rileks', bottom: '10%', right: '16%', sizeClass: 'text-xl', duration: 7.1, delay: 1.1 },
];

export function EmotionDoodleBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-[5] overflow-hidden pointer-events-none select-none"
    >
      {/* Delicate thin sky doodles across the bright cloud backdrop */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.26]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern
            id="sky-emotion-pattern"
            width="380"
            height="380"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M42 54 C32 40, 62 34, 58 52 C54 68, 28 62, 36 44 C46 28, 76 38, 66 62 C58 78, 30 74, 28 56"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M168 48 C168 38, 182 36, 187 43 C193 36, 208 39, 208 49 C215 51, 214 61, 204 61 L172 61 C163 61, 162 50, 168 48 Z"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M178 68 L175 75 M189 69 L186 77 M200 68 L197 75"
              stroke="#1B6BB8"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
            <path
              d="M294 74 C284 58, 294 42, 306 42 C318 42, 328 58, 318 74 Z M306 44 V73"
              fill="none"
              stroke="#1B6BB8"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
            <circle cx="116" cy="116" r="14" fill="none" stroke="#FFFFFF" strokeWidth="1.4" strokeDasharray="3 2" />
            <circle cx="111" cy="113" r="1.2" fill="#1B6BB8" />
            <circle cx="121" cy="113" r="1.2" fill="#1B6BB8" />
            <path d="M111 121 Q116 125 121 121" stroke="#1B6BB8" strokeWidth="1.2" strokeLinecap="round" fill="none" />
            <rect
              x="46"
              y="174"
              width="34"
              height="18"
              rx="4"
              fill="none"
              stroke="#1B6BB8"
              strokeWidth="1.2"
            />
            <path d="M80 179 H84 V187 H80" stroke="#1B6BB8" strokeWidth="1.2" strokeLinecap="round" />
            <path
              d="M148 184 L166 184 L173 168 L181 198 L189 175 L195 184 L214 184"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M250 124 C238 112, 232 126, 244 134 C236 142, 242 152, 252 140 C262 152, 268 142, 260 134 C272 126, 266 112, 254 124 Z"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <path
              d="M52 296 L96 278 L78 312 L70 299 Z M96 278 L70 299"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="M158 302 Q175 290 192 302 T226 302"
              fill="none"
              stroke="#1B6BB8"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#sky-emotion-pattern)" />
      </svg>

      {/* Floating human mood emojis in bright crystal sky-glass halos */}
      {FLOATING_MOODS.map((item) => (
        <motion.div
          key={item.id}
          style={{
            top: item.top,
            bottom: item.bottom,
            left: item.left,
            right: item.right,
          }}
          animate={{
            y: [0, -10, 0, 7, 0],
            x: [0, 5, 0, -5, 0],
            rotate: [-4, 4, -3, 3, -4],
          }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute flex flex-col items-center gap-0.5 opacity-75"
        >
          <div className="rounded-full p-2 border border-dashed border-white/80 bg-white/35 backdrop-blur-sm shadow-sm">
            <span className={`${item.sizeClass} leading-none block`}>
              {item.emoji}
            </span>
          </div>
          <span className="font-hand text-xs text-[#0f355e]/85 tracking-wide hidden sm:block">
            {item.label}
          </span>
        </motion.div>
      ))}
    </div>
  );
}
