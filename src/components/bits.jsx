import React from 'react';
import { Link } from 'react-router-dom';
import { SHOW_REVIEW_NOTES, PHOTOS } from '../config.js';
import { initials } from '../data/index.js';
import Icon from './Icon.jsx';

// Source / review chips. Nothing on the site carries an invented source:
// unsourced items show a "to confirm" chip while review notes are on.
export function Src({ label, tone = 'source' }) {
  return <span className={`chip chip--${tone}`}>{label}</span>;
}

export function ReviewBox({ title, children }) {
  if (!SHOW_REVIEW_NOTES) return null;
  return (
    <aside className="review-box" role="note">
      <strong>{title}</strong>
      {children}
    </aside>
  );
}

export function Avatar({ physician, size = 72 }) {
  const photo = PHOTOS[physician.slug];
  return (
    <span className="avatar" style={{ width: size, height: size }} aria-hidden="true">
      {photo
        ? <img src={photo} alt="" loading="lazy" />
        : <span className="avatar__initials" style={{ fontSize: size * 0.34 }}>{initials(physician.name)}</span>}
    </span>
  );
}

export function PhysicianCard({ physician, teamName, titleFallback }) {
  return (
    <Link className="card physician-card reveal" to={`/physicians/${physician.slug}`}>
      <span className="card__bar"><span className="card__bar-title">{physician.name}</span></span>
      <span className="card__body physician-card__body">
        <Avatar physician={physician} size={76} />
        <span className="physician-card__title">{physician.title || titleFallback}</span>
        {teamName && <span className="physician-card__team">{teamName}</span>}
      </span>
    </Link>
  );
}

export function PageHead({ title, lead, icon = 'heart' }) {
  return (
    <header className="page-head banner-surface">
      <span className="ring ring--head" aria-hidden="true" />
      <span className="orbit" aria-hidden="true" />
      <span className="rays" aria-hidden="true" />
      <div className="glass-panel reveal">
        <div className="glass-panel__bar"><Icon name={icon} size={20} /><span>{title}</span></div>
        <div className="glass-panel__body">
          <h1>{title}</h1>
          {lead && <p>{lead}</p>}
        </div>
      </div>
    </header>
  );
}
