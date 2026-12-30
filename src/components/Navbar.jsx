import { site } from '../data/portfolioData.js';

export default function Navbar({ onHome, onResume, soundOn, onSound }) {
  return (
    // 👉 Bar height: py-1 and min-h-9. Blur and tint: backdrop-blur-xl and bg-black/30.
    <header className="fixed inset-x-0 top-0 z-30 flex items-center justify-between gap-3 border-b border-white/10 bg-black/30 px-3 py-1 backdrop-blur-xl backdrop-saturate-150 sm:px-6"
      style={{ paddingTop: 'max(0.25rem, env(safe-area-inset-top))' }}>
      <button type="button" onClick={onHome} className="text-scrim truncate font-display text-sm font-bold sm:text-lg">
        {site.brand}
      </button>
      <nav className="flex shrink-0 items-center gap-2 sm:gap-4">
        <button type="button" onClick={onResume} className="text-scrim min-h-9 rounded-full px-3 text-sm font-semibold hover:bg-black/25">
          Resume
        </button>
        <button type="button" onClick={onSound} aria-pressed={soundOn} aria-label={soundOn ? 'Turn sound off' : 'Turn sound on'}
          className="glass flex min-h-9 min-w-9 items-center justify-center gap-1.5 rounded-full px-3 text-xs">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M11 5 6 9H3v6h3l5 4V5Z" />
            {soundOn ? <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" /> : <path d="m16 9 6 6m0-6-6 6" />}
          </svg>
          <span className="hidden sm:inline">{soundOn ? 'Sound On' : 'Sound Off'}</span>
        </button>
      </nav>
    </header>
  );
}
