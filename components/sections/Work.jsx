'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projects } from '../content';
import { Cat, Head, W } from '../ui';
import './work.css';

export default function Work() {
  const root = useRef(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(root);
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const cards = gsap.utils.toArray('.pj');
      cards.forEach((card) => {
        const q = gsap.utils.selector(card);
        gsap
          .timeline({ defaults: { ease: 'expo.out', duration: 1.3 }, scrollTrigger: { trigger: card, start: 'top 75%', once: true } })
          .fromTo(q('.pj-frame'), { clipPath: 'inset(16% 12% 16% 12% round 40px)', autoAlpha: 0 }, { clipPath: 'inset(0% 0% 0% 0% round 18px)', autoAlpha: 1, clearProps: 'clipPath' })
          .from(q('.pj-shot'), { scale: 1.3, duration: 1.8 }, 0)
          .from(q('h3 .w > span'), { yPercent: 115, rotation: 5, stagger: 0.08 }, 0.1)
          .from(q('[data-in]'), { y: 32, autoAlpha: 0, stagger: 0.08, duration: 0.9 }, 0.25);
        gsap.fromTo(q('.pj-no'), { yPercent: 40 }, { yPercent: -25, ease: 'none', scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: 1 } });
      });
    });
    mm.add('(prefers-reduced-motion: no-preference) and (min-width: 861px) and (min-height: 640px)', () => {
      const cards = gsap.utils.toArray('.pj');
      cards.slice(0, -1).forEach((card, i) => {
        gsap.to(card.querySelector('.pj-in'), {
          scale: 0.92,
          filter: 'brightness(0.72)',
          ease: 'none',
          scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: `top ${96 + (i + 1) * 20}px`, scrub: true },
        });
      });
    });
    mm.add('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)', () => {
      const offs = gsap.utils.toArray('.pj-media').map((el) => {
        const frame = el.querySelector('.pj-frame');
        gsap.set(frame, { transformPerspective: 900 });
        const rx = gsap.quickTo(frame, 'rotationX', { duration: 0.6, ease: 'power3' });
        const ry = gsap.quickTo(frame, 'rotationY', { duration: 0.6, ease: 'power3' });
        const move = (e) => {
          const r = el.getBoundingClientRect();
          ry(((e.clientX - r.left) / r.width - 0.5) * 9);
          rx((0.5 - (e.clientY - r.top) / r.height) * 9);
        };
        const leave = () => {
          rx(0);
          ry(0);
        };
        el.addEventListener('pointermove', move);
        el.addEventListener('pointerleave', leave);
        return () => {
          el.removeEventListener('pointermove', move);
          el.removeEventListener('pointerleave', leave);
        };
      });
      return () => offs.forEach((off) => off());
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="work" ref={root}>
      <Head title="Selected" accent="work.">
        Karya dan eksplorasi konsep kami. Gulir pelan, tiap proyek punya giliran tampil.
      </Head>
      {projects.map((p, i) => (
        <article className={'pj tone-' + p.tone} key={p.slug} style={{ '--i': i }}>
          <div className="pj-in">
            <span className="pj-no" aria-hidden="true">0{i + 1}</span>
            <div className="pj-info">
              <p data-in>{p.cat}, 2026</p>
              <h3><W t={p.title} /></h3>
              <p data-in>{p.desc}</p>
              {p.details?.tech && <ul data-in>{p.details.tech.map((t) => <li key={t}>{t}</li>)}</ul>}
              <div data-in>
                <Link className="btn" href={`/work/${p.slug}`}>Lihat proyek</Link>
              </div>
            </div>
            <Link className="pj-media" href={`/work/${p.slug}`} aria-label={`Buka ${p.title}`} tabIndex={-1}>
              <div className="pj-frame">
                <span className="pj-bar" aria-hidden="true"><i /><i /><i /><b>{p.images ? 'Project' : 'Konsep'}</b></span>
                <div className="pj-view">
                  <div className="pj-shot">
                    {p.images?.[0] ? (
                      <Image src={p.images[0]} alt={`Tampilan ${p.title}`} fill sizes="(max-width: 860px) 90vw, 55vw" />
                    ) : (
                      <>
                        <strong>{p.title}</strong>
                        <Cat n={p.cn} />
                      </>
                    )}
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </article>
      ))}
    </section>
  );
}
