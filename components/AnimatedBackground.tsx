
import React, { useEffect, useRef, useMemo } from 'react';

type Props = {
  intensity?: 'low' | 'med' | 'high';
  speed?: number; // 0.5..2
  parallax?: boolean;
  palette?: 'purple-cyan' | 'violet-emerald' | 'sunset';
};

const palettes = {
  'purple-cyan': ['#6A00FF', '#A259FF', '#00D4FF', '#33FFA8'],
  'violet-emerald': ['#5B2FFF', '#C084FC', '#10B981', '#34D399'],
  'sunset': ['#FF6A88', '#FF99AC', '#FFD166', '#06D6A0'],
};

export default function AnimatedBackground({
  intensity = 'med',
  speed = 1,
  parallax = true,
  palette = 'purple-cyan',
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mouse = useRef({ x: 0.5, y: 0.5 });
  
  const reduceMotion = useMemo(() => {
    return typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  // Canvas particles
  useEffect(() => {
    if (reduceMotion) return;
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d', { alpha: true })!;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = (canvas.width = Math.floor(window.innerWidth * dpr));
    let h = (canvas.height = Math.floor(window.innerHeight * dpr));

    const onResize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.width = Math.floor(window.innerWidth * dpr);
      h = canvas.height = Math.floor(window.innerHeight * dpr);
    };
    window.addEventListener('resize', onResize);

    const density = intensity === 'high' ? 220 : intensity === 'med' ? 140 : 80;
    const count = Math.floor((w * h) / (1_000_000) * density);
    const colors = palettes[palette];

    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * (2.0 * dpr) + 0.2 * dpr,
      a: Math.random() * Math.PI * 2,
      v: (0.2 + Math.random() * 0.8) * speed,
      c: colors[Math.floor(Math.random() * colors.length)],
    }));

    let raf = 0;
    const loop = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.a += 0.002 * p.v;
        p.x += Math.cos(p.a) * (0.2 * p.v);
        p.y += Math.sin(p.a) * (0.2 * p.v);
        if (p.x < -p.r) p.x = w + p.r; if (p.x > w + p.r) p.x = -p.r;
        if (p.y < -p.r) p.y = h + p.r; if (p.y > h + p.r) p.y = -p.r;

        const dx = (mouse.current.x * w - p.x) * 0.0001 * (p.r / dpr);
        const dy = (mouse.current.y * h - p.y) * 0.0001 * (p.r / dpr);

        ctx.beginPath();
        ctx.fillStyle = p.c;
        ctx.globalAlpha = 0.12;
        ctx.arc(p.x + dx, p.y + dy, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, [intensity, speed, palette, reduceMotion]);

  // Parallax mouse/tilt
  useEffect(() => {
    if (!parallax || reduceMotion) return;
    const onMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX / window.innerWidth;
      mouse.current.y = e.clientY / window.innerHeight;
      const cx = (mouse.current.x - 0.5) * 16;
      const cy = (mouse.current.y - 0.5) * 16;
      if (containerRef.current) {
        containerRef.current.style.setProperty('--parallaxX', `${cx}px`);
        containerRef.current.style.setProperty('--parallaxY', `${cy}px`);
      }
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, [parallax, reduceMotion]);

  return (
    <div ref={containerRef} className="rgx-bg" aria-hidden="true">
      <div className="rgx-layer rgx-mesh" />
      <div className="rgx-layer rgx-auroras">
        <div className="blob b1" />
        <div className="blob b2" />
        <div className="blob b3" />
      </div>
      {!reduceMotion && <canvas ref={canvasRef} className="rgx-layer rgx-canvas" style={{ transform: 'none' }}/>}
      <div className="rgx-layer rgx-noise" />
    </div>
  );
}