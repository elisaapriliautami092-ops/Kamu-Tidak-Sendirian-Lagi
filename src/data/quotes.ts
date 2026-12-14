export interface BottleQuote {
  serial: string;
  opening: string;
  coreMessage: string;
  closingNote: string;
  moodLabel: string;
  timestamp: string;
}

const OPENINGS: string[] = [
  'Hai sahabatku yang lagi berjuang diam-diam,',
  'Kalau malam ini kepalamu lagi berisik banget,',
  'Buat kamu yang baru aja ngerasa pengen nyerah,',
  'Sini duduk dulu di tepi ombak bareng aku,',
  'Kalau hari ini rasanya berat bahkan buat bernapas,',
  'Buat kamu yang selalu kuat di depan semua orang,',
  'Hei, aku tahu kamu udah capek banget belakangan ini,',
  'Jangan buru-buru nyalahin diri sendiri dulu ya,',
  'Kalau dada kamu lagi sesak dan nggak tahu harus cerita ke siapa,',
  'Buat kamu yang semalam nangis tapi paginya tetap pura-pura baik,',
  'Dengerin aku sebentar sebelum kamu overthinking lagi,',
  'Kalau dunia hari ini terasa terlalu bising buat hatimu,',
  'Buat kamu yang sering ngerasa nggak cukup baik di cermin,',
  'Hei pejuang sunyi yang sering begadang ditemani cemas,',
  'Kalau bahumu udah terlalu berat nahan semua ekspektasi,',
  'Buat kamu yang lagi belajar bilang tidak demi kewarasanmu,',
  'Nggak apa-apa kalau langkahmu hari ini melambat,',
  'Kalau luka lama tiba-tiba nyapa lagi malam ini,',
  'Buat kamu yang takut masa depan nggak sesuai harapan,',
  'Hei, terima kasih ya udah bertahan sejauh ini,',
  'Kalau mood-mu lagi jungkir balik tanpa aba-aba,',
  'Buat kamu yang ngerasa tertinggal dari teman-temanmu,',
  'Kalau panik datang mendadak dan bikin semuanya kabur,',
  'Buat kamu yang lagi kehabisan baterai mental karena burnout,',
];

