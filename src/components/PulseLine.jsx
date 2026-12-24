import React from 'react';

// ECG background (v5): monitor-style trace with a heart drawn into the
// middle of the line. Colors run turquoise, sky, magenta, deep blue.
// The line draws itself and a white-cyan spark travels along it.
// Sits fixed behind all pages at ~20% opacity, full strength in the hero.
// Switches off under prefers-reduced-motion (see styles.css).
const D = 'M0 60 H180 l14-22 16 44 12-22 h120 l10-14 12 28 10-14 h70 ' +
  'c-14-26-52-26-52 2 0 20 26 32 52 48 26-16 52-28 52-48 0-28-38-28-52-2 ' +
  'h70 l10-14 12 28 10-14 h120 l14-22 16 44 12-22 H1200';

export default function PulseLine({ variant = 'bg' }) {
  return (
    <svg className={`pulse-line pulse-line--${variant}`} viewBox="0 0 1200 120"
      preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`pulse-grad-${variant}`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#2AB998" />
          <stop offset="0.35" stopColor="#10ACE8" />
          <stop offset="0.65" stopColor="#C334B1" />
          <stop offset="1" stopColor="#0E50DC" />
        </linearGradient>
      </defs>
      <path className="pulse-line__trace" d={D} fill="none"
        stroke={`url(#pulse-grad-${variant})`} strokeWidth="2.5"
        strokeLinecap="round" strokeLinejoin="round" />
      <circle className="pulse-line__spark" r="4" fill="#fff">
        <animateMotion dur="9s" repeatCount="indefinite" path={D} />
      </circle>
    </svg>
  );
}
