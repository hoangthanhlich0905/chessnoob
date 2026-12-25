import { useCallback, useEffect, useRef } from 'react';

export type SoundEffect = 'move' | 'capture' | 'check' | 'correct' | 'wrong';

const BASE = import.meta.env.BASE_URL;

export function useSound(enabled: boolean) {
  const poolRef = useRef<Partial<Record<SoundEffect, HTMLAudioElement>>>({});

  useEffect(() => {
    const names: SoundEffect[] = ['move', 'capture', 'check', 'correct', 'wrong'];
    for (const name of names) {
      if (!poolRef.current[name]) {
        const audio = new Audio(`${BASE}sounds/${name}.wav`);
        audio.preload = 'auto';
        poolRef.current[name] = audio;
      }
    }
  }, []);

  const play = useCallback(
    (name: SoundEffect) => {
      if (!enabled) return;
      const audio = poolRef.current[name];
      if (!audio) return;
      try {
        audio.currentTime = 0;
        void audio.play();
      } catch {
        // Ignore autoplay restrictions before user gesture
      }
    },
    [enabled],
  );

  return { play };
}
