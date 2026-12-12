'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { Cat } from '../ui';

export default function AnimationProvider({ children }) {
  const pct = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    // Pengguna dengan "reduce motion": tanpa gerak, hanya fade lembut.
    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set('#loader', { display: 'none' });
      gsap.utils.toArray('[data-r]').forEach((el) =>
        gsap.from(el, { opacity: 0, duration: 0.6, scrollTrigger: { trigger: el, start: 'top 92%' } }),
      );
    });

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      /* ---------- smooth scroll (Lenis) ---------- */
      const lenis = new Lenis({ lerp: 0.09 });
      lenis.on('scroll', ScrollTrigger.update);
      const tick = (t) => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      lenis.stop();
      const jump = (e) => {
        const a = e.target.closest('a[href^="/#"]');
        const el = a && location.pathname === '/' && document.querySelector(a.hash);
        if (el) {
          e.preventDefault();
          lenis.scrollTo(el, { duration: 1.4 });
          history.pushState(null, '', a.hash);
        }
      };
      document.addEventListener('click', jump);

      /* ---------- keadaan awal ---------- */
      gsap.set('[data-r]', { opacity: 0, y: 48 });
      gsap.set('.card .mock', { clipPath: 'inset(100% 0% 0% 0%)' });

      /* ---------- loader + intro hero ---------- */
      const o = { v: 0 };
      gsap
        .timeline({ onComplete: () => lenis.start() })
        .to(o, { v: 100, duration: 1.5, ease: 'power2.inOut', onUpdate: () => pct.current && (pct.current.textContent = Math.round(o.v)) })
        .to('#loader .cat', { y: -26, rotation: -8, duration: 0.45, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 0)
        .to('#loader', { yPercent: -100, duration: 0.9, ease: 'power4.inOut' })
        .set('#loader', { display: 'none' })
        .from('nav', { y: -80, opacity: 0, duration: 0.7, ease: 'power3.out' }, '-=.4')
        .from('.hero .logo', { y: 80, opacity: 0, duration: 1, ease: 'power4.out' }, '-=.4')
        .from('.hero .t, .hero .sub', { y: 30, opacity: 0, stagger: 0.12, duration: 0.8, ease: 'power3.out' }, '-=.6')
        .from('.hero .f', { scale: 0, rotation: -25, stagger: 0.15, duration: 0.9, ease: 'back.out(1.8)' }, '-=.6');
      gsap.to('.hero .f1', { y: -18, rotation: 4, duration: 2.4, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 4.6 });
      gsap.to('.hero .f2', { y: -10, duration: 3, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 4.6 });
      gsap.to('.hero .f3', { y: 14, rotation: -8, duration: 2.1, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: 4.6 });
      gsap.to('.hero .logo', { yPercent: -12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.fromTo('.mq', { rotation: -1.5 }, { rotation: 1.5, ease: 'none', scrollTrigger: { trigger: '.mq', start: 'top bottom', end: 'bottom top', scrub: true } });

      /* ---------- progress bar & nav auto-hide ---------- */
      gsap.to('#bar', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });
      let hidden = false;
      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (s) => {
          const h = s.direction === 1 && s.scroll() > 240;
          if (h !== hidden) {
            hidden = h;
            gsap.to('nav', { yPercent: h ? -160 : 0, duration: 0.4, ease: 'power2.out', overwrite: 'auto' });
          }
        },
      });

      /* ---------- marquee dua arah, makin cepat saat scroll ---------- */
      const tws = gsap.utils.toArray('.mq div').map((r, i) =>
        gsap.fromTo(r, { xPercent: i ? -50 : 0 }, { xPercent: i ? 0 : -50, duration: 40, ease: 'none', repeat: -1 }),
      );
      ScrollTrigger.create({
        trigger: '.mq',
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (s) =>
          gsap.to(tws, {
            timeScale: 1 + Math.min(Math.abs(s.getVelocity()) / 300, 8),
            duration: 0.25,
            overwrite: true,
            onComplete: () => gsap.to(tws, { timeScale: 1, duration: 1.2 }),
          }),
      });

      /* ---------- judul section (kata per kata) ---------- */
      gsap.utils.toArray('.head h2').forEach((h) =>
        gsap.from(h.querySelectorAll('.w > span'), {
          yPercent: 115, rotation: 4, stagger: 0.07, duration: 1, ease: 'power4.out',
          scrollTrigger: { trigger: h, start: 'top 85%' },
        }),
      );

      /* ---------- reveal berurutan ---------- */
      ScrollTrigger.batch('[data-r]', {
        start: 'top 90%',
        once: true,
        onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, stagger: 0.12, duration: 0.9, ease: 'power3.out', overwrite: true }),
      });
      ScrollTrigger.batch('.card', {
        start: 'top 85%',
        once: true,
        onEnter: (els) =>
          gsap.to(els.map((e) => e.querySelector('.mock')), { clipPath: 'inset(0% 0% 0% 0%)', stagger: 0.15, duration: 1.1, ease: 'power4.out' }),
      });
      gsap.utils.toArray('[data-p]').forEach((el) =>
        gsap.fromTo(el, { yPercent: 6 }, { yPercent: -6, ease: 'none', scrollTrigger: { trigger: el, scrub: true } }),
      );

      /* ---------- kucing ---------- */
      gsap.utils.toArray('.row .cat').forEach((c) =>
        gsap.from(c, { scale: 0, rotation: -35, duration: 0.9, ease: 'back.out(2)', scrollTrigger: { trigger: c, start: 'top 90%' } }),
      );
      gsap.from('#about .big', { scale: 0.4, rotation: -15, duration: 1.1, ease: 'back.out(1.7)', scrollTrigger: { trigger: '#about .big', start: 'top 85%' } });
      gsap.from('#contact .big', { scale: 0.4, y: 80, duration: 1.1, ease: 'back.out(1.7)', scrollTrigger: { trigger: '#contact .big', start: 'top 95%' } });
      gsap.to('#contact .big', { rotation: 5, transformOrigin: '50% 100%', duration: 1.6, yoyo: true, repeat: -1, ease: 'sine.inOut' });
      gsap.to('#services .run', {
        x: () => innerWidth + 320, rotation: 6, ease: 'none',
        scrollTrigger: { trigger: '#services', start: 'top 60%', end: 'bottom 30%', scrub: 1 },
      });

      /* ---------- kursor kustom ---------- */
      let offCur = () => {};
      if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
        document.body.classList.add('cur');
        gsap.set('#cur', { xPercent: -50, yPercent: -50 });
        gsap.set('#dot', { xPercent: -50, yPercent: -50 });
        const cx = gsap.quickTo('#cur', 'x', { duration: 0.5, ease: 'power3' });
        const cy = gsap.quickTo('#cur', 'y', { duration: 0.5, ease: 'power3' });
        const move = (e) => {
          cx(e.clientX); cy(e.clientY);
          gsap.set('#dot', { x: e.clientX, y: e.clientY, opacity: 1 });
          gsap.to('#cur', { opacity: 1, duration: 0.3, overwrite: 'auto' });
        };
        const over = (e) => gsap.to('#cur', { scale: e.target.closest('a,button,.card') ? 2.2 : 1, duration: 0.3 });
        addEventListener('mousemove', move);
        document.addEventListener('mouseover', over);
        offCur = () => { removeEventListener('mousemove', move); document.removeEventListener('mouseover', over); document.body.classList.remove('cur'); };
      }
      gsap.from('footer .word', { yPercent: 45, opacity: 0, ease: 'none', scrollTrigger: { trigger: 'footer', start: 'top 95%', end: 'bottom bottom', scrub: true } });

      /* ---------- tombol magnetis ---------- */
      const mags = [...document.querySelectorAll('.btn:not(.off)')].map((b) => {
        const mv = (e) => {
          const r = b.getBoundingClientRect();
          gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * 0.3, y: (e.clientY - r.top - r.height / 2) * 0.4, duration: 0.4 });
        };
        const lv = () => gsap.to(b, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1,.4)' });
        b.addEventListener('mousemove', mv);
        b.addEventListener('mouseleave', lv);
        return [b, mv, lv];
      });

      return () => {
        offCur();
        document.removeEventListener('click', jump);
        mags.forEach(([b, mv, lv]) => { b.removeEventListener('mousemove', mv); b.removeEventListener('mouseleave', lv); });
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    });

    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => mm.revert();
  }, []);

  return (
    <>
      <div id="loader" aria-hidden="true">
        <Cat n="c4" />
        <b ref={pct}>0</b>
        <span>KREOVA STUDIO</span>
      </div>
      <div id="bar" aria-hidden="true" />
      <div id="cur" aria-hidden="true" />
      <div id="dot" aria-hidden="true" />
      {children}
    </>
  );
}
