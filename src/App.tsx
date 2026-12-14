import { useCallback, useEffect, useMemo, useState, type MouseEvent } from 'react';
import { motion } from 'motion/react';
import { CloudSun, PhoneCall } from 'lucide-react';
import { OceanCanvas } from './components/OceanCanvas';
import { EmotionDoodleBackdrop } from './components/EmotionDoodleBackdrop';
import { SoundMixer } from './components/SoundMixer';
import { BreathingCompanion } from './components/BreathingCompanion';
import { StruggleExplorer } from './components/StruggleExplorer';
import { BottleQuoteGame } from './components/BottleQuoteGame';
import { WishReceiptGame } from './components/WishReceiptGame';
import { ScreamReleaseGame } from './components/ScreamReleaseGame';
import { ReleaseNoteGame } from './components/ReleaseNoteGame';
import { ButterflyDecorGame } from './components/ButterflyDecorGame';
import { SnowGlobeGame } from './components/SnowGlobeGame';
import { CloudSculptorGame } from './components/CloudSculptorGame';
import { KintsugiCupGame } from './components/KintsugiCupGame';
import { TeaBrewGame } from './components/TeaBrewGame';
import { OrigamiPinwheelGame } from './components/OrigamiPinwheelGame';
import { ClawPlushieGame } from './components/ClawPlushieGame';
import { RainyWindowGame } from './components/RainyWindowGame';
import { MusicBoxGame } from './components/MusicBoxGame';
import { WindChimeGame } from './components/WindChimeGame';
import { CassetteTapeGame } from './components/CassetteTapeGame';
import { WaterRippleBowlGame } from './components/WaterRippleBowlGame';
import { SandZenRakeGame } from './components/SandZenRakeGame';
import { PolaroidCloudGame } from './components/PolaroidCloudGame';
import { TomorrowHopeGame } from './components/TomorrowHopeGame';
import { WorryShredderGame } from './components/WorryShredderGame';
import { HealingGardenGame } from './components/HealingGardenGame';
import { PaperCrumpleGame } from './components/PaperCrumpleGame';
import { SkyLetterGame } from './components/SkyLetterGame';
import { FreeDoodleCanvas } from './components/FreeDoodleCanvas';
import { RecommendationVault } from './components/RecommendationVault';
import { EmergencySupport } from './components/EmergencySupport';
import { ClosingRecapSection, type RecapEntry } from './components/ClosingRecapSection';
import { HandDrawnWaveUnderline } from './components/HandDrawnDoodles';
import { oceanAudio } from './utils/oceanAudio';

type GameCategory = 'semua' | 'seni' | 'sentuhan' | 'suara' | 'lepas';

const GAME_CATEGORIES: { id: GameCategory; label: string }[] = [
  { id: 'semua', label: 'Semua 20 Game' },
  { id: 'seni', label: 'Seni & Cipta (5)' },
  { id: 'sentuhan', label: 'Sentuhan Adem (6)' },
  { id: 'suara', label: 'Suara & Gerak (4)' },
  { id: 'lepas', label: 'Harapan & Lepas (5)' },
];

