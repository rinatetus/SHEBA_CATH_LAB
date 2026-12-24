import React, { useEffect, useRef } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { TEAMS, PHYSICIANS, physicianBySlug, physiciansInTeam } from '../data/index.js';
import { useI18n } from '../i18n/index.jsx';
import Icon from '../components/Icon.jsx';
import { PageHead, PhysicianCard, Avatar, Src, ReviewBox } from '../components/bits.jsx';

export function PhysiciansIndex() {
  const { d } = useI18n();
  const [params] = useSearchParams();
  const teamParam = params.get('team');
  const refs = useRef({});

  useEffect(() => {
    if (teamParam && refs.current[teamParam]) {
      refs.current[teamParam].scrollIntoView?.({ behavior: 'smooth', block: 'start' });
    }
  }, [teamParam]);

  return (
    <>
      <PageHead title={d.ui.physicians} lead={d.home.teamLead} icon="team" />
      {TEAMS.map((team) => (
        <section key={team.id} id={`team-${team.id}`}
          ref={(el) => { refs.current[team.id] = el; }}
          className="section team-section">
          <h2 className="section__title reveal">{d.teams[team.id].name}</h2>
          <p className="section__lead reveal">{d.teams[team.id].blurb}</p>
          <div className="grid grid--physicians">
            {physiciansInTeam(team.id).map((p) => (
              <PhysicianCard key={p.slug} physician={p} titleFallback={d.ui.titleToConfirm} />
            ))}
          </div>
        </section>
      ))}
    </>
  );
}

function PendingSection({ title, icon }) {
  const { d } = useI18n();
  return (
    <section className="card cv-card reveal">
      <div className="card__bar">
        <span className="icon-tile"><Icon name={icon} size={18} /></span>
        <span className="card__bar-title">{title}</span>
      </div>
      <div className="card__body">
        <p className="pending-note"><strong>{d.ui.pendingConfirmation}.</strong> {d.ui.pendingText}</p>
      </div>
    </section>
  );
}

// Physician profile, CV first. Only specification-supported content is
// shown; everything else is a clearly-marked pending section. No invented
// CV facts, publications or LinkedIn profiles.
export function PhysicianProfile() {
  const { slug } = useParams();
  const { d } = useI18n();
  const physician = physicianBySlug(slug);

  if (!physician) {
    return (
      <section className="section">
        <p><Link to="/physicians">{d.ui.backToPhysicians}</Link></p>
      </section>
    );
  }

  const idx = PHYSICIANS.findIndex((p) => p.slug === slug);
  const next = PHYSICIANS[(idx + 1) % PHYSICIANS.length];
  const teamName = d.teams[physician.team].name;

  return (
    <>
      <header className="page-head banner-surface physician-head">
        <span className="ring ring--head" aria-hidden="true" />
        <span className="orbit" aria-hidden="true" />
        <span className="rays" aria-hidden="true" />
        <div className="glass-panel reveal">
          <div className="glass-panel__bar">
            <Icon name="team" size={20} /><span>{teamName}</span>
          </div>
          <div className="glass-panel__body physician-head__body">
            <Avatar physician={physician} size={104} />
            <div>
              <h1>{physician.name}</h1>
              <div className="main-title-box">
                <span className="main-title-box__label">{d.ui.mainTitle}</span>
                <strong>{physician.title || d.ui.titleToConfirm}</strong>
                <Src label={physician.title ? d.ui.providedByDepartment : d.ui.toConfirm}
                  tone={physician.title ? 'dept' : 'review'} />
              </div>
              {physician.profilePending && <Src label={d.ui.profilePending} tone="review" />}
            </div>
          </div>
        </div>
      </header>

      <section className="section profile-layout">
        <div className="profile-main">
          <p className="back-link">
            <Link to="/physicians"><Icon name="arrow" size={16} className="icon--flip-back" /> {d.ui.backToPhysicians}</Link>
          </p>
          <PendingSection title={d.ui.cv} icon="book" />
          <PendingSection title={d.ui.clinicalFocus} icon="heart" />
          <PendingSection title={d.ui.procedures} icon="pulse" />
          <PendingSection title={d.ui.researchInterests} icon="spark" />
          <PendingSection title={d.ui.publications} icon="book" />
          <PendingSection title={d.ui.innovationTrials} icon="chip" />
          <PendingSection title={d.ui.media} icon="play" />
          <details className="card cv-card reveal">
            <summary className="card__bar dept-section__summary">
              <span className="icon-tile"><Icon name="info" size={18} /></span>
              <span className="card__bar-title">{d.ui.allSources}</span>
              <Icon name="chevron" size={20} className="dept-section__chevron" />
            </summary>
            <div className="card__body">
              <p className="pending-note">{d.ui.pendingText}</p>
            </div>
          </details>
        </div>

        <aside className="profile-side">
          <div className="card side-card reveal">
            <div className="card__bar">
              <span className="icon-tile"><Icon name="info" size={18} /></span>
              <span className="card__bar-title">{d.ui.atAGlance}</span>
            </div>
            <div className="card__body">
              <dl className="glance">
                <dt>{d.ui.mainTitle}</dt>
                <dd>{physician.title || d.ui.titleToConfirm}</dd>
                <dt>{d.ui.team}</dt>
                <dd><Link to={`/physicians?team=${physician.team}`}>{teamName}</Link></dd>
                <dt>{d.ui.publications}</dt>
                <dd>{d.ui.pendingConfirmation}</dd>
              </dl>
              <p className="linkedin-note">{d.ui.noLinkedin}</p>
            </div>
          </div>
          <ReviewBox title={d.ui.review}>
            <p>Complete the CV from Sheba / TAU / PubMed sources, verify any LinkedIn profile, and obtain the physician’s approval before launch.</p>
          </ReviewBox>
          <Link className="card side-card next-physician reveal" to={`/physicians/${next.slug}`}>
            <span className="card__bar">
              <span className="card__bar-title">{d.ui.nextPhysician}</span>
              <Icon name="arrow" size={18} className="icon--flip" />
            </span>
            <span className="card__body next-physician__body">
              <Avatar physician={next} size={52} />
              <span>
                <strong>{next.name}</strong>
                <span className="mini-card__role">{next.title || d.ui.titleToConfirm}</span>
              </span>
            </span>
          </Link>
        </aside>
      </section>
    </>
  );
}
