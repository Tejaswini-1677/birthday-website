import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface CakeProps {
  onCut: () => void;
}

export function Cake({ onCut }: CakeProps) {
  const [blown, setBlown] = useState(false);
  const [cut, setCut] = useState(false);

  const handleBlow = () => {
    if (blown) return;
    setBlown(true);
    setTimeout(() => {
      setCut(true);
      onCut();
    }, 800);
  };

  return (
    <section id="cake" className="relative py-24 px-6 overflow-hidden">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="reveal text-4xl md:text-5xl font-script font-bold text-rose-600 mb-3">
          Make a Wish & Cut the Cake!
        </h2>
        <p className="reveal text-gray-600 mb-12 max-w-xl mx-auto">
          Close your eyes, make a wish, then tap the cake to blow out the candles. 🎂
        </p>

        <div className="reveal relative inline-block">
          {/* Cake */}
          <div className="cake-plate" onClick={handleBlow} role="button" aria-label="Blow out candles">
            {/* Candles */}
            <div className="absolute -top-2 left-1/2 -translate-x-1/2 flex gap-6 z-10">
              {[0, 1, 2].map((i) => (
                <div key={i} className="relative">
                  <div className="candle" />
                  <div className={`flame ${blown ? 'out' : ''}`} style={{ animationDelay: `${i * 0.05}s` }} />
                </div>
              ))}
            </div>

            {/* Top layer */}
            <div
              className="cake-layer"
              style={{ width: 140, height: 60, bottom: 70, background: '#fff0f5', border: '3px solid #fda4bd' }}
            >
              <div className="cake-drip" style={{ background: '#fda4bd' }} />
              {!cut && <div className="absolute inset-x-0 bottom-0 h-1 bg-rose-200/50" />}
            </div>

            {/* Middle layer */}
            <div
              className="cake-layer"
              style={{ width: 200, height: 70, bottom: 0, background: '#fff', border: '3px solid #fb6f9e' }}
            >
              <div className="cake-drip" style={{ background: '#fb6f9e' }} />
              {/* cut slice */}
              {cut && (
                <div
                  className="absolute right-4 top-0"
                  style={{
                    width: 0,
                    height: 0,
                    borderLeft: '24px solid transparent',
                    borderRight: '24px solid transparent',
                    borderTop: '50px solid #fff0f5',
                    transform: 'rotate(15deg) translateY(-2px)',
                  }}
                />
              )}
              {/* decorations */}
              <div className="absolute inset-x-2 bottom-2 flex justify-around">
                {['🍒', '🍓', '🍒', '🍓', '🍒'].map((d, i) => (
                  <span key={i} className="text-sm">{d}</span>
                ))}
              </div>
            </div>

            {/* Plate */}
            <div
              className="absolute left-1/2 -translate-x-1/2 -bottom-3"
              style={{
                width: 240,
                height: 12,
                background: 'linear-gradient(to bottom, #e5e7eb, #d1d5db)',
                borderRadius: '50%',
              }}
            />
          </div>

          {/* Hint */}
          {!blown && (
            <p className="mt-6 text-rose-500 font-medium animate-pulse-soft">
              👆 Tap the cake to blow the candles!
            </p>
          )}
          {cut && (
            <div className="mt-6 animate-bounce-in">
              <p className="text-2xl font-script text-rose-600 font-bold">Yay! Happy Birthday! 🎉</p>
              <p className="text-gray-600 mt-1">The cake is cut — let's celebrate!</p>
            </div>
          )}
        </div>
      </div>

      {cut && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 left-10 text-4xl animate-float">🎈</div>
          <div className="absolute top-20 right-16 text-4xl animate-float-slow">🎊</div>
          <div className="absolute bottom-20 left-1/4 text-4xl animate-wiggle">✨</div>
          <div className="absolute bottom-10 right-1/4 text-4xl animate-float">🎈</div>
        </div>
      )}
    </section>
  );
}

export { Sparkles };
