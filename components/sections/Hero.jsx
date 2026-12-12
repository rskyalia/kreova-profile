import Image from 'next/image';
import { Cat } from '../ui';
export default function Hero() {
  return (
    <section id="home" className="hero">
      <Image className="logo" src="/logo.png" alt="Kreova Studio" width={1000} height={483} priority />
      <h1 className="t">
        Creative Ideas, <em>Digital Impact.</em>
      </h1>
      <p className="sub">Creative Innovation Studio · Est. 2026</p>
      <Cat n="c10" className="f f1" />
      <Cat n="c3" className="f f2" />
      <Cat n="c8" className="f f3" />
    </section>
  );
}
