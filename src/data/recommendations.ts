export interface BookItem {
  number: number;
  title: string;
  author: string;
  reason: string;
  vibe: string;
}

export type SongCategory = 'BTS / K-Pop Healing' | 'Indonesia Healing' | 'Barat / Dunia Healing';

export interface SongItem {
  id: string;
  title: string;
  artist: string;
  category: SongCategory;
  reason: string;
}

export const BOOKS: BookItem[] = [
  {
    number: 1,
    title: 'The Comfort Book',
    author: 'Matt Haig',
    vibe: 'Pelukan Saat Panik & Depresi',
    reason: 'Isinya pendek-pendek dan hangat kayak obrolan sahabat jam dua malam, cocok banget pas otak lagi nggak sanggup baca kalimat panjang karena cemas.',
  },
  {
    number: 42,
    title: 'Laut Bercerita',
    author: 'Leila S. Chudori',
    vibe: 'Empati & Duka yang Valid',
    reason: 'Mengingatkan bahwa setiap rasa kehilangan dan suara yang pernah dibungkam tetap layak dikenang dan ditemani ombak.',
  },
  {
    number: 108,
    title: 'Filosofi Teras',
    author: 'Henry Manampiring',
    vibe: 'Obat Overthinking & Anxiety',
    reason: 'Ngajarin cara membedakan hal yang bisa kita kendalikan dan hal yang harus dilepas dengan bahasa Indonesia yang ringan dan nyambung banget.',
  },
  {
    number: 215,
    title: 'Reasons to Stay Alive',
    author: 'Matt Haig',
    vibe: 'Teman Saat Titik Terendah',
    reason: 'Ditulis langsung dari pengalaman menghadapi panic attack dan depresi berat, bikin kamu sadar bahwa orang lain juga pernah ngerasain persis rasa sesak itu dan selamat.',
  },
  {
    number: 304,
    title: 'I Want to Die but I Want to Eat Tteokbokki',
    author: 'Baek Sehee',
    vibe: 'Depresi Ringan & Mood Swing',
    reason: 'Rekaman jujur sesi curhat ke psikiater soal insecure dan hampa yang sering kita sembunyiin. Rasanya kayak punya cermin yang bilang: kamu nggak aneh kok.',
  },
  {
    number: 389,
    title: 'Self-Compassion',
    author: 'Kristin Neff',
    vibe: 'Insecure & Body Dysmorphia',
    reason: 'Membantumu berhenti memukul diri sendiri setiap kali gagal atau lihat cermin, dan mulai memperlakukan diri selembut kamu memperlakukan sahabat.',
  },
  {
    number: 440,
    title: 'The Midnight Library',
    author: 'Matt Haig',
    vibe: 'Penyesalan & Pencarian Makna',
    reason: 'Mengajak kamu berdamai dengan pilihan hidup yang lalu dan melihat bahwa hidup yang kamu jalani sekarang tetap punya sejuta kemungkinan indah.',
  },
  {
    number: 479,
    title: 'The Prophet',
    author: 'Kahlil Gibran',
    vibe: 'Refleksi Jiwa & Kesunyian',
    reason: 'Puisi-puisinya lembut banget membahas luka, sukacita, dan waktu, seolah-olah setiap babnya memeluk kesepian kita dengan tenang.',
  },
  {
    number: 480,
    title: 'Walden',
    author: 'Henry David Thoreau',
    vibe: 'Penawar Burnout & Kebisingan',
    reason: 'Ngajak kita mundur sebentar dari kejaran dunia modern yang melelahkan dan belajar bernapas lagi bersama alam yang sunyi.',
  },
  {
    number: 481,
    title: 'Tao Te Ching',
    author: 'Lao Tzu',
    vibe: 'Mengalir Tanpa Memaksa',
    reason: 'Mengajarkan seni mengalir seperti air, nggak memaksakan semua hal harus selesai sekarang, cocok banget buat pikiran yang kelelahan mengontrol segalanya.',
  },
  {
    number: 482,
    title: 'The Road Less Traveled',
    author: 'M. Scott Peck',
    vibe: 'Pertumbuhan & Penyembuhan Batin',
    reason: 'Jujur mengakui bahwa hidup memang tidak selalu mudah, tapi lewat kejujuran menghadapi rasa sakit itulah kita pelan-pelan tumbuh kuat.',
  },
  {
    number: 483,
    title: 'Big Magic',
    author: 'Elizabeth Gilbert',
    vibe: 'Melepas Takut & Impostor Syndrome',
    reason: 'Menghapus ketakutan akan perfeksionisme dan ngasih izin buat kamu berkarya atau melangkah meski masih merasa belum cukup hebat.',
  },
  {
    number: 484,
    title: 'Quiet: The Power of Introverts',
    author: 'Susan Cain',
    vibe: 'Untuk Jiwa Pendiam & Insecure',
    reason: 'Ngasih validasi penuh kalau kamu nggak harus selalu ramai atau ekstrovert untuk jadi berharga, keheninganmu itu kekuatan.',
  },
  {
    number: 485,
    title: 'Stoner',
    author: 'John Williams',
    vibe: 'Kehidupan Tenang & Penerimaan',
    reason: 'Kisah tentang hidup yang sederhana dan tidak selalu gemerlap, tapi tetap penuh martabat dan ketenangan dalam setiap lembarnya.',
  },
  {
    number: 486,
    title: 'A Little Life',
    author: 'Hanya Yanagihara',
    vibe: 'Trauma & Persahabatan Mendalam',
    reason: 'Membahas luka trauma masa lalu dengan sangat jujur sekaligus menunjukkan betapa berartinya kehadiran sahabat yang tetap tinggal saat kita rapuh.',
  },
  {
    number: 487,
    title: 'The Remains of the Day',
    author: 'Kazuo Ishiguro',
    vibe: 'Belajar Tidak Menahan Perasaan',
    reason: 'Pengingat lembut untuk tidak mengubur perasaan kita sendiri demi menyenangkan tuntutan orang lain atau pekerjaan terus-menerus.',
  },
  {
    number: 488,
    title: 'The Year of Magical Thinking',
    author: 'Joan Didion',
    vibe: 'Menghadapi Kehilangan & Duka',
    reason: 'Menemani siapa pun yang sedang berduka dengan kejujuran mentah, membuat kita sadar bahwa kebingungan setelah kehilangan itu sangat manusiawi.',
  },
  {
    number: 489,
    title: 'Educated',
    author: 'Tara Westover',
    vibe: 'Bangkit dari Trauma Keluarga',
    reason: 'Membuktikan bahwa masa lalu yang keras dan menyakitkan tidak berhak mengunci masa depanmu, kamu selalu bisa menulis ulang jalan hidupmu.',
  },
  {
    number: 490,
    title: 'Becoming',
    author: 'Michelle Obama',
    vibe: 'Mengatasi Impostor Syndrome',
    reason: 'Cerita hangat tentang keraguan diri yang bahkan dialami tokoh besar sekalipun, bikin kita sadar proses bertumbuh itu selalu berlanjut.',
  },
  {
    number: 491,
    title: 'Sapiens',
    author: 'Yuval Noah Harari',
    vibe: 'Perspektif Luas Saat Overthinking',
    reason: 'Saat masalah terasa raksasa, melihat sejarah manusia dari sudut pandang luas membantu menenangkan panik dan memberi jarak bernapas.',
  },
  {
    number: 492,
    title: 'The Little Book of Hygge',
    author: 'Meik Wiking',
    vibe: 'Kenyamanan Kecil Anti-Burnout',
    reason: 'Mengingatkan bahwa kebahagiaan tidak harus mahal atau besar, secangkir teh hangat, selimut lembut, dan cahaya temaram pun cukup untuk menyembuhkan.',
  },
  {
    number: 493,
    title: 'The Art of Loving',
    author: 'Erich Fromm',
    vibe: 'Belajar Mencintai Diri & Sesama',
    reason: 'Membongkar mitos cinta yang penuh tuntutan dan mengajak kita memahami cinta sebagai rasa hormat, tanggung jawab, dan kelembutan termasuk ke diri sendiri.',
  },
  {
    number: 494,
    title: 'Letters to a Young Poet',
    author: 'Rainer Maria Rilke',
    vibe: 'Kesabaran Menjawab Keraguan',
    reason: 'Surat-surat indah yang berpesan agar kita sabar mencintai pertanyaan-pertanyaan sulit dalam hidup sampai suatu hari kita hidup di dalam jawabannya.',
  },
  {
    number: 495,
    title: 'The Design of Everyday Things',
    author: 'Don Norman',
    vibe: 'Berhenti Menyalahkan Diri Sendiri',
    reason: 'Mengajarkan bahwa ketika sesuatu terasa sulit dipakai atau bikin stres, sering kali sistemnya yang perlu dibenahi, bukan dirimu yang bodoh.',
  },
  {
    number: 496,
    title: 'The Happiness Project',
    author: 'Gretchen Rubin',
    vibe: 'Kebiasaan Mikro Pereda Mood Swing',
    reason: 'Menunjukkan perubahan kecil sehari-hari yang realistis buat merawat suasana hati tanpa harus menunggu hidup berubah total dulu.',
  },
  {
    number: 497,
    title: 'The War of Art',
    author: 'Steven Pressfield',
    vibe: 'Melawan Suara Keraguan Batin',
    reason: 'Mengenali "resistance" alias ketakutan yang suka menghambat kita melangkah, lalu menaklukkan rasa tidak pantas itu satu langkah kecil.',
  },
  {
    number: 498,
    title: 'The Examined Life',
    author: 'Stephen Grosz',
    vibe: 'Memahami Pola Emosi Tersembunyi',
    reason: 'Kisah-kisah terapi singkat yang membuat kita lebih memaafkan sisi rapuh diri sendiri dan memahami kenapa luka lama kadang muncul lagi.',
  },
  {
    number: 499,
    title: 'The Undying',
    author: 'Anne Boyer',
    vibe: 'Jujur Soal Badan yang Capek',
    reason: 'Jujur aja kalau badan lagi capek banget di tengah tuntutan buat kelihatan baik-baik aja, bacaan ini bikin rasanya agak plong.',
  },
  {
    number: 500,
    title: 'Kitab Rindu',
    author: 'Sapardi Djoko Damono',
    vibe: 'Kelembutan Kata Saat Hati Sepi',
    reason: 'Bait-bait sederhana berbahasa Indonesia yang mengalir seperti gerimis dan ombak, menenangkan hati yang rindu pulang ke kedamaian.',
  },
];

