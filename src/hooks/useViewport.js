import { useEffect, useState } from 'react';

const read = () => ({ w: window.innerWidth, h: window.innerHeight });

export function useViewport() {
  const [size, setSize] = useState(read);
  useEffect(() => {
    const onResize = () => setSize(read());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  // "compact" = phones, tablets and tall windows, where picture hotspots would be cropped.
  return { ...size, compact: size.w < 1024 || size.w / size.h < 1.5 };
}
