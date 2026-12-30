import { useState } from 'react';
import { personal } from '../data/portfolioData.js';
import { asset } from '../lib/media.js';

export function Avatar({ size = 56 }) {
  const [broken, setBroken] = useState(false);
  return (
    <span className="grid shrink-0 place-items-center overflow-hidden rounded-full border-2 border-gold bg-bark font-display text-xl"
      style={{ width: size, height: size }}>
      {personal.avatar && !broken ? (
        <img src={asset(personal.avatar)} alt={personal.name} onError={() => setBroken(true)} className="h-full w-full object-cover" />
      ) : (
        personal.shortName.charAt(0)
      )}
    </span>
  );
}

export default function AboutCard({ className = '' }) {
  return (
    <section className={`glass overflow-y-auto rounded-3xl p-5 sm:p-7 ${className}`}>
      <div className="flex items-center gap-4">
        <Avatar />
        <h1 className="font-display text-2xl font-bold">{personal.shortName}</h1>
      </div>
      <h2 className="mt-4 font-display text-lg font-bold text-gold">{personal.aboutTitle}</h2>
      <p className="mt-2 text-sm leading-relaxed sm:text-base">{personal.aboutText}</p>
    </section>
  );
}
