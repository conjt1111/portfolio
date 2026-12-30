import { useState } from 'react';
import { projects, scenes } from '../data/portfolioData.js';
import { asset } from '../lib/media.js';
import Modal from './Modal.jsx';
import MediaPlayer from './MediaPlayer.jsx';

const link = 'inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold';

export default function ProjectModal({ room, initialId, onClose, onPlaying }) {
  const list = projects[room] ?? [];
  const [id, setId] = useState(initialId);
  const project = list.find((p) => p.id === id) ?? list[0];
  const roomTitle = Object.values(scenes).find((s) => s.room === room)?.title ?? 'Projects';
  const metrics = (project?.metrics ?? []).filter((m) => m.value);

  return (
    <Modal label={project?.title ?? roomTitle} onClose={onClose}>
      {!project ? (
        <p>Projects coming soon.</p>
      ) : (
        <>
          {list.length > 1 && (
            <div className="no-scrollbar mb-5 flex gap-2 overflow-x-auto pb-1 pr-8">
              {list.map((p, i) => (
                <button key={p.id} type="button" onClick={() => setId(p.id)} aria-pressed={p.id === project.id}
                  className={`min-h-12 min-w-40 flex-1 rounded-xl border px-3 py-2 text-left text-xs ${p.id === project.id ? 'border-gold bg-gold/15' : 'border-white/15 bg-white/5'}`}>
                  <span className="block text-gold">{String(i + 1).padStart(2, '0')}</span>
                  {p.title}
                </button>
              ))}
            </div>
          )}

          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-bold">{project.title}</h2>
              <p className="text-sm text-gold">{project.category}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {project.figmaLink && <a className={`${link} bg-gold text-bark`} href={project.figmaLink} target="_blank" rel="noreferrer">Open Figma Prototype ↗</a>}
              {project.pdfLink && <a className={`${link} border border-gold/60`} href={asset(project.pdfLink)} target="_blank" rel="noreferrer">Case Study PDF</a>}
            </div>
          </div>

          <p className="my-4 leading-relaxed">{project.description}</p>
          <MediaPlayer key={project.id} project={project} onPlaying={onPlaying} />

          {project.sections?.length > 0 && (
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {project.sections.map((s) => (
                <section key={s.heading} className="rounded-xl bg-white/5 p-4">
                  <h3 className="font-display font-bold text-gold">{s.heading}</h3>
                  <p className="mt-2 text-sm leading-relaxed">{s.text}</p>
                </section>
              ))}
            </div>
          )}

          {metrics.length > 0 && (
            <dl className="mt-5 flex flex-wrap gap-3">
              {metrics.map((m) => (
                <div key={m.label} className="min-w-32 flex-1 rounded-xl border border-gold/30 p-3">
                  <dt className="text-xs text-cream/75">{m.label}</dt>
                  <dd className="m-0 font-display text-2xl text-gold">{m.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </>
      )}
    </Modal>
  );
}