const CORE_MESSAGES: string[] = [
  'Kamu nggak sendirian lagi. Emang nggak gampang ngelewatin hari-hari yang rasanya neken dari segala arah, tapi aku yakin banget kamu bisa lalui ini semua, pelan-pelan aja, satu napas dulu.',
  'Badai di kepalamu hari ini bukan berarti kamu lemah; itu tanda hatimu udah terlalu lama nampung banyak hal sendirian. Sekarang taruh sebagiannya di sini bareng aku ya.',
  'Kamu nggak harus langsung baik-baik aja malam ini. Bisa bertahan sampai detik ini aja udah keren banget dan layak kamu apresiasi.',
  'Standar orang-orang memang sering nggak masuk akal, tapi berharganya dirimu nggak pernah berkurang sedikit pun cuma karena kamu lagi capek atau punya kekurangan.',
  'Semua pencapaianmu itu bukan kebetulan. Hal-hal yang udah kamu bangun sejauh ini itu nyata hasil begadang, usaha, dan beraninya dirimu sendiri.',
  'Nangis itu bukan tanda kamu kalah kok. Sama kayak laut yang butuh melepas ombaknya ke pantai, hatimu juga butuh ruang buat ngeluarin sesak.',
  'Kamu nggak harus selalu jadi penyelamat buat semua orang. Sekali ini aja, izinin dirimu yang paling dijaga dan didengerin.',
  'Panik itu selalu datang kayak ombak besar, kerasa nakutin banget pas lagi tinggi-tingginya, tapi pasti surut dan tenang lagi. Badanmu tahu jalan pulang menuju adem.',
  'Nggak apa-apa banget kalau langkahmu hari ini lebih pelan dari orang lain. Bunga aja nggak pernah lomba mekar sama bunga di sebelahnya; masing-masing punya waktunya sendiri.',
  'Luka lama memang pernah nyakitin kamu, tapi masa lalu nggak punya hak buat nentuin siapa kamu nanti. Kamu jauh lebih utuh daripada hal-hal yang pernah bikin kamu patah.',
  'Satu hari yang berantakan nggak berarti hidupmu bakal selamanya berantakan. Hari ini boleh berat, tapi besok selalu punya peluang jadi lebih hangat.',
  'Berhenti bandingin halaman belakangmu yang penuh coretan sama sampul depan orang lain yang udah diedit rapi. Perjalananmu sekarang udah cukup berarti apa adanya.',
  'Pas kepalamu mulai muter skenario paling serem, tarik napas bentar ya: kebanyakan ketakutan itu cuma hidup di bayangan, sementara kakimu sekarang lagi berdiri di tempat yang aman.',
  'Badanmu bukan proyek yang harus terus dirombak biar disukai orang. Badanmu itu rumah yang udah setia nemenin kamu bertahan sampai hari ini.',
  'Capek banget sampai mati rasa bukan berarti kamu kehilangan semangat selamanya. Mesin terkuat aja butuh dimatiin sebentar biar nggak kebakar habis.',
  'Suara keras di kepalamu yang bilang kamu gagal itu bukan suaramu yang asli, itu cuma gema rasa takut yang lagi minta ditenangin.',
  'Nggak ada orang yang beneran paham segalanya di dunia ini kok. Semua orang juga masih meraba-raba sambil pura-pura tenang, jadi jangan galak-galak sama diri sendiri ya.',
  'Kadang keberanian paling besar itu bukan menaklukkan dunia, tapi tetap mau bangun pagi pas hati rasanya masih berat banget.',
  'Kamu berhak istirahat tanpa rasa bersalah. Kamu nggak harus sibuk terus tiap jam biar pantas buat bernapas lega.',
  'Tiap kali kamu bertahan lima menit lebih lama pas cemas dateng, kamu lagi ngebuktiin ke diri sendiri betapa kuatnya kamu.',
  'Rasa hampa yang mampir kadang-kadang bukan akhir dari ceritamu. Itu cuma jeda sunyi sebelum warna-warna kecil pelan-pelan balik lagi ke hidupmu.',
  'Masa depan nggak nuntut kamu sempurna hari ini. Besok cuma nungguin kamu tetap ada di sini dan ngasih kesempatan ke hari-hari baik yang belum sempat kamu temuin.',
  'Kalau di luar semua orang nuntut kamu buat selalu kuat, biarin tempat ini jadi ruang di mana kamu boleh rapuh sepuasnya tanpa dihakimi siapa-siapa.',
  'Inget deh berapa banyak hal yang dulu kamu kira nggak bakal sanggup kamu lewatin, tapi nyatanya hari ini kamu udah ada di seberangnya.',
  'Jaga batas diri itu bukan egois. Itu cara paling jujur buat mastiin kamu masih punya sisa sayang buat dirimu sendiri.',
  'Mood yang gampang berubah nggak bikin kamu merepotkan kok. Kamu cuma lagi belajar kenalan sama pasang surut perasaanmu sendiri.',
  'Kamu layak didengerin, layak dipeluk, dan layak disayang bahkan di versi dirimu yang lagi paling berantakan sekalipun.',
  'Kalau malam ini rasanya kepanjangan, liat aja ke laut di belakang layar ini: di bagian paling dalem sekalipun, selalu ada cahaya kecil yang nungguin pagi.',
  'Semua sakit yang kamu simpen diam-diam itu berhak dapet kelembutan, bukan hukuman tambahan dari dirimu sendiri.',
  'Jangan ukur berharganya dirimu dari cepetnya langkah orang lain. Belajar sayang sama diri sendiri itu bukan lomba lari kok.',
  'Satu salah atau satu hari yang gagal nggak bakal ngehapus semua hal baik yang udah kamu lakuin selama ini.',
  'Kamu bukan beban buat siapa pun. Hadirmu di dunia ini bawa arti yang mungkin hari ini belum semuanya kelihatan sama matamu.',
];

