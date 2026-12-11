import React from 'react';

export default function BrandLogo({ inverted = false }) {
  const primaryFill = inverted ? '#FFFFFF' : '#0B1F3A';
  const subFill = inverted ? '#9BB0CA' : '#52657E';
  const cobaltFill = '#1D5FD6';
  const brassFill = '#D4942A';

  return (
    <span className="brand-logo">
      <svg
        width="40"
        height="40"
        viewBox="0 0 42 42"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="brand-logo-mark"
      >
        <rect
          x="1"
          y="1"
          width="40"
          height="40"
          rx="6"
          fill={inverted ? '#12294A' : '#0B1F3A'}
          stroke={inverted ? '#26446E' : '#0B1F3A'}
          strokeWidth="1.5"
        />
        <rect x="9" y="19" width="5.5" height="12" rx="1" fill="#FFFFFF" fillOpacity="0.88" />
        <rect x="17.5" y="13" width="5.5" height="18" rx="1" fill={cobaltFill} />
        <rect x="26" y="8" width="6.5" height="23" rx="1" fill={brassFill} />
        <rect x="7" y="32.5" width="28" height="2.2" rx="1" fill="#FFFFFF" />
      </svg>
      <span className="brand-logo-text">
        <span className="brand-logo-title" style={{ color: primaryFill }}>
          SUMRUN INFRATECH
        </span>
        <span className="brand-logo-sub" style={{ color: subFill }}>
          PRIVATE LIMITED
        </span>
      </span>
    </span>
  );
}
