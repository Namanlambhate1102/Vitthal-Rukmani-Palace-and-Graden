import { useEffect, useRef } from 'react';
import { useReducedMotion } from '@/lib/motion';

interface Petal {
  x: number; y: number; s: number; vy: number; sway: number; phase: number;
  rot: number; vr: number; c: string; o: number; dead: boolean;
}

const COLORS = ['#D4AF37', '#F7F3EB', '#80011F'];

/** Marigold petals drifting down a canvas. With `burst`, one shower that ends by itself. */
export function Petals({ count = 34, burst = false, className = '' }: {
  count?: number; burst?: boolean; className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || reduced) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let raf = 0;
    let running = false;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const make = (initial: boolean): Petal => ({
      x: Math.random() * w,
      y: initial ? Math.random() * h : -20 - Math.random() * (burst ? h * 0.9 : h * 0.25),
      s: 4 + Math.random() * 7,
      vy: (burst ? 1.6 : 0.35) + Math.random() * (burst ? 1.8 : 0.7),
      sway: 10 + Math.random() * 28,
      phase: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.04,
      c: COLORS[Math.floor(Math.random() * COLORS.length)],
      o: 0.4 + Math.random() * 0.5,
      dead: false,
    });
    const petals: Petal[] = Array.from({ length: count }, () => make(!burst));

    const frame = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      let alive = 0;
      for (const p of petals) {
        if (p.dead) continue;
        p.y += p.vy;
        p.rot += p.vr;
        if (p.y > h + 20) {
          if (burst) {
            p.dead = true;
            continue;
          }
          Object.assign(p, make(false));
        }
        alive++;
        const x = p.x + Math.sin(t / 1000 + p.phase) * p.sway;
        ctx.save();
        ctx.translate(x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.o;
        ctx.fillStyle = p.c;
        ctx.beginPath();
        ctx.moveTo(-p.s, 0);
        ctx.quadraticCurveTo(0, -p.s * 0.7, p.s, 0);
        ctx.quadraticCurveTo(0, p.s * 0.7, -p.s, 0);
        ctx.fill();
        ctx.restore();
      }
      if (burst && alive === 0) {
        running = false;
        return;
      }
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (!running) {
        running = true;
        raf = requestAnimationFrame(frame);
      }
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()));
    io.observe(canvas);
    window.addEventListener('resize', resize);
    return () => {
      stop();
      io.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, [count, burst, reduced]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
