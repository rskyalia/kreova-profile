'use client';
import { useEffect, useState } from 'react';
import { nav } from '../content';
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    nav.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    addEventListener('keydown', esc);
    return () => {
      io.disconnect();
      removeEventListener('keydown', esc);
    };
  }, []);
  return (
    <nav aria-label="Utama">
      <a href="/#home">
        kreova <em>studio</em>
      </a>
      <button aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
        {open ? 'Tutup' : 'Menu'}
      </button>
      <ul id="menu" className={open ? 'open' : ''}>
        {nav.map(([id, l]) => (
          <li key={id}>
            <a
              href={'/#' + id}
              aria-current={active === id ? 'true' : undefined}
              onClick={() => setOpen(false)}
            >
              {l}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
