import React, { useEffect, useRef } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import {
  GROUPS, groupById, proceduresInGroup, procIcon, teamsForProcedure, mediaFor,
} from '../data/index.js';
import { useI18n } from '../i18n/index.jsx';
import Icon from '../components/Icon.jsx';
import { PageHead, Src, ReviewBox } from '../components/bits.jsx';

export function ProceduresIndex() {
  const { d } = useI18n();
  return (
    <>
      <PageHead title={d.ui.procedures} lead={d.home.areasLead} icon="pulse" />
      <section className="section">
        <div className="grid grid--areas">
          {GROUPS.map((g) => (
            <Link key={g.id} to={`/procedures/${g.id}`} className={`card area-card tone-${g.tone} reveal`}>
              <span className="card__bar">
                <span className="icon-tile"><Icon name={g.icon} size={19} /></span>
                <span className="card__bar-title">{d.groups[g.id].name}</span>
              </span>
              <span className="card__body area-card__body">
                <span className="area-card__blurb">{d.groups[g.id].blurb}</span>
                <span className="area-card__count">
                  {proceduresInGroup(g.id).length} {d.ui.proceduresCount}
                </span>
                <span className="area-card__link">{d.ui.viewArea} <Icon name="arrow" size={16} className="icon--flip" /></span>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

function ProcedureCard({ procedure, open }) {
  const { d, lang } = useI18n();
  const ref = useRef(null);
  const media = mediaFor(procedure.slug);
  const info = media.info?.[lang] || media.info?.en;
  const teams = teamsForProcedure(procedure);

  useEffect(() => {
    if (open && ref.current) {
      ref.current.open = true;
      ref.current.scrollIntoView?.({ behavior: 'smooth', block: 'start' });
    }
  }, [open]);

  return (
    <details ref={ref} id={procedure.slug} className="card procedure-card reveal">
      <summary className="procedure-card__summary">
        <span className="icon-tile icon-tile--turquoise"><Icon name={procIcon(procedure)} size={20} /></span>
        <span className="procedure-card__name">{procedure.name}</span>
        <Icon name="chevron" size={20} className="dept-section__chevron" />
      </summary>
      <div className="card__body procedure-card__body">
        <p>{procedure.description}</p>
        <p className="procedure-card__indication">
          <strong>{d.ui.indication}:</strong> {procedure.indication}
        </p>

        <div className="procedure-card__teams">
          <span className="procedure-card__label">{d.ui.responsibleTeams}</span>
          {teams.map((teamId) => (
            <Link key={teamId} className="tag-pill" to={`/physicians?team=${teamId}`}>
              {d.teams[teamId].name}
            </Link>
          ))}
          <span className="procedure-card__note">{d.ui.teamLevelNote}</span>
        </div>

        <div className="procedure-card__media">
          <div className="media-slot">
            {info ? <p>{info}</p> : <p className="media-slot__soon"><Icon name="info" size={18} /> {d.ui.infoComingSoon}</p>}
          </div>
          <div className="media-slot media-slot--video">
            {media.video?.src ? (
              <video src={media.video.src} poster={media.video.poster || undefined} controls playsInline />
            ) : (
              <span className="media-slot__soon">
                <span className="film__play"><Icon name="play" size={22} /></span>
                {d.ui.videoComingSoon}
              </span>
            )}
          </div>
        </div>

        <div className="procedure-card__sources">
          <Src label={d.ui.sourceToConfirm} tone="review" />
        </div>
      </div>
    </details>
  );
}

export function ProcedureGroup() {
  const { groupId } = useParams();
  const { hash } = useLocation();
  const { d } = useI18n();
  const group = groupById(groupId);

  if (!group) {
    return (
      <section className="section">
        <p><Link to="/procedures">{d.ui.backToProcedures}</Link></p>
      </section>
    );
  }

  const openSlug = hash ? decodeURIComponent(hash.slice(1)) : '';
  const procedures = proceduresInGroup(group.id);

  return (
    <>
      <PageHead title={d.groups[group.id].name} lead={d.groups[group.id].blurb} icon={group.icon} />
      <section className="section">
        <p className="back-link reveal">
          <Link to="/procedures"><Icon name="arrow" size={16} className="icon--flip-back" /> {d.ui.backToProcedures}</Link>
          <span className="area-card__count">{procedures.length} {d.ui.proceduresCount}</span>
        </p>
        <div className="procedure-list">
          {procedures.map((p) => (
            <ProcedureCard key={p.slug} procedure={p} open={p.slug === openSlug} />
          ))}
        </div>

        <ReviewBox title={d.ui.toConfirm}>
          <p>
            “{d.ui.performedAtSheba}” badges, source chips (reference page / Sheba page / press)
            and individual physician assignments are added only from sourced material.
          </p>
        </ReviewBox>

        <h2 className="section__title">{d.ui.otherAreas}</h2>
        <nav className="category-links" aria-label={d.ui.otherAreas}>
          {GROUPS.filter((g) => g.id !== group.id).map((g) => (
            <Link key={g.id} to={`/procedures/${g.id}`} className="category-link">
              <span className={`ticker__tile tone-${g.tone}`}><Icon name={g.icon} size={16} /></span>
              {d.groups[g.id].name}
              <span className="nav-count">{proceduresInGroup(g.id).length}</span>
            </Link>
          ))}
        </nav>
      </section>
    </>
  );
}