function buildSongReason(category: SongCategory, title: string, artist: string): string {
  const lower = title.toLowerCase();
  if (lower.includes('magic shop') || lower.includes('00:00') || lower.includes('epiphany') || lower.includes('love myself')) {
    return `Lagu ${artist} ini kayak pintu rahasia tempat kamu boleh meletakkan semua sesak dan belajar peluk dirimu sendiri lagi.`;
  }
  if (lower.includes('breathe') || lower.includes('holo') || lower.includes('my sea') || lower.includes('amygdala')) {
    return `Vokal ${artist} di "${title}" terasa seperti bahu hangat yang bilang: boleh banget kok bernapas sebentar dan nangis kalau lagi berat.`;
  }
  if (lower.includes('evaluasi') || lower.includes('secukupnya') || lower.includes('berharap') || lower.includes('bertaut')) {
    return `Liriknya membumi dan jujur banget soal capeknya hidup, bikin kamu sadar kalau perjuanganmu hari ini nggak sendirian.`;
  }
  if (lower.includes('fix you') || lower.includes('matilda') || lower.includes('everything i wanted') || lower.includes('easy on me')) {
    return `Melodinya menuntun detak jantung jadi lebih pelan sambil mengingatkan untuk tetap lembut pada dirimu sendiri melewati masa sulit.`;
  }
  if (category === 'BTS / K-Pop Healing') {
    return `Harmoni dan pesan tulus dari ${artist} di "${title}" cocok banget menemani malam saat kepala lagi penuh overthinking dan butuh pelukan hangat.`;
  }
  if (category === 'Indonesia Healing') {
    return `Lagu "${title}" dari ${artist} membawa keteduhan bahasa ibu yang langsung nyentuh hati, kayak curhat tenang sama sahabat dekat.`;
  }
  return `Alunan "${title}" oleh ${artist} membantu menenangkan gelombang emosi yang deras dan memberi ruang aman buat hatimu bernapas.`;
}

