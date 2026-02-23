import { useEffect, useRef, useState, useCallback } from 'react';

const LS_KEY = 'lixi_bgm_enabled';

export function useBgm(src, defaultEnabled = true) {
  const audioRef = useRef(null);
  const hasTriedAutoplay = useRef(false);

  const [playing, setPlaying] = useState(() => {
    const saved = localStorage.getItem(LS_KEY);
    return saved == null ? defaultEnabled : saved === '1';
  });

  useEffect(() => {
    const audio = new Audio(src);
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0.3;
    audioRef.current = audio;

    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);

    return () => {
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.pause();
      audio.src = '';
      audioRef.current = null;
    };
  }, [src]);

  // Try autoplay once (will fail on many browsers)
  useEffect(() => {
    if (hasTriedAutoplay.current) return;
    hasTriedAutoplay.current = true;
    const audio = audioRef.current;
    if (!audio || !playing) return;

    audio.play().catch(() => {
      // Autoplay blocked -> wait for user gesture (we don't auto-start anymore)
    });
  }, [playing]);

  const start = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      await audio.play();
      localStorage.setItem(LS_KEY, '1');
      setPlaying(true);
    } catch (e) {
      // still blocked
    }
  }, []);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().catch(() => {});
      localStorage.setItem(LS_KEY, '1');
    } else {
      audio.pause();
      localStorage.setItem(LS_KEY, '0');
    }
  }, []);

  return { playing, toggle, start };
}