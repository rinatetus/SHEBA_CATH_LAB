import React from 'react';
import { Link } from 'react-router-dom';
import { PHYSICIANS } from '../data/index.js';
import { useI18n } from '../i18n/index.jsx';
import Icon from '../components/Icon.jsx';
import { PageHead, Src, Avatar, ReviewBox } from '../components/bits.jsx';

// Departments page: each section is a collapsible framed card with its
// count and a turquoise chevron; Facilities starts open. Only facts from
// the specification are shown; anything else is marked "to confirm".
// No rankings block here — rankings live only in the home ranking band.

const LEADERS = [
  'issi-barbash', 'paul-fefer', 'eyal-nof', 'roy-beinart', 'avi-sabbag',
  'anat-berkovitch', 'sharon-borik-chiger', 'shlomi-matetzky',
];

function Section({ icon, title, count, open = false, children }) {
  return (
    <details className="card dept-section reveal" open={open || undefined}>
      <summary className="card__bar dept-section__summary">
        <span className="icon-tile"><Icon name={icon} size={19} /></span>
        <span className="card__bar-title">{title}</span>
        {count != null && <span className="dept-section__count">{count}</span>}
        <Icon name="chevron" size={20} className="dept-section__chevron" />
      </summary>
      <div className="card__body">{children}</div>
    </details>
  );
}

export default function About() {
  const { d } = useI18n();
  const a = d.about;
  const leaders = LEADERS.map((slug) => PHYSICIANS.find((p) => p.slug === slug)).filter(Boolean);

  return (
    <>
      <PageHead title={a.title} lead={a.lead} icon="building" />
      <section className="section dept">
        <Section icon="building" title={a.facilities} count={a.facilitiesItems.length} open>
          <div className="grid grid--dept">
            {a.facilitiesItems.map((item) => (
              <div key={item} className="mini-card">
                <span className="icon-tile icon-tile--turquoise"><Icon name="check" size={17} /></span>
                <p>{item}</p>
                <Src label={d.ui.departmentFigures} tone="dept" />
              </div>
            ))}
          </div>
        </Section>

        <Section icon="chart" title={a.activity} count={a.activityItems.length}>
          <div className="grid grid--dept">
            {a.activityItems.map((item) => (
              <div key={item.text} className="mini-card mini-card--figure">
                <span className="mini-card__figure">{item.figure}</span>
                <p>{item.text}</p>
                <Src label={d.ui.departmentFigures} tone="dept" />
              </div>
            ))}
          </div>
        </Section>

        <Section icon="org" title={a.leadership} count={leaders.length}>
          <div className="grid grid--dept">
            {leaders.map((p) => (
              <Link key={p.slug} to={`/physicians/${p.slug}`} className="mini-card mini-card--person">
                <Avatar physician={p} size={52} />
                <span>
                  <strong>{p.name}</strong>
                  <span className="mini-card__role">{p.title}</span>
                </span>
              </Link>
            ))}
          </div>
        </Section>

        <Section icon="timeline" title={a.milestones} count={a.milestonesItems.length}>
          <ol className="timeline">
            {a.milestonesItems.map((m) => (
              <li key={m.year} className="timeline__item">
                <span className="timeline__year">{m.year}</span>
                <div className="mini-card">
                  <span className="icon-tile icon-tile--turquoise"><Icon name="building" size={17} /></span>
                  <p>{m.text}</p>
                  <Src label={d.ui.departmentFigures} tone="dept" />
                </div>
              </li>
            ))}
          </ol>
          <ReviewBox title={d.ui.toConfirm}>
            <p>Additional milestones (first-in-Israel procedures, unit founding dates) to be added only from sourced material.</p>
          </ReviewBox>
        </Section>

        <Section icon="book" title={a.names} count={a.namesItems.length}>
          <div className="grid grid--dept">
            {a.namesItems.map((item) => (
              <div key={item} className="mini-card">
                <span className="icon-tile icon-tile--turquoise"><Icon name="pin" size={17} /></span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section icon="map" title={a.location} count={a.locationItems.length}>
          <div className="grid grid--dept">
            {a.locationItems.map((item) => (
              <div key={item} className="mini-card">
                <span className="icon-tile icon-tile--turquoise"><Icon name="pin" size={17} /></span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </Section>
      </section>
    </>
  );
}
