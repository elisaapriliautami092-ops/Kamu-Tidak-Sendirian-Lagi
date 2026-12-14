import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RotateCcw, Scissors, Shuffle, Sparkles } from 'lucide-react';
import { oceanAudio } from '../utils/oceanAudio';

export interface RecapEntry {
  label: string;
  count: number;
}

interface ClosingRecapSectionProps {
  totalClicks: number;
  entries: RecapEntry[];
  onResetRecap: () => void;
}

interface ClosingMessage {
  tag: string;
  message: string;
  closingNote: string;
}

const RELATABLE_CLOSING_MESSAGES: ClosingMessage[] = [
  {
    tag: 'Buat kamu yang pura-pura kuat seharian',
    message:
      'Aku tahu capek banget kan harus senyum dan bilang "aku nggak apa-apa" ke semua orang padahal di dalam dada rasanya berantakan banget. Malam ini kamu nggak usah acting tegar di depan siapa-siapa lagi ya.',
    closingNote:
      'Taruh semua topeng capekmu di sini. Besok kita mulai lagi pelan-pelan dari satu langkah kecil aja.',
  },
  {
    tag: 'Buat kamu yang kepalanya nggak pernah berhenti mikir',
    message:
      'Kadang yang bikin lelah bukan pekerjaannya, tapi suara di kepala yang terus muter ulang kesalahan lama dan khawatir soal masa depan yang belum tentu kejadian. Kamu nggak harus nyelesain seluruh hidupmu malam ini kok.',
    closingNote:
      'Tarik napas pelan, kasih izin dirimu buat istirahat tanpa rasa bersalah sedikit pun.',
  },
  {
    tag: 'Buat kamu yang ngerasa ketinggalan dari orang lain',
    message:
      'Ngelihat timeline orang lain emang sering bikin dada sesak sendiri, kayak semua orang udah jauh melangkah sementara kamu masih bertahan di tempat. Padahal bertahan di hari yang berat aja udah butuh tenaga yang luar biasa besar.',
    closingNote:
      'Jam hidupmu nggak rusak, jalannya emang beda dan kamu lagi menuju hal baik dengan ritmemu sendiri.',
  },
  {
    tag: 'Buat kamu yang lagi ngerasa nggak cukup baik',
    message:
      'Maaf ya kalau belakangan ini kamu sering nyalahin diri sendiri atas hal-hal yang sebenarnya di luar kendalimu. Kamu udah berusaha sekuat yang kamu bisa pakai energi yang tersisa hari ini.',
    closingNote:
      'Tolong ngomong selembut mungkin sama dirimu sendiri malam ini, kamu berharga banget.',
  },
  {
    tag: 'Buat kamu yang lagi capek ngiyain semua orang',
    message:
      'Kamu selalu siap jadi tempat pulang dan penolong buat orang lain, tapi sering lupa nanya siapa yang lagi meluk kamu pas kamu runtuh. Nggak apa-apa kok kalau sekali-kali kamu milih dirimu sendiri duluan.',
    closingNote:
      'Bilang cukup dan istirahat itu bukan egois, itu tanda kamu lagi jaga hatimu biar tetap utuh.',
  },
  {
    tag: 'Buat kamu yang tiba-tiba sedih tanpa alasan jelas',
    message:
      'Ada hari-hari di mana air mata jatuh gitu aja padahal nggak ada satu kejadian besar yang baru lewat. Bisa jadi itu tumpukan lelah berminggu-minggu yang baru nemu ruang aman buat keluar sekarang.',
    closingNote:
      'Nangis aja kalau memang butuh, setelah ini pelan-pelan dadamu bakal terasa lebih lega.',
  },
  {
    tag: 'Buat kamu yang takut sama hari esok',
    message:
      'Wajar banget kalau kamu gemetar pas mikirin hari besok atau tanggung jawab yang numpuk. Tapi inget ya, kamu nggak pernah harus ngejalanin semuanya sekaligus dalam satu detik, cukup satu jam demi satu jam.',
    closingNote:
      'Bawa daun semanggi empat ini di hatimu, semoga besok ada kejutan kecil yang bikin kamu senyum.',
  },
  {
    tag: 'Buat kamu yang baru aja ngelewatin serangan cemas',
    message:
      'Jantung yang berdebar kencang dan napas yang pendek tadi memang menakutkan, tapi badai kecil di tubuhmu udah mulai lewat dan kamu masih aman di sini sekarang. Minum air putih pelan-pelan ya.',
    closingNote:
      'Tubuhmu cuma lagi berusaha jagain kamu, sekarang semuanya udah aman dan tenang.',
  },
  {
    tag: 'Buat kamu yang kangen versi dirimu yang dulu ceria',
    message:
      'Nggak apa-apa kalau kamu sekarang nggak seceria dulu setelah ngelewatin banyak hal pahit. Kamu nggak hilang, kamu cuma lagi tumbuh pelan-pelan melewati musim yang cukup dingin.',
    closingNote:
      'Suatu hari nanti tawa lepasmu bakal balik lagi dengan hati yang jauh lebih kuat.',
  },
  {
    tag: 'Buat kamu yang susah tidur tiap tengah malam',
    message:
      'Saat lampu kamar dimatiin dan semua suara di luar sepi, kenangan sama cemas sering dateng tanpa diundang. Biarin pikiran itu lewat kayak awan di langit, nggak usah kamu ajak berdebat malam ini.',
    closingNote:
      'Tutup mata pelan-pelan, hari ini udah selesai dan kamu udah ngelakuin yang terbaik.',
  },
  {
    tag: 'Buat kamu yang burnout sama kerjaan atau kuliah',
    message:
      'Nilai hidupmu sama sekali nggak diukur dari seberapa banyak tugas yang kelar hari ini. Mesin aja bisa panas dan perlu dimatiin sebentar, apalagi hati dan badanmu yang udah kerja keras terus.',
    closingNote:
      'Rebahan sebentar tanpa buka pesan kerjaan itu hak penuhmu malam ini.',
  },
  {
    tag: 'Buat kamu yang ngerasa sendirian di tengah keramaian',
    message:
      'Kadang di antara banyak teman atau keluarga pun rasanya tetap sunyi karena nggak ada yang beneran paham isi kepalamu. Makasih ya udah mampir ke ruang biru ini dan ngizinin aku nemenin kamu.',
    closingNote:
      'Kapan pun dunia di luar terasa bising tapi hatimu kesepian, ruang ini selalu terbuka buat kamu.',
  },
];

