import { useEffect, useState } from 'react';
import { motion, useTransform } from 'framer-motion';
import { projects, scenes } from '../data/portfolioData.js';
import { asset, preload } from '../lib/media.js';
import { Marker, ORB_CENTRE, Orb, Pill, WindowArea } from './Hotspots.jsx';
import AboutCard from './AboutCard.jsx';

const RATIO = 16 / 9;
const OVERSCAN = 1.05; // hides the picture edges while it tilts
const ease = [0.65, 0, 0.35, 1];
// 👉 Closest a hub pill's centre may get to the top, bottom and side edges (px).
const SAFE = { top: 76, bottom: 36, side: 90 };

export const sceneVariants = {
  enter: ({ back, reduced }) => ({ opacity: 0, scale: reduced ? 1 : back ? 1.18 : 1.12 }),
  center: ({ reduced }) => ({ opacity: 1, scale: 1, originX: 0.5, originY: 0.5, transition: { duration: reduced ? 0.2 : 0.9, ease } }),
  exit: ({ back, origin, reduced }) => ({
    opacity: 0,
    scale: reduced ? 1 : back ? 0.92 : 1.45,
    originX: origin.x,
    originY: origin.y,
    transition: { duration: reduced ? 0.2 : 0.9, ease },
  }),
};

