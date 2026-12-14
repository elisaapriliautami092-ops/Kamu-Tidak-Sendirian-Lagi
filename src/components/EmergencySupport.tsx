import { motion } from 'motion/react';
import { PhoneCall, ShieldAlert, HeartHandshake } from 'lucide-react';

export function EmergencySupport() {
  return (
    <section id="darurat" className="py-5 md:py-7">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="glass-panel rounded-3xl border-rose-300/60 p-4 sm:p-5 md:p-7">
          <div className="grid gap-6 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 min-w-0 space-y-2.5">
              <div className="inline-flex items-center gap-2 font-diary text-xs sm:text-sm text-rose-700 font-light">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>Kalau hari ini rasanya bener-bener udah mentok nggak kuat</span>
              </div>
              <h2 className="font-hand text-3xl sm:text-4xl font-normal text-[#0c2d54] leading-tight">
                Tolong jangan tanggung sendirian ya, pencet nomor bantuan ini sekarang
              </h2>
              <p className="font-diary text-sm sm:text-base text-[#163f6b] font-light leading-relaxed">
                Kalau dada sesak nggak berhenti atau pikiran buat nyakitin diri mulai mampir, tolong banget hubungin orang yang kamu percaya atau langsung pencet nomor darurat resmi di sebelah. Kamu berharga banget buat tetap ada di sini sama kita.
              </p>
            </div>

            <div className="lg:col-span-5 min-w-0 space-y-2.5">
              <motion.a
                href="tel:119"
                whileHover={{ x: 4 }}
                transition={{ duration: 0.18 }}
                className="glass-inset flex items-center justify-between gap-3 sm:gap-4 rounded-2xl border-rose-300/60 px-3.5 sm:px-4 py-3 hover:bg-white/85 transition-colors"
              >
                <div className="space-y-0.5 min-w-0">
                  <div className="font-diary text-sm sm:text-base text-[#0c2d54] font-normal">
                    Teman Bicara SEJIWA (Kemenkes RI)
                  </div>
                  <div className="font-diary text-xs text-[#285887] font-light">
                    Tekan 119 terus pilih ekstensi 8
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-500 text-white text-xs font-mono whitespace-nowrap shrink-0">
                  <PhoneCall className="w-3.5 h-3.5" />
                  119
                </span>
              </motion.a>

              <motion.a
                href="tel:112"
                whileHover={{ x: 4 }}
                transition={{ duration: 0.18 }}
                className="glass-inset flex items-center justify-between gap-3 sm:gap-4 rounded-2xl px-3.5 sm:px-4 py-3 hover:bg-white/85 transition-colors"
              >
                <div className="space-y-0.5 min-w-0">
                  <div className="font-diary text-sm sm:text-base text-[#0c2d54] font-normal">
                    Nomor Darurat Nasional Indonesia
                  </div>
                  <div className="font-diary text-xs text-[#285887] font-light">
                    Bantuan cepat 24 jam bebas pulsa
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1b6bb8] text-white text-xs font-mono whitespace-nowrap shrink-0">
                  <PhoneCall className="w-3.5 h-3.5" />
                  112
                </span>
              </motion.a>

              <motion.a
                href="tel:1500567"
                whileHover={{ x: 4 }}
                transition={{ duration: 0.18 }}
                className="glass-inset flex items-center justify-between gap-3 sm:gap-4 rounded-2xl px-3.5 sm:px-4 py-3 hover:bg-white/85 transition-colors"
              >
                <div className="space-y-0.5 min-w-0">
                  <div className="font-diary text-sm sm:text-base text-[#0c2d54] font-normal">
                    Halo Kemenkes &amp; Psikolog Puskesmas
                  </div>
                  <div className="font-diary text-xs text-[#285887] font-light">
                    Info rujukan psikolog &amp; layanan BPJS
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#285887] text-white text-xs font-mono whitespace-nowrap shrink-0">
                  <HeartHandshake className="w-3.5 h-3.5" />
                  1500567
                </span>
              </motion.a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
