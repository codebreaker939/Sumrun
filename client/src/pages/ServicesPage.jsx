import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import { Reveal } from '../components/Motion.jsx';
import { api } from '../services/api.js';

export default function ServicesPage({ company }) {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .getServices()
      .then(setServices)
      .catch((err) => console.error('Failed to load services:', err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <PageHeader
        eyebrow="What We Do"
        title="Core Services"
        subtitle="We undertake a wide range of civil construction and infrastructure works with a focus on quality, safety and timely execution."
        breadcrumbLabel="Services"
      />

      <section className="section">
        <div className="container">
          {loading ? (
            <div className="loading-box">Loading core services...</div>
          ) : (
            <div className="service-detail-list">
              {services.map((service, idx) => (
                <Reveal key={service._id} delay={idx * 60}>
                  <article className={`service-detail-row${idx % 2 === 1 ? ' reversed' : ''}`}>
                    <div className="service-detail-media">
                      <img src={service.imageUrl} alt={service.title} />
                    </div>
                    <div className="service-detail-content">
                      <span className="service-detail-code">{service.code}</span>
                      <h2>{service.title}</h2>
                      <p className="prose-body">{service.overview}</p>
                      <h3
                        style={{
                          fontSize: '0.82rem',
                          textTransform: 'uppercase',
                          letterSpacing: '0.09em',
                          color: 'var(--ink-muted)',
                          marginTop: '1.4rem',
                          marginBottom: '0.7rem'
                        }}
                      >
                        Scope &amp; Deliverables
                      </h3>
                      <ul className="check-list check-list-single" style={{ marginTop: 0 }}>
                        {service.deliverables.map((item) => (
                          <li key={item}>
                            <Check size={16} />
                            <span>{item}</span>
                          </li>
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

      <section className="section section-stone">
        <div className="container split-grid">
          <Reveal>
            <p className="eyebrow">Execution Standards</p>
            <h2 className="section-title">Strong Foundations. Enduring Infrastructure.</h2>
            <p className="prose-body" style={{ marginTop: '1rem' }}>
              Every package delivered by Sumrun Infratech Private Limited is governed by strict adherence to engineering drawings, material grade compliance, site safety procedures, and transparent client coordination.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <ul className="check-list check-list-single" style={{ marginTop: 0 }}>
              {(company?.missionPoints || []).map((pt) => (
                <li
                  key={pt}
                  style={{
                    padding: '0.75rem 0',
                    borderBottom: '1px solid var(--border)'
                  }}
                >
                  <Check size={16} />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div style={{ marginTop: '1.6rem' }}>
              <Link to="/contact" className="btn btn-primary">
                Request Technical Proposal <ArrowRight size={15} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
