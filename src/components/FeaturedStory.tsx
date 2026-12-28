'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import BubbleSlider from './BubbleSlider';
import { Article } from '@/types';

interface FeaturedStoryProps {
  article: Article;
}
const slides = ['/feature.jpg', '/hero-cinema.jpg', '/hero-pavilion.jpg', '/atelier-hero.jpg'];
export default function FeaturedStory({ article }: FeaturedStoryProps) {
  const [index, setIndex] = useState(0);
      const [zoom, setZoom] = useState(false);
  const [holding, setHolding] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  const cancel = () => {
    window.clearTimeout(timer.current);
    setHolding(false);
  };

  const start = () => {
    cancel();
    setHolding(true);
    timer.current = window.setTimeout(() => {
      setZoom(true);
      setHolding(false);
    }, 800);
  };

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'Shift' && !e.repeat) start();
      if (e.key === 'Escape') setZoom(false);
    };
    const up = (e: KeyboardEvent) => e.key === 'Shift' && cancel();
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
      window.clearTimeout(timer.current);
    };
  }, []);
  if (!article) return null;

  return (
    <section id="featured-story" className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 py-16 sm:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* LEFT COLUMN 40%: Editorial Text Narrative (Exact User Mockup Reference) */}
        <div className="lg:col-span-5 space-y-6">
          <span className="font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-[#8F725A] block font-medium">
            Featured Story
          </span>

          <Link href={`/articles/${article.slug}`} className="block group">
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-5xl text-[#161514] font-normal leading-[1.12] tracking-tight group-hover:text-[#8F725A] transition-colors">
              {article.title}
            </h2>
          </Link>

          <p className="text-sm sm:text-base text-[#5C5852] font-light leading-relaxed max-w-md">
            {article.excerpt}
          </p>

          <div className="pt-4">
            <Link
              href={`/articles/${article.slug}`}
              className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.25em] font-medium text-[#161514] border-b border-[#161514] pb-1 hover:text-[#8F725A] hover:border-[#8F725A] transition-colors"
            >
              <span>Read The Story</span>
              <span>→</span>
            </Link>
          </div>
        </div>

        {/* RIGHT COLUMN 60%: Landscape Architectural Photo (Exact User Mockup Reference) */}
                <div className="lg:col-span-7 space-y-4">
          <div className="relative">
            <Link href={`/articles/${article.slug}`} className="block">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#ECEAE2]">
                <BubbleSlider images={slides} index={index} alt={article.title} />
              </div>
            </Link>

            <button type="button" aria-label="Sebelumnya" className="absolute left-2 top-1/2 -translate-y-1/2 p-3 text-xl text-white/70 hover:text-white drop-shadow cursor-pointer" onClick={() => setIndex((index + 3) % 4)}>‹</button>
            <button type="button" aria-label="Berikutnya" className="absolute right-2 top-1/2 -translate-y-1/2 p-3 text-xl text-white/70 hover:text-white drop-shadow cursor-pointer" onClick={() => setIndex((index + 1) % 4)}>›</button>

            <button
              type="button"
              onPointerDown={start}
              onPointerUp={cancel}
              onPointerLeave={cancel}
              onPointerCancel={cancel}
              onContextMenu={(e) => e.preventDefault()}
              className="absolute bottom-3 right-3 select-none touch-none text-[10px] uppercase tracking-[0.2em] text-white drop-shadow cursor-pointer"
            >
              Hold to <em className="font-serif text-xs">Shift</em> ↗
              <span className={`block h-px bg-white mt-1 ${holding ? 'w-full transition-all duration-[800ms] ease-linear' : 'w-0'}`} />
            </button>
          </div>

          <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.25em] text-[#7A766F] pt-2">
            <span>{article.category?.name || 'Architecture'} · {article.reading_time}</span>
            <span>0{index + 1} / 04</span>
          </div>
        </div>
      </div>

      {zoom && (
        <div className="fixed inset-0 z-[60] bg-[#0F0F0D] flex items-center justify-center p-6">
          <button type="button" onClick={() => setZoom(false)} className="absolute top-6 right-8 flex items-center gap-3 text-xs text-[#ECEAE2] cursor-pointer">
            Close <span className="w-6 h-px bg-[#ECEAE2]" />
          </button>
          <figure className="w-fit max-w-full">
            <img src={slides[index]} alt={article.title} className="max-h-[65vh] max-w-full" />
            <figcaption className="mt-4">
              <p className="font-serif text-xl text-[#ECEAE2]">{article.title}</p>
              <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-[#8a877f]">{article.category?.name || 'Architecture'}</p>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}