const CLOVER_BLESSINGS = [
  'Daun 1: Harapan kecil yang tetap nyala',
  'Daun 2: Keteguhan hati pelan-pelan',
  'Daun 3: Kasih sayang buat dirimu sendiri',
  'Daun 4: Keberuntungan baik yang lagi jalan ke arahmu',
];

const SHRED_FRAGMENTS = Array.from({ length: 14 }, (_, idx) => ({
  id: idx,
  dx: ((idx % 7) - 3) * 44,
  dy: (idx % 2 === 0 ? -1 : 1) * (35 + (idx % 4) * 20),
  rotate: ((idx % 5) - 2) * 58,
  w: 22 + (idx % 3) * 14,
  h: 12 + (idx % 2) * 8,
}));

function FourLeafCloverSvg({ onClick }: { onClick: () => void }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.08, rotate: 6 }}
      whileTap={{ scale: 0.94 }}
      animate={{ rotate: [-3, 3, -3], y: [0, -4, 0] }}
      transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      aria-label="Sentuh daun semanggi berdaun empat untuk keberuntungan tenang"
      className="relative group cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1b6bb8] rounded-full p-1.5 sm:p-2 shrink-0"
    >
      <svg viewBox="0 0 120 120" className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 drop-shadow-[0_10px_18px_rgba(16,120,104,0.22)]" fill="none">
        {/* Stem */}
        <path
          d="M60 64 Q62 88 48 108"
          stroke="#1f8a70"
          strokeWidth="4"
          strokeLinecap="round"
        />
        {/* Top-left heart leaf */}
        <path
          d="M60 58 C46 58, 22 46, 26 28 C29 14, 48 16, 54 30 C57 18, 60 28, 60 58 Z"
          fill="#6ee7b7"
          stroke="#0f766e"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        {/* Top-right heart leaf */}
        <path
          d="M60 58 C60 28, 63 18, 66 30 C72 16, 91 14, 94 28 C98 46, 74 58, 60 58 Z"
          fill="#34d399"
          stroke="#0f766e"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        {/* Bottom-left heart leaf */}
        <path
          d="M58 60 C34 60, 18 68, 22 82 C26 96, 44 92, 50 80 C55 88, 58 76, 58 60 Z"
          fill="#34d399"
          stroke="#0f766e"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        {/* Bottom-right heart leaf */}
        <path
          d="M62 60 C62 76, 65 88, 70 80 C76 92, 94 96, 98 82 C102 68, 86 60, 62 60 Z"
          fill="#a7f3d0"
          stroke="#0f766e"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        {/* Leaf veins + golden dewdrop center */}
        <path d="M56 54 L36 33 M64 54 L84 33 M54 64 L34 78 M66 64 L86 78" stroke="#0f766e" strokeWidth="1.2" strokeLinecap="round" opacity="0.65" />
        <circle cx="60" cy="59" r="4.5" fill="#fef08a" stroke="#0f766e" strokeWidth="1.3" />
      </svg>
    </motion.button>
  );
}

