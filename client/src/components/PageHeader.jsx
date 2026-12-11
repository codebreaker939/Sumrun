import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { Reveal } from './Motion.jsx';

export default function PageHeader({ eyebrow, title, subtitle, breadcrumbLabel }) {
  return (
    <section className="page-header blueprint-surface">
      <div className="container">
        <Reveal>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} />
            <span>{breadcrumbLabel || title}</span>
          </nav>
          {eyebrow && <p className="page-header-eyebrow">{eyebrow}</p>}
          <h1 className="page-header-title">{title}</h1>
          {subtitle && <p className="page-header-subtitle">{subtitle}</p>}
        </Reveal>
      </div>
    </section>
  );
}