const BTS_KPOP_RAW: [string, string][] = [
  ['Magic Shop', 'BTS'],
  ['Spring Day', 'BTS'],
  ['Answer: Love Myself', 'BTS'],
  ['Epiphany', 'Jin'],
  ["00:00 (Zero O'Clock)", 'BTS'],
  ['Blue & Grey', 'BTS'],
  ['Life Goes On', 'BTS'],
  ['Permission to Dance', 'BTS'],
  ['Mikrokosmos', 'BTS'],
  ['Yet To Come', 'BTS'],
  ['Love Maze', 'BTS'],
  ['134340', 'BTS'],
  ['Rain', 'BTS'],
  ['Tomorrow', 'BTS'],
  ['Sea', 'BTS'],
  ['Euphoria', 'Jung Kook'],
  ['Still With You', 'Jung Kook'],
  ['The Astronaut', 'Jin'],
  ['Wild Flower', 'RM'],
  ['People Pt.2', 'Agust D'],
  ['Amygdala', 'Agust D'],
  ['Promise', 'Jimin'],
  ['Like Crazy', 'Jimin'],
  ['Love Me Again', 'V'],
  ['Slow Dancing', 'V'],
  ['Seven', 'Jung Kook'],
  ['Standing Next to You', 'Jung Kook'],
  ['Through The Night', 'IU'],
  ['Eight', 'IU ft. Suga'],
  ['Love Poem', 'IU'],
  ['Blueming', 'IU'],
  ['Lilac', 'IU'],
  ['Celebrity', 'IU'],
  ['My Sea', 'IU'],
  ['Breathe', 'Lee Hi'],
  ['Holo', 'Lee Hi'],
  ['Fine', 'Taeyeon'],
  ['To. X', 'Taeyeon'],
  ['Spark', 'Taeyeon'],
  ['11:11', 'Taeyeon'],
  ['Hug', 'SEVENTEEN'],
  ['Healing', 'SEVENTEEN'],
  ['Us, Again', 'SEVENTEEN'],
  ['World', 'SEVENTEEN'],
  ['Kidult', 'SEVENTEEN'],
  ['Cover Me', 'SEVENTEEN'],
  ['Cheers to Youth', 'SEVENTEEN'],
  ['Darl+ing', 'SEVENTEEN'],
  ['Left & Right', 'SEVENTEEN'],
  ['Home;Run', 'SEVENTEEN'],
  ['To You', 'SEVENTEEN'],
  ['Butterfly', 'BTS'],
  ['Whalien 52', 'BTS'],
  ['House of Cards', 'BTS'],
  ['Awake', 'Jin'],
  ['Moon', 'Jin'],
  ['Inner Child', 'V'],
  ['Stigma', 'V'],
  ['Singularity', 'V'],
  ['Winter Bear', 'V'],
  ['Snow Flower', 'V'],
  ['Yours', 'Jin'],
  ['Abyss', 'Jin'],
  ['My You', 'Jung Kook'],
  ['Stay Alive', 'Jung Kook'],
  ['Still Life', 'RM'],
  ['Forg_tful', 'RM'],
  ['Seoul', 'RM'],
  ['Lonely', 'RM'],
  ['Closer', 'RM'],
  ['Hectic', 'RM'],
  ['For Youth', 'BTS'],
  ['We Are Bulletproof: The Eternal', 'BTS'],
  ['Pied Piper', 'BTS'],
  ['Paradise', 'BTS'],
  ['So What', 'BTS'],
  ['Not Today', 'BTS'],
  ['Fire', 'BTS'],
  ['Dope', 'BTS'],
  ['I Need U', 'BTS'],
  ['Run', 'BTS'],
  ['Save Me', 'BTS'],
  ["I'm Fine", 'BTS'],
  ['Answer', 'BTS'],
  ['2! 3!', 'BTS'],
  ['Hold Me Tight', 'BTS'],
  ['Let Go', 'BTS'],
  ['Love', 'BTS'],
  ['You Never Walk Alone', 'BTS'],
];

