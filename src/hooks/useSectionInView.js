import { useEffect, useRef, useState } from 'react';

export function getPrefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Observes a section once on scroll entry and marks it visible.
 * Immediately returns visible when prefers-reduced-motion is enabled.
 */
export function useSectionInView(threshold = 0.08) {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(() => getPrefersReducedMotion());

  useEffect(() => {
    if (visible || getPrefersReducedMotion()) {
      setVisible(true);
      return undefined;
    }

    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, visible]);

  return [sectionRef, visible];
}

/**
 * Computes CSS class and custom property variables for staggered scroll reveals.
 */
export function getScrollAnimProps(
  visible,
  { direction = 'up', distance = 30, delayMs = 0 } = {}
) {
  const xOffset =
    direction === 'left' ? `-${distance}px` : direction === 'right' ? `${distance}px` : '0px';
  const yOffset = direction === 'up' ? `${distance}px` : '0px';

  return {
    className: `wwd-anim ${visible ? 'is-visible' : ''}`,
    style: {
      '--wwd-x': xOffset,
      '--wwd-y': yOffset,
      '--wwd-delay': `${delayMs}ms`,
    },
  };
}
