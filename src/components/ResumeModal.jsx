import { personal, resume, skills } from '../data/portfolioData.js';
import { asset } from '../lib/media.js';
import Modal from './Modal.jsx';
import { Avatar } from './AboutCard.jsx';

const button = 'inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold';
const heading = 'mb-2 font-display text-lg font-bold text-gold';

export default function ResumeModal({ onClose }) {
  return (
    <Modal label="Resume" onClose={onClose}>
      <header className="flex flex-wrap items-center gap-4">
        <Avatar size={64} />
        <div className="min-w-48 flex-1">
          <h2 className="font-display text-2xl font-bold">{personal.name}</h2>
          <p className="text-sm text-gold">{personal.role}</p>
          <p className="text-xs text-cream/75">{[personal.status, personal.location].filter(Boolean).join(' · ')}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {personal.resumePdf && <a className={`${button} bg-gold text-bark`} href={asset(personal.resumePdf)} download>Download PDF</a>}
          {personal.email && <a className={`${button} border border-gold/60`} href={`mailto:${personal.email}`}>Email</a>}
          {personal.linkedin && <a className={`${button} border border-gold/60`} href={personal.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
        </div>
      </header>

      <p className="my-5 rounded-xl bg-white/5 p-4 text-sm leading-relaxed">{personal.resumeSummary}</p>

      <div className="space-y-3">
        {skills.map((s) => (
          <div key={s.group} className="flex flex-wrap items-center gap-2">
            <h3 className="w-full text-sm font-semibold text-gold sm:w-36">{s.group}</h3>
            <ul className="flex flex-1 flex-wrap gap-2">
              {s.items.map((item) => <li key={item} className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs">{item}</li>)}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <section>
          <h3 className={heading}>Featured Projects</h3>
          {resume.featured.map((f) => (
            <div key={f.title} className="mb-3">
              <h4 className="text-sm font-semibold">{f.title}</h4>
              <ul className="ml-4 list-disc text-sm text-cream/85">{f.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
          ))}
        </section>
        <section>
          <h3 className={heading}>Education & Achievements</h3>
          {[...resume.education, ...resume.achievements].map((e) => (
            <div key={e.title} className="mb-3">
              <h4 className="text-sm font-semibold">{e.title}</h4>
              <p className="text-sm text-cream/85">{e.detail}</p>
            </div>
          ))}
        </section>
      </div>
    </Modal>
  );
}
