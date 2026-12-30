import { useCallback, useEffect, useRef, useState } from 'react';
import { site } from '../data/portfolioData.js';
import { asset } from '../lib/media.js';

/* A soft generated breeze with birdsong, used when no music file is set. */
function createSynth() {
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const master = ctx.createGain();
  master.gain.value = 0.5;
  master.connect(ctx.destination);

  const buffer = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < data.length; i++) {
    last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02;
    data[i] = last * 2.5;
  }
  const noise = ctx.createBufferSource();
  noise.buffer = buffer;
  noise.loop = true;
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 600;
  const wind = ctx.createGain();
  wind.gain.value = 0.18;
  noise.connect(filter).connect(wind).connect(master);
  noise.start();

  const chirp = () => {
    if (ctx.state !== 'running') return;
    const base = 2200 + Math.random() * 1400;
    for (let n = 0; n < 3; n++) {
      const t = ctx.currentTime + n * 0.14;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.frequency.setValueAtTime(base, t);
      osc.frequency.exponentialRampToValueAtTime(base * 1.35, t + 0.08);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.03, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.1);
      osc.connect(g).connect(master);
      osc.start(t);
      osc.stop(t + 0.12);
    }
  };
  const timer = setInterval(chirp, 3800);

  return {
    play: () => ctx.resume(),
    pause: () => ctx.suspend(),
    destroy: () => {
      clearInterval(timer);
      ctx.close();
    },
  };
}

function createFile(src) {
  const audio = new Audio(src);
  audio.loop = true;
  audio.volume = 0.35;
  return {
    play: () => audio.play().catch(() => {}),
    pause: () => audio.pause(),
    destroy: () => audio.pause(),
  };
}

/** Sound starts OFF because browsers block autoplay. `ducked` mutes it during videos. */
export function useSound() {
  const [on, setOn] = useState(false);
  const [ducked, setDucked] = useState(false);
  const player = useRef(null);

  const toggle = useCallback(() => {
    // Created inside the click, which browsers require.
    player.current ??= site.ambientAudio ? createFile(asset(site.ambientAudio)) : createSynth();
    if (!on) player.current.play();
    setOn(!on);
  }, [on]);

  useEffect(() => {
    const sync = () => {
      if (!player.current) return;
      if (on && !ducked && !document.hidden) player.current.play();
      else player.current.pause();
    };
    sync();
    document.addEventListener('visibilitychange', sync);
    return () => document.removeEventListener('visibilitychange', sync);
  }, [on, ducked]);

  useEffect(
    () => () => {
      player.current?.destroy();
      player.current = null;
    },
    [],
  );

  return { on, toggle, setDucked };
}
