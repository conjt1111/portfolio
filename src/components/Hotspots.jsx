import { motion } from 'framer-motion';

/*
  Where a hotspot sits is set by x / y in src/data/portfolioData.js (look for "NUDGE HERE").
  👉 ORB_CENTRE is the distance from an orb button's top edge to the middle of its glow
     (12px padding + half of the 30px orb). Scene.jsx uses it so that x / y is the glow itself.
*/
export const ORB_CENTRE = 27;

/** Glowing orb. With an empty label it is just the golden circle. */
export function Orb({ label, name, onClick }) {
  return (
    <motion.button type="button" onClick={onClick} aria-label={label || name} whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}
      className="group flex min-w-16 flex-col items-center gap-4 p-3">
      <span className="orb" aria-hidden="true" />
      {label && (
        <span className="text-scrim whitespace-nowrap rounded-full px-3 py-1 font-display text-base font-bold tracking-wide group-hover:bg-black/40">
          {label}
        </span>
      )}
    </motion.button>
  );
}

/** Dark pill with a gold rim (studio hub) */
export function Pill({ label, onClick, ...rest }) {
  return (
    <motion.button type="button" onClick={onClick} whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}
      className="glass min-h-11 whitespace-nowrap rounded-full !border-2 !border-gold/70 px-5 font-display text-sm font-bold uppercase tracking-wide"
      {...rest}>
      {label}
    </motion.button>
  );
}

/** Small glowing marker on an object inside a room */
export function Marker({ label, onClick }) {
  return (
    <motion.button type="button" onClick={onClick} whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}
      className="group flex flex-col items-center gap-3 p-3">
      <span className="orb" aria-hidden="true" />
      <span className="glass whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium group-hover:!border-gold">{label}</span>
    </motion.button>
  );
}

/** Subtle glowing click area that fills its box, used over windows. */
export function WindowArea({ name, onClick }) {
  return <button type="button" onClick={onClick} aria-label={name} title={name} className="window-glow block h-full w-full" />;
}

/** The same Back button on every screen except the first. */
export function BackButton({ label, onClick }) {
  return (
    <button type="button" onClick={onClick}
      className="glass fixed left-3 z-30 min-h-11 rounded-full px-4 text-sm font-medium hover:!border-gold sm:left-6"
      style={{ top: 'calc(3.5rem + env(safe-area-inset-top))' }}>
      <span aria-hidden="true">← </span>{label}
    </button>
  );
}
