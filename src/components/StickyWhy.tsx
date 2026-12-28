'use client';

import React, { useEffect, useRef, useState } from 'react';

const items = [
  {
    title: 'Place',
    head: 'Real buildings,',
    accent: 'closely observed.',
    text: 'Every story starts with a street, house or public space that the writer knows first-hand. We care about where a building stands, who uses it and how it has changed over the years.',
    points: ['A clear location for every story', 'Original photos by the writer', 'Old and new buildings are both welcome'],
    image: '/feature.jpg',
  },
  {
    title: 'Voice',
    head: 'Written by citizens,',
    accent: 'not only experts.',
    text: 'Residents, students and designers see the city in different ways. Anyone can share a field note, a photo essay or a concern about a place in their neighbourhood.',
    points: ['Open to readers who register', 'Short notes and long essays accepted', 'Comments keep the discussion going'],
    image: '/hero-pavilion.jpg',
  },
  {
    title: 'Trust',
    head: 'Reviewed first,',
    accent: 'then published.',
    text: 'Each submission waits for an editor before it appears on the site. The editor checks the facts, the photo credits and the clarity of the writing, then approves it or sends it back with notes.',
    points: ['Editor review before publishing', 'Photo credits are checked', 'Corrections can be requested by anyone'],
    image: '/hero-cinema.jpg',
  },
];

export default function StickyWhy() {
  const blocks = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
        });
      },
      { rootMargin: '-50% 0px -50% 0px' }
    );
    blocks.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="bg-[#F5EFE3] px-6 sm:px-12 lg:px-32 py-24">
      <div className="max-w-[1200px] mx-auto">
        <h2 className="font-serif text-5xl sm:text-7xl text-[#161514]">Why SASANA RUPA</h2>
        <p className="font-serif text-2xl sm:text-3xl mt-6 pb-16 border-b border-[#E2DFD6]">
          Three reasons <em className="text-[#8F725A]">to read and write with us.</em>
        </p>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
                    <div className="hidden lg:block">
            <div className="sticky top-[15vh] mt-16">
              <div className="relative h-[65vh] p-2">
                <span className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#7A766F]" />
                <span className="absolute top-0 right-0 w-3 h-3 border-t border-r border-[#7A766F]" />
                <span className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-[#7A766F]" />
                <span className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#7A766F]" />
                <div className="relative h-full overflow-hidden">
                  {items.map((item, i) => (
                    <img
                      key={item.title}
                      src={item.image}
                      alt={item.title}
                      className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${i === active ? 'opacity-100' : 'opacity-0'}`}
                    />
                  ))}
                </div>
              </div>
              <div className="flex justify-between mt-4 text-xs uppercase tracking-widest text-[#7A766F]">
                <span>Reason 0{active + 1}</span>
                <span className="font-serif italic normal-case tracking-normal text-sm">{items[active].title} / Sasana Rupa</span>
              </div>
            </div>
          </div>

          <div>
            {items.map((item, i) => (
              <div
                key={item.title}
                data-index={i}
                ref={(el) => { blocks.current[i] = el; }}
                className="min-h-screen flex flex-col justify-center py-16"
              >
                <img src={item.image} alt="" className="lg:hidden w-full aspect-[4/3] object-cover mb-8" />
                <span className="text-xs tracking-widest text-[#7A766F]">0{i + 1}</span>
                <p className="font-serif italic text-5xl sm:text-6xl text-[#8F725A] my-4">{item.title}</p>
                <h3 className="font-serif text-3xl sm:text-4xl leading-tight">
                  {item.head}<br /><em className="text-[#8F725A]">{item.accent}</em>
                </h3>
                <p className="mt-6 text-base leading-8 text-[#5C5852]">{item.text}</p>
                <ul className="mt-8 space-y-3 text-sm text-[#7A766F]">
                  {item.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}