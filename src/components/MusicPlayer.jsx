import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const PLAYLIST = [
  { id: 'sweet-scar', title: 'Sweet Scar', artist: 'Weird Genius', youtubeId: 'dxIG9JtakBM' },
  { id: 'creep', title: 'Creep', artist: 'Radiohead', youtubeId: 'XFkzRNyygfk' },
  { id: 'faded', title: 'Faded', artist: 'Alan Walker', youtubeId: '60ItHLz5WEA' },
  { id: 'silence', title: 'Silence', artist: 'Marshmello', youtubeId: 'Tx1sqYc3qas' },
  { id: 'sunflower', title: 'Sunflower', artist: 'Spider-Man: Into the Spider-Verse', youtubeId: 'r7Rn4ryE_w8' }
];

let ytApiPromise = null;
function loadYouTubeAPI() {
  if (typeof window === 'undefined') return Promise.resolve(null);
  if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise(resolve => {
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prev === 'function') prev();
      resolve(window.YT);
    };
    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    tag.async = true;
    document.body.appendChild(tag);
  });
  return ytApiPromise;
}

function EqualizerBars({ tall = false }) {
  const h = tall ? 'h-4' : 'h-3.5';
  return (
    <span className={`inline-flex items-end gap-[2.5px] ${h}`} aria-hidden="true">
      <motion.span
        animate={{ scaleY: [0.35, 1, 0.5, 0.9, 0.35] }}
        transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
        style={{ originY: 1 }}
        className="w-[3px] h-full bg-[#73D9C2] rounded-full"
      />
      <motion.span
        animate={{ scaleY: [0.9, 0.3, 1, 0.45, 0.9] }}
        transition={{ duration: 0.75, repeat: Infinity, ease: 'easeInOut' }}
        style={{ originY: 1 }}
        className="w-[3px] h-full bg-[#73D9C2] rounded-full"
      />
      <motion.span
        animate={{ scaleY: [0.5, 0.95, 0.35, 0.85, 0.5] }}
        transition={{ duration: 0.85, repeat: Infinity, ease: 'easeInOut' }}
        style={{ originY: 1 }}
        className="w-[3px] h-full bg-[#73D9C2] rounded-full"
      />
    </span>
  );
}

