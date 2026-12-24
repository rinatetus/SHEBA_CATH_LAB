import React from 'react';

// Hand-drawn thin-line SVG icon set (24x24, stroke = currentColor).
// One icon per procedure, chosen by what the procedure does (see procIcon).
const PATHS = {
  vessel: <><path d="M12 21v-6" /><path d="M12 15c0-4-5-4-5-9" /><path d="M12 15c0-4 5-4 5-9" /><path d="M7 6V3M17 6V3M12 15V9" /></>,
  gauge: <><path d="M4 15a8 8 0 1 1 16 0" /><path d="M12 15l4.5-5" /><circle cx="12" cy="15" r="1.4" /><path d="M4 19h16" /></>,
  waves: <><circle cx="12" cy="12" r="2" /><path d="M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M6 6a9 9 0 0 0 0 12M18 6a9 9 0 0 1 0 12" /></>,
  eye: <><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" /><circle cx="12" cy="12" r="3" /></>,
  pulse: <path d="M2.5 12h4l2.5-6 4 11 2.5-5h6" />,
  heart: <path d="M12 20.5S3.5 15 3.5 9.3A4.8 4.8 0 0 1 12 6.6a4.8 4.8 0 0 1 8.5 2.7c0 5.7-8.5 11.2-8.5 11.2Z" />,
  'heart-bolt': <><path d="M12 20.5S3.5 15 3.5 9.3A4.8 4.8 0 0 1 12 6.6a4.8 4.8 0 0 1 8.5 2.7c0 5.7-8.5 11.2-8.5 11.2Z" /><path d="M12.8 8.5 10.4 12h2l-1.2 3.5L14 11.5h-2l.8-3Z" /></>,
  stent: <><rect x="4" y="8" width="16" height="8" rx="4" /><path d="M8 8v8M12 8v8M16 8v8M4 12h16" /></>,
  drill: <><path d="M4 4h9l7 7-3 3-7-7" /><path d="M4 4v6l6 6" /><path d="M14 14l4 4M16.5 11.5l4 4" /></>,
  shock: <><circle cx="12" cy="12" r="2.2" /><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.2 2.2M16.2 16.2l2.2 2.2M18.4 5.6l-2.2 2.2M7.8 16.2l-2.2 2.2" /></>,
  balloon: <><path d="M12 3a6 6 0 0 1 6 6c0 4-4 7-6 7S6 13 6 9a6 6 0 0 1 6-6Z" /><path d="M12 16v5M9.5 21h5" /></>,
  branch: <><path d="M12 21v-7" /><path d="M12 14C12 9 6 9 6 4M12 14c0-5 6-5 6-10" /><path d="M6 4H4m2 0h2M18 4h-2m2 0h2" /></>,
  clot: <><circle cx="9" cy="10" r="4.5" /><circle cx="15.5" cy="14.5" r="3.5" /><circle cx="15" cy="7.5" r="2.4" /></>,
  valve: <><circle cx="12" cy="12" r="8.5" /><path d="M12 12 12 3.5M12 12l7.4 4.3M12 12l-7.4 4.3" /><circle cx="12" cy="12" r="1.6" /></>,
  clip: <><path d="M7 3v10a5 5 0 0 0 10 0V6" /><path d="M7 3h4M13 6h4" /></>,
  plug: <><path d="M9 3v5M15 3v5" /><path d="M6.5 8h11v3a5.5 5.5 0 0 1-11 0V8Z" /><path d="M12 16.5V21" /></>,
  blade: <><path d="M5 19C5 10 11 4 20 4c0 9-6 15-15 15Z" /><path d="M5 19 15 9" /></>,
  pump: <><circle cx="10" cy="14" r="6" /><path d="M10 14l3-3M10 8V4h8" /><path d="M18 4v4" /></>,
  circuit: <><rect x="3.5" y="8" width="7" height="8" rx="2" /><rect x="13.5" y="8" width="7" height="8" rx="2" /><path d="M10.5 10h3M10.5 14h3M7 8V5h10v3M7 16v3h10v-3" /></>,
  lungs: <><path d="M12 4v6" /><path d="M12 10c-2-1.5-5-1-6 1-1.2 2.4-1.6 6-1 8 .3 1 1.2 1.5 2.2 1.3C9.6 19.8 11 18 11 15.5V11" /><path d="M12 10c2-1.5 5-1 6 1 1.2 2.4 1.6 6 1 8-.3 1-1.2 1.5-2.2 1.3C14.4 19.8 13 18 13 15.5V11" /></>,
  team: <><circle cx="9" cy="8.5" r="3.2" /><path d="M3.5 20c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5" /><circle cx="17" cy="9.5" r="2.6" /><path d="M16 15.2c2.3.2 4 1.8 4.5 4.3" /></>,
  flame: <path d="M12 3c1 4-4 6-4 10a4.5 4.5 0 0 0 9 0c0-2-1-3.5-2-5-.3 1.2-1 2-2 2.5C13.5 8 13 5 12 3Z" />,
  snow: <path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M12 3l-2.5 2.5M12 3l2.5 2.5M12 21l-2.5-2.5M12 21l2.5-2.5" />,
  bolt: <path d="M13 2.5 5 13.5h5L9.5 21.5 19 10h-5.5L13 2.5Z" />,
  device: <><rect x="7" y="7" width="10" height="13" rx="3" /><path d="M10 7V4.5a2 2 0 0 1 4 0V7" /><path d="M10.5 13.5h3" /></>,
  capsule: <><rect x="4" y="9" width="16" height="7" rx="3.5" transform="rotate(-30 12 12.5)" /><path d="M9.5 7.8l4.7 8" /></>,
  leads: <><rect x="3.5" y="4" width="7" height="9" rx="2.5" /><path d="M8 13c0 5 4 4 4 8M10.5 13c1.5 4 6 3.5 7 7" /><circle cx="12" cy="21" r=".6" /></>,
  hook: <><path d="M15 3v9a5 5 0 0 1-10 0" /><path d="M15 3l3 3M15 3 12 6" /><path d="M5 12l-1.5 3L7 13.5" /></>,
  chip: <><rect x="7" y="7" width="10" height="10" rx="2" /><path d="M10 7V4M14 7V4M10 20v-3M14 20v-3M7 10H4M7 14H4M20 10h-3M20 14h-3" /></>,
  radiation: <><circle cx="12" cy="12" r="1.6" /><path d="M12 10.4 9.5 4.5a8 8 0 0 1 5 0L12 10.4ZM13.4 12.8l6.2 1.2a8 8 0 0 1-2.5 4.3l-3.7-5.5ZM10.6 12.8l-3.7 5.5A8 8 0 0 1 4.4 14l6.2-1.2Z" /></>,
  phone: <path d="M5 4h4l1.5 4.5L8 10a13 13 0 0 0 6 6l1.5-2.5L20 15v4a2 2 0 0 1-2.2 2A17.5 17.5 0 0 1 3 6.2 2 2 0 0 1 5 4Z" />,
  mail: <><rect x="3" y="5.5" width="18" height="13" rx="2" /><path d="m3.5 7 8.5 6 8.5-6" /></>,
  calendar: <><rect x="3.5" y="5" width="17" height="16" rx="2" /><path d="M3.5 10h17M8 3v4M16 3v4" /></>,
  pin: <><path d="M12 21s-6.5-5.6-6.5-11A6.5 6.5 0 0 1 12 3.5 6.5 6.5 0 0 1 18.5 10C18.5 15.4 12 21 12 21Z" /><circle cx="12" cy="10" r="2.4" /></>,
  arrow: <path d="M4 12h15M13.5 6l6 6-6 6" />,
  chevron: <path d="m6 9.5 6 6 6-6" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  play: <path d="M8 5.5v13l11-6.5-11-6.5Z" />,
  spark: <path d="M12 3l1.8 5.7L19.5 10l-5.7 1.8L12 17.5l-1.8-5.7L4.5 10l5.7-1.3L12 3ZM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z" />,
  building: <><path d="M5 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16" /><path d="M16 9h3a1.5 1.5 0 0 1 1.5 1.5V21M3 21h18" /><path d="M8.5 7h2M8.5 11h2M8.5 15h2M12 7h1M12 11h1" /></>,
  check: <path d="m4.5 12.5 5 5 10-11" />,
  info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></>,
  home: <><path d="m4 11 8-7 8 7" /><path d="M6 9.5V20h12V9.5" /></>,
  book: <><path d="M5 4a2 2 0 0 1 2-2h13v17H7a2 2 0 0 0-2 2V4Z" /><path d="M5 19a2 2 0 0 1 2-2h13" /></>,
  chart: <path d="M4 20V10M10 20V4M16 20v-8M21 20H3" />,
  org: <><rect x="9" y="3" width="6" height="5" rx="1.5" /><rect x="3" y="16" width="6" height="5" rx="1.5" /><rect x="15" y="16" width="6" height="5" rx="1.5" /><path d="M12 8v4M6 16v-2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2" /></>,
  timeline: <><path d="M4 12h16" /><circle cx="7" cy="12" r="2" /><circle cx="13" cy="12" r="2" /><circle cx="19" cy="12" r="2" /><path d="M7 10V6M13 14v4M19 10V6" /></>,
  map: <><path d="m9 4-5 2v14l5-2 6 2 5-2V4l-5 2-6-2Z" /><path d="M9 4v14M15 6v14" /></>,
  alert: <><path d="M12 4 2.8 20h18.4L12 4Z" /><path d="M12 10v4.5M12 17.5h.01" /></>,
};

export default function Icon({ name, size = 22, className = '' }) {
  return (
    <svg className={`icon ${className}`} width={size} height={size} viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"
      strokeLinejoin="round" aria-hidden="true" focusable="false">
      {PATHS[name] || PATHS.pulse}
    </svg>
  );
}
