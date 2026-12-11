import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, MapPin, Phone, Pause, Play, Film } from 'lucide-react';
import { api } from '../services/api.js';
import { Reveal, CountUp } from '../components/Motion.jsx';

export default function HomePage({ company }) {
  const [services, setServices] = useState([]);
  const [projects, setProjects] = useState([]);
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [videoPlaying, setVideoPlaying] = useState(true);
  const videoRef = useRef(null);

  useEffect(() => {
    let active = true;
    Promise.all([api.getServices(), api.getProjects(), api.getClientele()])
      .then(([srv, proj, cli]) => {
        if (!active) return;
        setServices(srv);
        setProjects(proj);
        setClients(cli);
      })
      .catch((err) => console.error('Home data load failed:', err))
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const toggleVideo = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setVideoPlaying(true);
    } else {
      vid.pause();
      setVideoPlaying(false);
    }
  };

  const totalPackages = projects.reduce(
    (sum, p) => sum + (p.workPackagesCount || p.workPackages?.length || 0),
    0
  );
  const statesCount = new Set(projects.map((p) => p.state)).size || 2;
  const workforceTotal = company?.workforce?.total ?? 48;

  return (
    <>
      {/* Full-width Architectural Video Hero */}
      <section className="hero">
        <video
          ref={videoRef}
          className="hero-bg-video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/images/hero-railway-infra.jpg"
          aria-hidden="true"
        >
          <source src="/videos/hero-infra.mp4" type="video/mp4" />
        </video>

        <div className="hero-overlay">
          <div className="container hero-stage">
            <Reveal className="hero-content">
              <span className="hero-kicker">
                <span className="utility-dot" aria-hidden="true" />
                Civil Infrastructure &bull; Construction &bull; Engineering
              </span>
              <h1 className="hero-title">
                {company?.companyName || 'Sumrun Infratech Private Limited'}
              </h1>
              <p className="hero-tagline">
                {company?.tagline || 'Engineering reliable infrastructure.'}
              </p>
              <p className="hero-subtitle">
                {company?.heroSubtitle ||
                  'Executing railway infrastructure, building & structural works, RCC roads, foundations, and retaining structures across India with disciplined engineering and on-time delivery.'}
              </p>
              <div className="hero-actions">
                <Link to="/projects" className="btn btn-primary">
                  View Ongoing Projects <ArrowRight size={16} />
                </Link>
                <Link to="/services" className="btn btn-outline-inverse">
                  Explore Capabilities
                </Link>
              </div>
            </Reveal>

            <div className="hero-video-pill">
              <span className="hero-video-badge">
                <Film size={13} />
                <span>Site Execution Reel</span>
              </span>
              <button
                type="button"
                className="hero-video-toggle"
                onClick={toggleVideo}
                aria-label={videoPlaying ? 'Pause background video' : 'Play background video'}
              >
                {videoPlaying ? <Pause size={13} /> : <Play size={13} />}
                <span>{videoPlaying ? 'Pause' : 'Play'}</span>
              </button>
            </div>
          </div>

          <div className="hero-metrics-bar">
            <div className="container hero-metrics-grid">
              <div className="hero-metric metric-tone-1">
                <div className="hero-metric-value">
                  <CountUp target={company?.parentGroup?.yearsExperience ?? 10} />
                  <span className="hero-metric-accent">+</span>
                </div>
                <div className="hero-metric-label">Years of Group Experience</div>
              </div>
              <div className="hero-metric metric-tone-2">
                <div className="hero-metric-value">
                  <CountUp target={workforceTotal} />
                </div>
                <div className="hero-metric-label">Dedicated Workforce Strength</div>
              </div>
              <div className="hero-metric metric-tone-3">
                <div className="hero-metric-value">
                  <CountUp target={totalPackages || 12} />
                </div>
                <div className="hero-metric-label">Active Work Packages</div>
              </div>
              <div className="hero-metric metric-tone-4">
                <div className="hero-metric-value">
                  <CountUp target={statesCount} />
                </div>
                <div className="hero-metric-label">Active Site States (MH &amp; PB)</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Overview Snapshot */}
      <section className="section">
        <div className="container split-grid">
          <Reveal>
            <p className="eyebrow">Who We Are</p>
            <h2 className="section-title">
              Built on Engineering Discipline, Quality Control &amp; Timely Execution
            </h2>
            <p className="prose-body" style={{ marginTop: '1.15rem' }}>
              {company?.aboutSummary}
            </p>
            <p className="prose-body">{company?.aboutExtended}</p>

            <blockquote className="blockquote-bar">
              &ldquo;{company?.aboutQuote || 'Engineering reliable infrastructure, built on quality, safety and trust.'}&rdquo;
            </blockquote>

            <ul className="check-list">
              {(company?.keyCapabilities || []).map((cap) => (
                <li key={cap}>
                  <Check size={16} />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>

            <div style={{ marginTop: '1.85rem' }}>
              <Link to="/about" className="text-link">
                Read Full Company Profile &amp; Leadership <ArrowRight size={15} />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="photo-frame">
              <div className="photo-frame-img-wrap">
                <img
                  src="/images/mukerian-building.jpg"
                  alt="Structural and brickwork execution at Mukerian site"
                />
              </div>
              <div className="photo-frame-caption">
                <span>Structural &amp; Building Construction — Site Execution</span>
                <span className="mono">VARANASI HQ</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Core Services Grid — Multi-Tone Vertical Identity */}
      <section className="section section-stone">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <p className="eyebrow">What We Do</p>
                <h2 className="section-title">Core Civil &amp; Infrastructure Services</h2>
                <p className="section-lead">
                  We undertake a wide range of civil construction and infrastructure works with a focus on quality, safety and timely execution.
                </p>
              </div>
              <Link to="/services" className="btn btn-outline">
                All Services <ArrowRight size={15} />
              </Link>
            </div>
          </Reveal>

          {loading ? (
            <div className="loading-box">Loading engineering services...</div>
          ) : (
            <div className="services-grid">
              {services.map((service, index) => (
                <Reveal key={service._id} delay={index * 70}>
                  <article className={`service-card accent-tone-${(index % 5) + 1}`} style={{ height: '100%' }}>
                    <div className="service-card-media">
                      <img src={service.imageUrl} alt={service.title} />
                      <span className="service-card-code">{service.code}</span>
                    </div>
                    <div className="service-card-body">
                      <h3 className="service-card-title">{service.title}</h3>
                      <p className="service-card-desc">{service.shortDescription}</p>
                      <ul className="service-bullets">
                        {service.deliverables.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Featured Ongoing Projects */}
      <section className="section section-warm">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <p className="eyebrow">Ongoing Execution</p>
                <h2 className="section-title">Active Multi-Package Site Works</h2>
                <p className="section-lead">
                  Currently executing railway station buildings, staff quarters, minor bridges, retaining walls, and RCC roads across Maharashtra and Punjab.
                </p>
              </div>
              <Link to="/projects" className="btn btn-outline">
                Explore All Projects &amp; Site Gallery <ArrowRight size={15} />
              </Link>
            </div>
          </Reveal>

          <div className="projects-grid">
            {projects.slice(0, 2).map((project, index) => (
              <Reveal key={project._id} delay={index * 100}>
                <article className={`project-card project-tone-${(index % 2) + 1}`} style={{ height: '100%' }}>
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
                    <h3 className="project-card-title">{project.title}</h3>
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
                        State: {project.state}
                      </span>
                      <Link to={`/projects/${project.slug}`} className="text-link">
                        Project Specifications <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why Sumrun & Workforce Strength */}
      <section className="section section-stone">
        <div className="container two-col-equal">
          <Reveal>
            <p className="eyebrow">Why Sumrun</p>
            <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>
              Key Execution Strengths
            </h2>
            <div>
              {(company?.keyStrengths || []).map((strength, idx) => (
                <div key={strength.number} className={`strength-row strength-tone-${(idx % 5) + 1}`}>
                  <div className="strength-num">{strength.number}</div>
                  <div>
                    <h3>{strength.title}</h3>
                    {strength.detail && <p>{strength.detail}</p>}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <p className="eyebrow">Our People</p>
            <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>
              Workforce &amp; Field Capacity
            </h2>
            <div className="workforce-panel">
              <div className="workforce-panel-head blueprint-surface">
                <div>
                  <div className="workforce-total-label">Total Active Workforce</div>
                  <div style={{ fontSize: '0.86rem', color: '#b4c9df', marginTop: '0.2rem' }}>
                    Dedicated technical supervision &amp; site trades
                  </div>
                </div>
                <div className="workforce-total-num">
                  <CountUp target={workforceTotal} />
                </div>
              </div>

              <div className="workforce-bars">
                {(company?.workforce?.breakdown || []).map((row, idx) => {
                  const pct = Math.max(10, Math.round((row.count / Math.max(workforceTotal, 1)) * 100));
                  return (
                    <div key={row.role} className="workforce-bar-row">
                      <div className="workforce-bar-meta">
                        <span className="workforce-bar-role">{row.role}</span>
                        <span className="workforce-bar-count">
                          <CountUp target={row.count} />
                        </span>
                      </div>
                      <div className="workforce-track">
                        <div
                          className={`workforce-fill bar-tone-${(idx % 4) + 1}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="workforce-panel-foot">
                &ldquo;{company?.workforce?.quote || 'Skilled professionals. Disciplined execution. Dependable delivery.'}&rdquo;
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Parent Group & Clientele Summary */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <p className="eyebrow">Group Backing &amp; Clientele</p>
                <h2 className="section-title">Institutional Focus &amp; Group Heritage</h2>
              </div>
              <Link to="/clientele" className="btn btn-outline">
                View Clientele &amp; Sectors <ArrowRight size={15} />
              </Link>
            </div>
          </Reveal>

          <div className="group-grid">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
              {clients.slice(0, 3).map((client, idx) => (
                <Reveal key={client._id} delay={idx * 80}>
                  <div className={`client-card client-tone-${(idx % 4) + 1}`} style={{ padding: '1.35rem 1.5rem' }}>
                    <div className="client-card-top">
                      <span className="client-cat">{client.category}</span>
                      <span className="client-region">{client.region}</span>
                    </div>
                    <h3 style={{ fontSize: '1.18rem' }}>{client.name}</h3>
                    <p className="client-desc" style={{ marginBottom: 0, marginTop: '0.35rem' }}>
                      {client.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={140}>
              <div className="group-stat-box blueprint-surface" style={{ height: '100%' }}>
                <div>
                  <p className="eyebrow eyebrow-light">Parent Group</p>
                  <h3 style={{ color: '#ffffff', fontSize: '1.55rem', marginBottom: '0.75rem' }}>
                    {company?.parentGroup?.name || 'Isha Power Projects Pvt. Ltd.'}
                  </h3>
                  <p style={{ color: '#c4d6e8', fontSize: '0.93rem' }}>
                    {company?.parentGroup?.description}
                  </p>
                </div>

                <div style={{ marginTop: '2rem' }}>
                  <div className="group-stat-big">
                    <CountUp target={company?.parentGroup?.yearsExperience ?? 10} pad={0} suffix="+" />
                  </div>
                  <div style={{ color: '#c4d6e8', fontSize: '0.88rem', marginTop: '0.3rem' }}>
                    Years of Group Experience in Railway &amp; Power Projects
                  </div>
                  <div className="group-verticals">
                    {(company?.parentGroup?.verticals || []).map((v) => (
                      <div key={v} className="group-vertical-item">
                        {v}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Consultation CTA Band */}
      <section className="cta-band blueprint-surface">
        <div className="container cta-band-inner">
          <Reveal>
            <h2>Discuss Your Civil or Railway Infrastructure Requirement</h2>
            <p>
              Connect directly with our Varanasi head office for project tenders, turnkey civil packages, and structural execution inquiries.
            </p>
          </Reveal>
          <Reveal delay={100} className="cta-band-actions">
            <a
              href={`tel:${(company?.contact?.phone || '+919161301111').replace(/\s+/g, '')}`}
              className="btn btn-outline-inverse"
            >
              <Phone size={15} /> {company?.contact?.phone || '+91 9161301111'}
            </a>
            <Link to="/contact" className="btn btn-brass">
              Contact Engineering Desk <ArrowRight size={15} />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