const INDONESIA_RAW: [string, string][] = [
  ['Berharap Pada Timur', 'Sal Priadi'],
  ['Gala Bunga Matahari', 'Sal Priadi'],
  ['Amin Paling Serius', 'Sal Priadi'],
  ['Mesin Waktu', 'Budi Doremi'],
  ['Melukis Senja', 'Budi Doremi'],
  ['Doremi', 'Budi Doremi'],
  ['Rindu', 'Feby Putri'],
  ['Halu', 'Feby Putri'],
  ['Cahaya', 'Feby Putri'],
  ['Usik', 'Feby Putri'],
  ['Kita Ke Sana', 'Hindia'],
  ['Secukupnya', 'Hindia'],
  ['Rumah Ke Rumah', 'Hindia'],
  ['Evaluasi', 'Hindia'],
  ['Dehidrasi', 'Hindia'],
  ['Everything U Are', 'Hindia'],
  ['Satu Hari Lagi', 'Hindia'],
  ['Untuk Apa', 'Hindia'],
  ['Cincin', 'Hindia'],
  ['Kembali Pulang', 'Suara Kayu'],
  ['Pilu', 'Suara Kayu'],
  ['Kala', 'Suara Kayu'],
  ['Selalu Ada', 'Suara Kayu'],
  ['Semua Tentang Kita', 'Peterpan'],
  ['Tak Ada Yang Abadi', 'Peterpan'],
  ['Bintang Di Surga', 'Peterpan'],
  ['Mungkin Nanti', 'Peterpan'],
  ['Kupu-Kupu', 'Peterpan'],
  ['Menghapus Jejakmu', 'Peterpan'],
  ['Selalu Ada', 'Nadin Amizah'],
  ['Bertaut', 'Nadin Amizah'],
  ['Sorai', 'Nadin Amizah'],
  ['Rayuan Perempuan Gila', 'Nadin Amizah'],
  ['Mati-Matian', 'Nadin Amizah'],
  ['Amin', 'Nadin Amizah'],
  ['Taruh', 'Nadin Amizah'],
  ['Kala', 'Nadin Amizah'],
  ['Lagu Rindu', 'Nadin Amizah'],
];

