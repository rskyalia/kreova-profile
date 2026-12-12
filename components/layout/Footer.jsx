import Link from 'next/link';
import { contact, nav } from '../content';
export default function Footer() {
  return (
    <footer>
      <b className="word" aria-hidden="true">kreova studio</b>
      {nav.map(([id, l]) => (
        <a key={id} href={'/#' + id}>
          {l}
        </a>
      ))}
      <a href={contact.instagram}>Instagram</a>
      <Link href="/terms">Terms &amp; Conditions</Link>
      <p>© 2026 Kreova Studio, Malang</p>
    </footer>
  );
}
