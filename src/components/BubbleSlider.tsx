'use client';

import React, { useEffect, useRef } from 'react';

export default function BubbleSlider({ images, index, alt }: { images: string[]; index: number; alt: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shown = useRef(index);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    let frame = 0;
    let cancelled = false;
    const w = (canvas.width = canvas.clientWidth);
    const h = (canvas.height = canvas.clientHeight);

    const load = (src: string) =>
      new Promise<HTMLImageElement>((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = src;
      });

    const cover = (img: HTMLImageElement) => {
      const s = Math.max(w / img.width, h / img.height);
      ctx.drawImage(img, (w - img.width * s) / 2, (h - img.height * s) / 2, img.width * s, img.height * s);
    };

    Promise.all([load(images[shown.current]), load(images[index])]).then(([from, to]) => {
      if (cancelled) return;
      if (shown.current === index) return cover(to);

            const size = 12;
      cover(from);
      const a = ctx.getImageData(0, 0, w, h).data;
      cover(to);
      const b = ctx.getImageData(0, 0, w, h).data;

      const dots: { x: number; y: number; cx: number; cy: number; from: string; to: string }[] = [];
      for (let y = size / 2; y < h; y += size) {
        for (let x = size / 2; x < w; x += size) {
          const i = (Math.floor(y) * w + Math.floor(x)) * 4;
          const angle = Math.random() * Math.PI * 2;
          const radius = Math.sqrt(Math.random()) * 60;
          dots.push({
            x,
            y,
            cx: w / 2 + Math.cos(angle) * radius,
            cy: h / 2 + Math.sin(angle) * radius,
            from: `rgb(${a[i]},${a[i + 1]},${a[i + 2]})`,
            to: `rgb(${b[i]},${b[i + 1]},${b[i + 2]})`,
          });
        }
      }

      cover(from);
      const ease = (n: number) => (n < 0.5 ? 4 * n * n * n : 1 - Math.pow(-2 * n + 2, 3) / 2);
      const start = performance.now();

      const draw = (now: number) => {
        const t = Math.min((now - start) / 2200, 1);
        const gathering = t < 0.5;
        const k = ease(gathering ? t * 2 : (t - 0.5) * 2);
        const g = gathering ? k : 1 - k; // 0 = gambar utuh, 1 = kumpul di tengah

        ctx.fillStyle = '#000';
        ctx.fillRect(0, 0, w, h);

        for (const d of dots) {
          ctx.fillStyle = gathering ? d.from : d.to;
          ctx.beginPath();
          ctx.arc(d.x + (d.cx - d.x) * g, d.y + (d.cy - d.y) * g, size * (0.75 - 0.45 * g), 0, Math.PI * 2);
          ctx.fill();
        }

        if (t < 1) frame = requestAnimationFrame(draw);
        else {
          cover(to);
          shown.current = index;
        }
      };
      frame = requestAnimationFrame(draw);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
    };
  }, [images, index]);

  return <canvas ref={canvasRef} role="img" aria-label={alt} className="h-full w-full" />;
}