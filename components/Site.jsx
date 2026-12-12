'use client';
import { Fragment, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import Lenis from 'lenis';
import { missions, values, packages, about, terms, marquee } from './data';

// Register plugin once at module level
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const Words = ({ t = '', s = '' }) => {
  const split = (text) =>
    text
      .split(' ')
      .filter(Boolean)
      .map((w, i) => (
        <Fragment key={i}>
          <span className="w">
            <span>{w}</span>
          </span>{' '}
        </Fragment>
      ));
  return (
    <>
      {split(t)}
      {s && <span className="serif">{split(s)}</span>}
    </>
  );
};
const Cat = ({ className = '' }) => <i className={'cat ' + className} />;

export default function Site() {
  const root = useRef(null);
  const [open, setOpen] = useState(0);
  const pct = useRef(null);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    
    const lenis = new Lenis({ lerp: 0.09 });
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (t) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    lenis.stop();

    const ctx = gsap.context(() => {
      const o = { v: 0 };
      gsap
        .timeline({ onComplete: () => lenis.start() })
        .to(o, {
          v: 100,
          duration: 1.6,
          ease: 'power2.inOut',
          onUpdate: () => {
            if (pct.current) pct.current.textContent = Math.round(o.v);
          },
        })
        .to(
          '#loader .cat',
          { y: -30, rotation: -6, duration: 0.5, yoyo: true, repeat: 3, ease: 'sine.inOut' },
          0,
        )
        .to('#loader', { yPercent: -100, duration: 0.9, ease: 'power4.inOut' })
        .from('#hero .logo', { y: 80, opacity: 0, duration: 1, ease: 'power4.out' }, '-=.3')
        .from('#hero .t,#hero .sub', { y: 30, opacity: 0, stagger: 0.12, duration: 0.8 }, '-=.6')
        .from(
          '#hero .f',
          { scale: 0, rotation: -25, stagger: 0.15, duration: 0.9, ease: 'back.out(1.8)' },
          '-=.6',
        )
        .from('nav', { y: -60, opacity: 0, duration: 0.6 }, '-=.6');

      gsap.to('.f1', { y: -18, rotation: 4, duration: 2.4, yoyo: true, repeat: -1, ease: 'sine.inOut' });
      gsap.to('.f2', { y: -10, duration: 3, yoyo: true, repeat: -1, ease: 'sine.inOut' });
      gsap.to('.f3', { y: 14, rotation: -8, duration: 2.1, yoyo: true, repeat: -1, ease: 'sine.inOut' });
      gsap.to('#hero .logo', {
        yPercent: -12,
        scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to('.mq div', { xPercent: -50, duration: 22, ease: 'none', repeat: -1 });
      gsap.fromTo(
        '.mq',
        { rotation: -1.5 },
        {
          rotation: 1.5,
          scrollTrigger: { trigger: '.mq', start: 'top bottom', end: 'bottom top', scrub: true },
        },
      );
      gsap.to('#bar', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });

      gsap.utils
        .toArray('[data-split]')
        .forEach((el) =>
          gsap.from(el.querySelectorAll('.w>span'), {
            yPercent: 110,
            rotation: 4,
            stagger: 0.05,
            duration: 0.9,
            ease: 'power4.out',
            scrollTrigger: { trigger: el, start: 'top 85%' },
          }),
        );
      gsap.utils
        .toArray('#about .body p,.eyebrow')
        .forEach((e) =>
          gsap.from(e, {
            y: 40,
            opacity: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: e, start: 'top 90%' },
          }),
        );
      const st = (trigger, start = 'top 85%') => ({ trigger, start });
      gsap.from('#about .cat', {
        scale: 0,
        rotation: -20,
        duration: 1,
        ease: 'back.out(2)',
        scrollTrigger: st('#about .cat', 'top 90%'),
      });
      gsap.from('.ms li', {
        x: -60,
        opacity: 0,
        stagger: 0.12,
        duration: 0.8,
        scrollTrigger: st('.ms', 'top 80%'),
      });
      gsap.from('#vm .peek', { y: 90, duration: 1, scrollTrigger: st('#vm', 'top 80%') });
      gsap.from('.vc', {
        y: 90,
        opacity: 0,
        rotation: 5,
        stagger: 0.12,
        duration: 0.9,
        scrollTrigger: st('.vals'),
      });
      gsap.from('.pc', {
        y: 100,
        opacity: 0,
        stagger: 0.15,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: st('.sv'),
      });
      gsap.to('#services .run', {
        x: () => innerWidth + 320,
        rotation: 8,
        ease: 'none',
        scrollTrigger: { trigger: '#services', start: 'top 60%', end: 'bottom 30%', scrub: 1 },
      });
      gsap.from('#terms .cat', {
        x: -120,
        opacity: 0,
        duration: 1,
        scrollTrigger: st('#terms .cat', 'top 92%'),
      });
      gsap.from('#contact .cat', {
        y: 120,
        opacity: 0,
        duration: 1,
        ease: 'back.out(1.6)',
        scrollTrigger: st('#contact .cat', 'top 100%'),
      });
      gsap.to('#contact .cat', {
        rotation: 6,
        transformOrigin: '50% 100%',
        duration: 1.4,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut',
      });
      const m = document.querySelector('.mail');
      const mv = (e) => {
        const r = m.getBoundingClientRect();
        gsap.to(m, {
          x: (e.clientX - r.left - r.width / 2) * 0.3,
          y: (e.clientY - r.top - r.height / 2) * 0.4,
          duration: 0.4,
        });
      };
      const lv = () => gsap.to(m, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1,.4)' });
      m.addEventListener('mousemove', mv);
      m.addEventListener('mouseleave', lv);
      document.querySelectorAll('.vc').forEach((c) => {
        c.addEventListener('mousemove', (e) => {
          const r = c.getBoundingClientRect();
          gsap.to(c, {
            rotationY: ((e.clientX - r.left) / r.width - 0.5) * 14,
            rotationX: -((e.clientY - r.top) / r.height - 0.5) * 14,
            transformPerspective: 700,
            duration: 0.4,
          });
        });
        c.addEventListener('mouseleave', () => gsap.to(c, { rotationX: 0, rotationY: 0, duration: 0.6 }));
      });
    }, root);

    root.current.querySelectorAll('nav a').forEach((a) =>
      a.addEventListener('click', (e) => {
        e.preventDefault();
        lenis.scrollTo(a.getAttribute('href'), { duration: 1.4 });
      }),
    );

    return () => {
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
      ScrollTrigger.getAll().forEach((s) => s.kill());
    };
  }, []);

  useEffect(() => {
    const t = setTimeout(() => ScrollTrigger.refresh(), 600);
    return () => clearTimeout(t);
  }, [open]);

  return (
    <main ref={root}>
      <div id="bar" />
      <div id="loader">
        <span>KREOVA STUDIO</span>
        <Cat />
        <b ref={pct}>0</b>
      </div>
      <nav>
        <a className="lg" href="#hero">
          kreova<i>studio</i>
        </a>
        <button className="burger" aria-expanded={menu} onClick={() => setMenu(!menu)}>
          {menu ? 'Tutup' : 'Menu'}
        </button>
        <ul className={menu ? 'open' : ''} onClick={() => setMenu(false)}>
          {[
            ['about', 'About'],
            ['vm', 'Vision'],
            ['services', 'Services'],
            ['terms', 'Terms'],
            ['contact', 'Contact'],
          ].map(([id, l]) => (
            <li key={id}>
              <a href={'#' + id}>{l}</a>
            </li>
          ))}
        </ul>
      </nav>

      <section id="hero">
        <img className="logo" src="/logo.png" alt="Kreova Studio" />
        <p className="t">
          Creative Ideas, <span className="serif">Digital Impact.</span>
        </p>
        <p className="sub">Creative Innovation Studio · Est. 2026</p>
        <Cat className="f f1" />
        <Cat className="f f2" />
        <Cat className="f f3" />
      </section>

      <div className="mq">
        <div>
          {[0, 1].map((k) => marquee.map((m) => <span key={k + m}>{m}</span>))}
          {[0, 1].map((k) => marquee.map((m) => <span key={'b' + k + m}>{m}</span>))}
        </div>
      </div>

      <section id="about">
        <div>
          <p className="eyebrow">About Kreova Studio</p>
          <h2 data-split>
            <Words t="Transforming ideas into" s="digital experiences." />
          </h2>
          <Cat />
        </div>
        <div className="body">
          {about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>

      <section id="vm">
        <Cat className="peek" />
        <p className="eyebrow">Our Vision</p>
        <p className="vis" data-split>
          <Words
            t="Menjadi creative innovation studio yang mampu menghadirkan solusi digital"
            s="kreatif, inovatif, dan berdampak bagi perkembangan bisnis."
          />
        </p>
        <p className="eyebrow">Our Mission</p>
        <ol className="ms">
          {missions.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ol>
      </section>

      <section id="values">
        <p className="eyebrow">Our Values</p>
        <h2 data-split>
          <Words t="Lima hal yang" s="kami pegang." />
        </h2>
        <div className="vals">
          {values.map(([n, d], i) => (
            <div className="vc" key={n}>
              <span className="n">0{i + 1}</span>
              <div>
                <h3>
                  {n}
                  <span>.</span>
                </h3>
                <p>{d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="services">
        <p className="eyebrow">Services &amp; Pricing</p>
        <h2 data-split>
          <Words t="Paket" s="kreatif untuk bisnismu." />
        </h2>
        <div className="sv">
          {packages.map((p) => (
            <div className={'pc' + (p.hl ? ' hl' : '')} key={p.name}>
              <small>{p.tag}</small>
              <h3>{p.name}</h3>
              <p>{p.desc}</p>
              <div className="pr">
                {p.price}
                <span> {p.per}</span>
              </div>
            </div>
          ))}
        </div>
        <Cat className="run" />
      </section>

      <section id="terms">
        <div className="tg">
          <div>
            <p className="eyebrow">Terms &amp; Conditions</p>
            <h2 data-split>
              <Words t="Aturan" s="main." />
            </h2>
            <p className="lead">
              Untuk menjaga kualitas pekerjaan dan kelancaran kerja sama, berikut ketentuan layanan Kreova
              Studio.
            </p>
            <Cat />
          </div>
          <div>
            {terms.map(([h, items], i) => (
              <div className={'ac' + (open === i ? ' o' : '')} key={h}>
                <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                  {h}
                  <i>+</i>
                </button>
                <div className="bd" style={{ height: open === i ? 'auto' : 0 }}>
                  <ul>
                    {items.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact">
        <p className="eyebrow">Kreova Studio · Creative Ideas, Digital Impact.</p>
        <h2 data-split>
          <Words t="Let’s" s="collaborate!" />
        </h2>
        <a
          className="mail"
          href="https://instagram.com/kreovastudio.idn"
          target="_blank"
          rel="noopener noreferrer"
        >
          Instagram @kreovastudio.idn
        </a>
        <div className="ci">
          <span>Malang, Indonesia</span>
        </div>
        <Cat />
        <footer>© 2026 Kreova Studio · Est. 2026</footer>
      </section>
    </main>
  );
}
