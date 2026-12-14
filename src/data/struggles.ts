export interface StruggleItem {
  id: string;
  title: string;
  shortLabel: string;
  subtitle: string;
  curhatMessage: string;
  reassurance: string;
  groundingAction: string;
}

export const STRUGGLES: StruggleItem[] = [
  {
    id: 'panic-attack',
    title: 'Panic Attack',
    shortLabel: 'Panic Attack',
    subtitle: 'Serangan panik tiba-tiba yang bikin dada sesak',
    curhatMessage:
      'Aku tahu banget rasanya waktu jantung mendadak deg-degan kenceng tanpa permisi, tangan dingin, dan rasanya dunia kayak menyempit dalam hitungan detik. Di momen itu emang nakutin banget, tapi dengerin aku ya: badanmu cuma lagi berusaha jagain kamu, bukan nyakitin kamu.',
    reassurance:
      'Gelombang panik selalu punya puncak dan pasti surut lagi kayak ombak laut ini. Emang nggak gampang, tapi aku di sini nemenin kamu napas pelan sampai badainya lewat.',
    groundingAction:
      'Coba tempelin telapak kakimu ke lantai sekarang. Tarik napas 4 detik, tahan 4 detik, terus hembusin pelan lewat mulut 6 detik. Kamu aman sekarang.',
  },
  {
    id: 'anxiety',
    title: 'Anxiety',
    shortLabel: 'Anxiety',
    subtitle: 'Cemas berlebih soal hal yang belum tentu kejadian',
    curhatMessage:
      'Capek banget kan rasanya kalau kepalamu terus-terusan siaga ngadepin bahaya yang bahkan belum kejadian? Kayak alarm di kepala nggak pernah bisa dimatiin, padahal kamu cuma pengen istirahat tenang sebentar aja.',
    reassurance:
      'Kamu nggak lemah kok cuma karena sering cemas. Aku yakin kamu bisa lalui ini pelan-pelan, satu jam dulu, nggak usah langsung beresin masa depan hari ini.',
    groundingAction:
      'Sebutin pelan di hati 3 benda warna biru di sekitarmu, 2 suara yang kamu denger sekarang, dan 1 hal lembut yang bisa kamu sentuh. Balik ke detik ini dulu ya.',
  },
  {
    id: 'depresi',
    title: 'Depresi',
    shortLabel: 'Depresi',
    subtitle: 'Rasa hampa dan berat yang bikin bangun pagi terasa susah',
    curhatMessage:
      'Ada hari-hari di mana sekadar mandi, makan, atau bales chat aja butuh tenaga kayak naik gunung. Orang lain mungkin nggak lihat seberapa keras kamu berjuang cuma buat bertahan sampai malam ini, tapi aku lihat dan aku bangga banget sama kamu.',
    reassurance:
      'Kamu nggak sendirian lagi di ruang gelap itu. Nggak apa-apa banget kalau hari ini kamu cuma sanggup bertahan dan bernapas; besok nggak harus langsung sempurna kok.',
    groundingAction:
      'Ambil segelas air putih hangat atau dingin, minum pelan-pelan. Kalau cuma itu yang sanggup kamu lakuin hari ini, itu udah lebih dari cukup.',
  },
  {
    id: 'overthinking',
    title: 'Overthinking',
    shortLabel: 'Overthinking',
    subtitle: 'Muterin banyak skenario terus sampai kepala penuh sesak',
    curhatMessage:
      'Jam dua pagi tapi otakmu masih muter ulang obrolan tiga tahun lalu atau nyusun sepuluh skenario paling serem? Aku ngerti banget rasanya kepala penuh suara yang nggak mau diem itu capek banget.',
    reassurance:
      'Nggak semua pikiran yang lewat di kepalamu itu kenyataan atau ramalan masa depan. Emang susah buat berhenti mikir, tapi pelan-pelan kita taruh beban pikiranmu ke ombak malam ini ya.',
    groundingAction:
      'Tulis satu kalimat aja yang paling bikin kepalamu ribut di permainan Perahu Kertas di bawah, terus biarin laut yang jagain sementara kamu istirahat.',
  },
  {
    id: 'burnout',
    title: 'Burnout',
    shortLabel: 'Burnout',
    subtitle: 'Kelelahan mental dan fisik akibat tekanan kerja atau kuliah',
    curhatMessage:
      'Kamu udah lari jauh banget tanpa sempat istirahat. Kuliah, kerjaan, tuntutan ekonomi, dan target yang nggak ada habisnya bikin tenagamu habis sampai rasa semangatmu ikut mati rasa.',
    reassurance:
      'Istirahat itu bukan tanda kamu malas atau kalah, tapi hak badan sama hatimu buat ngisi ulang tenaga. Aku yakin kamu bisa pelan-pelan bangkit lagi abis ngasih izin ke dirimu buat berhenti sebentar.',
    groundingAction:
      'Turunin bahumu dari telinga, lemesin rahangmu, terus pejemin mata 30 detik aja. Nggak ada tugas yang lebih berharga daripada ketenanganmu.',
  },
  {
    id: 'insecure',
    title: 'Insecure',
    shortLabel: 'Insecure',
    subtitle: 'Rasa nggak percaya diri pas bandingin hidup sama orang lain',
    curhatMessage:
      'Kadang scroll media sosial lima menit aja udah bikin kita ngerasa ketinggalan jauh, kurang pintar, kurang menarik, atau nggak cukup baik. Padahal kita cuma lagi bandingin proses capek kita sama panggung terbaik orang lain.',
    reassurance:
      'Kamu nggak harus jadi versi orang lain buat pantas disayang. Garis waktumu memang beda-beda, dan aku di sini buat ngingetin kalau hadirmu aja udah berharga.',
    groundingAction:
      'Coba inget satu hal kecil yang berhasil kamu lewatin minggu ini, sekecil apa pun itu. Kasih dirimu pujian yang biasanya cuma kamu kasih ke temenmu.',
  },
  {
    id: 'body-dysmorphia',
    title: 'Body Dysmorphia',
    shortLabel: 'Body Dysmorphia',
    subtitle: 'Terus-terusan nyari kekurangan fisik pas ngaca',
    curhatMessage:
      'Berat banget rasanya tiap kali ngaca, mata langsung nyari bagian yang dianggap kurang, terus suara di kepala ngehakimin badan sendiri tanpa ampun. Standar cantik di luar sana memang sering kejam, tapi badanmu nggak pernah jadi musuhmu.',
    reassurance:
      'Badanmu ini yang udah nemenin kamu bertahan ngelewatin banyak hari susah, meluk orang tersayang, dan bernapas sampai detik ini. Pelan-pelan kita belajar lebih lembut pas ngaca ya.',
    groundingAction:
      'Taruh kedua tanganmu di dadamu atau peluk bahumu sendiri sebentar. Bilang makasih ke badanmu karena udah kerja keras jagain kamu tetap di sini.',
  },
  {
    id: 'impostor-syndrome',
    title: 'Impostor Syndrome',
    shortLabel: 'Impostor Syndrome',
    subtitle: 'Ngerasa nggak pantas sama pencapaian sendiri',
    curhatMessage:
      'Tiap kali dipuji atau berhasil nyelesaiin sesuatu, suara kecil di kepalamu langsung nyeletuk, "Ah, ini cuma hoki. Bentar lagi orang-orang sadar aku nggak sehebat itu." Rasanya sukses pun nggak pernah beneran tenang.',
    reassurance:
      'Hoki nggak bakal bisa nemenin kamu sejauh ini berkali-kali, itu hasil begadang, usaha, dan air matamu sendiri. Kamu pantas banget berdiri di titikmu sekarang.',
    groundingAction:
      'Inget satu hal berat yang dulu kamu kira nggak bakal sanggup kamu lewatin, tapi nyatanya hari ini udah berhasil kamu lewatin.',
  },
  {
    id: 'people-pleaser',
    title: 'People Pleaser',
    shortLabel: 'People Pleaser',
    subtitle: 'Susah bilang nggak demi bikin semua orang senang',
    curhatMessage:
      'Kamu selalu siap jadi sandaran semua orang, bilang "nggak apa-apa" padahal hatimu lagi remuk, dan takut banget ngecewain siapa pun, sampai akhirnya kamu sendiri yang kehabisan ruang dan capek sendiri.',
    reassurance:
      'Nolak permintaan orang lain bukan berarti kamu jahat kok. Kamu juga berhak dapet perhatian sebesar yang selalu kamu kasih ke orang lain, ya.',
    groundingAction:
      'Coba latihan satu kalimat simpel hari ini: "Maaf ya, aku lagi butuh waktu buat istirahat dulu." Yang tulus sayang sama kamu pasti ngerti.',
  },
  {
    id: 'mood-swing',
    title: 'Mood Swing',
    shortLabel: 'Mood Swing',
    subtitle: 'Suasana hati yang tiba-tiba berubah cepet banget',
    curhatMessage:
      'Pagi masih bisa ketawa bareng temen, eh sorenya tiba-tiba pengen nangis atau ngerasa kosong tanpa sebab yang jelas. Kadang kita sendiri bingung dan ngerasa bersalah karena perasaan yang berubah-ubah kayak cuaca laut.',
    reassurance:
      'Perasaanmu wajar banget kok walau berubah cepet. Kayak pasang surut laut, emosi yang datang deras nggak bikin kamu aneh, kamu cuma lagi banyak nampung rasa.',
    groundingAction:
      'Nggak usah dilawan atau disalahin mood-mu sekarang. Anggap aja kayak awan lewat: diemin sebentar sambil minum atau rebahan.',
  },
  {
    id: 'trauma',
    title: 'Trauma Masa Lalu',
    shortLabel: 'Trauma',
    subtitle: 'Luka lama yang kadang masih kerasa kayak baru kemarin',
    curhatMessage:
      'Ada kejadian di masa lalu yang walau udah lewat bertahun-tahun, kadang satu bau, satu nada suara, atau satu kalimat aja bisa bikin badan kita balik lagi ke rasa sakit yang sama. Luka yang nggak kelihatan itu nyata banget beratnya.',
    reassurance:
      'Kamu bukan kejadian buruk yang pernah menimpa kamu. Sekarang kamu udah di tempat yang aman. Pelan-pelan aja nyembuhinnya ya, nggak ada yang ngeburu-buru.',
    groundingAction:
      'Lihat sekeliling kamarmu sekarang dan bilang pelan ke diri sendiri: "Itu dulu, sekarang aku aman di sini. Nggak ada yang nyakitin aku lagi detik ini."',
  },
];
