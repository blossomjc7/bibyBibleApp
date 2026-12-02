import React, { useState } from 'react';
import { Sparkles, BookOpen } from 'lucide-react';

const SAMPLES = [
  {
    id: 'david',
    label: '🛡️ David & Goliath',
    ref: '1 Samuel 17',
    chapter: 'Chapter 4: Five Smooth Stones',
    text: 'Young David knelt beside the sparkling brook and picked five smooth little stones.\n"God is bigger than any giant," he smiled bravely, trusting the Lord with all his heart.'
  },
  {
    id: 'daniel',
    label: '🦁 Daniel & the Lions',
    ref: 'Daniel 6',
    chapter: 'Chapter 7: Sleepy Golden Lions',
    text: 'A gentle golden glow filled the stone room as God sent His angel down.\nAll the big lions yawned softly and curled up like sleepy kittens beside Daniel.'
  },
  {
    id: 'joseph',
    label: '🌈 Joseph in Egypt',
    ref: 'Genesis 37–45',
    chapter: 'Chapter 2: The Coat of Many Colors',
    text: 'Joseph spun happily in his bright striped coat woven with love by his father.\nEven through every twist and turn ahead, God had a wonderful plan for Joseph.'
  },
  {
    id: 'noah',
    label: '🕊️ Noah\'s Ark',
    ref: 'Genesis 6–9',
    chapter: 'Chapter 11: A Promise in the Sky',
    text: 'A glowing rainbow arched across the sunlit clouds as the little dove flew home.\n"Look!" cheered Noah to the animals, "God always keeps His promises to us!"'
  }
];

export default function MiniSandbox() {
  const [selected, setSelected] = useState(SAMPLES[0]);

  return (
    <div className="max-w-2xl mx-auto bg-white/90 border border-amber-200 rounded-3xl p-5 sm:p-6 shadow-lg shadow-amber-900/5 text-left">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <span className="text-xs font-extrabold uppercase tracking-wider text-amber-800 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-amber-600" /> Instant 2-Line Bible Page Preview
        </span>
        <span className="text-[11px] font-bold text-amber-700 bg-amber-100 px-2.5 py-0.5 rounded-full">
          {selected.ref}
        </span>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {SAMPLES.map((s) => (
          <button
            key={s.id}
            onClick={() => setSelected(s)}
            className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
              selected.id === s.id
                ? 'bg-amber-500 text-white shadow-sm'
                : 'bg-amber-50 text-amber-900 hover:bg-amber-100 border border-amber-200'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="bg-[#FFFDF7] border border-amber-200/80 rounded-2xl p-5">
        <div className="text-xs font-extrabold text-amber-700 mb-1 flex items-center gap-1.5">
          <BookOpen className="w-3.5 h-3.5" /> {selected.chapter}
        </div>
        <p className="text-base sm:text-lg font-fredoka text-amber-950 whitespace-pre-line leading-relaxed">
          {selected.text}
        </p>
      </div>
    </div>
  );
}
