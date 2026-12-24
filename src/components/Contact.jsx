import React from 'react';
import { CONTACT_UNITS } from '../data/contact.js';
import { CONTACT_MAILTO } from '../config.js';
import { useI18n } from '../i18n/index.jsx';
import Icon from './Icon.jsx';
import Social from './Social.jsx';

// Three unit cards. Email addresses are never printed: a round mail icon
// links with mailto:, a calendar icon dials the appointment line, and a
// location pin marks the unit. Phone numbers are text, linked tel:+972…,
// wrapped in <bdi> so they read correctly in RTL.
export default function Contact() {
  const { d } = useI18n();
  return (
    <div className="contact">
      <div className="contact__grid">
        {CONTACT_UNITS.map((unit) => {
          const appointment = unit.phones.find((p) => p.label === 'Appointments') || unit.phones[0];
          return (
            <article key={unit.id} className={`card contact-card tone-${unit.tone} reveal`}>
              <div className="card__bar">
                <span className="icon-tile"><Icon name="phone" size={18} /></span>
                <span className="card__bar-title">{unit.name}</span>
              </div>
              <div className="card__body">
                <ul className="contact-card__phones">
                  {unit.phones.map((p) => (
                    <li key={p.display + p.label}>
                      <span className="contact-card__label">{p.label}</span>
                      <a href={p.href}><bdi>{p.display}</bdi></a>
                      {p.hours && <span className="contact-card__hours"><bdi>{p.hours}</bdi></span>}
                    </li>
                  ))}
                </ul>
                <p className="contact-card__location"><Icon name="pin" size={17} /> {unit.location}</p>
                <div className="contact-card__actions">
                  <a className="round-action" href={CONTACT_MAILTO} aria-label="Email">
                    <Icon name="mail" size={19} />
                  </a>
                  <a className="round-action" href={appointment.href} aria-label="Appointments">
                    <Icon name="calendar" size={19} />
                  </a>
                  <span className="round-action round-action--static" aria-hidden="true">
                    <Icon name="pin" size={19} />
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="emergency reveal" role="note">
        <Icon name="alert" size={24} />
        <div>
          <strong>{d.ui.emergencyTitle} — 24/7</strong>
          <p>{d.ui.emergencyText}</p>
        </div>
      </div>

      <div className="follow reveal">
        <h3>{d.ui.followSheba}</h3>
        <Social showHandles />
      </div>
    </div>
  );
}
