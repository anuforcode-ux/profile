import { useEffect, useState } from 'react';

export function useWebGLSupport() {
  const [canRender3D, setCanRender3D] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const checkSupport = () => {
      const isSmallScreen = window.innerWidth < 768;
      const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      const lowCores =
        typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 2;

      if (isSmallScreen || reducedMotion || lowCores) {
        setCanRender3D(false);
        return;
      }

      try {
        const canvas = document.createElement('canvas');
        const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
        setCanRender3D(Boolean(gl));
      } catch {
        setCanRender3D(false);
      }
    };

    checkSupport();
    window.addEventListener('resize', checkSupport);
    return () => window.removeEventListener('resize', checkSupport);
  }, []);

  return canRender3D;
}
