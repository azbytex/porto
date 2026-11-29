import { useEffect, useRef } from 'react';
import { useMotionPrefs } from './MotionProvider';

interface ParticleFieldProps {
  attractor: { x: number; y: number; pulseId: number } | null;
}

interface Dot {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  seed: number;
}

/**
 * M2: Kanvas partikel ringan (24-40 titik, tanpa garis jaring, tanpa blur).
 * Aktif hanya di bagian Pembuka saat motionLevel === 'full' dan tema gelap.
 */
export function ParticleField({ attractor }: ParticleFieldProps) {
  const { motionLevel, theme, supportsFinePointer } = useMotionPrefs();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const attractorRef = useRef<{ x: number; y: number; until: number } | null>(null);

  useEffect(() => {
    if (!attractor) return;
    attractorRef.current = {
      x: attractor.x,
      y: attractor.y,
      until: performance.now() + 1200,
    };
  }, [attractor]);

  useEffect(() => {
    if (motionLevel !== 'full' || theme !== 'dark') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let dots: Dot[] = [];
    let rafId = 0;
    let visible = true;
    let lastTime = performance.now();
    let pointer = { x: -9999, y: -9999, active: false };
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;

    function getTargetCount(w: number) {
      if (w >= 1024) return 40;
      if (w >= 640) return 32;
      return 24;
    }

    function initDots() {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = getTargetCount(width);
      dots = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 4,
        vy: -(6 + Math.random() * 8), // 6-14 px/s upward drift
        radius: 1 + Math.random(),
        alpha: 0.1 + Math.random() * 0.25, // 10%-35%
        seed: i * 1.37,
      }));
    }

    initDots();

    const resizeObserver = new ResizeObserver(() => initDots());
    resizeObserver.observe(canvas);

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (visible && !document.hidden && !rafId) {
          lastTime = performance.now();
          rafId = requestAnimationFrame(loop);
        }
      },
      { threshold: 0.05 }
    );
    visibilityObserver.observe(canvas);

    const onVisibilityChange = () => {
      if (!document.hidden && visible && !rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(loop);
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const onPointerMove = (e: PointerEvent) => {
      if (!supportsFinePointer) return;
      const rect = canvas.getBoundingClientRect();
      pointer = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active: true,
      };
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onScroll = () => {
      const dy = window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
      scrollVelocity = Math.max(-40, Math.min(40, dy));
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('scroll', onScroll, { passive: true });

    function loop(now: number) {
      rafId = 0;
      if (!visible || document.hidden || !ctx) return;

      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      scrollVelocity *= 0.9;

      ctx.clearRect(0, 0, width, height);

      const activeAttractor =
        attractorRef.current && now < attractorRef.current.until ? attractorRef.current : null;

      // Group arcs by 3 alpha buckets for minimal draw calls
      const buckets: Dot[][] = [[], [], []];

      for (const dot of dots) {
        const noise = Math.sin(now * 0.0008 + dot.seed) * 3;
        let ax = noise;
        let ay = scrollVelocity * 0.6;

        // Soft cursor repulsion within 120px
        if (pointer.active) {
          const dx = dot.x - pointer.x;
          const dy = dot.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 0 && dist < 120) {
            const push = ((120 - dist) / 120) * 38;
            ax += (dx / dist) * push;
            ay += (dy / dist) * push;
          }
        }

        // Flow toward selected role segment for ~1.2s
        if (activeAttractor) {
          const dx = activeAttractor.x - dot.x;
          const dy = activeAttractor.y - dot.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 12 && dist < 340) {
            const pull = ((340 - dist) / 340) * 70;
            ax += (dx / dist) * pull;
            ay += (dy / dist) * pull;
          }
        }

        dot.x += (dot.vx + ax) * dt;
        dot.y += (dot.vy + ay) * dt;

        if (dot.y < -4) dot.y = height + 4;
        if (dot.y > height + 4) dot.y = -4;
        if (dot.x < -4) dot.x = width + 4;
        if (dot.x > width + 4) dot.x = -4;

        const b = dot.alpha < 0.18 ? 0 : dot.alpha < 0.27 ? 1 : 2;
        buckets[b].push(dot);
      }

      const alphas = [0.14, 0.24, 0.34];
      buckets.forEach((group, idx) => {
        if (group.length === 0) return;
        ctx.fillStyle = `rgba(237, 237, 237, ${alphas[idx]})`;
        ctx.beginPath();
        for (const d of group) {
          ctx.moveTo(d.x + d.radius, d.y);
          ctx.arc(d.x, d.y, d.radius, 0, Math.PI * 2);
        }
        ctx.fill();
      });

      rafId = requestAnimationFrame(loop);
    }

    rafId = requestAnimationFrame(loop);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('scroll', onScroll);
    };
  }, [motionLevel, theme, supportsFinePointer]);

  if (motionLevel !== 'full' || theme !== 'dark') {
    return null;
  }

  return <canvas ref={canvasRef} className="particle-canvas" aria-hidden="true" />;
}

