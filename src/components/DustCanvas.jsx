import { useEffect, useRef } from 'react';

/** Golden dust motes. One pre-drawn glow is reused, so it stays cheap. */
export default function DustCanvas() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const sprite = document.createElement('canvas');
    sprite.width = sprite.height = 32;
    const s = sprite.getContext('2d');
    const glow = s.createRadialGradient(16, 16, 0, 16, 16, 16);
    glow.addColorStop(0, 'rgba(255,244,200,1)');
    glow.addColorStop(0.35, 'rgba(255,208,110,0.55)');
    glow.addColorStop(1, 'rgba(255,200,90,0)');
    s.fillStyle = glow;
    s.fillRect(0, 0, 32, 32);

    let w = 0;
    let h = 0;
    let motes = [];
    let frame = 0;
    let last = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(60, Math.round((w * h) / 24000));
      motes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 2 + Math.random() * 6,
        vy: 4 + Math.random() * 10,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const draw = (time) => {
      const dt = Math.min((time - last) / 1000, 0.05);
      last = time;
      ctx.clearRect(0, 0, w, h);
      for (const m of motes) {
        m.y -= m.vy * dt;
        m.x += Math.sin(time / 1800 + m.phase) * 8 * dt;
        if (m.y < -10) {
          m.y = h + 10;
          m.x = Math.random() * w;
        }
        ctx.globalAlpha = 0.3 + 0.35 * Math.sin(time / 900 + m.phase);
        ctx.drawImage(sprite, m.x - m.r, m.y - m.r, m.r * 2, m.r * 2);
      }
      frame = requestAnimationFrame(draw);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      if (document.hidden) return; // paused while the tab is hidden
      last = performance.now();
      frame = requestAnimationFrame(draw);
    };

    resize();
    start();
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', start);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', start);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-20 h-full w-full" />;
}
