import { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
}

interface Signal {
  from: number;
  to: number;
  progress: number;
  speed: number;
}

const MAX_LINK_DISTANCE = 165;
const SIGNAL_COUNT = 6;

/**
 * Slow drifting graph behind the hero, with a few signals travelling along the
 * edges. Canvas-only so there is no extra dependency; it draws a single static
 * frame when the user prefers reduced motion and stops while the tab is hidden.
 */
export function NetworkBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = canvas?.parentElement;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !container || !ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDark = theme === 'dark';
    const nodeRgb = isDark ? '147, 197, 253' : '37, 99, 235';
    const lineRgb = isDark ? '96, 165, 250' : '59, 130, 246';

    let nodes: Node[] = [];
    let signals: Signal[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let running = true;

    const nextSignal = (): Signal => {
      const from = Math.floor(Math.random() * nodes.length);
      let to = from;

      for (let attempt = 0; attempt < 16 && to === from; attempt += 1) {
        const candidate = Math.floor(Math.random() * nodes.length);
        if (candidate === from) continue;
        const a = nodes[from];
        const b = nodes[candidate];
        if (Math.hypot(a.x - b.x, a.y - b.y) < MAX_LINK_DISTANCE) to = candidate;
      }

      return { from, to, progress: Math.random(), speed: 0.006 + Math.random() * 0.008 };
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const distance = Math.hypot(a.x - b.x, a.y - b.y);
          if (distance > MAX_LINK_DISTANCE) continue;

          const alpha = (1 - distance / MAX_LINK_DISTANCE) * (isDark ? 0.45 : 0.34);
          ctx.strokeStyle = `rgba(${lineRgb}, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      nodes.forEach((node, index) => {
        const accent = index % 7 === 0;
        ctx.fillStyle = accent
          ? `rgba(34, 211, 238, ${isDark ? 0.85 : 0.65})`
          : `rgba(${nodeRgb}, ${isDark ? 0.85 : 0.65})`;
        ctx.beginPath();
        ctx.arc(node.x, node.y, accent ? node.r + 0.9 : node.r, 0, Math.PI * 2);
        ctx.fill();
      });

      for (const signal of signals) {
        const a = nodes[signal.from];
        const b = nodes[signal.to];
        if (!a || !b) continue;

        const x = a.x + (b.x - a.x) * signal.progress;
        const y = a.y + (b.y - a.y) * signal.progress;
        ctx.fillStyle = `rgba(34, 211, 238, ${isDark ? 0.95 : 0.85})`;
        ctx.beginPath();
        ctx.arc(x, y, 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      if (width === 0 || height === 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(110, Math.max(34, Math.round((width * height) / 16000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 1.5 + 0.7,
      }));
      signals = Array.from({ length: SIGNAL_COUNT }, nextSignal);

      draw();
    };

    const step = () => {
      if (!running) return;

      for (const node of nodes) {
        node.x += node.vx;
        node.y += node.vy;
        if (node.x < -30) node.x = width + 30;
        if (node.x > width + 30) node.x = -30;
        if (node.y < -30) node.y = height + 30;
        if (node.y > height + 30) node.y = -30;
      }

      signals = signals.map((signal) => {
        const progress = signal.progress + signal.speed;
        return progress >= 1 ? nextSignal() : { ...signal, progress };
      });

      draw();
      frame = requestAnimationFrame(step);
    };

    resize();
    if (!reducedMotion) frame = requestAnimationFrame(step);

    const observer = new ResizeObserver(resize);
    observer.observe(container);

    const onVisibilityChange = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(frame);
      } else if (!reducedMotion) {
        running = true;
        frame = requestAnimationFrame(step);
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-80"
    />
  );
}
