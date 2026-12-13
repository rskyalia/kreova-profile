'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Animasi halaman detail proyek.
 * - Intro dimulai setelah loader global (AnimationProvider) selesai (~2,3 dtk).
 * - Pengguna "reduce motion" ditangani AnimationProvider (fade lembut), di sini dilewati.
 * - Tombol magnetis & kursor sudah global di AnimationProvider, jadi tidak diulang.
 */
export default function WorkDetailClient({ children }) {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const finePointer = window.matchMedia('(hover:hover) and (pointer:fine)').matches;

    const ctx = gsap.context(() => {
      /* ---------- 1. intro: header + cover (menunggu loader) ---------- */
      const tl = gsap.timeline({ delay: 2.1, defaults: { ease: 'power3.out' } });
      tl.from('.breadcrumb', { y: -16, opacity: 0, duration: 0.6 })
        .from('.project-header .meta span', { y: 16, opacity: 0, stagger: 0.1, duration: 0.5 }, '-=0.3')
        .from('.project-header h1 .w > span', { yPercent: 115, rotation: 4, stagger: 0.09, duration: 1, ease: 'power4.out' }, '-=0.3')
        .from('.project-header .lead', { y: 24, opacity: 0, duration: 0.8 }, '-=0.6')
        .from(
          '.project-cover',
          {
            clipPath: 'inset(100% 0% 0% 0% round 28px)',
            y: 60,
            duration: 1.3,
            ease: 'power4.out',
            onComplete: () => gsap.set('.project-cover', { clearProps: 'clipPath' }),
          },
          '-=0.7',
        )
        .from('.project-cover .frame', { scale: 0.9, duration: 1.5 }, '<0.15');

      /* ---------- 2. scroll: header terangkat, gambar cover bergeser (parallax) ---------- */
      gsap.to('.project-header', {
        yPercent: -10,
        opacity: 0.15,
        ease: 'none',
        scrollTrigger: { trigger: '.project-header', start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.fromTo(
        '.project-cover .frame img',
        { scale: 1.16, yPercent: -2.5 },
        {
          scale: 1.06,
          yPercent: 2.5,
          ease: 'none',
          scrollTrigger: { trigger: '.project-cover', start: 'top bottom', end: 'bottom top', scrub: true },
        },
      );

      /* ---------- 3. info proyek ---------- */
      gsap.set('.info-grid > div', { opacity: 0, y: 40 });
      ScrollTrigger.batch('.info-grid > div', {
        start: 'top 88%',
        once: true,
        onEnter: (els) => {
          gsap.to(els, { opacity: 1, y: 0, stagger: 0.14, duration: 0.9, ease: 'power3.out' });
          gsap.from(els.flatMap((e) => [...e.querySelectorAll('li')]), {
            x: -16,
            opacity: 0,
            stagger: 0.06,
            duration: 0.6,
            delay: 0.3,
            ease: 'power2.out',
          });
        },
      });

      /* ---------- 4. challenge / solution / result ---------- */
      gsap.set('.story-block', { opacity: 0, y: 70 });
      ScrollTrigger.batch('.story-block', {
        start: 'top 88%',
        once: true,
        onEnter: (els) => {
          gsap.to(els, { opacity: 1, y: 0, stagger: 0.15, duration: 1, ease: 'power3.out' });
          gsap.from(els.map((e) => e.querySelector('.num')), {
            scale: 0.4,
            rotation: -12,
            transformOrigin: '0% 100%',
            stagger: 0.15,
            duration: 1.1,
            delay: 0.15,
            ease: 'back.out(2)',
          });
        },
      });

      /* ---------- 5. galeri ---------- */
      gsap.utils.toArray('.project-gallery > h2').forEach((h) =>
        gsap.from(h, { y: 50, opacity: 0, duration: 1, ease: 'power4.out', scrollTrigger: { trigger: h, start: 'top 90%' } }),
      );
      gsap.utils.toArray('.group-head').forEach((el) => {
        gsap.from(el.querySelectorAll('h3, p'), {
          y: 30, opacity: 0, stagger: 0.12, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%' },
        });
        gsap.from(el, {
          '--line': 0, duration: 1, ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 88%' },
        });
      });

      // gambar terbuka dari atas ke bawah + zoom-out halus, caption menyusul
      gsap.set('.gallery-item .frame', { clipPath: 'inset(0% 0% 100% 0% round 14px)' });
      ScrollTrigger.batch('.gallery-item', {
        start: 'top 90%',
        once: true,
        onEnter: (els) => {
          const frames = els.map((e) => e.querySelector('.frame'));
          gsap.to(frames, {
            clipPath: 'inset(0% 0% 0% 0% round 14px)',
            stagger: 0.12,
            duration: 1.2,
            ease: 'power4.out',
            onComplete: () => gsap.set(frames, { clearProps: 'clipPath' }), // agar bayangan & hover normal
          });
          gsap.fromTo(
            els.map((e) => e.querySelector('.frame img')),
            { scale: 1.3 },
            { scale: 1, stagger: 0.12, duration: 1.7, ease: 'power3.out', clearProps: 'transform' },
          );
          gsap.from(els.map((e) => e.querySelector('figcaption')), {
            y: 20, opacity: 0, stagger: 0.12, delay: 0.45, duration: 0.8, ease: 'power3.out',
          });
        },
      });

      // kemiringan halus mengikuti kecepatan scroll (hanya perangkat dengan mouse)
      if (finePointer) {
        const items = gsap.utils.toArray('.gallery-item');
        if (items.length) {
          const skew = gsap.quickTo(items, 'skewY', { duration: 0.6, ease: 'power3' });
          let reset;
          ScrollTrigger.create({
            trigger: '.project-gallery',
            start: 'top bottom',
            end: 'bottom top',
            onUpdate: (self) => {
              skew(gsap.utils.clamp(-2, 2, self.getVelocity() / -450));
              reset?.kill();
              reset = gsap.delayedCall(0.12, () => skew(0));
            },
            onLeave: () => skew(0),
            onLeaveBack: () => skew(0),
          });
        }
      }

      /* ---------- 6. penutup: kucing + CTA ---------- */
      const foot = '.project-footer';
      gsap.from(`${foot} .cat`, {
        scale: 0, rotation: -25, duration: 1.2, ease: 'back.out(1.8)',
        scrollTrigger: { trigger: foot, start: 'top 90%' },
        onComplete: () =>
          gsap.to(`${foot} .cat`, { y: -14, rotation: 3, duration: 2.5, yoyo: true, repeat: -1, ease: 'sine.inOut' }),
      });
      gsap.from(`${foot} h2 .w > span`, {
        yPercent: 115, rotation: 3, stagger: 0.07, duration: 1, ease: 'power4.out',
        scrollTrigger: { trigger: foot, start: 'top 80%' },
      });
      gsap.from(`${foot} .btn`, {
        y: 30, opacity: 0, stagger: 0.12, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: foot, start: 'top 75%' },
      });

      /* ---------- proyek konsep (tanpa screenshot) ---------- */
      const mockSection = root.querySelector('.mock-section');
      if (mockSection) {
        gsap.from(mockSection.querySelector('.mock'), {
          scale: 0.9, opacity: 0, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: mockSection, start: 'top 85%' },
        });
        gsap.from(mockSection.querySelector('.note'), {
          y: 20, opacity: 0, duration: 0.7,
          scrollTrigger: { trigger: mockSection, start: 'top 80%' },
        });
      }

      document.fonts?.ready.then(() => ScrollTrigger.refresh());
    }, root);

    return () => ctx.revert();
  }, []);

  return <div ref={rootRef}>{children}</div>;
}