export default function App() {
  const [rainActive, setRainActive] = useState(false);
  const [waveIntensity, setWaveIntensity] = useState(0);
  const [activeCategory, setActiveCategory] = useState<GameCategory>('semua');
  const [recapClicks, setRecapClicks] = useState<Record<string, number>>({});

  useEffect(() => {
    return () => {
      oceanAudio.stopAllTracks();
    };
  }, []);

  const handleMainClickCapture = useCallback((event: MouseEvent<HTMLElement>) => {
    const target = event.target as HTMLElement | null;
    if (!target || target.closest('#penutup-elisa')) return;

    const interactive = target.closest(
      'button, a, canvas, input, textarea, [role="button"], summary'
    );
    if (!interactive) return;

    const tagged = target.closest('[data-recap]') as HTMLElement | null;
    let label = tagged?.dataset.recap?.trim();

    if (!label) {
      if (target.closest('#kenali-rasamu')) label = 'Kenali Perasaan Hari Ini';
      else if (target.closest('#botol-kaca')) label = 'Botol Kaca Kutipan';
      else if (target.closest('#struk-keinginan')) label = 'Struk Belanja Impian';
      else if (target.closest('#teriak-lepas')) label = 'Speaker Pelampiasan';
      else if (target.closest('#surat-ombak')) label = 'Perahu Kertas Pikiran';
      else if (target.closest('#buku-lagu')) label = 'Curhat, Buku & Lagu';
      else if (target.closest('#darurat')) label = 'Dukungan Darurat';
      else if (target.closest('#permainan-lain')) label = 'Pilihan Kategori Game';
      else if (target.closest('#pantai')) label = 'Ruang Langit Cerah';
      else label = 'Interaksi Langit Tenang';
    }

    setRecapClicks((prev) => ({
      ...prev,
      [label]: (prev[label] ?? 0) + 1,
    }));
  }, []);

  const recapEntries = useMemo<RecapEntry[]>(() => {
    return Object.entries(recapClicks)
      .map(([label, count]) => ({ label, count }))
      .sort((a, b) => b.count - a.count);
  }, [recapClicks]);

  const totalRecapClicks = useMemo(
    () => recapEntries.reduce((sum, item) => sum + item.count, 0),
    [recapEntries]
  );

  return (
    <div className="relative min-h-screen text-[#0c2d54] font-light overflow-x-clip">
      <OceanCanvas intensityBoost={waveIntensity} rainActive={rainActive} />
      <EmotionDoodleBackdrop />

      {/* Bright Sky Frosted Glass Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-white/70 bg-white/45 backdrop-blur-xl">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-2.5 md:py-3 flex items-center justify-between gap-2 sm:gap-4 lg:gap-6">
          <a
            href="#pantai"
            className="inline-flex items-center gap-1.5 sm:gap-2 font-hand text-xl sm:text-2xl lg:text-[1.75rem] font-normal tracking-tight text-[#0c2d54] min-w-0 truncate"
          >
            <CloudSun className="w-4 h-4 sm:w-5 sm:h-5 text-[#1b6bb8] shrink-0" />
            <span className="truncate">Kamu Tidak Sendirian</span>
          </a>

          <nav
            aria-label="Navigasi utama"
            className="hidden lg:flex items-center gap-5 xl:gap-6 font-diary text-sm text-[#163f6b] font-light shrink-0"
          >
            <a href="#pantai" className="hover:text-[#1b6bb8] transition-colors whitespace-nowrap shrink-0">
              Langit Cerah
            </a>
            <a href="#botol-kaca" className="hover:text-[#1b6bb8] transition-colors whitespace-nowrap shrink-0">
              Botol Kaca
            </a>
            <a href="#struk-keinginan" className="hover:text-[#1b6bb8] transition-colors whitespace-nowrap shrink-0">
              Struk Belanja
            </a>
            <a href="#permainan-lain" className="hover:text-[#1b6bb8] transition-colors whitespace-nowrap shrink-0">
              20 Game Healing
            </a>
            <a href="#buku-lagu" className="hover:text-[#1b6bb8] transition-colors whitespace-nowrap shrink-0">
              Buku &amp; Lagu
            </a>
            <a href="#penutup-elisa" className="hover:text-[#1b6bb8] transition-colors whitespace-nowrap shrink-0">
              Penutup
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <motion.a
              href="#darurat"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-xl bg-rose-500 text-white font-diary text-xs sm:text-sm font-normal hover:bg-rose-600 transition-colors whitespace-nowrap shrink-0 shadow-sm"
            >
              <PhoneCall className="w-3.5 h-3.5 shrink-0" />
              <span>Darurat 119</span>
            </motion.a>
          </div>
        </div>
      </header>

      <main className="relative z-10" onClickCapture={handleMainClickCapture}>
        {/* Tight Hero Sky-Cloud Glass Sanctuary */}
        <section id="pantai" className="pt-5 pb-5 md:pt-8 md:pb-7">
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-5">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="relative text-center max-w-4xl mx-auto space-y-1.5"
            >
              <p className="font-hand text-3xl sm:text-4xl md:text-5xl lg:text-[3.55rem] font-normal text-[#0c2d54] leading-[1.1] drop-shadow-[0_2px_12px_rgba(255,255,255,0.75)]">
                Kamu nggak perlu kuat sendirian lagi, sini aku temenin
              </p>
              <div className="flex justify-center">
                <HandDrawnWaveUnderline />
              </div>
            </motion.div>

            {/* Row 1: Asymmetric Bento (7 cols Curhat Intro + 5 cols Bright Sky Frame) */}
            <div className="grid gap-5 lg:grid-cols-12 items-stretch">
              <motion.div
                initial={{ opacity: 0, x: -14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.08 }}
                className="lg:col-span-7 min-w-0 glass-panel rounded-3xl p-4 sm:p-5 md:p-6 flex flex-col justify-between space-y-3"
              >
                <p className="font-diary text-sm sm:text-base md:text-lg text-[#0c2d54] font-light leading-relaxed">
                  Hei, duduk bentar di sebelah aku yuk. Aku tahu belakangan ini rasanya capek banget, entah karena panic attack yang dateng tiba-tiba, cemas nggak karuan, depresi, overthinking sampai subuh, burnout kerja atau kuliah, rasa insecure, kepikiran soal fisik terus, ngerasa nggak pantas, capek selalu ngiyain orang lain, mood yang gampang jungkir balik, atau luka lama yang tiba-tiba nyapa lagi.
                </p>

                <p className="font-hand text-2xl md:text-3xl text-[#1b6bb8] font-normal leading-snug">
                  Emang nggak gampang, tapi aku yakin banget kamu bisa lalui itu semua. Pelan-pelan aja ya, nggak ada yang ngeburu-buru kamu hari ini.
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  <a
                    href="#botol-kaca"
                    className="px-3.5 py-2 rounded-xl bg-[#1b6bb8] text-white font-diary text-xs sm:text-sm hover:bg-[#15599a] transition-colors whitespace-nowrap"
                  >
                    Buka Botol Kutipan
                  </a>
                  <a
                    href="#struk-keinginan"
                    className="glass-inset px-3.5 py-2 rounded-xl text-[#0c2d54] font-diary text-xs sm:text-sm hover:bg-white/85 transition-colors whitespace-nowrap"
                  >
                    Cetak Struk Belanja
                  </a>
                  <a
                    href="#permainan-lain"
                    className="glass-inset px-3.5 py-2 rounded-xl text-[#0c2d54] font-diary text-xs sm:text-sm hover:bg-white/85 transition-colors whitespace-nowrap"
                  >
                    Main 20 Game Healing
                  </a>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.14 }}
                className="lg:col-span-5 min-w-0"
              >
                <div className="glass-panel h-full rounded-3xl p-3.5 flex flex-col justify-between space-y-2.5 animate-float-gentle">
                  <div className="relative overflow-hidden rounded-2xl border border-white/85 h-48 md:h-52 bg-gradient-to-b from-[#6abdf6] via-[#a9dcfb] to-[#e0f4ff]">
                    <img
                      src="/src/assets/images/ocean_night_horizon_1797254117456.jpg"
                      alt="Pemandangan laut biru cerah di bawah awan lembut"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover opacity-55 mix-blend-luminosity"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).style.display = 'none';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-[#bce5ff]/25 to-transparent" />
                    <div className="absolute bottom-3 left-3.5 right-3.5 text-[#0c2d54]">
                      <p className="font-hand text-2xl font-normal leading-snug">
                        Klik di mana aja di langit awan biru ini buat bikin riak lembut
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between px-1.5 font-diary text-xs text-[#163f6b] font-light">
                    <span>Ruang awan kaca ini lagi cerah &amp; adem</span>
                    <a
                      href="#struk-keinginan"
                      className="text-[#1b6bb8] hover:underline whitespace-nowrap ml-2"
                    >
                      Cetak Struk →
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Row 2: Side-by-Side Sound Mixer + Breathing Companion */}
            <div className="grid gap-5 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-7 min-w-0" data-recap="Pemutar Suara Alam">
                <SoundMixer onRainToggle={setRainActive} />
              </div>
              <div className="lg:col-span-5 min-w-0" data-recap="Latihan Napas Tenang">
                <BreathingCompanion />
              </div>
            </div>
          </div>
        </section>

        {/* Curhat Cepat & Kenali Perasaan */}
        <StruggleExplorer />

        {/* Botol Kaca Penuh Gulungan Kertas */}
        <BottleQuoteGame />

        {/* Centerpiece: Struk Belanja Keinginan Ala Kasir Pinterest */}
        <WishReceiptGame />

        {/* Expressive Release Asymmetric Duo: Speaker Scream (5) + Paper Boat (7) */}
        <section className="py-5 md:py-7">
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 grid gap-5 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 min-w-0">
              <ScreamReleaseGame onIntensityChange={setWaveIntensity} />
            </div>
            <div className="lg:col-span-7 min-w-0">
              <ReleaseNoteGame />
            </div>
          </div>
        </section>

        {/* 20 Creative Healing & Calming Games Dynamic Asymmetric Bento */}
        <section id="permainan-lain" className="py-5 md:py-7">
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-5">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="space-y-1 max-w-2xl min-w-0">
                <p className="font-diary text-sm text-[#1b6bb8] font-light">
                  20 permainan healing unik, estetik, dan anti bosan buat kamu
                </p>
                <h2 className="font-hand text-3xl sm:text-4xl md:text-5xl font-normal text-[#0c2d54] leading-tight">
                  Bentuk awan, rekatkan cangkir emas Kintsugi, seduh teh madu, sampai lonceng angin kaca
                </h2>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {GAME_CATEGORIES.map((cat) => {
                  const active = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActiveCategory(cat.id)}
                      className={`px-3.5 py-1.5 rounded-xl font-diary text-xs md:text-sm transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#1b6bb8] text-white shadow-[0_6px_16px_rgba(27,107,184,0.25)]'
                          : 'glass-inset text-[#163f6b] hover:bg-white/85'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {activeCategory === 'semua' && (
              <div className="space-y-5">
                {/* 1 (12 cols): Featured Hias Kupu-Kupu Sendiri */}
                <div data-recap="Hias Kupu-Kupu Sendiri">
                  <ButterflyDecorGame />
                </div>

                {/* 2 & 3 (6 + 6 cols): Bola Salju Awan Tenang + Bentuk Awan Langit */}
                <div className="grid gap-5 lg:grid-cols-12 items-stretch">
                  <div className="lg:col-span-6 min-w-0" data-recap="Bola Salju Awan Tenang">
                    <SnowGlobeGame />
                  </div>
                  <div className="lg:col-span-6 min-w-0" data-recap="Bentuk Awan Langit">
                    <CloudSculptorGame />
                  </div>
                </div>

                {/* 4, 5 & 6 (4 + 4 + 4 cols): Kintsugi Emas + Seduh Teh Madu + Kincir Origami */}
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-12 items-stretch">
                  <div className="lg:col-span-4 min-w-0" data-recap="Cangkir Emas Kintsugi">
                    <KintsugiCupGame />
                  </div>
                  <div className="lg:col-span-4 min-w-0" data-recap="Seduh Teh Madu">
                    <TeaBrewGame />
                  </div>
                  <div className="md:col-span-2 lg:col-span-4 min-w-0" data-recap="Kincir Angin Origami">
                    <OrigamiPinwheelGame />
                  </div>
                </div>

                {/* 7 & 8 (6 + 6 cols): Mesin Capit Boneka + Usap Embun Jendela */}
                <div className="grid gap-5 lg:grid-cols-12 items-stretch">
                  <div className="lg:col-span-6 min-w-0" data-recap="Mesin Capit Boneka">
                    <ClawPlushieGame />
                  </div>
                  <div className="lg:col-span-6 min-w-0" data-recap="Usap Embun Jendela">
                    <RainyWindowGame />
                  </div>
                </div>

                {/* 9, 10 & 11 (4 + 4 + 4 cols): Kalimba + Lonceng Angin Furin + Kaset Pita */}
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-12 items-stretch">
                  <div className="lg:col-span-4 min-w-0" data-recap="Kotak Musik Kalimba">
                    <MusicBoxGame />
                  </div>
                  <div className="lg:col-span-4 min-w-0" data-recap="Lonceng Angin Kaca">
                    <WindChimeGame />
                  </div>
                  <div className="md:col-span-2 lg:col-span-4 min-w-0" data-recap="Kaset Pita Tenang">
                    <CassetteTapeGame />
                  </div>
                </div>

                {/* 12 & 13 (5 + 7 cols): Mangkuk Riak Air + Nampan Pasir Zen */}
                <div className="grid gap-5 lg:grid-cols-12 items-stretch">
                  <div className="lg:col-span-5 min-w-0" data-recap="Mangkuk Riak Air">
                    <WaterRippleBowlGame />
                  </div>
                  <div className="lg:col-span-7 min-w-0" data-recap="Nampan Pasir Zen">
                    <SandZenRakeGame />
                  </div>
                </div>

                {/* 14, 15 & 16 (4 + 4 + 4 cols): Kamera Polaroid + Harapan Besok + Mesin Pita Pikiran */}
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-12 items-stretch">
                  <div className="lg:col-span-4 min-w-0" data-recap="Kamera Polaroid Awan">
                    <PolaroidCloudGame />
                  </div>
                  <div className="lg:col-span-4 min-w-0" data-recap="Harapan Kecil Besok">
                    <TomorrowHopeGame />
                  </div>
                  <div className="md:col-span-2 lg:col-span-4 min-w-0" data-recap="Mesin Pencacah Cemas">
                    <WorryShredderGame />
                  </div>
                </div>

                {/* 17 & 18 (7 + 5 cols): Taman Bunga Biru + Remas Kertas */}
                <div className="grid gap-5 lg:grid-cols-12 items-stretch">
                  <div className="lg:col-span-7 min-w-0" data-recap="Taman Bunga Biru">
                    <HealingGardenGame />
                  </div>
                  <div className="lg:col-span-5 min-w-0" data-recap="Remas Kertas Beban">
                    <PaperCrumpleGame />
                  </div>
                </div>

                {/* 19 & 20 (5 + 7 cols): Surat Terbang Langit + Coret-coret Bebas */}
                <div className="grid gap-5 lg:grid-cols-12 items-stretch">
                  <div className="lg:col-span-5 min-w-0" data-recap="Surat Terbang Langit">
                    <SkyLetterGame />
                  </div>
                  <div className="lg:col-span-7 min-w-0" data-recap="Kanvas Coret-Coret Bebas">
                    <FreeDoodleCanvas />
                  </div>
                </div>
              </div>
            )}

            {activeCategory === 'seni' && (
              <div className="space-y-5">
                <div data-recap="Hias Kupu-Kupu Sendiri">
                  <ButterflyDecorGame />
                </div>
                <div className="grid gap-5 lg:grid-cols-12 items-stretch">
                  <div className="lg:col-span-6 min-w-0" data-recap="Bentuk Awan Langit">
                    <CloudSculptorGame />
                  </div>
                  <div className="lg:col-span-6 min-w-0" data-recap="Cangkir Emas Kintsugi">
                    <KintsugiCupGame />
                  </div>
                </div>
                <div className="grid gap-5 lg:grid-cols-12 items-stretch">
                  <div className="lg:col-span-5 min-w-0" data-recap="Kamera Polaroid Awan">
                    <PolaroidCloudGame />
                  </div>
                  <div className="lg:col-span-7 min-w-0" data-recap="Kanvas Coret-Coret Bebas">
                    <FreeDoodleCanvas />
                  </div>
                </div>
              </div>
            )}

            {activeCategory === 'sentuhan' && (
              <div className="space-y-5">
                <div className="grid gap-5 lg:grid-cols-12 items-stretch">
                  <div className="lg:col-span-6 min-w-0" data-recap="Bola Salju Awan Tenang">
                    <SnowGlobeGame />
                  </div>
                  <div className="lg:col-span-6 min-w-0" data-recap="Seduh Teh Madu">
                    <TeaBrewGame />
                  </div>
                </div>
                <div className="grid gap-5 lg:grid-cols-12 items-stretch">
                  <div className="lg:col-span-5 min-w-0" data-recap="Mangkuk Riak Air">
                    <WaterRippleBowlGame />
                  </div>
                  <div className="lg:col-span-7 min-w-0" data-recap="Nampan Pasir Zen">
                    <SandZenRakeGame />
                  </div>
                </div>
                <div className="grid gap-5 lg:grid-cols-12 items-stretch">
                  <div className="lg:col-span-6 min-w-0" data-recap="Usap Embun Jendela">
                    <RainyWindowGame />
                  </div>
                  <div className="lg:col-span-6 min-w-0" data-recap="Taman Bunga Biru">
                    <HealingGardenGame />
                  </div>
                </div>
              </div>
            )}

            {activeCategory === 'suara' && (
              <div className="space-y-5">
                <div className="grid gap-5 lg:grid-cols-12 items-stretch">
                  <div className="lg:col-span-6 min-w-0" data-recap="Kotak Musik Kalimba">
                    <MusicBoxGame />
                  </div>
                  <div className="lg:col-span-6 min-w-0" data-recap="Lonceng Angin Kaca">
                    <WindChimeGame />
                  </div>
                </div>
                <div className="grid gap-5 lg:grid-cols-12 items-stretch">
                  <div className="lg:col-span-6 min-w-0" data-recap="Kaset Pita Tenang">
                    <CassetteTapeGame />
                  </div>
                  <div className="lg:col-span-6 min-w-0" data-recap="Kincir Angin Origami">
                    <OrigamiPinwheelGame />
                  </div>
                </div>
              </div>
            )}

            {activeCategory === 'lepas' && (
              <div className="space-y-5">
                <div className="grid gap-5 lg:grid-cols-12 items-stretch">
                  <div className="lg:col-span-6 min-w-0" data-recap="Mesin Capit Boneka">
                    <ClawPlushieGame />
                  </div>
                  <div className="lg:col-span-6 min-w-0" data-recap="Harapan Kecil Besok">
                    <TomorrowHopeGame />
                  </div>
                </div>
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-12 items-stretch">
                  <div className="lg:col-span-4 min-w-0" data-recap="Mesin Pencacah Cemas">
                    <WorryShredderGame />
                  </div>
                  <div className="lg:col-span-4 min-w-0" data-recap="Remas Kertas Beban">
                    <PaperCrumpleGame />
                  </div>
                  <div className="md:col-span-2 lg:col-span-4 min-w-0" data-recap="Surat Terbang Langit">
                    <SkyLetterGame />
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Curhat & VN Matched Book & Song Recommendations */}
        <RecommendationVault />

        {/* Closing Activity Recap Paper Destruction + 4-Leaf Clover + Design by Elisa Soul */}
        <ClosingRecapSection
          totalClicks={totalRecapClicks}
          entries={recapEntries}
          onResetRecap={() => setRecapClicks({})}
        />

        {/* Emergency Crisis Support (Paling Akhir) */}
        <EmergencySupport />
      </main>

      {/* Bright Sky Frosted Glass Footer */}
      <footer className="relative z-10 border-t border-white/70 bg-white/45 backdrop-blur-xl py-7">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-0.5 max-w-xl min-w-0">
            <p className="font-hand text-3xl font-normal text-[#0c2d54]">
              Kamu Tidak Sendirian Lagi
            </p>
            <p className="font-diary text-sm text-[#163f6b] font-light leading-relaxed">
              Makasih ya udah bertahan sejauh ini, sahabatku. Kapan pun kepalamu penuh lagi, mampir lagi ke ruang langit awan biru ini.
            </p>
            <p className="font-hand text-xl text-[#1b6bb8] pt-1">
              Design by Elisa Soul 🍀
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 font-diary text-sm text-[#163f6b] font-light">
            <a href="#pantai" className="hover:text-[#1b6bb8] transition-colors whitespace-nowrap">
              Kembali ke Atas
            </a>
            <a href="#struk-keinginan" className="hover:text-[#1b6bb8] transition-colors whitespace-nowrap">
              Struk Belanja
            </a>
            <a href="#penutup-elisa" className="hover:text-[#1b6bb8] transition-colors whitespace-nowrap">
              Rekap &amp; Penutup
            </a>
            <a href="#darurat" className="hover:text-rose-600 transition-colors whitespace-nowrap">
              Nomor Darurat 119
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
