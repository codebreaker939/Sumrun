import React from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import { Reveal, CountUp } from '../components/Motion.jsx';

function getInitials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

export default function AboutPage({ company }) {
  if (!company) {
    return <div className="loading-box">Loading company profile...</div>;
  }

  const workforceTotal = company.workforce?.total ?? 48;

  return (
    <>
      <PageHeader
        eyebrow="Who We Are"
        title="About Sumrun Infratech"
        subtitle="A Varanasi-based civil engineering and infrastructure construction company focused on railway infrastructure, building & structural works, and civil construction."
        breadcrumbLabel="About Us"
      />

      {/* Company Overview */}
      <section className="section">
        <div className="container split-grid">
          <Reveal>
            <p className="eyebrow">Company Profile</p>
            <h2 className="section-title">Sumrun Infratech Private Limited</h2>
            <p className="prose-body" style={{ marginTop: '1.15rem' }}>
              {company.aboutSummary}
            </p>
            <p className="prose-body">{company.aboutExtended}</p>

            <blockquote className="blockquote-bar">&ldquo;{company.aboutQuote}&rdquo;</blockquote>

            <h3 style={{ fontSize: '1.1rem', marginBottom: '0.6rem', color: 'var(--bg-navy)' }}>
              Key Capabilities
            </h3>
            <ul className="check-list">
              {(company.keyCapabilities || []).map((item) => (
                <li key={item}>
                  <Check size={16} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120}>
            <div className="photo-frame">
              <div className="photo-frame-img-wrap">
                <img
                  src="/images/mukerian-building.jpg"
                  alt="Sumrun Infratech active building construction"
                />
              </div>
              <div className="photo-frame-caption">
                <span>Building &amp; Structural Execution</span>
                <span className="mono">{company.contact?.city?.toUpperCase()}, UP</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section section-stone">
        <div className="container two-col-equal">
          <Reveal>
            <div className="vm-card" style={{ height: '100%' }}>
              <p className="eyebrow">Our Vision</p>
              <h2>Vision Statement</h2>
              <p className="prose-body" style={{ fontSize: '1.05rem', color: 'var(--ink-primary)' }}>
                {company.vision}
              </p>
              <div className="photo-frame" style={{ marginTop: '1.75rem' }}>
                <div className="photo-frame-img-wrap">
                  <img
                    src="/images/mukerian-rcc-work.jpg"
                    alt="RCC foundation and steel reinforcement execution"
                  />
                </div>
                <div className="photo-frame-caption">
                  <span>Strong foundations. Enduring infrastructure.</span>
                  <span className="mono">RCC WORKS</span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="vm-card vm-card-accent" style={{ height: '100%' }}>
              <p className="eyebrow">Our Mission</p>
              <h2>Mission &amp; Operating Commitments</h2>
              <p className="prose-body" style={{ marginBottom: '1.35rem' }}>
                {company.missionIntro}
              </p>
              <ul className="check-list check-list-single" style={{ marginTop: 0 }}>
                {(company.missionPoints || []).map((point) => (
                  <li
                    key={point}
                    style={{
                      padding: '0.8rem 0',
                      borderBottom: '1px solid var(--border)'
                    }}
                  >
                    <Check size={16} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Leadership & Directorship */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <div>
                <p className="eyebrow">Our People</p>
                <h2 className="section-title">Leadership &amp; Directorship</h2>
              </div>
            </div>
          </Reveal>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {(company.leadership || []).map((leader) => (
              <Reveal key={leader.name}>
                <article className="leader-card">
                  <div className="leader-profile-box blueprint-surface">
                    {leader.photoUrl ? (
                      <img src={leader.photoUrl} alt={leader.name} className="leader-photo" />
                    ) : (
                      <div className="leader-monogram">{getInitials(leader.name)}</div>
                    )}
                    <span className="leader-board-tag">
                      {leader.boardLabel || 'Board of Directors'}
                    </span>
                    <h3 className="leader-name">{leader.name}</h3>
                    <p className="leader-role">{leader.designation}</p>
                  </div>
                  <div className="leader-details">
                    <ul>
                      {(leader.highlights || []).map((point) => (
                        <li key={point}>
                          <span className="bullet-sq" aria-hidden="true" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Parent Group */}
      <section className="section section-stone">
        <div className="container group-grid">
          <Reveal>
            <p className="eyebrow">Our Group</p>
            <h2 className="section-title">Parent Group: {company.parentGroup?.name}</h2>
            <p className="prose-body" style={{ marginTop: '1rem', fontSize: '1.04rem' }}>
              {company.parentGroup?.description}
            </p>
            <h3 style={{ fontSize: '1.1rem', marginTop: '1.75rem', marginBottom: '0.75rem', color: 'var(--bg-navy)' }}>
              Group Business Verticals
            </h3>
            <ul className="check-list check-list-single" style={{ marginTop: 0 }}>
              {(company.parentGroup?.verticals || []).map((vertical) => (
                <li key={vertical}>
                  <Check size={16} />
                  <span>{vertical}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120}>
            <div className="group-stat-box blueprint-surface" style={{ height: '100%' }}>
              <div>
                <p className="eyebrow eyebrow-light">Group Track Record</p>
                <div className="group-stat-big">
                  <CountUp target={company.parentGroup?.yearsExperience ?? 10} pad={0} suffix="+" />
                </div>
                <p style={{ color: '#c4d3e3', marginTop: '0.5rem' }}>
                  Years of Group Experience in Railway Infrastructure &amp; Power Projects
                </p>
              </div>
              <div className="group-verticals">
                {(company.parentGroup?.verticals || []).map((vertical) => (
                  <div key={vertical} className="group-vertical-item">
                    {vertical}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Key Strengths & Workforce Details */}
      <section className="section">
        <div className="container two-col-equal">
          <Reveal>
            <p className="eyebrow">Why Sumrun</p>
            <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>
              Key Strengths
            </h2>
            {(company.keyStrengths || []).map((item, idx) => (
              <div key={item.number} className={`strength-row strength-tone-${(idx % 5) + 1}`}>
                <div className="strength-num">{item.number}</div>
                <div>
                  <h3>{item.title}</h3>
                  {item.detail && <p>{item.detail}</p>}
                </div>
              </div>
            ))}
          </Reveal>

          <Reveal delay={120}>
            <p className="eyebrow">Workforce Details</p>
            <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>
              Site Engineering &amp; Trade Team
            </h2>
            <div className="workforce-panel">
              <div className="workforce-panel-head blueprint-surface">
                <div>
                  <div className="workforce-total-label">Total Workforce</div>
                  <div style={{ fontSize: '0.84rem', color: '#a8bdd5', marginTop: '0.2rem' }}>
                    Multi-site deployment capacity
                  </div>
                </div>
                <div className="workforce-total-num">
                  <CountUp target={workforceTotal} />
                </div>
              </div>
              <div className="workforce-bars">
                {(company.workforce?.breakdown || []).map((member, idx) => {
                  const pct = Math.max(10, Math.round((member.count / Math.max(workforceTotal, 1)) * 100));
                  return (
                    <div key={member.role} className="workforce-bar-row">
                      <div className="workforce-bar-meta">
                        <span className="workforce-bar-role">{member.role}</span>
                        <span className="workforce-bar-count">
                          <CountUp target={member.count} />
                        </span>
                      </div>
                      <div className="workforce-track">
                        <div className={`workforce-fill bar-tone-${(idx % 4) + 1}`} style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="workforce-panel-foot">&ldquo;{company.workforce?.quote}&rdquo;</div>
            </div>

            <div style={{ marginTop: '1.65rem' }}>
              <Link to="/projects" className="btn btn-dark">
                Inspect Ongoing Projects <ArrowRight size={15} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
