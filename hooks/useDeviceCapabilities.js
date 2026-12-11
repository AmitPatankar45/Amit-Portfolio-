import { useEffect, useState } from 'react';

export function checkWebGLSupport() {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') ||
        canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export function useDeviceCapabilities() {
  const [capabilities, setCapabilities] = useState({
    isMobile: false,
    isTablet: false,
    prefersReducedMotion: false,
    webglSupported: true,
    dpr: [1, 1.75],
    particleMultiplier: 1,
  });

  useEffect(() => {
    const update = () => {
      const width = window.innerWidth;
      const isMobile = width < 768;
      const isTablet = width >= 768 && width < 1024;
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
      const webglSupported = checkWebGLSupport();

      setCapabilities({
        isMobile,
        isTablet,
        prefersReducedMotion,
        webglSupported,
        dpr: isMobile ? [1, 1.25] : [1, 1.75],
        particleMultiplier: isMobile ? 0.4 : isTablet ? 0.65 : 1,
      });
    };

    update();

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    window.addEventListener('resize', update, { passive: true });
    motionQuery.addEventListener?.('change', update);

    return () => {
      window.removeEventListener('resize', update);
      motionQuery.removeEventListener?.('change', update);
    };
  }, []);

  return capabilities;
}
