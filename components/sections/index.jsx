import { about, values, packages } from '../data';
import { contact, journal, projects, services, steps } from '../content';
import { Cat, Head, ProjectCard } from '../ui';
const words = [
  'Website Development',
  'Brand Identity',
  'Social Media Design',
  'UI/UX Design',
  'Digital Experience',
];
export const Marquee = () => (
  <div className="mq" role="img" aria-label={words.join(', ')}>
    {[0, 1].map((r) => (
      <div key={r} aria-hidden="true">
        {[...words, ...words, ...words, ...words].map((w, i) => (
          <span key={i}>{w}</span>
        ))}
      </div>
    ))}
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
    <Head title="What we" accent="make." />
    {services.map(([n, d, out, c]) => (
      <article className="row" key={n} data-r>
        <h3>{n}</h3>
        <div>
          <p>{d}</p>
          <small>{out}</small>
          <a href="/#contact">Diskusikan layanan ini</a>
        </div>
        <Cat n={c} />
      </article>
    ))}
    <div className="prices">
      {packages.map((p) => (
        <div key={p.name} data-r>
          <h3>{p.name}</h3>
          <p>{p.desc}</p>
          <strong>{p.price}</strong> <small>{p.per}</small>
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
