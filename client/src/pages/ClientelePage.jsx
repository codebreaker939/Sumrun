import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import { Reveal, CountUp } from '../components/Motion.jsx';
import { api } from '../services/api.js';

const CATEGORIES = [
  'All',
  'Parent Group',
  'Railway Sector',
  'Civil & Structural',
  'Industrial & Power'
];

export default function ClientelePage({ company }) {
  const [clients, setClients] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api
      .getClientele(selectedCategory)
      .then(setClients)
      .catch((err) => console.error('Failed to load clientele:', err))
      .finally(() => setLoading(false));
  }, [selectedCategory]);

  return (
    <>
      <PageHeader
        eyebrow="Clientele & Sectors"
        title="Clientele, Group Umbrella & Sector Footprint"
        subtitle="Building long-term institutional relationships across railway infrastructure, civil & structural construction, and power-aligned civil works."
        breadcrumbLabel="Clientele"
      />

      {/* Parent Group Highlight */}
      <section className="section section-stone">
        <div className="container group-grid">
          <Reveal>
            <p className="eyebrow">Group Umbrella</p>
            <h2 className="section-title">
              {company?.parentGroup?.name || 'Isha Power Projects Pvt. Ltd.'}
            </h2>
            <p className="prose-body" style={{ marginTop: '1rem', fontSize: '1.02rem' }}>
              {company?.parentGroup?.description ||
                'Sumrun Infratech Private Limited operates under the umbrella of Isha Power Projects Pvt. Ltd., a group with 10 years of experience in railway infrastructure and power projects.'}
            </p>
            <div style={{ marginTop: '1.65rem', display: 'flex', gap: '2.25rem', flexWrap: 'wrap' }}>
              <div>
                <div className="mono" style={{ fontSize: '1.85rem', fontWeight: 500, color: 'var(--bg-navy)' }}>
                  <CountUp target={company?.parentGroup?.yearsExperience ?? 10} pad={0} suffix="+" /> Years
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                  Group Execution Experience
                </div>
              </div>
              <div>
                <div className="mono" style={{ fontSize: '1.85rem', fontWeight: 500, color: 'var(--bg-navy)' }}>
                  03 States
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                  UP (HQ) &bull; Maharashtra &bull; Punjab
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="group-stat-box blueprint-surface" style={{ height: '100%' }}>
              <p className="eyebrow eyebrow-light">Group Business Verticals</p>
              <h3 style={{ color: '#ffffff', fontSize: '1.38rem', marginBottom: '1rem' }}>
                Core Sector Specializations
              </h3>
              <div className="group-verticals" style={{ marginTop: '0.5rem', gridTemplateColumns: '1fr' }}>
                {(company?.parentGroup?.verticals || ['Railway Infrastructure Projects', 'Power Projects']).map(
                  (vert) => (
                    <div key={vert} className="group-vertical-item">
                      {vert}
                    </div>
                  )
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Filterable Clientele & Sector Directory */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <p className="eyebrow">Institutional Footprint</p>
                <h2 className="section-title">Clients, Divisions &amp; Engagement Sectors</h2>
                <p className="section-lead">
                  Our project engagements span zonal railway infrastructure corridors, institutional buildings, and industrial civil packages.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="filter-bar">
            <div className="filter-group">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`filter-btn${selectedCategory === cat ? ' active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="loading-box">Loading clientele records...</div>
          ) : clients.length === 0 ? (
            <div className="loading-box">No client entries found for this category.</div>
          ) : (
            <div className="clientele-grid">
              {clients.map((client, idx) => (
                <Reveal key={client._id} delay={idx * 75}>
                  <article className={`client-card client-tone-${(idx % 4) + 1}`} style={{ height: '100%' }}>
                    <div className="client-card-top">
                      <span className="client-cat">{client.category}</span>
                      <span className="client-region">{client.region}</span>
                    </div>
                    <h3>{client.name}</h3>
                    <div className="client-rel">{client.relationshipType}</div>
                    <p className="client-desc">{client.description}</p>

                    {client.scopeDelivered?.length > 0 && (
                      <div className="packages-box" style={{ marginTop: 'auto', marginBottom: 0 }}>
                        <div className="packages-box-label">Scope &amp; Engagement Areas</div>
                        <div className="packages-list">
                          {client.scopeDelivered.map((scope) => (
                            <span key={scope} className="package-tag">
                              {scope}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Client Governance & Standards */}
      <section className="section section-stone">
        <div className="container split-grid">
          <Reveal>
            <p className="eyebrow">Working Ethos</p>
            <h2 className="section-title">Client-Centric, Transparent Working</h2>
            <p className="prose-body" style={{ marginTop: '1rem' }}>
              Sumrun Infratech Private Limited prioritizes long-term client relationships by combining transparent progress reporting, strict engineering &amp; safety compliance, and disciplined delivery within agreed project timelines.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <ul className="check-list check-list-single" style={{ marginTop: 0 }}>
              {(company?.keyStrengths || []).map((item) => (
                <li
                  key={item.number}
                  style={{
                    padding: '0.7rem 0',
                    borderBottom: '1px solid var(--border)'
                  }}
                >
                  <Check size={16} />
                  <span>{item.title}</span>
                </li>
              ))}
            </ul>
            <div style={{ marginTop: '1.6rem' }}>
              <Link to="/contact" className="btn btn-primary">
                Partner With Sumrun Infratech <ArrowRight size={15} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
