import { notFound } from 'next/navigation';
import { projects } from '../../../components/content';
import { Mock, Cat } from '../../../components/ui';
import WorkDetailClient from '../../../components/WorkDetailClient';
import AnimationProvider from '../../../components/animations/AnimationProvider';
import Navbar from '../../../components/layout/Navbar';
import Footer from '../../../components/layout/Footer';

export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export function generateMetadata({ params }) {
  const p = projects.find((x) => x.slug === params.slug);
  if (!p) return { title: 'Project Not Found' };
  
  return {
    title: `${p.title} - ${p.cat} | Kreova Studio`,
    description: p.desc + (p.details?.challenge ? ' ' + p.details.challenge : ''),
    openGraph: {
      title: `${p.title} | Kreova Studio`,
      description: p.desc,
      images: p.images && p.images.length > 0 ? [p.images[0]] : [],
    },
  };
}

export default function Work({ params }) {
  const p = projects.find((x) => x.slug === params.slug);
  if (!p) notFound();
  
  const hasRealContent = p.images && p.images.length > 0;
  
  return (
    <AnimationProvider>
      <Navbar />
      <WorkDetailClient>
        <main className="page work-detail">
      <nav className="breadcrumb">
        <a href="/#work">← Work</a>
      </nav>
      
      <header className="project-header">
        <div className="meta">
          <span className="category">{p.cat}</span>
          {p.details?.year && <span className="year">{p.details.year}</span>}
        </div>
        <h1>{p.title}</h1>
        <p className="lead">{p.desc}</p>
      </header>

      {/* Project Details */}
      {p.details && (
        <section className="project-info">
          <div className="info-grid">
            {p.details.client && (
              <div>
                <h3>Client</h3>
                <p>{p.details.client}</p>
              </div>
            )}
            {p.details.services && (
              <div>
                <h3>Services</h3>
                <ul>
                  {p.details.services.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            )}
            {p.details.tech && (
              <div>
                <h3>Technology</h3>
                <ul>
                  {p.details.tech.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Project Story */}
      {p.details && (
        <section className="project-story">
          {p.details.challenge && (
            <div className="story-block">
              <h2>Challenge</h2>
              <p>{p.details.challenge}</p>
            </div>
          )}
          {p.details.solution && (
            <div className="story-block">
              <h2>Solution</h2>
              <p>{p.details.solution}</p>
            </div>
          )}
          {p.details.result && (
            <div className="story-block">
              <h2>Result</h2>
              <p>{p.details.result}</p>
            </div>
          )}
        </section>
      )}

      {/* Images Gallery */}
      {hasRealContent ? (
        <section className="project-gallery">
          <h2>Project Gallery</h2>
          <div className="gallery-grid">
            {p.images.map((img, i) => (
              <div key={i} className="gallery-item" data-r>
                <img src={img} alt={`${p.title} - Screenshot ${i + 1}`} loading="lazy" />
              </div>
            ))}
          </div>
        </section>
      ) : (
        <section className="mock-section">
          <Mock p={p} />
          <p className="note">Ini proyek konsep. Studi kasus lengkap belum tersedia.</p>
        </section>
      )}

      <footer className="project-footer">
        <Cat n={p.cn} className="big" />
        <a href="/#work" className="btn">
          Lihat Proyek Lainnya
        </a>
      </footer>
        </main>
      </WorkDetailClient>
      <Footer />
    </AnimationProvider>
  );
}