const BARAT_DUNIA_RAW: [string, string][] = [
  ['Fix You', 'Coldplay'],
  ['The Scientist', 'Coldplay'],
  ['Yellow', 'Coldplay'],
  ['Sparks', 'Coldplay'],
  ['A Sky Full of Stars', 'Coldplay'],
  ['Everglow', 'Coldplay'],
  ['Let Somebody Go', 'Coldplay'],
  ['Higher Power', 'Coldplay'],
  ['My Universe', 'Coldplay x BTS'],
  ['Unwritten', 'Natasha Bedingfield'],
  ['You Say', 'Lauren Daigle'],
  ['Fight Song', 'Rachel Platten'],
  ['Brave', 'Sara Bareilles'],
  ['You Are The Reason', 'Calum Scott'],
  ['Dancing On My Own', 'Calum Scott'],
  ['Someone You Loved', 'Lewis Capaldi'],
  ['Before You Go', 'Lewis Capaldi'],
  ['Bruises', 'Lewis Capaldi'],
  ['Hold Me While You Wait', 'Lewis Capaldi'],
  ['Falling', 'Harry Styles'],
  ['Matilda', 'Harry Styles'],
  ['As It Was', 'Harry Styles'],
  ['Watermelon Sugar', 'Harry Styles'],
  ['Golden', 'Harry Styles'],
  ['Fine Line', 'Harry Styles'],
  ['Daylight', 'Harry Styles'],
  ['Heal', 'Tom Odell'],
  ['Another Love', 'Tom Odell'],
  ['Black Friday', 'Tom Odell'],
  ['Concrete', 'Tom Odell'],
  ['Lose You Again', 'Tom Odell'],
  ['Heal', 'Khalid'],
  ['Better', 'Khalid'],
  ['Location', 'Khalid'],
  ['Talk', 'Khalid'],
  ['Free Spirit', 'Khalid'],
  ['Lovely', 'Billie Eilish ft. Khalid'],
  ['Everything I Wanted', 'Billie Eilish'],
  ['My Future', 'Billie Eilish'],
  ['What Was I Made For', 'Billie Eilish'],
  ['Happier Than Ever', 'Billie Eilish'],
  ['Ocean Eyes', 'Billie Eilish'],
  ['I Love You', 'Billie Eilish'],
  ['idontwannabeyouanymore', 'Billie Eilish'],
  ['Bellyache', 'Billie Eilish'],
  ['Bored', 'Billie Eilish'],
  ['No Time To Die', 'Billie Eilish'],
  ['Skinny', 'Billie Eilish'],
  ['Lunch', 'Billie Eilish'],
  ['Chihiro', 'Billie Eilish'],
  ['Birds of a Feather', 'Billie Eilish'],
  ['Blue', 'Billie Eilish'],
  ['The Greatest', 'Billie Eilish'],
  ["L'amour De Ma Vie", 'Billie Eilish'],
  ['Bittersuite', 'Billie Eilish'],
  ['Someone Like You', 'Adele'],
  ['Easy On Me', 'Adele'],
  ['Set Fire To The Rain', 'Adele'],
  ['Hello', 'Adele'],
  ['When We Were Young', 'Adele'],
  ['Rolling In The Deep', 'Adele'],
  ['Skyfall', 'Adele'],
  ['Love In The Dark', 'Adele'],
  ['Chasing Pavements', 'Adele'],
  ['Make You Feel My Love', 'Adele'],
  ['I Drink Wine', 'Adele'],
  ['Hold On', 'Adele'],
  ['To Be Loved', 'Adele'],
  ['Oh My God', 'Adele'],
  ['Hometown Glory', 'Adele'],
  ['Right As Rain', 'Adele'],
  ['Million Years Ago', 'Adele'],
  ['Water Under The Bridge', 'Adele'],
  ['Send My Love', 'Adele'],
  ['All I Ask', 'Adele'],
  ['Sweetest Devotion', 'Adele'],
  ['Remedy', 'Adele'],
  ['River Lea', 'Adele'],
  ["Can't Be Together", 'Adele'],
  ['My Little Love', 'Adele'],
  ['Cry Your Heart Out', 'Adele'],
  ['Can I Get It', 'Adele'],
  ['Love Is A Game', 'Adele'],
  ['Wild Wild West', 'Adele'],
];

