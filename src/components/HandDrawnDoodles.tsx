import { motion } from 'motion/react';

export function FriendsSketchIllustration() {
  return (
    <div className="relative flex flex-col items-center justify-center py-2">
      <svg
        viewBox="0 0 280 175"
        className="w-full max-w-[250px] h-auto overflow-visible"
        fill="none"
        aria-label="Ilustrasi coretan tangan dua sahabat duduk bersama di bawah langit biru cerah"
      >
        {/* Fluffy white daytime cloud */}
        <motion.path
          d="M28 42 C28 32, 44 28, 50 36 C56 26, 76 28, 78 40 C86 42, 86 54, 74 54 L34 54 C24 54, 22 44, 28 42 Z"
          stroke="#1B6BB8"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="#FFFFFF"
          fillOpacity="0.88"
          animate={{ x: [0, 8, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Flying bird */}
        <motion.path
          d="M210 34 Q218 24 226 34 Q234 24 242 34"
          stroke="#1B6BB8"
          strokeWidth="1.6"
          strokeLinecap="round"
          animate={{ y: [0, -6, 0], x: [0, -5, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Sunny sparkle */}
        <motion.path
          d="M174 22 L177 30 L185 33 L177 36 L174 44 L171 36 L163 33 L171 30 Z"
          stroke="#D97706"
          strokeWidth="1.3"
          fill="#FDE68A"
          fillOpacity="0.9"
          animate={{ scale: [0.9, 1.15, 0.9], rotate: [0, 12, 0] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Pier */}
        <path
          d="M26 140 Q140 135 254 141"
          stroke="#154B85"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M55 140 L53 162 M110 138 L109 162 M172 138 L173 162 M226 140 L228 162"
          stroke="#2E74B5"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.7"
        />

        {/* Bright ocean waves */}
        <motion.path
          d="M14 158 Q44 150 74 158 T134 158 T194 158 T258 158"
          stroke="#1B6BB8"
          strokeWidth="1.6"
          strokeLinecap="round"
          animate={{ x: [0, 10, 0] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Friend 1 (Left - Kamu) */}
        <motion.g
          animate={{ y: [0, -2.5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <circle cx="114" cy="82" r="14" fill="#FFFFFF" stroke="#0C2D54" strokeWidth="1.6" />
          <path
            d="M101 80 C102 66, 125 64, 127 80"
            stroke="#0C2D54"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M100 100 C97 118, 99 136, 102 139 L126 139 C129 136, 130 118, 126 100 Z"
            fill="#60B3F7"
            stroke="#0C2D54"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path d="M106 139 L103 154 M121 139 L119 154" stroke="#0C2D54" strokeWidth="1.7" strokeLinecap="round" />
        </motion.g>

        {/* Friend 2 (Right - Aku) */}
        <motion.g
          animate={{ y: [0, -2.5, 0] }}
          transition={{ duration: 4, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <circle cx="160" cy="80" r="14" fill="#FFFFFF" stroke="#0C2D54" strokeWidth="1.6" />
          <path d="M153 80 Q155 82 157 80 M162 80 Q164 82 166 80" stroke="#0C2D54" strokeWidth="1.5" strokeLinecap="round" />
          <path
            d="M146 98 C143 116, 145 136, 148 139 L172 139 C175 136, 176 116, 172 98 Z"
            fill="#FDE68A"
            stroke="#0C2D54"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M146 105 Q134 101 127 107"
            stroke="#0C2D54"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path d="M153 139 L151 154 M167 139 L166 154" stroke="#0C2D54" strokeWidth="1.7" strokeLinecap="round" />
        </motion.g>

        {/* Floating heart spark */}
        <motion.path
          d="M137 62 C135 57, 128 58, 129 64 C130 69, 137 73, 137 73 C137 73, 144 69, 145 64 C146 58, 139 57, 137 62 Z"
          fill="#F472B6"
          stroke="#FFFFFF"
          strokeWidth="1.2"
          animate={{ y: [0, -6, 0], scale: [1, 1.12, 1] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </svg>
    </div>
  );
}

export function HandDrawnWaveUnderline() {
  return (
    <svg
      viewBox="0 0 220 16"
      className="w-44 h-3 text-[#1b6bb8]"
      fill="none"
      aria-hidden="true"
    >
      <motion.path
        d="M4 9 Q32 2 60 9 T116 9 T172 9 T216 8"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        className="animate-draw-stroke"
      />
    </svg>
  );
}
