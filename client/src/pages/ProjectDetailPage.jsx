import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, MapPin, Check } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import Lightbox from '../components/Lightbox.jsx';
import { Reveal } from '../components/Motion.jsx';
import { api } from '../services/api.js';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const [project, setProject] = useState(null);
  const [error, setError] = useState('');
  const [activeImage, setActiveImage] = useState(null);

  useEffect(() => {
    setError('');
    api
      .getProjectBySlug(slug)
      .then(setProject)
      .catch((err) => setError(err.message || 'Project could not be loaded.'));
  }, [slug]);

  if (error) {
    return (
      <section className="section">
        <div className="container">
          <div className="alert alert-error">{error}</div>
          <Link to="/projects" className="btn btn-outline">
            <ArrowLeft size={15} /> Back to Projects
          </Link>
        </div>
      </section>
    );
  }

  if (!project) {
    return <div className="loading-box">Loading project dossier...</div>;
  }

  return (
    <>
      <PageHeader
        eyebrow={`${project.projectCode} — ${project.status} Project`}
        title={project.title}
        subtitle={`${project.location}, ${project.state}, ${project.country} — ${project.sector}`}
        breadcrumbLabel={project.title}
      />

      <section className="section">
        <div className="container">
          <div style={{ marginBottom: '1.75rem' }}>
            <Link to="/projects" className="text-link">
              <ArrowLeft size={15} /> Back to All Projects
            </Link>
          </div>

          <div className="split-grid">
            <Reveal>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                <span
                  className={`status-badge${project.status === 'Completed' ? ' completed' : ''}`}
                >
                  {project.status}
                </span>
                <span className="project-location" style={{ marginBottom: 0 }}>
                  <MapPin size={14} />
                  {project.location}, {project.state}, {project.country}
                </span>
              </div>

              <h2 className="section-title" style={{ marginBottom: '1rem' }}>
                Project Overview
              </h2>
              <p className="prose-body">{project.summary}</p>
              {project.executionNotes && (
                <p className="prose-body" style={{ marginTop: '1rem' }}>
                  {project.executionNotes}
                </p>
              )}

              <div className="workforce-panel" style={{ marginTop: '1.85rem' }}>
                <div className="workforce-panel-head blueprint-surface" style={{ padding: '1.2rem 1.5rem' }}>
                  <span className="workforce-total-label">Work Packages Under Execution</span>
                  <span className="mono" style={{ fontSize: '1.65rem', color: 'var(--brass-bright)' }}>
                    {String(project.workPackagesCount).padStart(2, '0')}
                  </span>
                </div>
                <ul className="check-list check-list-single" style={{ marginTop: 0, padding: '1.25rem 1.5rem' }}>
                  {project.workPackages.map((pkg) => (
                    <li key={pkg} style={{ padding: '0.35rem 0' }}>
                      <Check size={16} />
                      <span>{pkg}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="photo-frame">
                <div className="photo-frame-img-wrap">
                  <img src={project.coverImage} alt={project.title} />
                </div>
                <div className="photo-frame-caption">
                  <span>{project.title} — Primary Site View</span>
                  <span className="mono">{project.state.toUpperCase()}</span>
                </div>
              </div>

              {project.galleryImages?.length > 0 && (
                <div style={{ marginTop: '1.75rem' }}>
                  <h3 style={{ fontSize: '1.05rem', marginBottom: '0.9rem', color: 'var(--bg-navy)' }}>
                    Site Documentation Photos
                  </h3>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))',
                      gap: '0.95rem'
                    }}
                  >
                    {project.galleryImages.map((img) => (
                      <button
                        key={img.url + img.caption}
                        type="button"
                        className="gallery-card"
                        onClick={() => setActiveImage(img)}
                      >
                        <div className="gallery-card-img-wrap">
                          <img src={img.url} alt={img.caption} />
                          <span className="gallery-zoom-pill">Inspect</span>
                        </div>
                        <div className="gallery-card-caption">
                          <span className="gallery-card-title" style={{ fontSize: '0.78rem' }}>
                            {img.caption}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      <Lightbox image={activeImage} onClose={() => setActiveImage(null)} />
    </>
  );
}