export default function Scene({ id, view, parallax, custom, onGo, onOpenProject }) {
  const scene = scenes[id];
  const hotspots = scene.hotspots ?? [];
  const { w, h, compact } = view;
  const [broken, setBroken] = useState(false);
  const [note, setNote] = useState('');

  // Size the 16:9 picture to cover the window, so x% / y% always match the artwork.
  const stageW = Math.max(w, h * RATIO);
  const stageH = stageW / RATIO;
  const focus = compact ? (scene.focusX ?? 50) / 100 : 0.5;
  const left = (w - stageW) * focus;
  const top = (h - stageH) / 2;

  const rotateY = useTransform(parallax.x, [-1, 1], [-2.2, 2.2]);
  const rotateX = useTransform(parallax.y, [-1, 1], [1.6, -1.6]);
  const moveX = useTransform(parallax.x, [-1, 1], [compact ? 26 : 12, compact ? -26 : -12]);
  const moveY = useTransform(parallax.y, [-1, 1], [8, -8]);
  const cardX = useTransform(parallax.x, [-1, 1], [-8, 8]);
  const cardY = useTransform(parallax.y, [-1, 1], [-6, 6]);

  // Preload only the next step. Scenes with many exits (the hub) preload on hover or touch.
  useEffect(() => {
    const next = hotspots.filter((s) => s.to);
    if (next.length === 1 || scene.layout === 'path') preload(scenes[next[0]?.to]?.background);
  }, [hotspots, scene.layout]);

  // Keep a hub pill on screen even when the window crops the picture.
  const keepInside = (value, start, size, min, max) => {
    const toPercent = (px) => (0.5 + ((px - start) / size - 0.5) / OVERSCAN) * 100;
    return Math.min(Math.max(value, toPercent(min)), toPercent(max));
  };
  const place = (spot) => {
    // Phones crop the picture: slide a pinned orb to the screen edge so it is never lost.
    if (compact && spot.pin) return { x: keepInside(spot.x, left, stageW, 45, w - 45), y: spot.y };
    return scene.layout !== 'hub' || spot.type === 'window'
      ? spot
      : {
          x: keepInside(spot.x, left, stageW, SAFE.side, w - SAFE.side),
          y: keepInside(spot.y, top, stageH, SAFE.top, h - SAFE.bottom),
        };
  };

  // Desktop: everything sits on the picture. Phones: only `pin` hotspots that are in view.
  const onPicture = (spot) => {
    if (!compact) return true;
    const screenX = left + (spot.x / 100) * stageW;
    return Boolean(spot.pin) || (spot.type === 'window' && screenX > 45 && screenX < w - 45);
  };
  // Anything not on the picture goes to the bottom dock, so every destination stays reachable.
  const docked = hotspots.filter((s) => !onPicture(s));
  const keyOf = (spot) => spot.label || spot.name;

  const activate = (spot) => {
    if (spot.message) return setNote(spot.message);
    if (spot.project) return onOpenProject(scene.room, spot.project);
    const origin = compact
      ? { x: 0.5, y: 0.5 }
      : { x: (left + (spot.x / 100) * stageW) / w, y: (top + (spot.y / 100) * stageH) / h };
    const target = spot.sceneId ?? spot.to;
    return target && onGo(target, { origin });
  };
  const warm = (spot) => preload(scenes[spot.sceneId ?? spot.to]?.background);

  const count = scene.room ? (projects[scene.room]?.length ?? 0) : 0;
  const isEntry = ['hero', 'path', 'about', 'view'].includes(scene.layout);

  return (
    <motion.main className="absolute inset-0 overflow-hidden" variants={sceneVariants} custom={custom}
      initial="enter" animate="center" exit="exit" aria-label={scene.title.replace('\n', ' ')}>
      {/* Picture + hotspots tilt together */}
      <div className="absolute" style={{ width: stageW, height: stageH, left, top, perspective: 1200, touchAction: 'none' }}>
        <motion.div className="relative h-full w-full" style={{ rotateX, rotateY, x: moveX, y: moveY, scale: OVERSCAN, transformStyle: 'preserve-3d' }}>
          {broken ? (
            <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-[#5b4a2a] to-bark text-sm">
              Add {scene.background}
            </div>
          ) : (
            <img src={asset(scene.background)} alt="" draggable="false" fetchPriority="high" onError={() => setBroken(true)}
              className="absolute inset-0 h-full w-full select-none object-cover" />
          )}

          {!compact && scene.layout === 'hub' && (
            <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" style={{ transform: 'translateZ(1px)' }} aria-hidden="true">
              {hotspots.filter((s) => s.anchorX != null).map((s) => (
                <g key={s.label} stroke="#dcb96f" vectorEffect="non-scaling-stroke">
                  <line x1={place(s).x} y1={place(s).y} x2={s.anchorX} y2={s.anchorY} strokeWidth="2" vectorEffect="non-scaling-stroke" />
                  <line x1={s.anchorX} y1={s.anchorY} x2={s.anchorX} y2={s.anchorY} strokeWidth="9" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                </g>
              ))}
            </svg>
          )}

          {hotspots.filter(onPicture).map((spot, i) => {
            const pos = place(spot);
            const isWindow = spot.type === 'window';
            const orb = !isWindow && (isEntry || scene.layout === 'room');
            return (
              // Rooms float forward in 3D. Hub and entry hotspots sit just 2px up so they line up exactly
              // (0px would let the picture swallow clicks while it tilts).
              <div key={keyOf(spot)} className={`absolute ${isWindow ? '' : 'w-max'}`} onPointerEnter={() => warm(spot)} onFocus={() => warm(spot)}
                style={{
                  left: `${pos.x}%`,
                  ...(isWindow && { width: `${spot.width}%`, height: `${spot.height}%` }),
                  top: `${pos.y}%`,
                  transform: `translate3d(-50%, ${orb ? `-${ORB_CENTRE}px` : '-50%'}, ${scene.layout === 'room' ? 30 : 2}px)`,
                }}>
                <motion.div className={isWindow ? 'h-full' : ''} animate={custom.reduced || isEntry || isWindow ? undefined : { y: [0, -4, 0] }} transition={{ duration: 4, delay: i * 0.4, repeat: Infinity, ease: 'easeInOut' }}>
                  {isWindow && <WindowArea name={spot.name} onClick={() => activate(spot)} />}
                  {!isWindow && scene.layout === 'hub' && <Pill label={spot.label} onClick={() => activate(spot)} />}
                  {scene.layout === 'room' && <Marker label={spot.label} onClick={() => activate(spot)} />}
                  {isEntry && <Orb label={spot.label} name={spot.name} onClick={() => activate(spot)} />}
                </motion.div>
              </div>
            );
          })}
        </motion.div>
      </div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/45" />

      {scene.layout === 'hero' && (
        <motion.div style={{ x: cardX, y: cardY }} className="text-scrim pointer-events-none absolute left-5 right-5 top-[13vh] sm:left-[4vw] sm:right-auto sm:max-w-lg lg:top-[22vh]">
          <div className="rounded-3xl bg-black/25 p-4">
            <h1 className="whitespace-pre-line font-display text-4xl font-bold leading-tight sm:text-5xl">{scene.title}</h1>
            <p className="mt-4 max-w-md text-base leading-relaxed sm:text-lg">{scene.subtitle}</p>
          </div>
        </motion.div>
      )}

      {scene.layout === 'about' && !compact && (
        <motion.div style={{ x: cardX, y: cardY }} className="absolute left-[6vw] top-[17vh] w-[min(34vw,30rem)]">
          <AboutCard className="max-h-[75vh]" />
        </motion.div>
      )}

      {scene.layout === 'view' && <h1 className="sr-only">{scene.title}</h1>}

      {(scene.layout === 'room' || scene.layout === 'hub') && (
        <div className="pointer-events-none absolute inset-x-4 top-28 flex flex-col items-start gap-3 sm:left-6">
          <div className={`text-scrim ${scene.layout === 'hub' && !compact ? 'sr-only' : ''}`}>
            <h1 className="font-display text-2xl font-bold sm:text-3xl">{scene.title}</h1>
            <p className="text-sm">{scene.subtitle}</p>
          </div>
        </div>
      )}

      {/* Bottom area: thumb-friendly dock on phones and tablets */}
      <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-3 px-3"
        style={{ paddingBottom: note && !compact ? '6.5rem' : 'max(1rem, env(safe-area-inset-bottom))' }}>
        {scene.layout === 'about' && compact && <AboutCard className="max-h-[52vh] w-full max-w-xl" />}

        {isEntry && docked.map((spot) => <Orb key={keyOf(spot)} label={spot.label} name={spot.name} onClick={() => activate(spot)} />)}

        {!isEntry && docked.length > 0 && (
          <nav aria-label="Explore" className="no-scrollbar flex w-full snap-x gap-3 overflow-x-auto py-2">
            {docked.map((spot, i) => (
              <span key={spot.label} className={`shrink-0 snap-center ${i === 0 ? 'ml-auto' : ''} ${i === docked.length - 1 ? 'mr-auto' : ''}`}>
                <Pill label={keyOf(spot)} onClick={() => activate(spot)} onTouchStart={() => warm(spot)} />
              </span>
            ))}
          </nav>
        )}

        {note && (
          <button type="button" role="status" onClick={() => setNote('')} className="glass min-h-11 max-w-sm rounded-2xl px-5 py-2 text-sm">
            {note} ✕
          </button>
        )}

        {scene.layout === 'room' && count > 0 && (
          <button type="button" onClick={() => onOpenProject(scene.room)} className="glass min-h-11 rounded-full !border-gold/70 px-5 text-sm font-semibold">
            View all projects ({count})
          </button>
        )}
      </div>
    </motion.main>
  );
}
