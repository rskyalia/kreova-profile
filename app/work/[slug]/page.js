import { notFound } from 'next/navigation';
import { projects } from '../../../components/content';
import { Mock } from '../../../components/ui';
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));
export default function Work({ params }) {
  const p = projects.find((x) => x.slug === params.slug);
  if (!p) notFound();
  return (
    <main className="page">
      <a href="/#work">Kembali</a>
      <h1>{p.title}</h1>
      <p>
        {p.cat}, 2026. {p.desc}
      </p>
      <Mock p={p} />
      <p>Ini proyek konsep. Studi kasus lengkap belum tersedia.</p>
    </main>
  );
}
