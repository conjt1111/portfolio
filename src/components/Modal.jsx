import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

/** Centred card on desktop, scrollable bottom sheet on phones. */
export default function Modal({ label, onClose, children }) {
  const panel = useRef(null);
  const close = useRef(onClose);
  close.current = onClose;

  useEffect(() => {
    const previous = document.activeElement;
    panel.current.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') close.current();
      if (e.key !== 'Tab') return;
      const items = [...panel.current.querySelectorAll('button, a[href], video, iframe, [tabindex="0"]')];
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === panel.current)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      previous?.focus?.();
    };
  }, []);

  return (
    <motion.div className="fixed inset-0 z-40 flex items-end justify-center bg-black/55 sm:items-center sm:p-6"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onPointerDown={(e) => e.target === e.currentTarget && onClose()}>
      <motion.div ref={panel} role="dialog" aria-modal="true" aria-label={label} tabIndex={-1}
        className="glass relative flex max-h-[92dvh] w-full max-w-4xl flex-col rounded-t-3xl !bg-bark/90 outline-none sm:rounded-3xl"
        initial={{ y: 60, scale: 0.97 }} animate={{ y: 0, scale: 1 }} exit={{ y: 60, scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 260, damping: 28 }}>
        <div className="flex shrink-0 items-center justify-between px-5 pt-3">
          <span aria-hidden="true" className="mx-auto h-1 w-12 rounded-full bg-white/30 sm:invisible" />
          <button type="button" onClick={onClose} aria-label="Close" className="absolute right-3 top-2 grid h-11 w-11 place-items-center rounded-full text-2xl hover:bg-white/10">
            ×
          </button>
        </div>
        <div className="overflow-y-auto overscroll-contain px-5 pb-6 pt-7 sm:px-8" style={{ paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom))' }}>
          {children}
        </div>
      </motion.div>
    </motion.div>
  );
}
