'use client';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
export default function AnimationProvider({ children }) {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis();
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (t) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    const jump = (e) => {
      const a = e.target.closest('a[href^="/#"]');
      const el = a && location.pathname === '/' && document.querySelector(a.hash);
      if (el) {
        e.preventDefault();
        lenis.scrollTo(el);
        history.pushState(null, '', a.hash);
      }
    };
    document.addEventListener('click', jump);
    const ctx = gsap.context(() => {
      gsap.from('[data-h]', { yPercent: 110, stagger: 0.12, duration: 1, ease: 'power4.out' });
      gsap.utils
        .toArray('[data-r]')
        .forEach((el) =>
          gsap.from(el, {
            y: 48,
            opacity: 0,
            duration: 0.8,
            scrollTrigger: { trigger: el, start: 'top 90%' },
          }),
        );
      gsap.utils
        .toArray('[data-p]')
        .forEach((el) =>
          gsap.fromTo(
            el,
            { yPercent: 6 },
            { yPercent: -6, ease: 'none', scrollTrigger: { trigger: el, scrub: true } },
          ),
        );
    });
    return () => {
      ctx.revert();
      document.removeEventListener('click', jump);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);
  return children;
}