export const SONGS: SongItem[] = [
  ...BTS_KPOP_RAW.map(([title, artist], i) => ({
    id: `kpop-${i}`,
    title,
    artist,
    category: 'BTS / K-Pop Healing' as SongCategory,
    reason: buildSongReason('BTS / K-Pop Healing', title, artist),
  })),
  ...INDONESIA_RAW.map(([title, artist], i) => ({
    id: `indo-${i}`,
    title,
    artist,
    category: 'Indonesia Healing' as SongCategory,
    reason: buildSongReason('Indonesia Healing', title, artist),
  })),
  ...BARAT_DUNIA_RAW.map(([title, artist], i) => ({
    id: `west-${i}`,
    title,
    artist,
    category: 'Barat / Dunia Healing' as SongCategory,
    reason: buildSongReason('Barat / Dunia Healing', title, artist),
  })),
];

export interface CurhatMatchResult {
  themeLabel: string;
  friendReply: string;
  book: BookItem;
  song: SongItem;
}

interface ThemeProfile {
  label: string;
  keywords: string[];
  bookHints: string[];
  songHints: string[];
  replyBuilder: (excerpt: string) => string;
}

const THEME_PROFILES: ThemeProfile[] = [
  {
    label: 'Lagi Panik & Dada Sesak',
    keywords: ['panik', 'sesak', 'jantung', 'gemetar', 'napas', 'takut', 'cemas', 'gelisah', 'panic', 'anxiety', 'deg-degan'],
    bookHints: ['comfort', 'alive', 'teras', 'hygge', 'prophet'],
    songHints: ['breathe', 'magic shop', 'fix you', '00:00', 'cahaya', 'easy on me'],
    replyBuilder: (ex) =>
      `Aku dengar kok betapa nggak nyamannya pas dada sesak atau cemas kayak yang kamu ceritain${ex ? ` soal "${ex}"` : ''}. Buku dan lagu ini aku pilihin biar napasmu pelan-pelan melambat dan kamu ngerasa lebih aman sekarang.`,
  },
  {
    label: 'Kepala Penuh & Overthinking',
    keywords: ['mikir', 'overthinking', 'kepala', 'tidur', 'malam', 'begadang', 'subuh', 'skenario', 'berisik', 'penuh', 'pusing', 'bingung'],
    bookHints: ['teras', 'sapiens', 'examined', 'poet', 'tao', 'walden'],
    songHints: ['everything i wanted', 'blue & grey', 'secukupnya', 'my sea', 'still life', 'daylight'],
    replyBuilder: (ex) =>
      `Capek banget ya kalau isi kepala muter terus nggak mau berhenti${ex ? ` gara-gara "${ex}"` : ''}. Bacaan ini bantu nenangin alur pikirmu, terus lagunya nemenin sampai kepalamu terasa lebih hening.`,
  },
  {
    label: 'Burnout & Capek Kerja/Kuliah',
    keywords: ['capek', 'lelah', 'kerja', 'kuliah', 'tugas', 'skripsi', 'deadline', 'burnout', 'kantor', 'bos', 'dosen', 'sibuk', 'penat'],
    bookHints: ['walden', 'hygge', 'remains', 'stoner', 'undying', 'quiet'],
    songHints: ['healing', 'cheers to youth', 'satu hari lagi', 'holo', 'life goes on', 'i drink wine', 'evaluasi'],
    replyBuilder: (ex) =>
      `Kamu udah lari jauh banget dan wajar banget kalau energimu habis${ex ? ` mikirin "${ex}"` : ''}. Aku pilihin buku yang ngajak kamu berhenti sebentar dan lagu yang memeluk lelahmu malam ini.`,
  },
  {
    label: 'Lagi Sedih, Sepi & Hampa',
    keywords: ['sedih', 'nangis', 'menangis', 'air mata', 'kosong', 'hampa', 'sendirian', 'sepi', 'hilang', 'pergi', 'depresi', 'nyerah', 'hancur', 'berat'],
    bookHints: ['rindu', 'little life', 'magical thinking', 'laut', 'tteokbokki', 'midnight'],
    songHints: ['spring day', 'bertaut', 'someone you loved', 'amygdala', 'gala bunga', 'heal', 'through the night'],
    replyBuilder: (ex) =>
      `Makasih udah jujur cerita${ex ? ` tentang "${ex}"` : ''} tanpa pura-pura baik. Kamu nggak harus nutupin sedihmu di depanku, bacaan dan lagu ini bakal nemenin kamu pelan-pelan sampai hatimu agak hangat lagi.`,
  },
  {
    label: 'Insecure, Fisik & Nggak Percaya Diri',
    keywords: ['insecure', 'jelek', 'gendut', 'kurus', 'cermin', 'ngaca', 'banding', 'tertinggal', 'bodoh', 'gagal', 'pantas', 'impostor', 'fisik', 'kurang'],
    bookHints: ['self-compassion', 'becoming', 'big magic', 'quiet', 'war of art', 'educated'],
    songHints: ['love myself', 'epiphany', 'celebrity', 'matilda', 'brave', 'unwritten', 'everything u are'],
    replyBuilder: (ex) =>
      `Suara yang suka ngebanding-bandingin atau nyalahin dirimu sendiri itu kejam banget ya${ex ? `, apalagi pas kepikiran "${ex}"` : ''}. Aku pilihin buku dan lagu ini buat ngingetin kamu betapa berharganya dirimu apa adanya.`,
  },
  {
    label: 'Luka Lama, Kecewa & People Pleaser',
    keywords: ['tolak', 'enakan', 'orang lain', 'kecewa', 'marah', 'kesal', 'trauma', 'masa lalu', 'disakiti', 'luka', 'keluarga', 'pacar', 'teman', 'sakit hati'],
    bookHints: ['educated', 'little life', 'loving', 'road less traveled', 'examined', 'remains'],
    songHints: ['happier than ever', 'you never walk alone', 'fine', 'letak', 'rumah ke rumah', 'hold on', 'love poem'],
    replyBuilder: (ex) =>
      `Sakit banget ya rasanya terus-terusan ngalah atau nyimpan luka sendirian${ex ? ` soal "${ex}"` : ''}. Buku dan lagu ini aku pilihin biar kamu sadar bahwa perasaanmu penting dan kamu berhak menjaga hatimu sendiri.`,
  },
];

