import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  BookOpen,
  Disc3,
  Search,
  Shuffle,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Mic,
  Square,
  Trash2,
  RotateCcw,
} from 'lucide-react';
import {
  BOOKS,
  BookItem,
  CurhatMatchResult,
  matchRecommendationsToCurhat,
  SONGS,
  SongCategory,
  SongItem,
} from '../data/recommendations';
import { oceanAudio } from '../utils/oceanAudio';

const SONG_CATEGORIES: ('Semua' | SongCategory)[] = [
  'Semua',
  'BTS / K-Pop Healing',
  'Indonesia Healing',
  'Barat / Dunia Healing',
];

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  0: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionInstance {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionInstance;

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function RecommendationVault() {
  const [curhatText, setCurhatText] = useState('');
  const [interimTranscript, setInterimTranscript] = useState('');
  const [hintMessage, setHintMessage] = useState('');

  const [isRecording, setIsRecording] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const [vnUrl, setVnUrl] = useState<string | null>(null);
  const [vnDuration, setVnDuration] = useState(0);
  const [micError, setMicError] = useState('');
  const [speechSupported, setSpeechSupported] = useState(true);

  const [revealed, setRevealed] = useState(false);
  const [curhatResult, setCurhatResult] = useState<CurhatMatchResult | null>(null);
  const [currentBook, setCurrentBook] = useState<BookItem | null>(null);
  const [currentSong, setCurrentSong] = useState<SongItem | null>(null);
  const [songCategory, setSongCategory] = useState<'Semua' | SongCategory>('Semua');

  const [isSpinningBook, setIsSpinningBook] = useState(false);
  const [isSpinningSong, setIsSpinningSong] = useState(false);

  const [showFullArchive, setShowFullArchive] = useState(false);
  const [archiveTab, setArchiveTab] = useState<'books' | 'songs'>('books');
  const [searchQuery, setSearchQuery] = useState('');

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const bookTimerRef = useRef<number | null>(null);
  const songTimerRef = useRef<number | null>(null);
  const recordIntervalRef = useRef<number | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const speechRef = useRef<SpeechRecognitionInstance | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const recordSecondsRef = useRef(0);
  const vnUrlRef = useRef<string | null>(null);

  useEffect(() => {
    vnUrlRef.current = vnUrl;
  }, [vnUrl]);

  useEffect(() => {
    const win = window as unknown as {
      SpeechRecognition?: SpeechRecognitionConstructor;
      webkitSpeechRecognition?: SpeechRecognitionConstructor;
    };
    setSpeechSupported(Boolean(win.SpeechRecognition || win.webkitSpeechRecognition));

    return () => {
      if (bookTimerRef.current) window.clearInterval(bookTimerRef.current);
      if (songTimerRef.current) window.clearInterval(songTimerRef.current);
      if (recordIntervalRef.current) window.clearInterval(recordIntervalRef.current);
      try {
        speechRef.current?.stop();
      } catch {
        // Ignore stop errors on unmount
      }
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        try {
          mediaRecorderRef.current.stop();
        } catch {
          // Ignore recorder stop errors on unmount
        }
      }
      mediaStreamRef.current?.getTracks().forEach((track) => track.stop());
      if (vnUrlRef.current) {
        URL.revokeObjectURL(vnUrlRef.current);
      }
    };
  }, []);

  const filteredSongs = useMemo(() => {
    if (songCategory === 'Semua') return SONGS;
    return SONGS.filter((s) => s.category === songCategory);
  }, [songCategory]);

  const displayedCurhat = useMemo(() => {
    if (!interimTranscript) return curhatText;
    const spacer = curhatText && !curhatText.endsWith(' ') ? ' ' : '';
    return `${curhatText}${spacer}${interimTranscript}`;
  }, [curhatText, interimTranscript]);

  const canSubmit = (displayedCurhat.trim().length > 0 || Boolean(vnUrl)) && !isRecording;

  const clearVoiceNote = () => {
    if (vnUrl) {
      URL.revokeObjectURL(vnUrl);
    }
    setVnUrl(null);
    setVnDuration(0);
    setMicError('');
  };

  const stopRecording = () => {
    if (recordIntervalRef.current) {
      window.clearInterval(recordIntervalRef.current);
      recordIntervalRef.current = null;
    }

    try {
      speechRef.current?.stop();
    } catch {
      // Ignore if already stopped
    }
    speechRef.current = null;

    if (interimTranscript.trim()) {
      const spoken = interimTranscript.trim();
      setCurhatText((prev) => {
        const cleanPrev = prev.trim();
        return cleanPrev ? `${cleanPrev} ${spoken}` : spoken;
      });
      setInterimTranscript('');
    }

    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    } else {
      mediaStreamRef.current?.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }

    setIsRecording(false);
  };

  const startRecording = async () => {
    setMicError('');
    setHintMessage('');

    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      setMicError('Browser ini belum mendukung rekaman mikrofon. Kamu masih bisa ketik curhatmu di kotak atas ya.');
      return;
    }

    if (vnUrl) {
      URL.revokeObjectURL(vnUrl);
      setVnUrl(null);
      setVnDuration(0);
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;
      chunksRef.current = [];
      recordSecondsRef.current = 0;
      setRecordSeconds(0);

      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        const mimeType = recorder.mimeType || 'audio/webm';
        const blob = new Blob(chunksRef.current, { type: mimeType });
        if (blob.size > 0) {
          const url = URL.createObjectURL(blob);
          setVnUrl(url);
          setVnDuration(Math.max(1, recordSecondsRef.current));
        }
        stream.getTracks().forEach((track) => track.stop());
        mediaStreamRef.current = null;
      };

      recorder.start(250);
      setIsRecording(true);

      recordIntervalRef.current = window.setInterval(() => {
        recordSecondsRef.current += 1;
        setRecordSeconds(recordSecondsRef.current);
      }, 1000);

      const win = window as unknown as {
        SpeechRecognition?: SpeechRecognitionConstructor;
        webkitSpeechRecognition?: SpeechRecognitionConstructor;
      };
      const SpeechCtor = win.SpeechRecognition || win.webkitSpeechRecognition;

      if (SpeechCtor) {
        try {
          const recognition = new SpeechCtor();
          recognition.lang = 'id-ID';
          recognition.continuous = true;
          recognition.interimResults = true;

          recognition.onresult = (event: SpeechRecognitionEventLike) => {
            let finalChunk = '';
            let interimChunk = '';
            for (let i = event.resultIndex; i < event.results.length; i += 1) {
              const result = event.results[i];
              const transcript = result[0]?.transcript ?? '';
              if (result.isFinal) {
                finalChunk += `${transcript} `;
              } else {
                interimChunk += transcript;
              }
            }
            if (finalChunk.trim()) {
              setCurhatText((prev) => {
                const cleanPrev = prev.trim();
                return cleanPrev ? `${cleanPrev} ${finalChunk.trim()}` : finalChunk.trim();
              });
            }
            setInterimTranscript(interimChunk.trim());
          };

          recognition.onerror = () => {
            setInterimTranscript('');
          };

          recognition.onend = () => {
            setInterimTranscript('');
          };

          recognition.start();
          speechRef.current = recognition;
        } catch {
          // SpeechRecognition optional
        }
      }
    } catch {
      setMicError('Izin mikrofon ditolak atau belum tersambung. Kamu bisa ketik curhatmu langsung ya.');
      setIsRecording(false);
    }
  };

  const submitCurhat = () => {
    if (isSpinningBook || isSpinningSong) return;

    if (isRecording) {
      setHintMessage('Berhentiin rekaman VN-nya dulu sebentar ya baru klik kirim.');
      return;
    }

    const finalText = displayedCurhat.trim();
    if (!finalText && !vnUrl) {
      setHintMessage('Tulis sedikit unek-unekmu dulu atau rekam VN bentar ya, biar aku tahu perasaanmu.');
      textareaRef.current?.focus();
      return;
    }

    setHintMessage('');
    setRevealed(true);
    setIsSpinningBook(true);
    setIsSpinningSong(true);
    oceanAudio.playGlassChime();

    const poolSongs = filteredSongs.length > 0 ? filteredSongs : SONGS;
    const matched = matchRecommendationsToCurhat(finalText, poolSongs, Boolean(vnUrl));

    let ticks = 0;
    if (bookTimerRef.current) window.clearInterval(bookTimerRef.current);
    bookTimerRef.current = window.setInterval(() => {
      setCurrentBook(BOOKS[Math.floor(Math.random() * BOOKS.length)]);
      setCurrentSong(poolSongs[Math.floor(Math.random() * poolSongs.length)]);
      ticks += 1;
      if (ticks >= 14) {
        if (bookTimerRef.current) window.clearInterval(bookTimerRef.current);
        setCurhatResult(matched);
        setCurrentBook(matched.book);
        setCurrentSong(matched.song);
        setIsSpinningBook(false);
        setIsSpinningSong(false);
        oceanAudio.playWaveRelease();
      }
    }, 80);
  };

  const spinRandomBook = () => {
    if (isSpinningBook) return;
    setRevealed(true);
    setIsSpinningBook(true);
    oceanAudio.playGlassChime();

    let ticks = 0;
    if (bookTimerRef.current) window.clearInterval(bookTimerRef.current);
    bookTimerRef.current = window.setInterval(() => {
      setCurrentBook(BOOKS[Math.floor(Math.random() * BOOKS.length)]);
      ticks += 1;
      if (ticks >= 14) {
        if (bookTimerRef.current) window.clearInterval(bookTimerRef.current);
        setCurrentBook(BOOKS[Math.floor(Math.random() * BOOKS.length)]);
        setIsSpinningBook(false);
        oceanAudio.playWaveRelease();
      }
    }, 80);
  };

  const spinRandomSong = () => {
    if (isSpinningSong) return;
    const pool = filteredSongs.length > 0 ? filteredSongs : SONGS;
    setRevealed(true);
    setIsSpinningSong(true);
    oceanAudio.playGlassChime();

    let ticks = 0;
    if (songTimerRef.current) window.clearInterval(songTimerRef.current);
    songTimerRef.current = window.setInterval(() => {
      setCurrentSong(pool[Math.floor(Math.random() * pool.length)]);
      ticks += 1;
      if (ticks >= 14) {
        if (songTimerRef.current) window.clearInterval(songTimerRef.current);
        setCurrentSong(pool[Math.floor(Math.random() * pool.length)]);
        setIsSpinningSong(false);
        oceanAudio.playWaveRelease();
      }
    }, 80);
  };

  const resetCurhat = () => {
    setRevealed(false);
    setCurhatResult(null);
    setCurhatText('');
    setInterimTranscript('');
    setHintMessage('');
    clearVoiceNote();
    textareaRef.current?.focus();
  };

  const searchedBooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return BOOKS;
    return BOOKS.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        String(b.number).includes(q)
    );
  }, [searchQuery]);

  const searchedSongs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return filteredSongs.filter(
      (s) =>
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.artist.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q)
    );
  }, [filteredSongs, searchQuery]);

  return (
    <section id="buku-lagu" className="py-5 md:py-7">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-5">
        <div className="glass-panel rounded-3xl p-4 sm:p-5 md:p-7 space-y-4">
          <div className="max-w-3xl space-y-1.5">
            <p className="font-diary text-sm text-[#1b6bb8] font-light">
              Cerita dulu ke aku lewat tulisan atau Voice Note
            </p>
            <h2 className="font-hand text-3xl md:text-4xl font-normal text-[#0c2d54] leading-tight">
              Tulis unek-unekmu atau rekam suara aja kalau lagi malas ngetik
            </h2>
            <p className="font-diary text-base text-[#163f6b] font-light leading-relaxed">
              Judul buku dan lagunya sengaja aku simpan rapat dulu. Begitu kamu kirim curhatan atau VN-mu, aku pilihin buku dan lagu yang paling nyambung sama isi hatimu.
            </p>
          </div>

          <div className="space-y-3">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label htmlFor="curhat-input" className="font-diary text-sm text-[#163f6b] font-light">
                  Tulis aja apa yang lagi bikin kepalamu penuh atau dadamu sesak:
                </label>
                {isRecording && (
                  <div className="flex items-center gap-2">
                    <div className="flex items-end gap-0.5 h-3" aria-hidden="true">
                      {[0, 1, 2, 3].map((idx) => (
                        <motion.span
                          key={idx}
                          className="w-1 rounded-full bg-[#1b6bb8]"
                          animate={{ height: ['30%', '100%', '40%'] }}
                          transition={{ duration: 0.6 + idx * 0.14, repeat: Infinity, ease: 'easeInOut' }}
                        />
                      ))}
                    </div>
                    <span className="font-mono text-xs text-[#1b6bb8] tabular-nums">
                      Merekam VN · {formatDuration(recordSeconds)}
                    </span>
                  </div>
                )}
              </div>

              <textarea
                ref={textareaRef}
                id="curhat-input"
                rows={3}
                value={displayedCurhat}
                onChange={(e) => {
                  setCurhatText(e.target.value);
                  setInterimTranscript('');
                  if (hintMessage) setHintMessage('');
                }}
                placeholder="Misalnya: Aku capek banget hari ini rasanya pengen nangis, kerjaan numpuk terus overthinking nggak bisa tidur..."
                className="w-full rounded-2xl border border-white bg-white/80 p-4 font-diary text-base text-[#0c2d54] font-light placeholder:text-[#527da8] focus:border-[#1b6bb8] focus:outline-none leading-relaxed resize-y"
              />
            </div>

            <div className="glass-inset flex flex-wrap items-center justify-between gap-3 rounded-2xl p-3.5">
              <div className="flex flex-wrap items-center gap-2.5">
                {!isRecording ? (
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={startRecording}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#1b6bb8]/35 bg-white/85 text-[#0c2d54] font-diary text-sm hover:bg-white transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-sm"
                  >
                    <Mic className="w-4 h-4 text-[#1b6bb8]" />
                    <span>{vnUrl ? 'Rekam Ulang VN' : 'Rekam VN Otomatis'}</span>
                  </motion.button>
                ) : (
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={stopRecording}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-500 text-white font-diary text-sm hover:bg-rose-600 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Square className="w-3.5 h-3.5 fill-current" />
                    <span>Berhenti Rekam ({formatDuration(recordSeconds)})</span>
                  </motion.button>
                )}

                <span className="font-diary text-xs md:text-sm text-[#163f6b] font-light">
                  {isRecording
                    ? speechSupported
                      ? 'Ngomong aja santai, suaramu kurekam sekaligus kutulisin otomatis ke kotak di atas.'
                      : 'Suaramu lagi kurekam jadi VN, ngomong aja pelan-pelan ya.'
                    : 'Lagi capek atau malas ngetik? Pencet Rekam VN, biar suaramu langsung jadi curhatan.'}
                </span>
              </div>

              {vnUrl && !isRecording && (
                <div className="flex flex-wrap items-center gap-2.5 w-full pt-2.5 border-t border-[#1b6bb8]/15">
                  <span className="font-mono text-xs text-[#1b6bb8] tabular-nums shrink-0">
                    VN ({formatDuration(vnDuration)})
                  </span>
                  <audio controls src={vnUrl} className="h-9 w-full sm:w-auto sm:flex-1 min-w-0" />
                  <button
                    type="button"
                    onClick={clearVoiceNote}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-rose-300 bg-rose-50 font-diary text-xs text-rose-700 hover:bg-rose-100 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Hapus VN</span>
                  </button>
                </div>
              )}
            </div>

            {micError && <p className="font-diary text-sm text-rose-700 font-light">{micError}</p>}
            {hintMessage && <p className="font-diary text-sm text-amber-800 font-light">{hintMessage}</p>}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2.5 border-t border-[#1b6bb8]/15">
            <span className="font-diary text-xs md:text-sm text-[#285887] font-light">
              {isRecording
                ? 'Berhentiin rekaman kalau udah selesai cerita ya.'
                : canSubmit
                  ? 'Unek-unekmu siap dikirim buat nyari buku dan lagu yang pas.'
                  : 'Curhatmu nggak dikirim ke mana-mana, aman di sini aja kok.'}
            </span>

            <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
              {revealed && (
                <button
                  type="button"
                  onClick={resetCurhat}
                  className="glass-inset inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-[#0c2d54] font-diary text-sm hover:bg-white/85 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Curhat Lagi</span>
                </button>
              )}

              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                onClick={submitCurhat}
                disabled={isSpinningBook || isSpinningSong}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl bg-[#1b6bb8] text-white font-diary text-sm sm:text-base text-center leading-snug hover:bg-[#15599a] disabled:opacity-60 transition-colors cursor-pointer"
              >
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>
                  {isSpinningBook || isSpinningSong
                    ? 'Lagi Nyariin Buku & Lagu...'
                    : 'Kirim Curhat & Buka Rekomendasiku'}
                </span>
              </motion.button>
            </div>
          </div>
        </div>

        {!revealed ? (
          <div className="grid gap-5 lg:grid-cols-2 items-stretch">
            <motion.button
              type="button"
              whileHover={{ y: -3 }}
              onClick={submitCurhat}
              className="glass-panel group text-left rounded-3xl border-dashed p-6 flex flex-col items-center justify-center text-center space-y-3 min-h-[210px] hover:bg-white/65 transition-all cursor-pointer"
            >
              <motion.div
                animate={{ y: [0, -6, 0], rotate: [-2, 2, -2] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="w-14 h-16 rounded-xl border border-white bg-white/80 flex items-center justify-center shadow-sm"
              >
                <BookOpen className="w-6 h-6 text-[#1b6bb8]" />
              </motion.div>
              <div className="space-y-1">
                <h3 className="font-hand text-3xl font-normal text-[#0c2d54]">
                  Satu Buku Rahasia Menunggumu
                </h3>
                <p className="font-diary text-sm text-[#163f6b] font-light max-w-sm mx-auto">
                  Masih tersegel rapi. Kirim curhat atau VN-mu di atas dulu baru lihat buku yang cocok buatmu.
                </p>
              </div>
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ y: -3 }}
              onClick={submitCurhat}
              className="glass-panel group text-left rounded-3xl border-dashed p-6 flex flex-col items-center justify-center text-center space-y-3 min-h-[210px] hover:bg-white/65 transition-all cursor-pointer"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                className="w-14 h-14 rounded-full border border-white bg-white/80 flex items-center justify-center shadow-sm"
              >
                <Disc3 className="w-7 h-7 text-[#1b6bb8]" />
              </motion.div>
              <div className="space-y-1">
                <h3 className="font-hand text-3xl font-normal text-[#0c2d54]">
                  Satu Lagu Penyembuh Menunggumu
                </h3>
                <p className="font-diary text-sm text-[#163f6b] font-light max-w-sm mx-auto">
                  Judul lagunya belum kubuka dulu. Kirim unek-unekmu di atas biar keluar lagu yang pas.
                </p>
              </div>
            </motion.button>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="space-y-4"
          >
            {curhatResult && !isSpinningBook && !isSpinningSong && (
              <div className="glass-panel rounded-2xl px-5 py-4 space-y-1">
                <div className="font-diary text-xs text-[#1b6bb8] font-light">
                  Dari ceritamu barusan, aku ngerasa kamu lagi ngelewatin: {curhatResult.themeLabel}
                </div>
                <p className="font-diary text-base text-[#0c2d54] font-light leading-relaxed">
                  {curhatResult.friendReply}
                </p>
              </div>
            )}

            <div className="grid gap-5 lg:grid-cols-2 items-stretch">
              {currentBook && (
                <div className="glass-panel min-w-0 flex flex-col justify-between rounded-3xl p-4 sm:p-5 md:p-6 space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-2 font-diary text-sm text-[#1b6bb8] font-light">
                        <BookOpen className="w-4 h-4 shrink-0" />
                        <span>Buku buat nemenin kamu · #001 sampai #500</span>
                      </div>
                      <span className="font-mono text-xs text-[#285887] tabular-nums">
                        No. {String(currentBook.number).padStart(3, '0')}
                      </span>
                    </div>

                    <div className="glass-inset relative min-h-[180px] rounded-2xl p-5 flex flex-col justify-between overflow-hidden">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={`${currentBook.number}-${isSpinningBook ? 'spin' : 'stop'}`}
                          initial={{ opacity: 0.3, scale: 0.94, y: 8 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0.2, y: -8 }}
                          transition={{ duration: isSpinningBook ? 0.06 : 0.32 }}
                          className="space-y-2"
                        >
                          <div className="font-diary text-xs text-[#1b6bb8] font-light">
                            {currentBook.vibe} · Buku #{currentBook.number}
                          </div>
                          <h3 className="font-hand text-3xl font-normal text-[#0c2d54] leading-tight">
                            {currentBook.title}
                          </h3>
                          <p className="font-diary text-base text-[#1b6bb8] font-light">
                            Ditulis sama {currentBook.author}
                          </p>
                          <p className="font-diary text-sm text-[#163f6b] font-light leading-relaxed pt-1">
                            <span className="text-[#1b6bb8]">Kenapa cocok buat ceritamu: </span>
                            {currentBook.reason}
                          </p>
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <span className="font-diary text-xs text-[#285887] font-light">Sampai buku #500 ada semua</span>
                    <button
                      type="button"
                      onClick={spinRandomBook}
                      disabled={isSpinningBook}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1b6bb8] text-white font-diary text-sm hover:bg-[#15599a] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Shuffle className={`w-3.5 h-3.5 ${isSpinningBook ? 'animate-spin' : ''}`} />
                      <span>{isSpinningBook ? 'Mengacak...' : 'Acak Buku Lain'}</span>
                    </button>
                  </div>
                </div>
              )}

              {currentSong && (
                <div className="glass-panel min-w-0 flex flex-col justify-between rounded-3xl p-4 sm:p-5 md:p-6 space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2 font-diary text-sm text-[#1b6bb8] font-light">
                        <motion.span
                          animate={{ rotate: 360 }}
                          transition={{ duration: isSpinningSong ? 0.5 : 8, repeat: Infinity, ease: 'linear' }}
                        >
                          <Disc3 className="w-4 h-4 shrink-0" />
                        </motion.span>
                        <span>Lagu buat nemenin kamu · {SONGS.length} Lagu</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {SONG_CATEGORIES.map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => {
                            setSongCategory(cat);
                            const pool = cat === 'Semua' ? SONGS : SONGS.filter((s) => s.category === cat);
                            if (pool.length > 0) {
                              const rematched = matchRecommendationsToCurhat(
                                displayedCurhat.trim(),
                                pool,
                                Boolean(vnUrl)
                              );
                              setCurrentSong(rematched.song);
                            }
                          }}
                          className={`px-2.5 py-1 rounded-lg font-diary text-xs transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                            songCategory === cat
                              ? 'bg-[#1b6bb8] text-white'
                              : 'glass-inset text-[#163f6b] hover:bg-white/80'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>

                    <div className="glass-inset relative min-h-[155px] rounded-2xl p-5 flex flex-col justify-between overflow-hidden">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={`${currentSong.id}-${isSpinningSong ? 'spin' : 'stop'}`}
                          initial={{ opacity: 0.3, scale: 0.94, y: 8 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0.2, y: -8 }}
                          transition={{ duration: isSpinningSong ? 0.06 : 0.32 }}
                          className="space-y-2"
                        >
                          <div className="font-diary text-xs text-[#1b6bb8] font-light">
                            {currentSong.category}
                          </div>
                          <h3 className="font-hand text-3xl font-normal text-[#0c2d54] leading-tight">
                            {currentSong.title}
                          </h3>
                          <p className="font-diary text-base text-[#1b6bb8] font-light">
                            {currentSong.artist}
                          </p>
                          <p className="font-diary text-sm text-[#163f6b] font-light leading-relaxed pt-1">
                            <span className="text-[#1b6bb8]">Kenapa dengar ini sekarang: </span>
                            {currentSong.reason}
                          </p>
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <span className="font-diary text-xs text-[#285887] font-light tabular-nums">
                      {filteredSongs.length} lagu siap diputer
                    </span>
                    <button
                      type="button"
                      onClick={spinRandomSong}
                      disabled={isSpinningSong}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1b6bb8] text-white font-diary text-sm hover:bg-[#15599a] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Shuffle className={`w-3.5 h-3.5 ${isSpinningSong ? 'animate-spin' : ''}`} />
                      <span>{isSpinningSong ? 'Mengacak...' : 'Acak Lagu Lain'}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}

        <div className="space-y-3">
          <button
            type="button"
            onClick={() => setShowFullArchive((v) => !v)}
            className="glass-panel inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-diary text-xs sm:text-sm text-[#0c2d54] text-left leading-snug hover:bg-white/75 transition-colors cursor-pointer max-w-full"
          >
            {showFullArchive ? <ChevronUp className="w-4 h-4 shrink-0" /> : <ChevronDown className="w-4 h-4 shrink-0" />}
            <span>
              {showFullArchive
                ? 'Tutup Daftar Lengkap Buku & Lagu'
                : `Lihat Semua Daftar Buku & Lagu (${BOOKS.length} Buku #479 sampai #500 & ${SONGS.length} Lagu)`}
            </span>
          </button>

          {showFullArchive && (
            <div className="glass-panel rounded-3xl p-4 sm:p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setArchiveTab('books')}
                    className={`px-3 sm:px-3.5 py-1.5 rounded-lg font-diary text-xs sm:text-sm transition-colors cursor-pointer ${
                      archiveTab === 'books'
                        ? 'bg-[#1b6bb8] text-white'
                        : 'glass-inset text-[#163f6b] hover:bg-white/80'
                    }`}
                  >
                    Daftar Buku (#479 sampai #500 &amp; Pilihan)
                  </button>
                  <button
                    type="button"
                    onClick={() => setArchiveTab('songs')}
                    className={`px-3 sm:px-3.5 py-1.5 rounded-lg font-diary text-xs sm:text-sm transition-colors cursor-pointer whitespace-nowrap ${
                      archiveTab === 'songs'
                        ? 'bg-[#1b6bb8] text-white'
                        : 'glass-inset text-[#163f6b] hover:bg-white/80'
                    }`}
                  >
                    Daftar Lagu ({SONGS.length})
                  </button>
                </div>

                <div className="relative w-full sm:w-64">
                  <Search className="w-4 h-4 text-[#527da8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari judul buku, lagu, musisi..."
                    className="w-full rounded-lg border border-white bg-white/80 pl-9 pr-3 py-1.5 font-diary text-sm text-[#0c2d54] font-light placeholder:text-[#527da8] focus:border-[#1b6bb8] focus:outline-none"
                  />
                </div>
              </div>

              {archiveTab === 'books' ? (
                <div className="grid gap-2.5 md:grid-cols-2 lg:grid-cols-3 max-h-[360px] overflow-y-auto pr-1">
                  {searchedBooks.map((book) => (
                    <button
                      key={book.number}
                      type="button"
                      onClick={() => {
                        setRevealed(true);
                        setCurrentBook(book);
                        if (!currentSong) setCurrentSong(SONGS[0]);
                        oceanAudio.playGlassChime();
                      }}
                      className="glass-inset text-left rounded-xl p-3.5 hover:bg-white/85 transition-colors cursor-pointer space-y-0.5"
                    >
                      <div className="flex items-center justify-between text-[11px] font-mono text-[#1b6bb8]">
                        <span>#{String(book.number).padStart(3, '0')}</span>
                        <span className="text-[#285887] truncate max-w-[160px] font-diary text-xs">{book.vibe}</span>
                      </div>
                      <div className="font-hand text-2xl font-normal text-[#0c2d54] leading-snug">
                        {book.title}
                      </div>
                      <div className="font-diary text-xs text-[#163f6b] font-light">{book.author}</div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="grid gap-2.5 md:grid-cols-2 lg:grid-cols-3 max-h-[360px] overflow-y-auto pr-1">
                  {searchedSongs.map((song) => (
                    <button
                      key={song.id}
                      type="button"
                      onClick={() => {
                        setRevealed(true);
                        setCurrentSong(song);
                        if (!currentBook) setCurrentBook(BOOKS[0]);
                        oceanAudio.playGlassChime();
                      }}
                      className="glass-inset text-left rounded-xl p-3.5 hover:bg-white/85 transition-colors cursor-pointer space-y-0.5"
                    >
                      <div className="font-diary text-xs text-[#1b6bb8] font-light">{song.category}</div>
                      <div className="font-diary text-base text-[#0c2d54] font-normal">{song.title}</div>
                      <div className="font-diary text-xs text-[#163f6b] font-light">{song.artist}</div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
