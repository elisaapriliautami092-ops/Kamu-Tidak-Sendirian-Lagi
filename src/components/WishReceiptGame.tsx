import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Printer, Receipt, RotateCcw, Scissors, Send, Trash2 } from 'lucide-react';
import { oceanAudio } from '../utils/oceanAudio';

interface WishlistBasketItem {
  id: number;
  name: string;
  priceLabel: string;
}

interface PrintedReceipt {
  id: string;
  serial: string;
  dateStr: string;
  timeStr: string;
  items: WishlistBasketItem[];
  selfMessage: string;
  paymentMethod: string;
  footerHope: string;
  stampText: string;
}

const PRESET_ITEMS: { name: string; priceLabel: string }[] = [
  { name: 'Es Matcha Oat & Croissant', priceLabel: 'Rp 58.000' },
  { name: 'Hoodie Biru Lembut Oversized', priceLabel: 'Rp 249.000' },
  { name: 'Kamera Analog Foto Awan', priceLabel: 'Rp 450.000' },
  { name: 'Tiket Kereta ke Tepi Laut', priceLabel: 'Rp 320.000' },
  { name: 'Buku Cerita Baru', priceLabel: 'Rp 115.000' },
  { name: 'Lilin Aromaterapi Vanila', priceLabel: 'Rp 89.000' },
  { name: 'Bantal Tidur Super Empuk', priceLabel: 'Rp 175.000' },
];

const PAYMENT_OPTIONS = [
  '1 Napas Lega',
  'Senyum Kecil',
  'Peluk Diri Sendiri',
];

function estimatePrettyPrice(name: string): string {
  const lower = name.toLowerCase();
  if (/(kopi|matcha|roti|es|boba|teh|makan|kue|jajan|snack)/.test(lower)) return 'Rp 45.000';
  if (/(tiket|libur|laut|pantai|hotel|pesawat|kereta|jalan)/.test(lower)) return 'Rp 550.000';
  if (/(kamera|hp|ipad|laptop|headphone|earphone)/.test(lower)) return 'Rp 890.000';
  if (/(baju|hoodie|jaket|sepatu|tas|bantal|kasur)/.test(lower)) return 'Rp 235.000';
  return 'Rp 99.000';
}

function buildReceiptHope(items: WishlistBasketItem[]): { hope: string; stamp: string } {
  const first = items[0]?.name || 'barang impianmu';
  const combined = items.map((i) => i.name).join(' ').toLowerCase();

  if (/(matcha|kopi|roti|makan|es|boba|teh|kue|coklat|cokelat)/.test(combined)) {
    return {
      hope: `Semoga minggu ini ada momen manis buat kamu nikmatin "${first}" pelan-pelan tanpa buru-buru.`,
      stamp: 'MANIS & LUNAS',
    };
  }
  if (/(tiket|libur|laut|pantai|hotel|kereta|jalan|gunung)/.test(combined)) {
    return {
      hope: `Suatu hari nanti langkahmu bakal beneran nyampe ke perjalanan "${first}" di bawah langit cerah.`,
      stamp: 'SIAP BERANGKAT',
    };
  }
  return {
    hope: `Satu per satu dari "${first}" dan semua yang ada di daftar belanja ini bakal nemuin jalannya ke tanganmu.`,
    stamp: 'WISHLIST TERCATAT',
  };
}

