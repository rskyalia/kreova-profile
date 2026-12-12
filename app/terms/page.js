import { terms } from '../../components/data';
export const metadata = { title: 'Terms & Conditions | Kreova Studio' };
export default function Terms() {
  return (
    <main className="page">
      <a href="/">Kembali</a>
      <h1>Terms &amp; Conditions</h1>
      {terms.map(([h, items]) => (
        <details key={h}>
          <summary>{h}</summary>
          <ul>
            {items.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </details>
      ))}
    </main>
  );
}
