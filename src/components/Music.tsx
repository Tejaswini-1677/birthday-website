import { useEffect, useRef, useState } from 'react';
import { Music, Music2, Volume2, VolumeX } from 'lucide-react';

// A cheerful royalty-free style melody generated with the Web Audio API.
export function useBirthdayMusic() {
  const ctxRef = useRef<AudioContext | null>(null);
  const [playing, setPlaying] = useState(false);
  const intervalRef = useRef<number | null>(null);

  const ensureCtx = () => {
    if (!ctxRef.current) {
      const Ctx = window.AudioContext || (window as any).webkitAudioContext;
      ctxRef.current = new Ctx();
    }
    return ctxRef.current!;
  };

  const playNote = (freq: number, start: number, dur: number, type: OscillatorType = 'triangle', gain = 0.15) => {
    const ctx = ctxRef.current!;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    g.gain.setValueAtTime(0, ctx.currentTime + start);
    g.gain.linearRampToValueAtTime(gain, ctx.currentTime + start + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + start + dur);
    osc.connect(g).connect(ctx.destination);
    osc.start(ctx.currentTime + start);
    osc.stop(ctx.currentTime + start + dur);
  };

  // "Happy Birthday" melody notes (Hz)
  const G = 392, A = 440, Bb = 466.16, B = 493.88, C = 523.25, D = 587.33, Eb = 622.25, F = 698.46, G5 = 783.99;
  const melody: [number, number][] = [
    [C, 0.3], [C, 0.5], [D, 0.7], [C, 1.1], [F, 1.5], [Eb, 1.9],
    [C, 2.5], [C, 2.7], [D, 2.9], [C, 3.3], [G, 3.7], [F, 4.1],
    [C, 4.7], [C, 4.9], [G5, 5.1], [F, 5.5], [Eb, 5.9], [D, 6.3],
    [Bb, 6.9], [Bb, 7.1], [A, 7.3], [F, 7.5], [G, 7.7], [F, 8.3],
  ];

  const playOnce = () => {
    ensureCtx();
    melody.forEach(([f, t]) => playNote(f, t, 0.4));
    // soft bass
    playNote(G / 2, 0, 1.5, 'sine', 0.05);
    playNote(C / 2, 1.5, 1.5, 'sine', 0.05);
    playNote(F / 2, 3.5, 1.5, 'sine', 0.05);
    playNote(G / 2, 5, 1.5, 'sine', 0.05);
  };

  const start = () => {
    ensureCtx();
    if (ctxRef.current!.state === 'suspended') ctxRef.current!.resume();
    playOnce();
    setPlaying(true);
    intervalRef.current = window.setInterval(playOnce, 9000);
  };

  const stop = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setPlaying(false);
  };

  useEffect(() => () => stop(), []);

  return { playing, start, stop };
}

export function MusicButton({ playing, onToggle }: { playing: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      className={`music-btn fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full px-5 py-3 font-medium text-white shadow-lg transition-all hover:scale-110 ${
        playing ? 'bg-rose-500' : 'bg-rose-400'
      }`}
      aria-label={playing ? 'Pause music' : 'Play music'}
    >
      {playing ? <Volume2 size={20} /> : <VolumeX size={20} />}
      <Music2 size={18} className={playing ? 'animate-spin' : ''} />
      <span className="hidden sm:inline">{playing ? 'Music On' : 'Play Music'}</span>
    </button>
  );
}

export { Music, Music2 };
