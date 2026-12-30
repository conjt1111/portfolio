/** Turns 'images/a.webp', '/images/a.webp' or 'public/images/a.webp' into a working URL. */
export function asset(path) {
  if (!path) return '';
  if (/^(https?:|data:|mailto:)/i.test(path)) return path;
  return import.meta.env.BASE_URL + path.replace(/^\.?\/?(public\/)?/, '');
}

/** Works out what kind of video a link is. Returns null for an empty link. */
export function parseVideo(url) {
  if (!url) return null;
  const yt = url.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/);
  if (yt) return { type: 'embed', src: `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&rel=0&playsinline=1` };
  const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/(\w+))?/);
  if (vimeo) {
    const hash = vimeo[2] ? `&h=${vimeo[2]}` : '';
    return { type: 'embed', src: `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1${hash}` };
  }
  return { type: 'file', src: asset(url) };
}

const cache = new Set();
/** Fetches an image ahead of time, once. */
export function preload(path) {
  const src = asset(path);
  if (!src || cache.has(src)) return;
  cache.add(src);
  const img = new Image();
  img.decoding = 'async';
  img.src = src;
}
