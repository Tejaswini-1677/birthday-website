import { useEffect, useState } from 'react';

interface Photo {
  url: string;
  caption: string;
}

// Stock photos from Pexels (friendship / celebration themed)
const PHOTOS: Photo[] = [
  {
    url: "/image/photo4.jpeg",
    caption: "Where it all began 🌸"
  },
  {
    url: "/image/photo3.jpeg",
    caption: "Endless laughs 😂"
  },
  {
    url: "/image/photo1.jpeg",
    caption: "Our little adventures ✨"
  },
  {
    url: "/image/photo5.jpeg",
    caption: "Always by our side 🤝"
  },
  {
    url: "/image/photo6.jpeg",
    caption: "Forever friends 🎀"
  }
];

export function Gallery({ name }: { name: string }) {
  const [lightbox, setLightbox] = useState<Photo | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setLightbox(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <section id="gallery" className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="reveal text-center text-4xl md:text-5xl font-script font-bold text-rose-600 mb-3">
          Our Beautiful Moments
        </h2>
        <p className="reveal text-center text-gray-600 mb-12 max-w-xl mx-auto">
          Every photo with you is a treasure, {name}. Here's a little walk down memory lane.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {PHOTOS.map((p, i) => (
            <div
              key={i}
              className={`photo-card reveal cursor-pointer rounded-2xl overflow-hidden shadow-lg bg-white p-2 ${
                i % 3 === 0 ? 'rotate-1' : i % 3 === 1 ? '-rotate-1' : 'rotate-0'
              }`}
              style={{ transitionDelay: `${i * 60}ms` }}
              onClick={() => setLightbox(p)}
            >
              <div className="aspect-square overflow-hidden rounded-xl">
                <img
                  src={p.url}
                  alt={p.caption}
                  loading="lazy"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                />
              </div>
              <p className="text-center text-sm text-gray-700 mt-2 font-medium">{p.caption}</p>
            </div>
          ))}
        </div>
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-6 animate-fade-up"
          onClick={() => setLightbox(null)}
        >
          <div className="relative max-w-2xl w-full" onClick={(e) => e.stopPropagation()}>
            <img src={lightbox.url} alt={lightbox.caption} className="w-full rounded-2xl shadow-2xl" />
            <p className="text-center text-white text-xl mt-4 font-script">{lightbox.caption}</p>
            <button
              onClick={() => setLightbox(null)}
              className="absolute -top-4 -right-4 bg-white text-rose-600 rounded-full w-10 h-10 flex items-center justify-center font-bold shadow-lg hover:scale-110 transition"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
