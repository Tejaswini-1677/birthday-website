import { useEffect, useMemo, useState } from 'react';

const BALLOON_COLORS = ['#f43f7e', '#fb6f9e', '#fda4bd', '#fbcfe8', '#fde68a', '#a7f3d0', '#bfdbfe'];

export function Balloons({ count = 12 }: { count?: number }) {
  const balloons = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        left: `${(i * 100) / count + Math.random() * 5}%`,
        color: BALLOON_COLORS[i % BALLOON_COLORS.length],
        delay: `${Math.random() * 8}s`,
        duration: `${8 + Math.random() * 6}s`,
        scale: 0.7 + Math.random() * 0.6,
      })),
    [count]
  );

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {balloons.map((b, i) => (
        <div
          key={i}
          className="balloon"
          style={{
            left: b.left,
            background: `radial-gradient(circle at 30% 30%, ${b.color}, ${b.color}cc)`,
            color: b.color,
            animationDelay: b.delay,
            animationDuration: b.duration,
            transform: `scale(${b.scale})`,
          }}
        />
      ))}
    </div>
  );
}

export function Confetti({ active }: { active: boolean }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: 80 }).map((_, i) => ({
        left: `${Math.random() * 100}%`,
        bg: BALLOON_COLORS[i % BALLOON_COLORS.length],
        delay: `${Math.random() * 4}s`,
        duration: `${3 + Math.random() * 4}s`,
        size: 6 + Math.random() * 10,
        rounded: Math.random() > 0.5,
      })),
    []
  );

  if (!active) return null;
  return (
    <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden">
      {pieces.map((p, i) => (
        <div
          key={i}
          className="confetti"
          style={{
            left: p.left,
            background: p.bg,
            width: p.size,
            height: p.size,
            borderRadius: p.rounded ? '50%' : '2px',
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        />
      ))}
    </div>
  );
}

export function Sparkles() {
  const sparkles = useMemo(
    () =>
      Array.from({ length: 25 }).map(() => ({
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        delay: `${Math.random() * 3}s`,
        size: 8 + Math.random() * 14,
      })),
    []
  );
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {sparkles.map((s, i) => (
        <div
          key={i}
          className="sparkle-star text-rose-300"
          style={{ top: s.top, left: s.left, fontSize: s.size, animationDelay: s.delay }}
        >
          ✦
        </div>
      ))}
    </div>
  );
}

export function useReveal() {
  const [, setTick] = useState(0);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('visible');
        });
      },
      { threshold: 0.15 }
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    setTick((t) => t + 1);
    return () => observer.disconnect();
  }, []);
}
