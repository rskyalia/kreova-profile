import { about, values, packages } from '../data';
import { contact, journal, projects, steps } from '../content';
import { Cat, Head, ProjectCard, W } from '../ui';
const words = ['Website Development', 'Social Media Design', 'Digital Creative Solutions'];
export const Marquee = () => (
  <div className="mq" role="img" aria-label={words.join(', ')}>
    <div aria-hidden="true">
      {[0, 1, 2, 3].flatMap((r) => words.map((w) => <span key={r + w}>{w}</span>))}
    </div>
  </div>
);
export const Portfolio = () => (
  <section id="work">
    <Head title="Selected" accent="work.">
      Proyek konsep untuk menunjukkan cara kami berpikir, bukan pekerjaan klien.
    </Head>
    <div className="grid">
      {projects.map((p) => (
        <ProjectCard key={p.slug} p={p} />
      ))}
    </div>
  </section>
);
export const About = () => (
  <section id="about" className="dark">
    <Head title="Small studio," accent="curious minds.">
      {about[0]}
    </Head>
    <div className="split">
      <ul className="list">
        {values.map(([n, d]) => (
          <li key={n} data-r>
            <h3>{n}</h3>
            <p>{d}</p>
          </li>
        ))}
      </ul>
      <Cat n="c6" className="big" />
    </div>
  </section>
);
export const Services = () => (
  <section id="services">
    <p className="eyebrow" data-r>Services &amp; Pricing</p>
    <header className="head">
      <h2>
        <W t="Paket" /> <em><W t="kreatif" /></em> <W t="untuk bisnismu." />
      </h2>
    </header>
    <div className="sv">
      {packages.map((p) => (
        <div className={'pc' + (p.hl ? ' hl' : '')} key={p.name} data-r>
          <small>{p.tag}</small>
          <h3>{p.name}</h3>
          <p>{p.desc}</p>
          <div className="pr">
            {p.price} <span>{p.per}</span>
          </div>
        </div>
      ))}
    </div>
    <Cat n="c4" className="run" />
  </section>
);
export const Process = () => (
  <section className="sage">
    <Head title="How it" accent="goes." />
    <ol className="steps">
      {steps.map(([n, d], i) => (
        <li key={n} data-r>
          <b>0{i + 1}</b>
          <h3>{n}</h3>
          <p>{d}</p>
        </li>
      ))}
    </ol>
  </section>
);
export const Journal = () => (
  <section id="journal">
    <Head title="The" accent="journal.">
      Draf contoh, artikel lengkap belum terbit.
    </Head>
    <ul className="list">
      {journal.map(([c, t]) => (
        <li key={t} data-r>
          <small>{c}</small>
          <h3>{t}</h3>
        </li>
      ))}
    </ul>
  </section>
);
export const Contact = () => (
  <section id="contact" className="dark">
    <Head title="Let’s make it" accent="happen.">
      Malang, Indonesia
    </Head>
    <p>
      {contact.whatsapp ? (
        <a className="btn" href={`https://wa.me/${contact.whatsapp}`}>
          WhatsApp
        </a>
      ) : (
        <span className="btn off">WhatsApp segera hadir</span>
      )}{' '}
      {contact.email ? (
        <a className="btn" href={`mailto:${contact.email}`}>
          Email
        </a>
      ) : (
        <span className="btn off">Email segera hadir</span>
      )}{' '}
      <a className="btn alt" href={contact.instagram}>
        Instagram
      </a>
    </p>
    <Cat n="c5" className="big" />
  </section>
);