export function ClosingRecapSection({
  totalClicks,
  entries,
  onResetRecap,
}: ClosingRecapSectionProps) {
  const [paperPhase, setPaperPhase] = useState<'intact' | 'shredding' | 'revealed'>('intact');
  const [closingMsg, setClosingMsg] = useState<ClosingMessage>(() => {
    const idx = Math.floor(Math.random() * RELATABLE_CLOSING_MESSAGES.length);
    return RELATABLE_CLOSING_MESSAGES[idx];
  });
  const [cloverIndex, setCloverIndex] = useState(0);

  const pickRandomClosingMessage = () => {
    oceanAudio.playGlassChime();
    setClosingMsg((prev) => {
      const pool = RELATABLE_CLOSING_MESSAGES.filter((m) => m.message !== prev.message);
      return pool[Math.floor(Math.random() * pool.length)] ?? RELATABLE_CLOSING_MESSAGES[0];
    });
  };

  const destroyPaperAndReveal = () => {
    if (paperPhase !== 'intact') return;
    oceanAudio.playPaperCrumple();
    window.setTimeout(() => oceanAudio.playPaperTear(), 220);
    setPaperPhase('shredding');

    const picked =
      RELATABLE_CLOSING_MESSAGES[Math.floor(Math.random() * RELATABLE_CLOSING_MESSAGES.length)];
    setClosingMsg(picked);

    window.setTimeout(() => {
      oceanAudio.playSparkleChime();
      setPaperPhase('revealed');
    }, 1050);
  };

  const restoreRecapPaper = () => {
    oceanAudio.playWaterPop();
    setPaperPhase('intact');
  };

  const tapClover = () => {
    oceanAudio.playSparkleChime();
    setCloverIndex((i) => (i + 1) % CLOVER_BLESSINGS.length);
  };

  return (
    <section id="penutup-elisa" className="py-5 md:py-8">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="glass-panel rounded-3xl p-4 sm:p-6 md:p-8 space-y-5 sm:space-y-6">
          {/* Header + 4-Leaf Clover Lucky Companion */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#1b6bb8]/15 pb-5">
            <div className="space-y-1 max-w-2xl min-w-0">
              <div className="inline-flex items-center gap-1.5 font-diary text-xs sm:text-sm text-[#1b6bb8] font-light">
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>Penutup perjalananmu hari ini &amp; daun semanggi berdaun empat</span>
              </div>
              <h2 className="font-hand text-3xl sm:text-4xl md:text-5xl font-normal text-[#0c2d54] leading-tight">
                Rekap semua yang kamu lalui, lalu hancurkan kertasnya biar hatimu plong
              </h2>
              <p className="font-diary text-sm md:text-base text-[#163f6b] font-light leading-relaxed">
                Semua tombol, permainan, dan ruang tenang yang udah kamu sentuh barusan ke-catat di kertas rekap ini. Kalau udah siap nutup hari ini, sobek dan hancurkan kertasnya buat buka pesan penutup acak khusus buat kamu.
              </p>
            </div>

            <div className="glass-inset rounded-2xl px-3.5 py-3 flex items-center gap-3 w-full lg:w-auto lg:max-w-xs shrink-0">
              <FourLeafCloverSvg onClick={tapClover} />
              <div className="space-y-0.5 min-w-0 flex-1">
                <div className="font-hand text-xl text-[#0f766e]">
                  Daun Semanggi 4 Daun
                </div>
                <p className="font-diary text-xs text-[#163f6b] font-light leading-snug">
                  {CLOVER_BLESSINGS[cloverIndex]}
                </p>
                <span className="font-diary text-[11px] text-[#1b6bb8] block">
                  (Klik daunnya buat ganti doa baik)
                </span>
              </div>
            </div>
          </div>

          {/* Interactive Paper -> Shredding -> Relatable Random Message + Closing */}
          <AnimatePresence mode="wait">
            {paperPhase === 'intact' && (
              <motion.div
                key="recap-paper-intact"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.3 }}
                className="grid gap-5 lg:gap-6 lg:grid-cols-12 items-center"
              >
                {/* Ruled Diary Recap Paper */}
                <div className="lg:col-span-7 min-w-0 pt-2">
                  <div className="relative bg-[#fffdf8] border border-[#cde6f9] rounded-2xl p-4 sm:p-5 md:p-6 shadow-[0_14px_30px_rgba(18,72,128,0.14)] sm:-rotate-[0.6deg]">
                    {/* Sky-blue washi tape */}
                    <div className="w-24 h-4 bg-[#89ccf8]/75 border border-white/80 rounded-sm mx-auto -mt-6 sm:-mt-8 mb-3 shadow-sm -rotate-1" />

                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-[#9cc8eb] pb-3 mb-3">
                      <div>
                        <span className="font-mono text-[11px] text-[#3a70a6]">
                          CATATAN JEJAK TENANG HARI INI
                        </span>
                        <h3 className="font-hand text-3xl text-[#0c2d54] leading-tight">
                          Rekap Semua yang Udah Kamu Klik
                        </h3>
                      </div>
                      <div className="rounded-xl bg-[#e6f4fe] px-3 py-1.5 text-center border border-[#bae6fd]">
                        <div className="font-mono text-lg text-[#1b6bb8] tabular-nums leading-none">
                          {totalClicks}x
                        </div>
                        <div className="font-diary text-[11px] text-[#163f6b]">
                          langkah pulih
                        </div>
                      </div>
                    </div>

                    {entries.length === 0 ? (
                      <div className="py-5 text-center space-y-1.5">
                        <p className="font-diary text-sm text-[#163f6b] font-light">
                          Kamu belum ngeklik permainan atau tombol di atas, tapi mampir sampai ke paling bawah aja udah keren banget.
                        </p>
                        <p className="font-diary text-xs text-[#3a70a6] font-light">
                          Tiap kamu sentuh game atau fitur apa aja di atas, daftarnya bakal muncul otomatis di kertas ini.
                        </p>
                      </div>
                    ) : (
                      <div className="grid gap-2 sm:grid-cols-2 max-h-56 overflow-y-auto pr-1">
                        {entries.map((entry, idx) => (
                          <div
                            key={entry.label}
                            className="flex items-center justify-between gap-2 rounded-xl bg-[#f3f9ff] border border-[#d6ecfc] px-3 py-2"
                          >
                            <span className="font-diary text-xs md:text-sm text-[#0c2d54] font-light truncate">
                              {idx + 1}. {entry.label}
                            </span>
                            <span className="font-mono text-xs text-[#1b6bb8] tabular-nums shrink-0">
                              {entry.count}x
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="mt-4 pt-3 border-t border-dashed border-[#9cc8eb] flex flex-wrap items-center justify-between gap-2 font-diary text-xs text-[#3a70a6]">
                      <span>Semua rasa capek yang ikut di tiap klik siap dilepas sekarang</span>
                      {entries.length > 0 && (
                        <button
                          type="button"
                          onClick={onResetRecap}
                          className="text-[#1b6bb8] hover:underline cursor-pointer"
                        >
                          Bersihkan hitungan
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right: Action Card to Destroy Recap Paper */}
                <div className="lg:col-span-5 min-w-0 space-y-4">
                  <div className="glass-inset rounded-2xl p-4 sm:p-5 space-y-3">
                    <h4 className="font-hand text-2xl sm:text-3xl text-[#0c2d54] leading-snug">
                      Siap sobek dan hancurkan kertas rekap ini?
                    </h4>
                    <p className="font-diary text-sm text-[#163f6b] font-light leading-relaxed">
                      Begitu kertas rekap ini hancur, anggap semua beban yang tadi kamu bawa pelan-pelan ikut luruh ke langit biru, terus ambil satu pesan penutup acak yang paling nyambung sama hatimu.
                    </p>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={destroyPaperAndReveal}
                      className="w-full py-3 px-4 sm:px-5 rounded-xl bg-[#1b6bb8] text-white font-diary text-sm sm:text-base text-center leading-snug hover:bg-[#15599a] transition-colors inline-flex items-center justify-center gap-2 shadow-[0_10px_24px_rgba(27,107,184,0.28)] cursor-pointer"
                    >
                      <Scissors className="w-4 h-4 shrink-0" />
                      <span>Hancurkan Kertas &amp; Buka Pesan Penutup</span>
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            )}

            {paperPhase === 'shredding' && (
              <motion.div
                key="recap-paper-shredding"
                initial={{ opacity: 1 }}
                animate={{ opacity: 1 }}
                className="glass-inset rounded-3xl p-8 min-h-[260px] flex flex-col items-center justify-center relative overflow-hidden text-center space-y-4"
              >
                <div className="relative w-64 h-36 flex items-center justify-center">
                  {SHRED_FRAGMENTS.map((frag) => (
                    <motion.span
                      key={frag.id}
                      initial={{ x: 0, y: 0, rotate: 0, opacity: 1, scale: 1 }}
                      animate={{
                        x: frag.dx,
                        y: frag.dy,
                        rotate: frag.rotate,
                        opacity: 0,
                        scale: 0.45,
                      }}
                      transition={{ duration: 0.95, ease: 'easeOut' }}
                      style={{ width: frag.w, height: frag.h }}
                      className="absolute bg-[#fffdf8] border border-[#9cc8eb] rounded-sm shadow-sm"
                    />
                  ))}
                </div>
                <p className="font-hand text-3xl text-[#1b6bb8]">
                  Kertas rekap lagi hancur berkeping-keping dan terbang jadi ringan...
                </p>
              </motion.div>
            )}

            {paperPhase === 'revealed' && (
              <motion.div
                key="recap-message-revealed"
                initial={{ opacity: 0, y: 14, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                className="glass-inset rounded-3xl p-6 md:p-8 space-y-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="px-3 py-1 rounded-xl bg-white/80 border border-white font-diary text-xs text-[#1b6bb8]">
                    {closingMsg.tag}
                  </span>
                  <span className="font-mono text-xs text-[#285887] tabular-nums">
                    {totalClicks} jejak pulih tadi sudah dilepas
                  </span>
                </div>

                <div className="space-y-3 max-w-4xl">
                  <blockquote className="font-hand text-3xl md:text-4xl text-[#0c2d54] leading-snug">
                    “{closingMsg.message}”
                  </blockquote>
                  <p className="font-diary text-base md:text-lg text-[#163f6b] font-light leading-relaxed">
                    {closingMsg.closingNote}
                  </p>
                </div>

                {/* Final Warm Closing Paragraph + Clover Blessing */}
                <div className="rounded-2xl bg-white/70 border border-white p-4 md:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <p className="font-hand text-2xl text-[#0f766e]">
                      Kata penutup buatmu sebelum tutup halaman ini 🍀
                    </p>
                    <p className="font-diary text-sm text-[#163f6b] font-light leading-relaxed">
                      Terima kasih ya udah berjuang sampai detik ini dan ngasih ruang buat dirimu sendiri bernapas. Semoga keempat daun semanggi ini bawa ketenangan, keberanian, kasih sayang, dan banyak hal baik ke hidupmu besok.
                    </p>
                  </div>
                  <div className="shrink-0">
                    <FourLeafCloverSvg onClick={tapClover} />
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={pickRandomClosingMessage}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1b6bb8] text-white font-diary text-sm hover:bg-[#15599a] transition-colors cursor-pointer"
                  >
                    <Shuffle className="w-3.5 h-3.5" />
                    <span>Acak Pesan Penutup Lain</span>
                  </button>

                  <button
                    type="button"
                    onClick={restoreRecapPaper}
                    className="glass-inset inline-flex items-center gap-1.5 px-4 py-2 rounded-xl font-diary text-sm text-[#0c2d54] hover:bg-white/85 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Lihat Kertas Rekap Lagi</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="pt-3 border-t border-[#1b6bb8]/15 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
            <span className="font-diary text-xs text-[#285887] font-light">
              Semoga daun semanggi berdaun empat ini menjaga hatimu tetap hangat sampai besok 🍀
            </span>
            <p className="font-hand text-2xl text-[#1b6bb8]">
              Design by Elisa Soul
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
