import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useScrollReveal(containerRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) return;

    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    const yOffset = isMobile ? 16 : 26;

    const ctx = gsap.context(() => {
      const targets = gsap.utils.toArray<HTMLElement>('[data-reveal]');
      targets.forEach((target) => {
        // Only animate elements below the initial fold so above-the-fold content is immediately visible
        const rect = target.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92) {
          return;
        }

        gsap.fromTo(
          target,
          { opacity: 0, y: yOffset },
          {
            opacity: 1,
            y: 0,
            duration: isMobile ? 0.45 : 0.65,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: target,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });
    }, el);

    return () => ctx.revert();
  }, [containerRef]);
}
