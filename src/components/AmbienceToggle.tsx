import { useCallback, useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

/** My Heart Will Go On — loops in background */
const LOCAL_SONG = "/my-heart-will-go-on.mp3";
const TARGET_VOLUME = 0.95;
const FADE_MS = 1200;
const AUTO_PLAY_DELAY_MS = 200;

type AmbienceToggleProps = {
  /** Start as soon as true (page ready / loader done) */
  playWhenReady?: boolean;
};

export function AmbienceToggle({ playWhenReady = false }: AmbienceToggleProps) {
  const [on, setOn] = useState(false);
  const [busy, setBusy] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRef = useRef<number | null>(null);
  const userMutedRef = useRef(false);
  const startedRef = useRef(false);
  const tryingRef = useRef(false);

  const clearFade = () => {
    if (fadeRef.current != null) {
      cancelAnimationFrame(fadeRef.current);
      fadeRef.current = null;
    }
  };

  const stopAudio = useCallback(() => {
    clearFade();
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    audio.currentTime = 0;
    audio.src = "";
    audioRef.current = null;
  }, []);

  useEffect(() => {
    return () => stopAudio();
  }, [stopAudio]);

  const fadeVolume = (audio: HTMLAudioElement, to: number, done?: () => void) => {
    clearFade();
    const from = audio.volume;
    const start = performance.now();

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / FADE_MS);
      audio.volume = from + (to - from) * t;
      if (t < 1) {
        fadeRef.current = requestAnimationFrame(step);
      } else {
        fadeRef.current = null;
        done?.();
      }
    };
    fadeRef.current = requestAnimationFrame(step);
  };

  const ensureAudio = () => {
    if (audioRef.current) return audioRef.current;
    const audio = new Audio(LOCAL_SONG);
    audio.preload = "auto";
    audio.loop = true;
    audio.volume = 0;
    audioRef.current = audio;
    return audio;
  };

  /* play() must run in the same turn as the click, or the browser blocks it */
  const playFromGesture = useCallback(() => {
    if (userMutedRef.current) return;
    const audio = ensureAudio();
    if (!audio.paused) {
      setOn(true);
      startedRef.current = true;
      return;
    }

    const playAttempt = audio.play();
    startedRef.current = true;
    void playAttempt
      .then(() => {
        if (audioRef.current !== audio || userMutedRef.current) return;
        fadeVolume(audio, TARGET_VOLUME);
        setOn(true);
      })
      .catch(() => {
        startedRef.current = false;
        setOn(false);
      });
  }, []);

  const startSong = useCallback(async () => {
    const audio = ensureAudio();
    if (!audio.paused) {
      setOn(true);
      startedRef.current = true;
      return;
    }
    await audio.play();
    fadeVolume(audio, TARGET_VOLUME);
    setOn(true);
    startedRef.current = true;
  }, []);

  const tryPlay = useCallback(async () => {
    if (userMutedRef.current || tryingRef.current) return;
    if (startedRef.current && audioRef.current && !audioRef.current.paused) return;

    tryingRef.current = true;
    setBusy(true);
    try {
      await startSong();
    } catch {
      startedRef.current = false;
      setOn(false);
    } finally {
      tryingRef.current = false;
      setBusy(false);
    }
  }, [startSong]);

  /* Try autoplay as soon as page is ready */
  useEffect(() => {
    if (!playWhenReady || userMutedRef.current) return;

    const timer = window.setTimeout(() => {
      void tryPlay();
    }, AUTO_PLAY_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, [playWhenReady, tryPlay]);

  /* Preload so the first click can start playback immediately */
  useEffect(() => {
    ensureAudio();
  }, []);

  /* Start on the first click anywhere, not only on the door button */
  useEffect(() => {
    if (!playWhenReady) return;

    const onInteract = (event: Event) => {
      if (userMutedRef.current) return;
      const target = event.target;
      if (target instanceof Element && target.closest("[data-ambience-toggle]")) return;
      if (startedRef.current && audioRef.current && !audioRef.current.paused) return;
      playFromGesture();
    };

    document.addEventListener("pointerdown", onInteract, { passive: true });
    document.addEventListener("keydown", onInteract);
    document.addEventListener("touchstart", onInteract, { passive: true });

    return () => {
      document.removeEventListener("pointerdown", onInteract);
      document.removeEventListener("keydown", onInteract);
      document.removeEventListener("touchstart", onInteract);
    };
  }, [playWhenReady, playFromGesture]);

  const toggle = async () => {
    if (busy) return;

    if (on) {
      userMutedRef.current = true;
      setBusy(true);
      const audio = audioRef.current;
      if (audio) {
        fadeVolume(audio, 0, () => {
          stopAudio();
          setOn(false);
          setBusy(false);
          startedRef.current = false;
        });
      } else {
        setOn(false);
        setBusy(false);
      }
      return;
    }

    userMutedRef.current = false;
    setBusy(true);
    try {
      await startSong();
    } catch {
      stopAudio();
      setOn(false);
      startedRef.current = false;
    } finally {
      setBusy(false);
    }
  };

  return (
    <button
      type="button"
      data-ambience-toggle=""
      onClick={toggle}
      disabled={busy}
      title={on ? "Mute — My Heart Will Go On" : "Play — My Heart Will Go On (loop)"}
      aria-label={on ? "Mute background music" : "Play My Heart Will Go On"}
      className="fixed bottom-5 right-5 z-50 size-12 rounded-full bg-card/80 backdrop-blur border border-border shadow-soft flex items-center justify-center text-gold hover:bg-card transition disabled:opacity-60"
    >
      {on ? <Volume2 className="size-5" /> : <VolumeX className="size-5" />}
    </button>
  );
}
