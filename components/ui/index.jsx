import Link from 'next/link';
export const Cat = ({ n = 'c4', className = '' }) => (
  <i aria-hidden="true" className={'cat ' + className} style={{ '--m': `url(/cats/${n}.png)` }} />
);
export const Head = ({ title, accent, children }) => (
  <header className="head" data-r>
    <h2>
      {title} <em>{accent}</em>
    </h2>
    {children && <p>{children}</p>}
  </header>
);
export const Mock = ({ p }) => (
  <div className={'mock ' + p.tone}>
    <div className="screen" data-p>
      <b>{p.title}</b>
      <Cat n={p.cn} />
    </div>
    <span>Konsep</span>
  </div>
);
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
