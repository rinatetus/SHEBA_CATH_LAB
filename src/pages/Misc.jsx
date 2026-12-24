import React from 'react';
import { Navigate } from 'react-router-dom';
import { SHOW_REVIEW_NOTES } from '../config.js';
import { useI18n } from '../i18n/index.jsx';
import Icon from '../components/Icon.jsx';
import Contact from '../components/Contact.jsx';
import { PageHead } from '../components/bits.jsx';

export function ContactPage() {
  const { d } = useI18n();
  return (
    <>
      <PageHead title={d.ui.contact} lead={d.ui.address} icon="calendar" />
      <section className="section">
        <Contact />
      </section>
    </>
  );
}

// Editorial review (pre-launch only).
export function ReviewPage() {
  const { d } = useI18n();
  if (!SHOW_REVIEW_NOTES) return <Navigate to="/" replace />;
  return (
    <>
      <PageHead title={d.review.title} lead={d.review.lead} icon="check" />
      <section className="section">
        {d.review.sections.map((section) => (
          <article key={section.title} className="card cv-card reveal">
            <div className="card__bar">
              <span className="icon-tile"><Icon name="check" size={18} /></span>
              <span className="card__bar-title">{section.title}</span>
            </div>
            <div className="card__body">
              <ul className="review-list">
                {section.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
