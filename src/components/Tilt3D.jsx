import React, { useCallback, useRef } from 'react';

/**
 * Lightweight, GPU-accelerated 3D tilt wrapper with dynamic subtle specular sheen.
 * Automatically skips 3D pointer tilt on touch devices or when prefers-reduced-motion is enabled.
 */
export function Tilt3D({
  children,
  className = '',
  maxTilt = 7,
  scale = 1.015,
  glare = true,
  as: Component = 'div',
  ...rest
}) {
  const containerRef = useRef(null);

  const shouldSkipTilt = () => {
    if (typeof window === 'undefined') return true;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
    return reducedMotion || coarsePointer;
  };

  const handleMouseMove = useCallback(
    (e) => {
      if (shouldSkipTilt()) return;
      const el = containerRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;

      const rotateY = (x - 0.5) * (maxTilt * 2);
      const rotateX = (0.5 - y) * (maxTilt * 2);

      el.style.setProperty('--tilt-rx', `${rotateX.toFixed(2)}deg`);
      el.style.setProperty('--tilt-ry', `${rotateY.toFixed(2)}deg`);
      el.style.setProperty('--tilt-scale', String(scale));
      el.style.setProperty('--glare-x', `${(x * 100).toFixed(1)}%`);
      el.style.setProperty('--glare-y', `${(y * 100).toFixed(1)}%`);
      el.style.setProperty('--glare-opacity', glare ? '1' : '0');
    },
    [maxTilt, scale, glare]
  );

  const handleMouseLeave = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    el.style.setProperty('--tilt-rx', '0deg');
    el.style.setProperty('--tilt-ry', '0deg');
    el.style.setProperty('--tilt-scale', '1');
    el.style.setProperty('--glare-opacity', '0');
  }, []);

  return (
    <Component
      ref={containerRef}
      className={`tilt-3d ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...rest}
    >
      {children}
      {glare && <span className="tilt-3d__glare" aria-hidden="true" />}
    </Component>
  );
}