export function WishReceiptGame() {
  const [itemInput, setItemInput] = useState('');
  const [basket, setBasket] = useState<WishlistBasketItem[]>([
    { id: 1, name: 'Es Matcha Oat & Croissant', priceLabel: 'Rp 58.000' },
    { id: 2, name: 'Buku Cerita Baru', priceLabel: 'Rp 115.000' },
  ]);
  const [selfMessage, setSelfMessage] = useState('');
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_OPTIONS[0]);

  const [printing, setPrinting] = useState(false);
  const [printedLines, setPrintedLines] = useState(0);
  const [activeReceipt, setActiveReceipt] = useState<PrintedReceipt | null>(null);
  const [foldedToSky, setFoldedToSky] = useState(false);
  const [savedWallet, setSavedWallet] = useState<PrintedReceipt[]>(() => {
    try {
      const raw = localStorage.getItem('kts_wish_receipts');
      return raw ? (JSON.parse(raw) as PrintedReceipt[]) : [];
    } catch {
      return [];
    }
  });

  const printTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (printTimerRef.current) window.clearInterval(printTimerRef.current);
    };
  }, []);

  const addItemToBasket = (preset?: { name: string; priceLabel: string }) => {
    const clean = (preset?.name ?? itemInput).trim();
    if (!clean) return;
    oceanAudio.playWaterPop();
    const priceLabel = preset?.priceLabel ?? estimatePrettyPrice(clean);
    setBasket((prev) => [...prev.slice(-4), { id: Date.now() + Math.random(), name: clean, priceLabel }]);
    if (!preset) setItemInput('');
  };

  const removeItem = (id: number) => {
    setBasket((prev) => prev.filter((item) => item.id !== id));
  };

  const startPrintingReceipt = () => {
    if (printing) return;
    const finalItems = [...basket];
    if (itemInput.trim()) {
      finalItems.push({
        id: Date.now() + 1,
        name: itemInput.trim(),
        priceLabel: estimatePrettyPrice(itemInput.trim()),
      });
      setItemInput('');
    }
    if (finalItems.length === 0) {
      finalItems.push({ id: Date.now(), name: 'Es Matcha Oat & Croissant', priceLabel: 'Rp 58.000' });
    }

    const now = new Date();
    const { hope, stamp } = buildReceiptHope(finalItems);
    const receipt: PrintedReceipt = {
      id: String(Date.now()),
      serial: `INV/${now.getFullYear()}/${String(Math.floor(10000 + Math.random() * 89999))}`,
      dateStr: now.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }),
      timeStr: now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      items: finalItems,
      selfMessage: selfMessage.trim() || 'Buat ngerayain diriku yang udah bertahan hebat.',
      paymentMethod,
      footerHope: hope,
      stampText: stamp,
    };

    setFoldedToSky(false);
    setActiveReceipt(receipt);
    setPrinting(true);
    setPrintedLines(1);
    oceanAudio.playReceiptTick(0);

    if (printTimerRef.current) window.clearInterval(printTimerRef.current);
    let line = 1;
    const totalStages = 7;
    printTimerRef.current = window.setInterval(() => {
      line += 1;
      setPrintedLines(line);
      oceanAudio.playReceiptTick(line);
      if (line >= totalStages) {
        if (printTimerRef.current) window.clearInterval(printTimerRef.current);
        setPrinting(false);
        oceanAudio.playSparkleChime();
      }
    }, 220);
  };

  const tearAndSaveToWallet = () => {
    if (!activeReceipt || printing) return;
    oceanAudio.playPaperTear();
    const updated = [activeReceipt, ...savedWallet.filter((r) => r.id !== activeReceipt.id)].slice(0, 6);
    setSavedWallet(updated);
    try {
      localStorage.setItem('kts_wish_receipts', JSON.stringify(updated));
    } catch {
      // Ignore storage error
    }
  };

  const launchReceiptAsWish = () => {
    if (!activeReceipt || printing) return;
    oceanAudio.playWaveRelease();
    setFoldedToSky(true);
  };

  const resetCounter = () => {
    setActiveReceipt(null);
    setFoldedToSky(false);
    setPrintedLines(0);
    setSelfMessage('');
  };

  return (
    <section id="struk-keinginan" className="py-5 md:py-7">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="glass-panel rounded-3xl p-4 sm:p-5 md:p-7 space-y-5">
          <div className="space-y-1 max-w-3xl">
            <div className="inline-flex items-center gap-1.5 font-diary text-xs sm:text-sm text-[#1b6bb8] font-light">
              <Receipt className="w-4 h-4 shrink-0" />
              <span>Struk Belanja Impian · Kasir Awan Cerah</span>
            </div>
            <h2 className="font-hand text-3xl sm:text-4xl md:text-5xl font-normal text-[#0c2d54] leading-tight">
              Tuliskan barang apa yang pengen kamu beli
            </h2>
            <p className="font-diary text-sm md:text-base text-[#1b4a78] font-light leading-relaxed">
              Masukin semua hal manis yang lagi pengen banget kamu beli atau punya, terus cetak jadi struk belanja estetik ala kertas kasir betulan!
            </p>
          </div>

          <div className="grid gap-5 lg:gap-6 lg:grid-cols-12 items-start">
            {/* Left: Clean Shopping Basket Controls */}
            <div className="lg:col-span-6 min-w-0 glass-inset rounded-2xl p-4 md:p-5 space-y-4">
              <div className="space-y-2">
                <span className="font-diary text-xs text-[#1b6bb8] font-light block">
                  1. Pilih atau tulis barang yang lagi pengen kamu beli
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {PRESET_ITEMS.map((item) => (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => addItemToBasket(item)}
                      className="px-2.5 py-1 rounded-xl border border-white/80 bg-white/60 font-diary text-xs text-[#143d68] hover:bg-white hover:border-[#1b6bb8]/45 transition-colors cursor-pointer"
                    >
                      + {item.name}
                    </button>
                  ))}
                </div>

                <div className="flex gap-2 pt-1">
                  <input
                    type="text"
                    value={itemInput}
                    onChange={(e) => setItemInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addItemToBasket();
                      }
                    }}
                    placeholder="Tuliskan barang apa yang pengen kamu beli..."
                    className="flex-1 min-w-0 rounded-xl border border-white/85 bg-white/75 px-3.5 py-2 font-diary text-sm text-[#0c2d54] font-light placeholder:text-[#557ca3] focus:border-[#1b6bb8] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => addItemToBasket()}
                    disabled={!itemInput.trim()}
                    className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-[#1b6bb8] font-diary text-sm text-white hover:bg-[#15599b] disabled:opacity-45 cursor-pointer shrink-0"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Masukin</span>
                  </button>
                </div>

                {basket.length > 0 && (
                  <div className="space-y-1.5 pt-1">
                    {basket.map((b, idx) => (
                      <div
                        key={b.id}
                        className="flex items-center justify-between gap-2 rounded-xl border border-white/80 bg-white/65 px-3 py-1.5"
                      >
                        <span className="font-diary text-sm text-[#0c2d54] font-light truncate">
                          {idx + 1}. {b.name}
                        </span>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="font-mono text-[11px] text-[#356494]">{b.priceLabel}</span>
                          <button
                            type="button"
                            onClick={() => removeItem(b.id)}
                            aria-label={`Hapus ${b.name}`}
                            className="text-[#557ca3] hover:text-rose-500 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="wish-self-note" className="font-diary text-xs text-[#1b6bb8] font-light block">
                  2. Catatan kecil di struk (opsional):
                </label>
                <input
                  id="wish-self-note"
                  type="text"
                  value={selfMessage}
                  onChange={(e) => setSelfMessage(e.target.value)}
                  placeholder="Misalnya: Hadiah manis setelah minggu yang melelahkan..."
                  className="w-full rounded-xl border border-white/85 bg-white/75 px-3.5 py-2 font-diary text-sm text-[#0c2d54] font-light placeholder:text-[#557ca3] focus:border-[#1b6bb8] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <span className="font-diary text-xs text-[#1b6bb8] font-light block">
                  3. Metode bayar di kasir hari ini:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {PAYMENT_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setPaymentMethod(opt)}
                      className={`px-3 py-1 rounded-xl font-diary text-xs transition-colors cursor-pointer ${
                        paymentMethod === opt
                          ? 'bg-[#1b6bb8] text-white'
                          : 'bg-white/65 text-[#143d68] border border-white/80 hover:border-[#1b6bb8]/45'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={startPrintingReceipt}
                disabled={printing}
                className="w-full py-2.5 px-5 rounded-xl bg-[#1b6bb8] text-white font-diary text-base hover:bg-[#15599b] disabled:opacity-60 transition-colors cursor-pointer inline-flex items-center justify-center gap-2 shadow-[0_8px_20px_rgba(27,107,184,0.28)]"
              >
                <Printer className="w-4 h-4" />
                <span>{printing ? 'Sedang Mencetak Struk...' : 'Cetak Struk Belanja Sekarang'}</span>
              </motion.button>
            </div>

            {/* Right: Authentic Pinterest-Core Thermal Receipt Output */}
            <div className="lg:col-span-6 min-w-0 space-y-4">
              <div className="rounded-2xl border border-white/80 bg-white/45 backdrop-blur-lg px-3 sm:px-4 pt-3 pb-5 shadow-[0_12px_28px_rgba(18,72,128,0.12)]">
                <div className="flex items-center justify-between text-[11px] font-mono text-[#1b4a78] mb-2">
                  <span>KASIR HARAPAN · POS-02</span>
                  <span>{printing ? 'MENCETAK...' : activeReceipt ? 'TERCETAK RAPI' : 'SIAP CETAK'}</span>
                </div>

                {/* Realistic Printer Paper Slot */}
                <div className="h-3 rounded-full bg-[#133b66] border border-white/60 shadow-[inset_0_3px_8px_rgba(0,0,0,0.65)] relative overflow-hidden">
                  {printing && (
                    <motion.div
                      animate={{ x: ['-100%', '100%'] }}
                      transition={{ duration: 0.65, repeat: Infinity, ease: 'linear' }}
                      className="h-full w-1/3 bg-gradient-to-r from-transparent via-[#7dd3fc] to-transparent"
                    />
                  )}
                </div>

                <div className="mt-2 px-1 sm:px-6 overflow-hidden flex flex-col items-center">
                  <AnimatePresence mode="wait">
                    {!activeReceipt ? (
                      <motion.div
                        key="printer-idle"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="py-12 text-center space-y-2"
                      >
                        <Receipt className="w-8 h-8 text-[#1b6bb8]/65 mx-auto" />
                        <p className="font-hand text-2xl text-[#0c2d54]">
                          Kertas struknya siap meluncur dari sini
                        </p>
                        <p className="font-diary text-xs text-[#285887] font-light max-w-xs mx-auto">
                          Masukin barang yang pengen kamu beli di sebelah, terus pencet Cetak Struk ya.
                        </p>
                      </motion.div>
                    ) : foldedToSky ? (
                      <motion.div
                        key="receipt-flown"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="py-10 text-center space-y-3"
                      >
                        <motion.div
                          animate={{ y: [-4, -14, -4], rotate: [-4, 5, -4] }}
                          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                          className="mx-auto w-16 h-16 rounded-2xl border border-white/85 bg-white/65 flex items-center justify-center text-3xl shadow-sm"
                        >
                          ✈️
                        </motion.div>
                        <h3 className="font-hand text-3xl text-[#0c2d54]">
                          Struk {activeReceipt.serial} udah dilipat jadi pesawat doa!
                        </h3>
                        <p className="font-diary text-sm text-[#1b4a78] font-light max-w-sm mx-auto">
                          Terbang tinggi ke awan biru, semoga pelan-pelan semua barang di strukmu terwujud ya.
                        </p>
                        <button
                          type="button"
                          onClick={resetCounter}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1b6bb8] text-white font-diary text-sm hover:bg-[#15599b] cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>Cetak Struk Baru</span>
                        </button>
                      </motion.div>
                    ) : (
                      <motion.div
                        key={activeReceipt.id}
                        initial={{ y: -230, opacity: 0.25, rotate: -1 }}
                        animate={{ y: 0, opacity: 1, rotate: -0.6 }}
                        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                        className="relative w-full max-w-[380px] bg-[#fdfcf7] text-[#1c2836] px-3.5 sm:px-5 pt-4 pb-5 shadow-[0_20px_38px_rgba(12,45,84,0.22)] font-mono text-[11px] space-y-2.5 my-2"
                      >
                        {/* Pinterest Translucent Sky-Blue Washi Tape Accent */}
                        <div
                          aria-hidden="true"
                          className="mx-auto -mt-6 mb-1 w-20 h-4 bg-[#7cc4f5]/65 backdrop-blur-xs border border-white/50 rotate-[-2deg] shadow-xs"
                        />

                        {/* Authentic Minimarket Store Header */}
                        <div className="text-center space-y-0.5 pb-2 border-b border-dashed border-[#8a99ad]">
                          <div className="text-sm tracking-[0.18em] text-[#0c2d54] font-normal">
                            TOKO AWAN CERAH
                          </div>
                          <div className="text-[10px] text-[#56677c]">
                            JL. LANGIT TENANG NO. 24 · BUKA 24 JAM
                          </div>
                          <div className="text-[10px] text-[#56677c]">
                            TELP: 0800-PELUK-HATI
                          </div>
                        </div>

                        {/* Metadata Row */}
                        <div className="flex justify-between text-[10px] text-[#3a4a5e] border-b border-dashed border-[#8a99ad] pb-2">
                          <div>
                            <div>TGL : {activeReceipt.dateStr}</div>
                            <div>JAM : {activeReceipt.timeStr}</div>
                          </div>
                          <div className="text-right">
                            <div>STRUK : {activeReceipt.serial}</div>
                            <div>KASIR : SAHABATMU</div>
                          </div>
                        </div>

                        {/* Itemized Thermal POS Rows */}
                        {printedLines >= 2 && (
                          <motion.div
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="space-y-1.5 border-b border-dashed border-[#8a99ad] pb-2"
                          >
                            <div className="flex justify-between text-[10px] text-[#56677c]">
                              <span>QTY  NAMA BARANG</span>
                              <span>HARGA</span>
                            </div>
                            {activeReceipt.items.map((item) => (
                              <div key={item.id} className="flex justify-between gap-2 text-[#111e2d]">
                                <span className="truncate">1x   {item.name.toUpperCase()}</span>
                                <span className="shrink-0 tabular-nums">{item.priceLabel}</span>
                              </div>
                            ))}
                            <div className="flex justify-between gap-2 text-[#475b73]">
                              <span>1x   PELUK HANGAT EKSTRA</span>
                              <span className="tabular-nums">Rp 0</span>
                            </div>
                          </motion.div>
                        )}

                        {/* Totals Section */}
                        {printedLines >= 3 && (
                          <motion.div
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="space-y-1 border-b border-dashed border-[#8a99ad] pb-2"
                          >
                            <div className="flex justify-between text-[#3a4a5e]">
                              <span>DISKON SAYANG DIRI</span>
                              <span>-100%</span>
                            </div>
                            <div className="flex justify-between text-xs text-[#0c2d54] pt-0.5">
                              <span>TOTAL BAYAR</span>
                              <span>Rp 0 (LUNAS)</span>
                            </div>
                            <div className="flex justify-between text-[10px] text-[#475b73]">
                              <span>METODE BAYAR</span>
                              <span>{activeReceipt.paymentMethod.toUpperCase()}</span>
                            </div>
                            <div className="flex justify-between text-[10px] text-[#475b73]">
                              <span>KEMBALIAN</span>
                              <span>1 HATI YANG LEGA</span>
                            </div>
                          </motion.div>
                        )}

                        {/* Self Note + Pinterest Footer */}
                        {printedLines >= 4 && (
                          <motion.div
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="space-y-1.5 text-center py-1"
                          >
                            <p className="font-hand text-xl text-[#1b6bb8] leading-snug">
                              “{activeReceipt.selfMessage}”
                            </p>
                            {printedLines >= 5 && (
                              <p className="font-diary text-[11px] text-[#3a4a5e] leading-relaxed">
                                {activeReceipt.footerHope}
                              </p>
                            )}
                          </motion.div>
                        )}

                        {/* Real Ink Stamp */}
                        {printedLines >= 6 && (
                          <motion.div
                            initial={{ opacity: 0, scale: 1.4, rotate: -14 }}
                            animate={{ opacity: 1, scale: 1, rotate: -6 }}
                            transition={{ type: 'spring', stiffness: 260, damping: 16 }}
                            className="flex justify-center"
                          >
                            <span className="inline-block border-2 border-[#1b6bb8] text-[#1b6bb8] px-3 py-0.5 rounded text-[10px] tracking-[0.2em]">
                              {activeReceipt.stampText}
                            </span>
                          </motion.div>
                        )}

                        {/* Dense Authentic POS Barcode & Actions */}
                        {printedLines >= 7 && (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="pt-1.5 space-y-2.5 text-center"
                          >
                            <div className="text-[10px] text-[#56677c]">
                              ** MAKASIH SUDAH BELANJA HARAPAN HARI INI **
                            </div>
                            <div className="flex flex-col items-center gap-0.5">
                              <div className="flex items-stretch h-9 gap-[1.5px]">
                                {[2, 1, 3, 1, 1, 2, 4, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2, 1, 4, 1, 2, 2, 1, 3, 1, 2].map(
                                  (w, idx) => (
                                    <span
                                      key={idx}
                                      style={{ width: `${w * 1.7}px` }}
                                      className="bg-[#1c2836] inline-block"
                                    />
                                  )
                                )}
                              </div>
                              <span className="text-[9px] tracking-[0.28em] text-[#475b73]">
                                {activeReceipt.serial}
                              </span>
                            </div>

                            <div className="flex flex-wrap gap-2 pt-2 border-t border-dashed border-[#8a99ad]">
                              <button
                                type="button"
                                onClick={tearAndSaveToWallet}
                                className="flex-1 min-w-[130px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#1b6bb8] text-white font-diary text-xs hover:bg-[#15599b] transition-colors cursor-pointer"
                              >
                                <Scissors className="w-3.5 h-3.5" />
                                <span>Sobek &amp; Simpan</span>
                              </button>
                              <button
                                type="button"
                                onClick={launchReceiptAsWish}
                                className="flex-1 min-w-[130px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#e2f2ff] text-[#0c2d54] font-diary text-xs hover:bg-[#cde8fe] transition-colors cursor-pointer"
                              >
                                <Send className="w-3.5 h-3.5" />
                                <span>Lipat Jadi Pesawat</span>
                              </button>
                            </div>
                          </motion.div>
                        )}

                        {/* Bottom Jagged Thermal Paper Edge */}
                        <div
                          aria-hidden="true"
                          className="h-3 -mx-5 -mb-5 mt-2 bg-[linear-gradient(135deg,#fdfcf7_50%,transparent_50%),linear-gradient(225deg,#fdfcf7_50%,transparent_50%)] bg-[length:10px_10px] bg-repeat-x"
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {savedWallet.length > 0 && (
                <div className="glass-inset rounded-2xl p-3.5 space-y-2">
                  <div className="flex items-center justify-between font-diary text-xs text-[#1b6bb8]">
                    <span>Dompet Struk Pinterest Kamu ({savedWallet.length} tersimpan)</span>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {savedWallet.slice(0, 4).map((saved) => (
                      <button
                        key={saved.id}
                        type="button"
                        onClick={() => {
                          setFoldedToSky(false);
                          setPrinting(false);
                          setPrintedLines(7);
                          setActiveReceipt(saved);
                        }}
                        className="text-left rounded-xl border border-white/80 bg-white/65 px-3 py-2 hover:border-[#1b6bb8]/55 transition-colors cursor-pointer"
                      >
                        <div className="font-mono text-[10px] text-[#1b6bb8]">
                          {saved.serial} · {saved.stampText}
                        </div>
                        <p className="font-diary text-xs text-[#0c2d54] truncate mt-0.5">
                          {saved.items.map((i) => i.name).join(', ')}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
