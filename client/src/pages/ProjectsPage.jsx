import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight, Search } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import Lightbox from '../components/Lightbox.jsx';
import { Reveal } from '../components/Motion.jsx';
import { api } from '../services/api.js';

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [statusFilter, setStatusFilter] = useState('All');
  const [stateFilter, setStateFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [siteGalleryFilter, setSiteGalleryFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(null);

  useEffect(() => {
    setLoading(true);
    api
      .getProjects({ status: statusFilter, state: stateFilter, search: searchTerm })
      .then(setProjects)
      .catch((err) => console.error('Failed to fetch projects:', err))
      .finally(() => setLoading(false));
  }, [statusFilter, stateFilter, searchTerm]);

  useEffect(() => {
    api
      .getGallery(siteGalleryFilter)
      .then(setGallery)
      .catch((err) => console.error('Failed to fetch site gallery:', err));
  }, [siteGalleryFilter]);

  return (
    <>
      <PageHeader
        eyebrow="Project Portfolio"
        title="Projects & Site Execution"
        subtitle="Multi-package civil engineering and railway infrastructure works across Maharashtra and Punjab, documented with live site progress."
        breadcrumbLabel="Projects"
      />

      {/* Projects Listing */}
      <section className="section">
        <div className="container">
          <div className="filter-bar">
            <div className="filter-group">
              <span
                className="mono"
                style={{ fontSize: '0.74rem', color: 'var(--ink-muted)', marginRight: '0.35rem' }}
              >
                STATUS:
              </span>
              {['All', 'Ongoing', 'Completed'].map((status) => (
                <button
                  key={status}
                  type="button"
                  className={`filter-btn${statusFilter === status ? ' active' : ''}`}
                  onClick={() => setStatusFilter(status)}
                >
                  {status}
                </button>
              ))}

              <span
                className="mono"
                style={{
                  fontSize: '0.74rem',
                  color: 'var(--ink-muted)',
                  marginLeft: '0.75rem',
                  marginRight: '0.35rem'
                }}
              >
                STATE:
              </span>
              {['All', 'Maharashtra', 'Punjab'].map((st) => (
                <button
                  key={st}
                  type="button"
                  className={`filter-btn${stateFilter === st ? ' active' : ''}`}
                  onClick={() => setStateFilter(st)}
                >
                  {st}
                </button>
              ))}
            </div>

            <div className="search-input-wrap">
              <Search size={15} />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search site or work package..."
                aria-label="Search projects"
              />
            </div>
          </div>

          {loading ? (
            <div className="loading-box">Loading project records...</div>
          ) : projects.length === 0 ? (
            <div className="loading-box">No projects matched your selected filters.</div>
          ) : (
            <div className="projects-grid">
              {projects.map((project, idx) => (
                <Reveal key={project._id} delay={idx * 90}>
                  <article className={`project-card project-tone-${(idx % 2) + 1}`} style={{ height: '100%' }}>
                    <div className="project-card-media">
                      <img src={project.coverImage} alt={project.title} />
                      <span className="project-card-media-badge">
                        {String(project.workPackagesCount).padStart(2, '0')} Work Packages &bull; {project.state}
                      </span>
                    </div>
                    <div className="project-card-body">
                      <div className="project-meta-top">
                        <span
                          className={`status-badge${project.status === 'Completed' ? ' completed' : ''}`}
                        >
                          {project.status}
                        </span>
                        <span className="project-code">{project.projectCode}</span>
                      </div>
                      <h2 className="project-card-title">{project.title}</h2>
                      <p className="project-location">
                        <MapPin size={14} />
                        <span>
                          {project.location}, {project.state}, {project.country}
                        </span>
                      </p>
                      <p className="project-summary">{project.summary}</p>
                      <div className="packages-box">
                        <div className="packages-box-label">
                          Scope of Work ({String(project.workPackagesCount).padStart(2, '0')} Work Packages)
                        </div>
                        <div className="packages-list">
                          {project.workPackages.map((pkg) => (
                            <span key={pkg} className="package-tag">
                              {pkg}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="project-card-footer">
                        <span className="mono" style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                          {project.sector}
                        </span>
                        <Link to={`/projects/${project.slug}`} className="text-link">
                          View Details <ArrowRight size={14} />
                        </Link>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Site Gallery */}
      <section className="section section-stone">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <p className="eyebrow">Project Photos</p>
                <h2 className="section-title">Site Gallery</h2>
                <p className="section-lead">
                  Actual site photographs from Kolhapur, Maharashtra and Mukerian, Punjab. Select any image to inspect full view.
                </p>
              </div>
              <div className="filter-group">
                {['All', 'Mukerian', 'Kolhapur'].map((site) => (
                  <button
                    key={site}
                    type="button"
                    className={`filter-btn${siteGalleryFilter === site ? ' active' : ''}`}
                    onClick={() => setSiteGalleryFilter(site)}
                  >
                    {site}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="gallery-grid">
            {gallery.map((item, idx) => (
              <Reveal key={item._id} delay={idx * 65}>
                <button
                  type="button"
                  className="gallery-card"
                  style={{ width: '100%' }}
                  onClick={() => setActiveImage(item)}
                >
                  <div className="gallery-card-img-wrap">
                    <img src={item.imageUrl} alt={item.caption} />
                    <span className="gallery-zoom-pill">Inspect</span>
                  </div>
                  <div className="gallery-card-caption">
                    <span className="gallery-card-title">{item.title}</span>
                    <span className="gallery-card-site">
                      {item.siteName} &bull; {item.state}
                    </span>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Lightbox image={activeImage} onClose={() => setActiveImage(null)} />
    </>
  );
}
