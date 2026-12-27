'use client';

import React, { useRef } from 'react';

export default function TiltImage({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);

  const move = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width - 0.5;
    const y = (e.clientY - box.top) / box.height - 0.5;
    el.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg) scale(1.04)`;
  };

  const reset = () => {
    if (ref.current) ref.current.style.transform = '';
  };

    return (
    <div onMouseMove={move} onMouseLeave={reset} className="h-full w-full" style={{ perspective: 900 }}>
      <div ref={ref} className="h-full w-full transition-transform duration-200 ease-out">
        <img src={src} alt={alt} className="h-full w-full object-cover" />
      </div>
    </div>
  );
}