export function matchRecommendationsToCurhat(
  rawText: string,
  songPool: SongItem[],
  usedVoiceNote = false
): CurhatMatchResult {
  const clean = rawText.trim();
  const lower = clean.toLowerCase();

  let bestProfile: ThemeProfile | null = null;
  let bestScore = 0;

  for (const profile of THEME_PROFILES) {
    let score = 0;
    for (const kw of profile.keywords) {
      if (lower.includes(kw)) {
        score += 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestProfile = profile;
    }
  }

  // Fallback if user only sent an audio voice note without text transcription or general venting
  if (!bestProfile) {
    const hash = clean.length + (usedVoiceNote ? 3 : 0);
    bestProfile = THEME_PROFILES[hash % THEME_PROFILES.length];
  }

  const matchedBooks = BOOKS.filter((b) =>
    bestProfile!.bookHints.some(
      (kw) => b.title.toLowerCase().includes(kw) || b.vibe.toLowerCase().includes(kw)
    )
  );
  const bookChoices = matchedBooks.length > 0 ? matchedBooks : BOOKS;
  const pickedBook = bookChoices[Math.floor(Math.random() * bookChoices.length)];

  const activeSongs = songPool.length > 0 ? songPool : SONGS;
  const matchedSongs = activeSongs.filter((s) =>
    bestProfile!.songHints.some((kw) => s.title.toLowerCase().includes(kw))
  );
  const songChoices = matchedSongs.length > 0 ? matchedSongs : activeSongs;
  const pickedSong = songChoices[Math.floor(Math.random() * songChoices.length)];

  const excerpt =
    clean.length > 4
      ? clean.length > 46
        ? `${clean.slice(0, 46).trim()}...`
        : clean
      : '';

  const reply = usedVoiceNote && !excerpt
    ? 'Aku udah dengerin rekaman suaramu barusan. Nggak apa-apa kok kalau lagi capek ngetik, suara hatimu tetap sampai ke aku. Aku pilihin buku dan lagu ini khusus buat nemenin kamu sekarang ya.'
    : bestProfile.replyBuilder(excerpt);

  return {
    themeLabel: bestProfile.label,
    friendReply: reply,
    book: pickedBook,
    song: pickedSong,
  };
}

