import { useEffect, useState } from 'react';
import { asset, parseVideo } from '../lib/media.js';

function Picture({ src, alt, className }) {
  const [broken, setBroken] = useState(false);
  if (broken || !src) {
    return (
      <div className={`grid place-items-center bg-gradient-to-br from-[#4a3b22] to-[#241c10] p-4 text-center text-xs text-cream/80 ${className}`}>
        Image coming soon
      </div>
    );
  }
  return <img src={asset(src)} alt={alt} loading="lazy" decoding="async" draggable="false" onError={() => setBroken(true)} className={`object-contain ${className}`} />;
}

/* Nothing video-related downloads until the visitor presses play. */
function Video({ video, poster, title, vertical, onPlaying }) {
  const [started, setStarted] = useState(false);
  useEffect(() => () => onPlaying(false), [onPlaying]);
  const frame = vertical ? 'mx-auto aspect-[9/16] h-[60dvh] max-w-full' : 'aspect-video w-full';

  return (
    <div className={`overflow-hidden rounded-2xl bg-black ${frame}`}>
      {!started ? (
        <button type="button" onClick={() => { setStarted(true); onPlaying(true); }} aria-label={`Play video: ${title}`} className="relative h-full w-full">
          {poster && <Picture src={poster} alt="" className="absolute inset-0 h-full w-full !object-cover opacity-70" />}
          <span className="absolute inset-0 m-auto grid h-16 w-16 place-items-center rounded-full bg-gold pl-1 text-2xl text-bark">▶</span>
        </button>
      ) : video.type === 'embed' ? (
        <iframe src={video.src} title={title} className="h-full w-full" allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowFullScreen />
      ) : (
        <video src={video.src} controls autoPlay playsInline preload="none" className="h-full w-full"
          onPlay={() => onPlaying(true)} onPause={() => onPlaying(false)} onEnded={() => onPlaying(false)} />
      )}
    </div>
  );
}

function Carousel({ images, title }) {
  const [i, setI] = useState(0);
  const total = images.length;
  const step = (d) => setI((n) => (n + d + total) % total);
  const [startX, setStartX] = useState(null);

  return (
    <div role="group" aria-roledescription="carousel" aria-label={`${title} images`} tabIndex={total > 1 ? 0 : -1}
      className="relative overflow-hidden rounded-2xl bg-black/40" style={{ touchAction: 'pan-y' }}
      onKeyDown={(e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); }}
      onPointerDown={(e) => setStartX(e.clientX)}
      onPointerUp={(e) => {
        if (startX != null && total > 1 && Math.abs(e.clientX - startX) > 45) step(e.clientX < startX ? 1 : -1);
        setStartX(null);
      }}>
      <Picture key={images[i]} src={images[i]} alt={`${title}, image ${i + 1} of ${total}`} className="aspect-video w-full" />
      {total > 1 && (
        <>
          <button type="button" onClick={() => step(-1)} aria-label="Previous image" className="glass absolute left-2 top-1/2 h-11 w-11 -translate-y-1/2 rounded-full text-xl">‹</button>
          <button type="button" onClick={() => step(1)} aria-label="Next image" className="glass absolute right-2 top-1/2 h-11 w-11 -translate-y-1/2 rounded-full text-xl">›</button>
          <span className="glass absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full px-3 py-0.5 text-xs" aria-live="polite">{i + 1} of {total}</span>
        </>
      )}
    </div>
  );
}

export default function MediaPlayer({ project, onPlaying }) {
  const video = parseVideo(project.videoUrl);
  const images = project.images ?? [];
  const [tab, setTab] = useState(video ? 'video' : 'images');
  if (!video && !images.length) return null;

  return (
    <div>
      {video && images.length > 0 && (
        <div className="mb-3 flex justify-end gap-2">
          {[['video', 'Video'], ['images', 'Gallery']].map(([key, label]) => (
            <button key={key} type="button" onClick={() => setTab(key)} aria-pressed={tab === key}
              className={`min-h-10 rounded-full px-4 text-xs font-semibold ${tab === key ? 'bg-gold text-bark' : 'bg-white/10'}`}>
              {label}
            </button>
          ))}
        </div>
      )}
      {video && tab === 'video' ? (
        <Video video={video} poster={images[0]} title={project.title} vertical={project.videoAspect === '9:16'} onPlaying={onPlaying} />
      ) : (
        <Carousel images={images} title={project.title} />
      )}
    </div>
  );
}
