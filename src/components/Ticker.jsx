import React from 'react';
import { Link } from 'react-router-dom';
import { PROCEDURES, procIcon } from '../data/index.js';
import Icon from './Icon.jsx';

// Running ticker of all procedure names: a looping band that pauses on
// hover, runs the other way in RTL, and links each name to its procedure.
export default function Ticker() {
  const items = [...PROCEDURES, ...PROCEDURES];
  return (
    <nav className="ticker banner-surface" aria-label="Procedures">
      <div className="ticker__track">
        {items.map((p, i) => (
          <Link key={`${p.slug}-${i}`} className="ticker__item"
            to={`/procedures/${p.group}#${p.slug}`} tabIndex={i >= PROCEDURES.length ? -1 : 0}
            aria-hidden={i >= PROCEDURES.length || undefined}>
            <span className="ticker__tile"><Icon name={procIcon(p)} size={15} /></span>
            {p.name}
          </Link>
        ))}
      </div>
    </nav>
  );
}
