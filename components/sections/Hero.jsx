import Image from 'next/image';
import { projects } from '../content';
import { Cat, Mock } from '../ui';
export default function Hero() {
  return (
    <section id="home" className="hero">
      <div>
        <Image
          src="/logo.png"
          alt="Kreova Studio"
          width={220}
          height={90}
          priority
          style={{ height: 'auto' }}
        />
        <h1>
          {['Ideas that move', 'businesses.', 'Designed to make', 'an impact.'].map((l, i) => (
            <span className="ln" key={l}>
              <span data-h>{i > 1 ? <em>{l}</em> : l}</span>
            </span>
          ))}
        </h1>
        <p>
          <a className="btn" href="/#work">
            Explore Our Work
          </a>{' '}
          <a className="btn alt" href="/#contact">
            Let’s Collaborate
          </a>
        </p>
      </div>
      <div className="stack">
        {projects.slice(0, 2).map((p) => (
          <Mock key={p.slug} p={p} />
        ))}
        <Cat n="c10" className="float" />
      </div>
    </section>
  );
}
