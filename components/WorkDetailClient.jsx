'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function WorkDetailClient({ children }) {
  const rootRef = useRef(null);

  useEffect(() => {
    if (!rootRef.current) return;
    if (typeof window === 'undefined') return;

    const ctx = gsap.context(() => {
      // Check for reduced motion preference
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.set('[data-r]', { opacity: 1 });
        return;
      }

      // Initial states
      gsap.set('[data-r]', { opacity: 0, y: 50 });
      gsap.set('.gallery-item', { opacity: 0, y: 80 });

      // Header animation - sequence from top
      const tl = gsap.timeline({ delay: 0.3 });
      tl.from('.breadcrumb', { y: -20, opacity: 0, duration: 0.6, ease: 'power3.out' })
        .from('.project-header .meta span', { y: 20, opacity: 0, stagger: 0.1, duration: 0.5 }, '-=0.3')
        .from('.project-header h1', { y: 40, opacity: 0, duration: 0.8, ease: 'power4.out' }, '-=0.3')
        .from('.project-header .lead', { y: 30, opacity: 0, duration: 0.7 }, '-=0.4');

      // Info grid reveal
      ScrollTrigger.batch('.info-grid > div', {
        start: 'top 85%',
        once: true,
        onEnter: (elements) => {
          gsap.to(elements, {
            opacity: 1,
            y: 0,
            stagger: 0.15,
            duration: 0.9,
            ease: 'power3.out',
          });
        },
      });

      // Story blocks reveal
      gsap.utils.toArray('.story-block').forEach((block) => {
        gsap.from(block.querySelector('h2'), {
          y: 40,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: block,
            start: 'top 85%',
          },
        });
        gsap.from(block.querySelector('p'), {
          y: 30,
          opacity: 0,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: block,
            start: 'top 80%',
          },
        });
      });

      // Gallery title
      const galleryTitle = document.querySelector('.project-gallery > h2');
      if (galleryTitle) {
        gsap.from(galleryTitle, {
          y: 50,
          opacity: 0,
          duration: 1,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: galleryTitle,
            start: 'top 88%',
          },
        });
      }

      // Gallery images - staggered reveal
      ScrollTrigger.batch('.gallery-item', {
        start: 'top 85%',
        once: true,
        onEnter: (elements) => {
          gsap.to(elements, {
            opacity: 1,
            y: 0,
            stagger: 0.1,
            duration: 1,
            ease: 'power4.out',
          });
        },
      });

      // Cover reveal
      const cover = document.querySelector('.project-cover .frame');
      if (cover) {
        gsap.from(cover, {
          y: 60,
          scale: 0.96,
          opacity: 0,
          duration: 1.1,
          ease: 'power3.out',
          delay: 0.9,
        });
      }

      // Judul grup galeri
      gsap.utils.toArray('.group-head').forEach((el) => {
        gsap.from(el, {
          y: 30,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%' },
        });
      });

      // Footer reveal
      gsap.from('.project-footer .cat', {
        scale: 0,
        rotation: -20,
        duration: 1.2,
        ease: 'back.out(1.8)',
        scrollTrigger: {
          trigger: '.project-footer',
          start: 'top 90%',
        },
      });

      gsap.from('.project-footer .btn', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.project-footer',
          start: 'top 85%',
        },
      });

      // Cat floating animation
      const cat = document.querySelector('.project-footer .cat');
      if (cat) {
        gsap.to(cat, {
          y: -15,
          rotation: 3,
          duration: 2.5,
          yoyo: true,
          repeat: -1,
          ease: 'sine.inOut',
        });
      }

      // Button magnetic effect
      const buttons = document.querySelectorAll('.work-detail .btn');
      buttons.forEach((btn) => {
        const handleMouseMove = (e) => {
          const rect = btn.getBoundingClientRect();
          const x = (e.clientX - rect.left - rect.width / 2) * 0.3;
          const y = (e.clientY - rect.top - rect.height / 2) * 0.4;
          gsap.to(btn, { x, y, duration: 0.4 });
        };

        const handleMouseLeave = () => {
          gsap.to(btn, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.4)' });
        };

        btn.addEventListener('mousemove', handleMouseMove);
        btn.addEventListener('mouseleave', handleMouseLeave);
      });

      // Mock section reveal (for concept projects)
      const mockSection = document.querySelector('.mock-section');
      if (mockSection) {
        gsap.from(mockSection.querySelector('.mock'), {
          scale: 0.9,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: mockSection,
            start: 'top 85%',
          },
        });
        gsap.from(mockSection.querySelector('.note'), {
          y: 20,
          opacity: 0,
          duration: 0.7,
          scrollTrigger: {
            trigger: mockSection,
            start: 'top 80%',
          },
        });
      }

      // Refresh ScrollTrigger after fonts load
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return <div ref={rootRef}>{children}</div>;
}
