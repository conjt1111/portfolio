import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, useReducedMotion } from 'framer-motion';
import { scenes, site } from './data/portfolioData.js';
import { useViewport } from './hooks/useViewport.js';
import { useParallax } from './hooks/useParallax.js';
import { useSceneRouter } from './hooks/useSceneRouter.js';
import { useSound } from './hooks/useSound.js';
import { BackButton } from './components/Hotspots.jsx';
import Navbar from './components/Navbar.jsx';
import Scene from './components/Scene.jsx';
import DustCanvas from './components/DustCanvas.jsx';
import ProjectModal from './components/ProjectModal.jsx';
import ResumeModal from './components/ResumeModal.jsx';

export default function App() {
  const view = useViewport();
  const reduced = useReducedMotion();
  const { id, origin, back, go, goBack, canGoBack } = useSceneRouter();
  const sound = useSound();
  const [modal, setModal] = useState(null); // { type: 'resume' } | { type: 'project', room, id }
  const parallax = useParallax(reduced || modal !== null);
  const custom = { origin, back, reduced };
  const close = () => setModal(null);
  useEffect(() => setModal(null), [id]); // browser Back also closes any open window

  return (
    <MotionConfig reducedMotion="user">
      <div className="fixed inset-0 overflow-hidden" inert={modal !== null}>
        <AnimatePresence initial={false} custom={custom}>
          <Scene key={id} id={id} view={view} parallax={parallax} custom={custom} onGo={go}
            onOpenProject={(room, projectId) => setModal({ type: 'project', room, id: projectId })} />
        </AnimatePresence>
        {!reduced && <DustCanvas />}
        {canGoBack && <BackButton label={site.backLabel} onClick={goBack} />}
        <Navbar onHome={() => go(Object.keys(scenes)[0], { back: true })} onResume={() => setModal({ type: 'resume' })}
          soundOn={sound.on} onSound={sound.toggle} />
      </div>

      <AnimatePresence>
        {modal?.type === 'resume' && <ResumeModal key="resume" onClose={close} />}
        {modal?.type === 'project' && (
          <ProjectModal key="project" room={modal.room} initialId={modal.id} onClose={close} onPlaying={sound.setDucked} />
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
