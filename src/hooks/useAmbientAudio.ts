import { useCallback, useEffect, useRef, useState } from 'react';

interface UseAmbientAudioResult {
  isPlaying: boolean;
  isAvailable: boolean;
  toggleAudio: () => void;
}

/**
 * Manages optional ambient background audio playback.
 * Starts muted/paused to respect browser autoplay policies and handles missing audio gracefully.
 */
export function useAmbientAudio(audioSrc: string): UseAmbientAudioResult {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isAvailable, setIsAvailable] = useState(Boolean(audioSrc));

  useEffect(() => {
    if (!audioSrc) {
      setIsAvailable(false);
      return;
    }

    const audio = new Audio(audioSrc);
    audio.loop = true;
    audio.volume = 0.25;
    audio.preload = 'none';

    const handleError = () => {
      setIsAvailable(false);
      setIsPlaying(false);
    };

    const handleEnded = () => setIsPlaying(false);

    audio.addEventListener('error', handleError);
    audio.addEventListener('ended', handleEnded);
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.removeEventListener('error', handleError);
      audio.removeEventListener('ended', handleEnded);
      audioRef.current = null;
    };
  }, [audioSrc]);

  const toggleAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !isAvailable) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    audio
      .play()
      .then(() => {
        setIsPlaying(true);
      })
      .catch(() => {
        setIsPlaying(false);
      });
  }, [isAvailable, isPlaying]);

  return { isPlaying, isAvailable, toggleAudio };
}
