import React, { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { MapPin, Phone, Mail, Menu, X, ArrowUpRight } from 'lucide-react';
import BrandLogo from './BrandLogo.jsx';
import { useScrolled } from './Motion.jsx';

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/projects', label: 'Projects' },
  { to: '/clientele', label: 'Clientele' },
  { to: '/contact', label: 'Contact' }
];

export default function Layout({ company }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrolled = useScrolled(16);

  const contact = company?.contact || {
    address: 'Alok Nagar, Varanasi, Uttar Pradesh',
    phone: '+91 9161301111',
    email: 'samruninfra@gmail.com'
  };

  return (
    <div className="site-shell">
      {/* Top Corporate Utility Bar */}
      <div className="utility-bar">
        <div className="container utility-bar-inner">
          <div className="utility-items">
            <span className="utility-item">
              <MapPin size={13} />
              <span>{contact.address}</span>
            </span>
            <a className="utility-item" href={`tel:${contact.phone.replace(/\s+/g, '')}`}>
              <Phone size={13} />
              <span>{contact.phone}</span>
            </a>
            <a className="utility-item" href={`mailto:${contact.email}`}>
              <Mail size={13} />
              <span>{contact.email}</span>
            </a>
          </div>
          <div className="utility-right">
            <span className="utility-group-note">
              <span className="utility-dot" aria-hidden="true" />
              Under the umbrella of Isha Power Projects Pvt. Ltd.
            </span>
          </div>
        </div>
      </div>

      {/* Main Sticky Glass Navigation */}
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="container header-inner">
          <Link to="/" className="header-brand" onClick={() => setMobileOpen(false)}>
            <BrandLogo />
          </Link>

          <nav className="desktop-nav" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <Link to="/contact" className="btn btn-primary btn-sm">
              Project Inquiry
            </Link>
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            <div className="container mobile-nav-inner">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) => `mobile-nav-link${isActive ? ' active' : ''}`}
                >
                  {item.label}
                </NavLink>
              ))}
              <Link
                to="/contact"
                className="btn btn-primary"
                onClick={() => setMobileOpen(false)}
                style={{ marginTop: '0.85rem', justifyContent: 'center' }}
              >
                Request Consultation
              </Link>
            </div>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="site-main">
        <Outlet />
      </main>

      {/* Corporate Footer */}
      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-col footer-col-brand">
            <BrandLogo inverted />
            <p className="footer-about">
              {company?.aboutSummary ||
                'Sumrun Infratech Private Limited is an infrastructure and construction company engaged in the execution of civil engineering and infrastructure development projects, based in Varanasi, Uttar Pradesh.'}
            </p>
            <p className="footer-sectors">
              Civil Infrastructure &bull; Construction &bull; Engineering
            </p>
          </div>

          <div className="footer-col">
            <h3 className="footer-heading">Company</h3>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/services">Core Services</Link></li>
              <li><Link to="/projects">Ongoing Projects</Link></li>
              <li><Link to="/clientele">Clientele &amp; Sectors</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-heading">Core Capabilities</h3>
            <ul className="footer-links">
              <li><Link to="/services">Railway Infrastructure</Link></li>
              <li><Link to="/services">Building &amp; Structural Works</Link></li>
              <li><Link to="/services">Road &amp; External Development</Link></li>
              <li><Link to="/services">RCC &amp; Foundation Works</Link></li>
              <li><Link to="/services">Retaining &amp; Ancillary Works</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-heading">Registered Office</h3>
            <ul className="footer-contact-list">
              <li>
                <MapPin size={15} />
                <span>{contact.address}</span>
              </li>
              <li>
                <Phone size={15} />
                <a href={`tel:${contact.phone.replace(/\s+/g, '')}`}>{contact.phone}</a>
              </li>
              <li>
                <Mail size={15} />
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </li>
            </ul>
            <div className="footer-admin-wrap">
              <Link to="/admin" className="footer-admin-link">
                Admin CMS Portal <ArrowUpRight size={13} />
              </Link>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="container footer-bottom-inner">
            <span>
              &copy; {new Date().getFullYear()} Sumrun Infratech Private Limited. All rights reserved.
            </span>
            <span>Parent Group: Isha Power Projects Pvt. Ltd.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
