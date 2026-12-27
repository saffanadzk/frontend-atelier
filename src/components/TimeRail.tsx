'use client';

import React, { useEffect, useState } from 'react';

const marks = [
  { name: 'Noon', label: 'Daylight', time: '11:53', at: 0 },
  { name: 'Golden', label: 'Golden Hour', time: '17:38', at: 0.48 },
  { name: 'Sunset', label: 'Sunset', time: '18:08', at: 0.62 },
  { name: 'Blue', label: 'Blue Hour', time: '18:22', at: 0.74 },
  { name: 'Dusk', label: 'Dusk', time: '18:31', at: 0.86 },
  { name: 'Night', label: 'Night', time: '18:57', at: 1 },
];

const toMin = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));

export default function TimeRail() {
  const [p, setP] = useState(0);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const section = document.getElementById('featured-story');
      if (!section) return;
      const start = section.getBoundingClientRect().top + window.scrollY - window.innerHeight / 2;
      const end = document.documentElement.scrollHeight - window.innerHeight;
      setShow(window.scrollY >= start);
      setP(Math.min(1, Math.max(0, (window.scrollY - start) / (end - start))));
    };
    onScroll();
    window.addEventListener('scroll', onScroll);
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const next = marks.findIndex((m) => m.at > p);
  const current = next === -1 ? marks.length - 1 : next - 1;
  const a = marks[current];
  const b = marks[current + 1] ?? a;
  const part = b === a ? 0 : (p - a.at) / (b.at - a.at);
  const min = Math.round(toMin(a.time) + part * (toMin(b.time) - toMin(a.time)));
  const clock = `${Math.floor(min / 60)}:${String(min % 60).padStart(2, '0')}`;

  return (
    <aside
      className={`hidden lg:block fixed !m-0 left-3 top-1/2 -translate-y-1/2 z-30 bg-[#F5EFE3]/95 px-2 py-4 w-24 text-[9px] uppercase tracking-widest pointer-events-none transition-opacity duration-500 ${
        show ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <p className="text-[#161514]">Jakarta</p>
      <div className="relative h-64 my-4 ml-1 border-l border-[#A8A49C]">
        {marks.map((m, i) => (
          <div
            key={m.name}
            className={`absolute left-0 -translate-y-1/2 flex items-center gap-2 transition-colors duration-300 ${
              i === current ? 'text-[#8F5E14] font-bold' : 'text-[#9A968E]'
            }`}
            style={{ top: `${m.at * 100}%` }}
          >
            <span className={`h-px bg-current ${i === current ? 'w-3' : 'w-2'}`} />
            <span className="leading-tight">{m.name}<br />{m.time}</span>
          </div>
        ))}
        <span
          className="absolute -left-[5px] w-2.5 h-2.5 -translate-y-1/2 rounded-full bg-[#8F5E14]"
          style={{ top: `${p * 100}%` }}
        />
      </div>
      <p className="font-serif text-lg text-[#161514]">{clock}</p>
      <p className="mt-1 text-[#8F5E14]">{a.label}</p>
    </aside>
  );
}