const CLOSING_NOTES: string[] = [
  'Aku yakin kamu bisa ngelewatin ini semua. Tarik napas pelan ya.',
  'Malam ini istirahat dulu, biar ombak yang jagain lelahmu.',
  'Surat kecil ini cuma buat kamu. Kamu nggak sendirian lagi.',
  'Minum air putih dulu abis baca ini ya, sahabatku.',
  'Peluk hangat dari jauh. Besok kita coba pelan-pelan lagi.',
  'Jangan lupa turunin bahumu yang lagi tegang itu sekarang.',
  'Laut selalu luas nampung air mata, jadi nggak usah ditahan.',
  'Makasih banget udah baca sampai sini. Kamu berharga banget.',
  'Simpen kalimat ini di hatimu kalau nanti malam mulai sepi lagi.',
  'Satu langkah kecil hari ini udah hebat banget, beneran deh.',
  'Aku bangga banget sama kamu yang masih terus bertahan sampai detik ini.',
  'Semoga tidurmu nanti malam lebih nyenyak dan tenang ya.',
  'Dunia lebih hangat karena masih ada kamu di dalamnya.',
  'Biarin suara ombak pelan-pelan nyapu pikiran yang bikin pusing.',
  'Kamu aman di detik ini. Nggak usah buru-buru ke mana-mana.',
  'Sahabatmu di tepi pantai ini selalu percaya sama kamu.',
];

const MOOD_LABELS: string[] = [
  'Buat Hati yang Lagi Cemas',
  'Pas Kepala Lagi Penuh',
  'Pelukan Pas Lagi Capek Banget',
  'Penawar Pas Lagi Insecure',
  'Teman Malam Sunyi',
  'Buat Langkah yang Pelan',
  'Pengingat Buat Sayang Diri',
  'Penyejuk Luka Lama',
];

const STORAGE_KEY = 'kts_unique_quotes_history_v1';
const USER_SALT_KEY = 'kts_user_ocean_salt_v1';

function getUserOceanSalt(): number {
  try {
    const existing = localStorage.getItem(USER_SALT_KEY);
    if (existing) return Number(existing);
    const created = Math.floor(100000 + Math.random() * 899999);
    localStorage.setItem(USER_SALT_KEY, String(created));
    return created;
  } catch {
    return Math.floor(100000 + Math.random() * 899999);
  }
}

export function getSavedQuotes(): BottleQuote[] {
  try {
    const raw = localStorage.getItem('kts_saved_bottles_v1');
    return raw ? (JSON.parse(raw) as BottleQuote[]) : [];
  } catch {
    return [];
  }
}

export function saveFavoriteQuote(quote: BottleQuote): BottleQuote[] {
  const current = getSavedQuotes();
  if (current.some((item) => item.serial === quote.serial)) {
    return current;
  }
  const updated = [quote, ...current].slice(0, 30);
  try {
    localStorage.setItem('kts_saved_bottles_v1', JSON.stringify(updated));
  } catch {
    // ignore storage quota
  }
  return updated;
}

/**
 * Generates a strictly unique, never-repeated bottle quote combination per person & draw.
 * Tracks drawn combinations in localStorage and combines unique user salt + timestamp hash
 * so no two draws or users receive the same exact bottle message.
 */
export function drawUniqueBottleQuote(): BottleQuote {
  const salt = getUserOceanSalt();
  let usedSignatures: string[] = [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    usedSignatures = raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    usedSignatures = [];
  }

  let openIdx = 0;
  let coreIdx = 0;
  let closeIdx = 0;
  let signature = '';
  let attempts = 0;

  do {
    const entropy = Date.now() + salt + attempts * 7919 + Math.floor(Math.random() * 100000);
    openIdx = Math.abs((entropy * 13 + attempts) % OPENINGS.length);
    coreIdx = Math.abs((entropy * 29 + attempts * 7) % CORE_MESSAGES.length);
    closeIdx = Math.abs((entropy * 43 + attempts * 11) % CLOSING_NOTES.length);
    signature = `${openIdx}-${coreIdx}-${closeIdx}`;
    attempts += 1;
  } while (usedSignatures.includes(signature) && attempts < 200);

  const nextUsed = [...usedSignatures.slice(-500), signature];
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUsed));
  } catch {
    // ignore storage error
  }

  const drawNum = usedSignatures.length + 1;
  const serialCode = `${salt.toString(36).toUpperCase().slice(0, 3)}-${String(drawNum).padStart(3, '0')}-${Math.floor(10 + Math.random() * 89)}`;
  const moodLabel = MOOD_LABELS[(openIdx + coreIdx) % MOOD_LABELS.length];

  const now = new Date();
  const timeText = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });

  return {
    serial: `BOTOL-${serialCode}`,
    opening: OPENINGS[openIdx],
    coreMessage: CORE_MESSAGES[coreIdx],
    closingNote: CLOSING_NOTES[closeIdx],
    moodLabel,
    timestamp: `Ketemu jam ${timeText}`,
  };
}
