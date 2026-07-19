import { useEffect, useState } from 'react';
import { Balloons, Confetti, Sparkles, useReveal } from './components/Effects';
import { MusicButton, useBirthdayMusic } from './components/Music';
import { Gallery } from './components/Gallery';
import { Cake } from './components/Cake';
import { Wishes } from './components/Wishes';
import { Cake as CakeIcon, Camera, Gift, Heart, Sparkles as SparklesIcon } from 'lucide-react';

const FRIEND_NAME = 'srushti'; // 💖 change this to your best friend's name

function Hero({ name, onCelebrate }: { name: string; onCelebrate: () => void }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setShow(true), 200);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">
      <Sparkles />

      <div className={`relative z-10 transition-all duration-1000 ${show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="animate-float mb-6">
          <span className="text-7xl md:text-8xl inline-block animate-wiggle">🎂</span>
        </div>

        <p className="text-rose-500 font-medium tracking-widest uppercase text-sm md:text-base mb-4">
          A special day for a special person
        </p>

        <h1 className="font-pacifico text-5xl md:text-7xl lg:text-8xl shimmer-text mb-4 leading-tight">
          Happy Birthday
        </h1>
        <h2 className="font-script text-4xl md:text-6xl text-rose-600 font-bold mb-8 animate-pop-in">
          {name}! 💕
        </h2>

        <p className="max-w-xl text-gray-700 text-lg md:text-xl mb-10 leading-relaxed">
          To my friend by heart,  crazy girl —
          today the whole world celebrates <span className="text-rose-600 font-semibold">you</span>.
        </p>

        <button
          onClick={onCelebrate}
          className="group relative inline-flex items-center gap-3 bg-rose-500 hover:bg-rose-600 text-white font-medium px-8 py-4 rounded-full shadow-xl transition-all hover:scale-110 hover:shadow-2xl"
        >
          <SparklesIcon size={20} className="group-hover:rotate-12 transition" />
          Let's Celebrate!
          <Heart size={18} className="fill-white" />
        </button>

        <div className="mt-16 flex justify-center gap-8 text-rose-400 animate-float-slow">
          <span className="text-4xl">🎈</span>
          <span className="text-4xl">🎉</span>
          <span className="text-4xl">🎀</span>
          <span className="text-4xl">🎁</span>
          <span className="text-4xl">🎈</span>
        </div>
      </div>

      {/* scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-rose-400 animate-bounce">
        <div className="flex flex-col items-center gap-1">
          <span className="text-xs tracking-widest">SCROLL</span>
          <span className="text-2xl">↓</span>
        </div>
      </div>
    </section>
  );
}

function Timeline() {
  const moments = [
    { icon: Camera, title: 'The First Hello', text: 'The day we met, I had no idea you would become my friemd.' },
    { icon: Heart, title: 'Became Family', text: 'From stranger to friend — bonded by laughter, tears & endless talks.' },
    { icon: Gift, title: 'Countless Memories', text: 'Every moment with you is a gift I will cherish forever.' },
    { icon: CakeIcon, title: 'Today, You!', text: 'And here we are, celebrating the most beautiful soul I know.' },
  ];
  return (
    <section className="relative py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="reveal text-center text-4xl md:text-5xl font-script font-bold text-rose-600 mb-16">
          Our Story
        </h2>
        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-rose-200 md:-translate-x-1/2 rounded-full" />
          {moments.map((m, i) => (
            <div
              key={i}
              className={`reveal relative flex items-center mb-12 ${
                i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="hidden md:block flex-1" />
              <div className="absolute left-4 md:left-1/2 -translate-x-1/2 z-10">
                <div className="w-10 h-10 rounded-full bg-rose-500 text-white flex items-center justify-center shadow-lg ring-4 ring-rose-100">
                  <m.icon size={18} />
                </div>
              </div>
              <div className="flex-1 ml-14 md:ml-0 md:px-8">
                <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition border border-rose-100">
                  <h3 className="font-script text-2xl text-rose-600 font-bold mb-2">{m.title}</h3>
                  <p className="text-gray-700">{m.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer({ name }: { name: string }) {
  return (
    <footer className="relative py-16 px-6 text-center bg-gradient-to-b from-transparent to-rose-100">
      <div className="max-w-xl mx-auto">
        <Heart size={36} className="text-rose-500 fill-rose-500 mx-auto mb-4 animate-pulse-soft" />
        <p className="font-script text-3xl text-rose-600 font-bold mb-3">
          Happy Birthday, {name}!
        </p>
        <p className="text-gray-600 leading-relaxed">
          Thank you for being you. Here's to many more years of laughter, love & adventures together.
          I love you to the moon and back. 🌙💫
        </p>
        <p className="mt-6 text-sm text-rose-400 font-medium">
          Made with 💗 just for you
        </p>
      </div>
    </footer>
  );
}

function App() {
  useReveal();
  const { playing, start, stop } = useBirthdayMusic();
  const [celebrate, setCelebrate] = useState(false);

  const handleCelebrate = () => {
    setCelebrate(true);
    if (!playing) start();
    setTimeout(() => setCelebrate(false), 6000);
  };

  const toggleMusic = () => (playing ? stop() : start());

  return (
    <div className="relative min-h-screen">
      <Balloons count={14} />
      <Confetti active={celebrate} />

      <MusicButton playing={playing} onToggle={toggleMusic} />

      <div className="relative z-10">
        <Hero name={FRIEND_NAME} onCelebrate={handleCelebrate} />
        <Timeline />
        <Gallery name={FRIEND_NAME} />
        <Cake onCut={() => setCelebrate(true)} />
        <Wishes />
        <Footer name={FRIEND_NAME} />
      </div>
    </div>
  );
}

export default App;