export default function MusicPlayer() {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [volume, setVolume] = useState(55);

  const playerRef = useRef(null);
  const hostRef = useRef(null);
  const currentIdxRef = useRef(0);
  const volumeRef = useRef(55);

  currentIdxRef.current = currentIdx;
  volumeRef.current = volume;

  const ensurePlayerAndPlay = async idx => {
    setCurrentIdx(idx);
    setIsLoading(true);
    const track = PLAYLIST[idx];
    const YT = await loadYouTubeAPI();
    if (!YT || !hostRef.current) {
      setIsLoading(false);
      return;
    }

    if (playerRef.current && typeof playerRef.current.loadVideoById === 'function') {
      playerRef.current.setVolume(volumeRef.current);
      playerRef.current.loadVideoById(track.youtubeId);
      playerRef.current.playVideo();
      return;
    }

    playerRef.current = new YT.Player(hostRef.current, {
      height: '1',
      width: '1',
      videoId: track.youtubeId,
      playerVars: {
        autoplay: 1,
        controls: 0,
        disablekb: 1,
        fs: 0,
        rel: 0,
        playsinline: 1
      },
      events: {
        onReady: event => {
          event.target.setVolume(volumeRef.current);
          event.target.playVideo();
        },
        onStateChange: event => {
          if (event.data === YT.PlayerState.PLAYING) {
            setIsPlaying(true);
            setIsLoading(false);
          } else if (event.data === YT.PlayerState.PAUSED) {
            setIsPlaying(false);
            setIsLoading(false);
          } else if (event.data === YT.PlayerState.ENDED) {
            const nextIdx = (currentIdxRef.current + 1) % PLAYLIST.length;
            setCurrentIdx(nextIdx);
            event.target.loadVideoById(PLAYLIST[nextIdx].youtubeId);
          }
        },
        onError: () => {
          setIsLoading(false);
          setIsPlaying(false);
        }
      }
    });
  };

  const handleTogglePlay = () => {
    if (!playerRef.current) {
      ensurePlayerAndPlay(currentIdx);
      return;
    }
    if (isPlaying) {
      playerRef.current.pauseVideo();
      setIsPlaying(false);
    } else {
      playerRef.current.playVideo();
      setIsPlaying(true);
    }
  };

  const handlePrev = () => {
    const prevIdx = (currentIdx - 1 + PLAYLIST.length) % PLAYLIST.length;
    ensurePlayerAndPlay(prevIdx);
  };

  const handleNext = () => {
    const nextIdx = (currentIdx + 1) % PLAYLIST.length;
    ensurePlayerAndPlay(nextIdx);
  };

  const handleVolume = e => {
    const nextVol = Number(e.target.value);
    setVolume(nextVol);
    if (playerRef.current && typeof playerRef.current.setVolume === 'function') {
      playerRef.current.setVolume(nextVol);
    }
  };

  useEffect(() => {
    const onKeyDown = e => {
      if (e.key === 'Escape' && open) setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const currentTrack = PLAYLIST[currentIdx];

  return (
    <div className="fixed bottom-5 right-5 z-[85] flex flex-col items-end">
      {/* Hidden 1x1 YouTube audio container so playback persists in the background */}
      <div
        aria-hidden="true"
        className="fixed -left-[9999px] -top-[9999px] w-px h-px overflow-hidden pointer-events-none opacity-0"
      >
        <div ref={hostRef} />
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Kay's Playlist"
            initial={{ opacity: 0, y: 18, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            style={{ transformOrigin: 'bottom right' }}
            className="mb-3.5 w-[305px] sm:w-[330px] rounded-3xl bg-[#040d21]/95 border border-white/15 backdrop-blur-xl p-4 text-white shadow-[0_24px_60px_rgba(2,6,18,0.85)]"
          >
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="min-w-0">
                <p className="font-display font-extrabold text-sm tracking-tight text-white">
                  Kay&apos;s Playlist
                </p>
                <p className="text-[11px] text-[#73D9C2] truncate">
                  {isLoading ? 'Memuat lagu...' : isPlaying ? `Diputar: ${currentTrack.title}` : 'Pilih lagu untuk diputar'}
                </p>
              </div>
              <motion.button
                type="button"
                whileHover={{ rotate: 90, scale: 1.06 }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: 'spring', stiffness: 360, damping: 20 }}
                onClick={() => setOpen(false)}
                aria-label="Tutup Kay's Playlist"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/80 shrink-0"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </motion.button>
            </div>

            <ul className="mt-3 space-y-1.5" role="list">
              {PLAYLIST.map((track, idx) => {
                const active = idx === currentIdx && (isPlaying || isLoading);
                const selected = idx === currentIdx;
                return (
                  <motion.li
                    key={track.id}
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.24, delay: 0.04 * idx }}
                  >
                    <motion.button
                      type="button"
                      whileHover={{ x: 4 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ type: 'spring', stiffness: 380, damping: 24 }}
                      onClick={() => {
                        if (selected && isPlaying) {
                          handleTogglePlay();
                        } else {
                          ensurePlayerAndPlay(idx);
                        }
                      }}
                      className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-2xl text-left transition-colors ${
                        selected
                          ? 'bg-white/10 border border-[#73D9C2]/45'
                          : 'border border-transparent hover:bg-white/[0.06]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="text-[11px] font-bold tabular-nums text-white/45 w-5 shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <div className="min-w-0">
                          <p className={`text-sm font-semibold truncate ${selected ? 'text-white' : 'text-white/85'}`}>
                            {track.title}
                          </p>
                          <p className="text-[11px] text-white/50 truncate">{track.artist}</p>
                        </div>
                      </div>

                      <span className="shrink-0 text-[#73D9C2]" aria-hidden="true">
                        {active ? (
                          <EqualizerBars />
                        ) : (
                          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        )}
                      </span>
                    </motion.button>
                  </motion.li>
                );
              })}
            </ul>

            {/* Controls + Volume */}
            <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between gap-3">
              <div className="flex items-center gap-1.5">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handlePrev}
                  aria-label="Lagu sebelumnya"
                  className="w-9 h-9 rounded-full bg-white/[0.06] hover:bg-white/15 flex items-center justify-center text-white/85"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M6 6h2v12H6zm3.5 6 8.5 6V6z" />
                  </svg>
                </motion.button>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleTogglePlay}
                  aria-label={isPlaying ? 'Jeda lagu' : 'Putar lagu'}
                  className="w-10 h-10 rounded-full bg-white text-[#030a1c] hover:bg-[#E5FFF5] flex items-center justify-center"
                >
                  {isPlaying ? (
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M6 5h4v14H6zm8 0h4v14h-4z" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4 ml-0.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  )}
                </motion.button>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleNext}
                  aria-label="Lagu berikutnya"
                  className="w-9 h-9 rounded-full bg-white/[0.06] hover:bg-white/15 flex items-center justify-center text-white/85"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
                  </svg>
                </motion.button>
              </div>

              <label className="flex items-center gap-2 flex-1 max-w-[115px]">
                <span className="sr-only">Volume musik</span>
                <svg className="w-3.5 h-3.5 text-white/55 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M11 5L6 9H2v6h4l5 4V5z" />
                  <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                </svg>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={volume}
                  onChange={handleVolume}
                  className="w-full accent-[#73D9C2] cursor-pointer h-1"
                />
              </label>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating corner music toggle button with hover pill & pulse ring */}
      <div
        className="relative flex items-center"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <AnimatePresence>
          {hovered && !open && (
            <motion.span
              initial={{ opacity: 0, x: 10, scale: 0.94 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 8, scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 360, damping: 24 }}
              className="hidden sm:inline-flex mr-2.5 px-3.5 py-1.5 rounded-full bg-[#040d21]/92 border border-[#73D9C2]/40 backdrop-blur-xl text-xs font-bold text-white shadow-lg whitespace-nowrap pointer-events-none"
            >
              {isPlaying ? currentTrack.title : "Kay's Playlist"}
            </motion.span>
          )}
        </AnimatePresence>

        <div className="relative">
          {/* Sonar ring saat hover atau lagu sedang diputar */}
          {(isPlaying || hovered) && (
            <motion.span
              aria-hidden="true"
              initial={{ scale: 1, opacity: 0.55 }}
              animate={{ scale: 1.55, opacity: 0 }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }}
              className="absolute inset-0 rounded-full border border-[#73D9C2]/60 pointer-events-none"
            />
          )}

          <motion.button
            type="button"
            whileHover={{ scale: 1.1, rotate: open ? 0 : -6 }}
            whileTap={{ scale: 0.9 }}
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ type: 'spring', stiffness: 340, damping: 20 }}
            onClick={() => setOpen(v => !v)}
            aria-label={open ? "Tutup Kay's Playlist" : "Buka Kay's Playlist"}
            aria-expanded={open}
            title={isPlaying ? `Diputar: ${currentTrack.title}` : "Kay's Playlist"}
            className={`relative w-12 h-12 rounded-full border backdrop-blur-xl shadow-[0_12px_32px_rgba(2,6,18,0.65)] flex items-center justify-center transition-colors duration-300 ${
              isPlaying || open
                ? 'bg-[#071A3D]/95 border-[#73D9C2]/70 text-[#73D9C2]'
                : 'bg-[#040d21]/90 border-white/15 text-white hover:border-[#73D9C2]/55 hover:text-[#73D9C2]'
            }`}
          >
            {open ? (
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            ) : isPlaying ? (
              <EqualizerBars tall />
            ) : (
              <motion.svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                animate={hovered ? { y: [0, -2, 0] } : { y: 0 }}
                transition={{ duration: 0.6, repeat: hovered ? Infinity : 0 }}
                aria-hidden="true"
              >
                <path d="M9 18V5l12-2v13" />
                <circle cx="6" cy="18" r="3" />
                <circle cx="18" cy="16" r="3" />
              </motion.svg>
            )}
          </motion.button>
        </div>
      </div>
    </div>
  );
}
