import { useEffect } from 'react';
import { useMotionValue, useSpring } from 'framer-motion';

const clamp = (v) => Math.max(-1, Math.min(1, v));

/** Returns two spring values in the range -1..1 driven by mouse, finger or phone tilt. */
export function useParallax(disabled) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spring = { stiffness: 70, damping: 20, mass: 0.6 };
  const sx = useSpring(x, spring);
  const sy = useSpring(y, spring);

  useEffect(() => {
    if (disabled) {
      x.set(0);
      y.set(0);
      return undefined;
    }
    let base = null;
    const onPointer = (e) => {
      x.set(clamp((e.clientX / window.innerWidth) * 2 - 1));
      y.set(clamp((e.clientY / window.innerHeight) * 2 - 1));
    };
    const onTilt = (e) => {
      if (e.gamma == null || e.beta == null) return;
      base ??= { g: e.gamma, b: e.beta };
      x.set(clamp((e.gamma - base.g) / 20));
      y.set(clamp((e.beta - base.b) / 20));
    };
    const listenTilt = () => window.addEventListener('deviceorientation', onTilt);
    // iPhones only share tilt data after the visitor taps and allows it.
    const askIOS = () => {
      window.DeviceOrientationEvent.requestPermission()
        .then((state) => state === 'granted' && listenTilt())
        .catch(() => {});
    };
    const touch = window.matchMedia('(pointer: coarse)').matches;
    if (touch && window.DeviceOrientationEvent) {
      if (typeof window.DeviceOrientationEvent.requestPermission === 'function') {
        window.addEventListener('click', askIOS, { once: true });
      } else listenTilt();
    }
    window.addEventListener('pointermove', onPointer, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('deviceorientation', onTilt);
      window.removeEventListener('click', askIOS);
    };
  }, [disabled, x, y]);

  return { x: sx, y: sy };
}
