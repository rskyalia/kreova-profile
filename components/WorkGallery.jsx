'use client';
import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

const pad = (n) => String(n + 1).padStart(2, '0');

/**
 * Galeri studi kasus: gambar dikelompokkan per tema, tiap gambar punya
 * keterangan, dan bisa diperbesar (lightbox) dengan klik atau keyboard.
 */
export default function WorkGallery({ title, groups }) {
  const flat = groups.flatMap((g) => g.items);
  const [open, setOpen] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const close = useCallback(() => setOpen(null), []);
  const go = useCallback(
    (d) => setOpen((i) => (i === null ? i : (i + d + flat.length) % flat.length)),
    [flat.length],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, close, go]);

  let index = -1;
  const current = open === null ? null : flat[open];

  return (
    <section className="project-gallery" aria-label="Galeri proyek">
      <h2>Project Gallery</h2>

      {groups.map((g) => (
        <div className="gallery-group" key={g.title}>
          <header className="group-head">
            <h3>{g.title}</h3>
            {g.note && <p>{g.note}</p>}
          </header>

          <div className="gallery-grid">
            {g.items.map((it) => {
              index += 1;
              const i = index;
              return (
                <figure key={it.src} className={`gallery-item span-${it.span || 'half'}`} data-r>
                  <button
                    type="button"
                    className="frame"
                    onClick={() => setOpen(i)}
                    aria-label={`Perbesar gambar: ${it.title}`}
                  >
                    <span className="bar" aria-hidden="true">
                      <i /><i /><i />
                    </span>
                    <img
                      src={it.src}
                      alt={`${title} - ${it.title}`}
                      width="1920"
                      height="1080"
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="zoom" aria-hidden="true">Perbesar</span>
                  </button>
                  <figcaption>
                    <b>{pad(i)}</b>
                    <span>
                      <strong>{it.title}</strong>
                      {it.caption}
                    </span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      ))}

      {mounted &&
        current &&
        createPortal(
          <div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={current.title}
            data-lenis-prevent
            onClick={close}
          >
            <button type="button" className="lb-close" onClick={close} aria-label="Tutup">×</button>
            <button
              type="button"
              className="lb-nav prev"
              onClick={(e) => { e.stopPropagation(); go(-1); }}
              aria-label="Gambar sebelumnya"
            >
              ←
            </button>
            <figure onClick={(e) => e.stopPropagation()}>
              <img src={current.src} alt={`${title} - ${current.title}`} />
              <figcaption>
                <b>{pad(open)} / {pad(flat.length - 1)}</b> {current.title}
                <span>{current.caption}</span>
              </figcaption>
            </figure>
            <button
              type="button"
              className="lb-nav next"
              onClick={(e) => { e.stopPropagation(); go(1); }}
              aria-label="Gambar berikutnya"
            >
              →
            </button>
          </div>,
          document.body,
        )}
    </section>
  );
}
