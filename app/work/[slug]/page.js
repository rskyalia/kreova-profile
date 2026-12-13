import { notFound } from 'next/navigation';
import { projects } from '../../../components/content';
import { Mock, Cat, W } from '../../../components/ui';
import WorkDetailClient from '../../../components/WorkDetailClient';
import WorkGallery from '../../../components/WorkGallery';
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
        <h1>
          <W t={p.title} />
        </h1>
        <p className="lead">{p.desc}</p>
      </header>

      {/* Cover */}
      {p.gallery?.cover && (
        <section className="project-cover" style={{ '--tone': `var(--${p.tone})` }}>
          <div className="frame" data-cover>
            <span className="bar" aria-hidden="true">
              <i /><i /><i />
            </span>
            <img src={p.gallery.cover.src} alt={p.gallery.cover.alt} width="1920" height="1080" />
          </div>
        </section>
      )}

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
              <span className="num">01</span>
              <h2>Challenge</h2>
              <p>{p.details.challenge}</p>
            </div>
          )}
          {p.details.solution && (
            <div className="story-block">
              <span className="num">02</span>
              <h2>Solution</h2>
              <p>{p.details.solution}</p>
            </div>
          )}
          {p.details.result && (
            <div className="story-block">
              <span className="num">03</span>
              <h2>Result</h2>
              <p>{p.details.result}</p>
            </div>
          )}
        </section>
      )}

      {/* Images Gallery */}
      {p.gallery ? (
        <WorkGallery title={p.title} groups={p.gallery.groups} />
      ) : hasRealContent ? (
        <section className="project-gallery">
          <h2>Project Gallery</h2>
          <div className="gallery-grid">
            {p.images.map((img, i) => (
              <figure key={i} className="gallery-item span-half" data-r>
                <div className="frame">
                  <span className="bar" aria-hidden="true">
                    <i /><i /><i />
                  </span>
                  <img src={img} alt={`${p.title} - Screenshot ${i + 1}`} loading="lazy" />
                </div>
              </figure>
            ))}
          </div>
        </section>
      ) : (
        <section className="mock-section">
          <Mock p={p} />
          <p className="note">Ini proyek konsep. Studi kasus lengkap belum tersedia.</p>
        </section>
      )}

      <div className="project-footer">
        <Cat n={p.cn} className="big" />
        <h2>
          <W t="Punya ide serupa untuk bisnis Anda?" />
        </h2>
        <div className="cta">
          <a href="/#contact" className="btn alt">
            Diskusikan Proyek
          </a>
          <a href="/#work" className="btn">
            Lihat Proyek Lainnya
          </a>
        </div>
      </div>
        </main>
      </WorkDetailClient>
      <Footer />
    </AnimationProvider>
  );
}
