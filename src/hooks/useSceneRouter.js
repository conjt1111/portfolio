import { useCallback, useEffect, useState } from 'react';
import { scenes, site } from '../data/portfolioData.js';

const first = Object.keys(scenes)[0];
const center = { x: 0.5, y: 0.5 };
const fromHash = () => {
  const id = window.location.hash.replace('#/', '');
  return Object.hasOwn(scenes, id) ? id : first;
};
// Each history entry remembers how deep it is, so we know if there is a screen to step back to.
const readDepth = () => window.history.state?.depth;

/** Current scene + a previous-screen stack kept in the browser's own history. */
export function useSceneRouter() {
  const [state, setState] = useState(() => ({ id: fromHash(), depth: readDepth() ?? 0, origin: center, back: false }));

  useEffect(() => {
    if (readDepth() == null) window.history.replaceState({ depth: 0 }, '');
    // Runs for the on-screen Back button, the browser's Back/Forward and typed addresses.
    const sync = () =>
      setState((s) => {
        const id = fromHash();
        let depth = readDepth();
        if (depth == null) {
          depth = id === s.id ? s.depth : s.depth + 1;
          window.history.replaceState({ depth }, '');
        }
        if (id === s.id) return s.depth === depth ? s : { ...s, depth };
        return { id, depth, origin: center, back: depth < s.depth };
      });
    window.addEventListener('popstate', sync);
    window.addEventListener('hashchange', sync);
    return () => {
      window.removeEventListener('popstate', sync);
      window.removeEventListener('hashchange', sync);
    };
  }, []);

  const go = useCallback((id, { origin = center, back = false } = {}) => {
    if (!Object.hasOwn(scenes, id) || id === fromHash()) return;
    const depth = (readDepth() ?? 0) + 1;
    window.history.pushState({ depth }, '', `#/${id}`);
    setState({ id, depth, origin, back });
  }, []);

  const goBack = useCallback(() => {
    if ((readDepth() ?? 0) > 0) return window.history.back();
    // Opened from a shared link, so there is no previous screen: go somewhere sensible.
    const id = scenes[fromHash()].layout === 'room' ? site.hubSceneId : first;
    window.history.replaceState({ depth: 0 }, '', `#/${id}`);
    return setState({ id, depth: 0, origin: center, back: true });
  }, []);

  return { ...state, go, goBack, canGoBack: state.id !== first };
}
