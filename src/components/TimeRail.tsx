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
      const y = window.scrollY;
      const half = window.innerHeight / 2;
      const end = document.documentElement.scrollHeight - window.innerHeight;
      const topOf = (el: Element) => el.getBoundingClientRect().top + y;

      const start = topOf(section) - half;
      const process = document.getElementById('process');
      const quote = document.getElementById('curatorial');
      const night = quote ? Math.min(end, topOf(quote) - half) : end;
      const dusk = process ? topOf(process) - half : start + (night - start) * 0.86;

      let value = 1;
      if (y < dusk) value = ((y - start) / (dusk - start)) * 0.86;
      else if (y < night) value = 0.86 + ((y - dusk) / (night - dusk)) * 0.13;
      setP(Math.min(1, Math.max(0, value)));

      const footer = document.querySelector('footer');
      const nearFooter = footer ? footer.getBoundingClientRect().top < window.innerHeight * 0.75 : false;
      setShow(y >= start && !nearFooter);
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
    useEffect(() => {
    document.documentElement.dataset.phase = a.name;
    return () => {
      delete document.documentElement.dataset.phase;
    };
  }, [a.name]);
  const b = marks[current + 1] ?? a;
  const part = b === a ? 0 : (p - a.at) / (b.at - a.at);
  const min = Math.round(toMin(a.time) + part * (toMin(b.time) - toMin(a.time)));
  const clock = `${Math.floor(min / 60)}:${String(min % 60).padStart(2, '0')}`;

  return (
    <aside
      className={`time-rail hidden lg:block fixed !m-0 left-3 top-1/2 -translate-y-1/2 z-30 bg-[#F5EFE3]/95 px-2 py-4 w-24 text-[9px] uppercase tracking-widest pointer-events-none transition-opacity duration-500 ${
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