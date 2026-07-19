import { useState } from 'react';
import { Heart, Send } from 'lucide-react';

interface Wish {
  id: number;
  from: string;
  message: string;
}

const SEED_WISHES: Wish[] = [
  { id: 1, from: 'Your Best Friend', message: 'Happy Birthday to the most amazing person in my life. You make every day brighter just by being you. I love you endlessly! 💖' },
  { id: 2, from: 'Me, again', message: 'May this year bring you all the happiness your heart can hold. You deserve the world and more. 🌍✨' },
];

export function Wishes() {
  const [wishes, setWishes] = useState<Wish[]>(SEED_WISHES);
  const [from, setFrom] = useState('');
  const [message, setMessage] = useState('');

  const addWish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    setWishes([{ id: Date.now(), from: from.trim() || 'Anonymous', message: message.trim() }, ...wishes]);
    setFrom('');
    setMessage('');
  };

  return (
    <section id="wishes" className="relative py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <h2 className="reveal text-center text-4xl md:text-5xl font-script font-bold text-rose-600 mb-3">
          Birthday Wishes
        </h2>
        <p className="reveal text-center text-gray-600 mb-12">Leave a wish for the birthday girl! 💌</p>

        <form onSubmit={addWish} className="reveal bg-white/80 backdrop-blur rounded-2xl shadow-lg p-6 mb-10 border border-rose-100">
          <input
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            placeholder="Your name"
            className="w-full mb-3 px-4 py-3 rounded-xl border border-rose-200 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none transition"
          />
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write your birthday wish..."
            rows={3}
            className="w-full mb-3 px-4 py-3 rounded-xl border border-rose-200 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 outline-none transition resize-none"
          />
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-rose-500 hover:bg-rose-600 text-white font-medium py-3 rounded-xl transition hover:scale-[1.02] shadow-md"
          >
            <Send size={18} /> Send Wish
          </button>
        </form>

        <div className="space-y-4">
          {wishes.map((w, i) => (
            <div
              key={w.id}
              className="reveal bg-white rounded-2xl shadow-md p-5 border-l-4 border-rose-400 hover:shadow-lg transition"
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              <div className="flex items-center gap-2 mb-2">
                <Heart size={16} className="text-rose-500 fill-rose-500" />
                <span className="font-semibold text-rose-700">{w.from}</span>
              </div>
              <p className="text-gray-700 leading-relaxed">{w.message}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
