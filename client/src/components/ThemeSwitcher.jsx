import React, { useEffect, useState } from 'react';
import { Palette } from 'lucide-react';

const THEMES = [
  { id: 'horizon', label: 'Horizon Mix', swatches: ['#0b1f3a', '#2563eb', '#0d9488', '#e09b24'] },
  { id: 'emerald', label: 'Emerald Slate', swatches: ['#0b2622', '#0d9488', '#0284c7', '#d97706'] },
  { id: 'copper', label: 'Copper Steel', swatches: ['#172030', '#d95326', '#1d5fd6', '#0f766e'] },
  { id: 'sapphire', label: 'Royal Sapphire', swatches: ['#10193a', '#3b5bdb', '#06b6d4', '#eab308'] }
];

export default function ThemeSwitcher() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('sumrun_theme') || 'horizon';
    } catch {
      return 'horizon';
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('sumrun_theme', theme);
    } catch {
      // ignore storage restrictions
    }
  }, [theme]);

  return (
    <div className="theme-switcher" role="group" aria-label="Color palette options">
      <span className="theme-switcher-label">
        <Palette size={13} />
        <span>Palette</span>
      </span>
      <div className="theme-swatches">
        {THEMES.map((item) => (
          <button
            key={item.id}
            type="button"
            title={item.label}
            aria-label={`Switch to ${item.label} palette`}
            aria-pressed={theme === item.id}
            className={`theme-swatch-btn${theme === item.id ? ' active' : ''}`}
            onClick={() => setTheme(item.id)}
          >
            <span className="theme-swatch-split">
              <span style={{ background: item.swatches[1] }} />
              <span style={{ background: item.swatches[2] }} />
              <span style={{ background: item.swatches[3] }} />
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

