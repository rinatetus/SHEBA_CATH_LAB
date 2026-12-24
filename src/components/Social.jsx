import React from 'react';
import { SOCIAL } from '../data/contact.js';

// Social icons follow the Sheba Global footer: glyph only, no tile, each
// glyph in its own network's colors (the palette's only exception).
// Unconfirmed accounts render dimmed and unlinked.
function Glyph({ id }) {
  switch (id) {
    case 'facebook':
      return <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="#1877F2" d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.3V4.9c-.3 0-1.1-.1-2.1-.1-2.1 0-3.6 1.3-3.6 3.7V11H8.3v3h2.4v7h2.8Z" /></svg>;
    case 'linkedin':
      return <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="#0A66C2" d="M6.9 8.6H4V20h2.9V8.6ZM5.4 7.2a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4ZM20 13.4c0-3-1.6-4.9-4.2-4.9-1.5 0-2.4.8-2.9 1.5V8.6H10V20h2.9v-5.9c0-1.4.6-2.3 1.9-2.3 1.2 0 1.8.8 1.8 2.3V20H20v-6.6Z" /></svg>;
    case 'youtube':
      return <svg viewBox="0 0 24 24" width="26" height="24" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="4" fill="#FF0000" /><path fill="#fff" d="m10 9.3 5 2.7-5 2.7V9.3Z" /></svg>;
    case 'x':
      return <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M17.8 4h2.7l-6 6.8L21.5 20h-5.5l-4.3-5.6L6.7 20H4l6.4-7.3L3.7 4h5.7l3.9 5.1L17.8 4Zm-1 14.4h1.5L8.6 5.5H7L16.8 18.4Z" /></svg>;
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
          <defs><linearGradient id="ig-grad" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#FEDA75" /><stop offset=".35" stopColor="#FA7E1E" />
            <stop offset=".6" stopColor="#D62976" /><stop offset=".85" stopColor="#962FBF" />
            <stop offset="1" stopColor="#4F5BD5" /></linearGradient></defs>
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="url(#ig-grad)" strokeWidth="2" />
          <circle cx="12" cy="12" r="4" fill="none" stroke="url(#ig-grad)" strokeWidth="2" />
          <circle cx="17.2" cy="6.8" r="1.3" fill="url(#ig-grad)" />
        </svg>
      );
    case 'tiktok':
      return (
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <path fill="#25F4EE" transform="translate(-.8 .6)" d="M16.6 4c.4 2 1.8 3.5 3.9 3.8v2.7c-1.5 0-2.9-.5-3.9-1.3v6.1a5.6 5.6 0 1 1-5.6-5.6c.3 0 .7 0 1 .1v2.8a2.8 2.8 0 1 0 1.9 2.7V4h2.7Z" />
          <path fill="#FE2C55" transform="translate(.8 -.6)" d="M16.6 4c.4 2 1.8 3.5 3.9 3.8v2.7c-1.5 0-2.9-.5-3.9-1.3v6.1a5.6 5.6 0 1 1-5.6-5.6c.3 0 .7 0 1 .1v2.8a2.8 2.8 0 1 0 1.9 2.7V4h2.7Z" />
          <path fill="currentColor" d="M16.6 4c.4 2 1.8 3.5 3.9 3.8v2.7c-1.5 0-2.9-.5-3.9-1.3v6.1a5.6 5.6 0 1 1-5.6-5.6c.3 0 .7 0 1 .1v2.8a2.8 2.8 0 1 0 1.9 2.7V4h2.7Z" />
        </svg>
      );
    default:
      return null;
  }
}

export default function Social({ showHandles = false }) {
  return (
    <ul className="social">
      {SOCIAL.map((s) => (
        <li key={s.id}>
          {s.href ? (
            <a href={s.href} target="_blank" rel="noreferrer" aria-label={`${s.label} — ${s.handle}`}>
              <Glyph id={s.id} />
              {showHandles && <span>{s.handle}</span>}
            </a>
          ) : (
            <span className="social__dimmed" aria-label={`${s.label} — to confirm`} title={`${s.label}: to confirm`}>
              <Glyph id={s.id} />
              {showHandles && <span>{s.handle}</span>}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
