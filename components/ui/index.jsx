import { Fragment } from 'react';
import Link from 'next/link';
export const W = ({ t }) => t.split(' ').map((w, i) => <Fragment key={i}><span className="w"><span>{w}</span></span>{' '}</Fragment>);
export const Cat = ({ n = 'c4', className = '' }) => (
  <i aria-hidden="true" className={'cat ' + className} style={{ '--m': `url(/cats/${n}.png)` }} />
);
export const Head = ({ title, accent, children }) => (
  <header className="head">
    <h2>
      <W t={title} /> <em><W t={accent} /></em>
    </h2>
    {children && <p data-r>{children}</p>}
  </header>
);
export const Mock = ({ p }) => {
  // If project has actual images, show the first one
  if (p.images && p.images.length > 0) {
    return (
      <div className={'mock shot ' + p.tone}>
        <div className="screen real" data-p>
          <img src={p.images[0]} alt={p.title} width="1920" height="1080" loading="lazy" decoding="async" />
        </div>
        <span>Project</span>
      </div>
    );
  }
  
  // Otherwise show concept placeholder
  return (
    <div className={'mock ' + p.tone}>
      <div className="screen" data-p>
        <b>{p.title}</b>
        <Cat n={p.cn} />
      </div>
      <span>Konsep</span>
    </div>
  );
};
export const ProjectCard = ({ p }) => (
  <article className="card" data-r>
    <Link href={`/work/${p.slug}`}>
      <Mock p={p} />
      <h3>{p.title}</h3>
      <p>{p.cat}, 2026</p>
      <p>{p.desc}</p>
      <u>View Project</u>
    </Link>
  </article>
);
