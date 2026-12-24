import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { GROUPS, TEAMS, proceduresInGroup, physiciansInTeam } from '../data/index.js';
import { LOGOS, BADGES, BUILDING, VIDEO, SHOW_REVIEW_NOTES } from '../config.js';
import { useI18n } from '../i18n/index.jsx';
import Icon from '../components/Icon.jsx';
import Contact from '../components/Contact.jsx';
import PulseLine from '../components/PulseLine.jsx';
import { Avatar, Src } from '../components/bits.jsx';

const PARTICLE_COLORS = ['#10ACE8', '#04A6F6', '#2AB998', '#EB3B83', '#C334B1', '#0E50DC'];

function Particles() {
  const parts = useMemo(() => Array.from({ length: 28 }, (_, i) => ({
    left: `${(i * 37) % 100}%`,
    size: 3 + ((i * 13) % 5),
    delay: `${(i % 9) * 1.4}s`,
    duration: `${11 + (i % 7) * 2}s`,
    color: PARTICLE_COLORS[i % PARTICLE_COLORS.length],
  })), []);
  return (
    <span className="particles" aria-hidden="true">
      {parts.map((p, i) => (
        <span key={i} style={{
          insetInlineStart: p.left, width: p.size, height: p.size,
          background: p.color, boxShadow: `0 0 10px ${p.color}`,
          animationDelay: p.delay, animationDuration: p.duration,
        }} />
      ))}
    </span>
  );
}

function RankingBand() {
  const { d } = useI18n();
  const reduced = typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return (
    <section className="ranking" aria-label="Rankings">
      <div className="ranking__tile reveal">
        {LOGOS.sheba
          ? <img src={LOGOS.sheba} alt={d.brand.sheba} />
          : <span className="ranking__textlogo">{d.brand.sheba}<small>{d.ui.logoPlaceholder}</small></span>}
      </div>
      <div className="ranking__tile reveal">
        {BADGES.newsweek
          ? <img className="ranking__badge" src={BADGES.newsweek} alt="Newsweek Statista" />
          : <span className="ranking__badge-box">Newsweek | Statista</span>}
        <span className="ranking__figure">#6</span>
        <span className="ranking__label">{d.home.smartHospitals}</span>
        <span className="ranking__source">{d.home.smartSource}</span>
      </div>
      <div className="ranking__tile reveal">
        {LOGOS.cathAnim && !reduced ? (
          <video src={LOGOS.cathAnim} poster={LOGOS.cathLogo || undefined}
            autoPlay muted loop playsInline aria-label={d.brand.cathLab} />
        ) : LOGOS.cathLogo || LOGOS.cathFull ? (
          <img src={LOGOS.cathLogo || LOGOS.cathFull} alt={d.brand.cathLab} />
        ) : (
          <span className="ranking__artwork">
            <span className="brand__mark brand__mark--placeholder brand__mark--large">
              <Icon name="heart" size={34} />
            </span>
            <strong>{d.brand.cathLab}</strong>
            <small>{d.ui.artworkPlaceholder}</small>
          </span>
        )}
      </div>
      <div className="ranking__tile reveal">
        <span className="ranking__badge-box">Newsweek | Statista</span>
        <span className="ranking__figure">#7</span>
        <span className="ranking__label">{d.home.bestHospitals}</span>
        <span className="ranking__source">{d.home.bestSource}</span>
      </div>
    </section>
  );
}

export default function Home() {
  const { d } = useI18n();
  return (
    <>
      <section className="hero banner-surface">
        <span className="ring ring--hero" aria-hidden="true" />
        <span className="ring ring--hero-inner" aria-hidden="true" />
        <span className="orbit" aria-hidden="true" />
        <span className="rays" aria-hidden="true" />
        <span className="scanlines" aria-hidden="true" />
        <Particles />
        <div className="hero__inner">
          <p className="hero__brandline">
            <span>{d.brand.sheba}</span>
            <span>{d.brand.telHashomer}</span>
            <span>{d.brand.leviev}</span>
          </p>
          <div className="glass-panel hero__panel reveal">
            <div className="glass-panel__bar">
              <Icon name="heart" size={20} /><span>{d.brand.departments}</span>
            </div>
            <div className="glass-panel__body">
              <h1>{d.home.headlineA} <em>{d.home.headlineB}</em> {d.home.headlineC}</h1>
              <p className="hero__lead">{d.home.lead}</p>
              <div className="hero__actions">
                <Link className="btn btn--primary" to="/procedures">
                  {d.ui.exploreProcedures} <Icon name="arrow" size={18} className="icon--flip" />
                </Link>
                <Link className="btn btn--ghost" to="/physicians">{d.ui.meetPhysicians}</Link>
              </div>
            </div>
          </div>
          {LOGOS.cathFull && (
            <img className="hero__artwork" src={LOGOS.cathFull} alt={d.brand.cathLab} />
          )}
        </div>
        <PulseLine variant="hero" />
      </section>

      <RankingBand />

      <section className="heart-center reveal">
        <div className="heart-center__photo">
          {BUILDING.src
            ? <img src={BUILDING.src} alt={d.home.heartCenterTitle} loading="lazy" />
            : <span className="heart-center__placeholder"><Icon name="building" size={54} /></span>}
          {SHOW_REVIEW_NOTES && BUILDING.placeholder && (
            <span className="heart-center__note">{d.ui.temporaryPhoto}</span>
          )}
        </div>
        <div className="card heart-center__card tone-deepblue">
          <div className="card__bar">
            <span className="icon-tile"><Icon name="building" size={18} /></span>
            <span className="card__bar-title">{d.home.heartCenterTitle}</span>
          </div>
          <div className="card__body">
            <p>{d.home.heartCenterText}</p>
            <Src label={d.ui.departmentFigures} tone="dept" />
          </div>
        </div>
      </section>

      <section className="section">
        <h2 className="section__title reveal">{d.home.filmTitle}</h2>
        <div className="film reveal">
          <div className="film__slot banner-surface">
            <span className="ring ring--film" aria-hidden="true" />
            <span className="rays" aria-hidden="true" />
            {VIDEO.src ? (
              <video src={VIDEO.src} poster={VIDEO.poster || undefined} controls playsInline />
            ) : (
              <span className="film__poster">
                {LOGOS.cathMark
                  ? <img className="brand__mark" src={LOGOS.cathMark} alt="" />
                  : <span className="brand__mark brand__mark--placeholder brand__mark--large beating"><Icon name="heart" size={34} /></span>}
                <span className="film__play"><Icon name="play" size={26} /></span>
                <strong>{d.ui.brandFilmSoon}</strong>
              </span>
            )}
          </div>
          <div className="film__highlights">
            <h3>{d.home.highlightsTitle}</h3>
            <ul>
              {d.home.highlights.map((h) => (
                <li key={h.title} className="highlight">
                  <span className="icon-tile icon-tile--turquoise"><Icon name={h.icon} size={19} /></span>
                  <span><strong>{h.title}</strong><span>{h.text}</span></span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <h2 className="section__title reveal">{d.home.aboutTitle}</h2>
        <div className="prose reveal">
          {d.home.about.map((p, i) => <p key={i}>{p}</p>)}
          <Src label={d.ui.departmentFigures} tone="dept" />
        </div>
      </section>

      <section className="section">
        <h2 className="section__title reveal">{d.home.areasTitle}</h2>
        <p className="section__lead reveal">{d.home.areasLead}</p>
        <div className="grid grid--areas">
          {GROUPS.map((g) => (
            <Link key={g.id} to={`/procedures/${g.id}`} className={`card area-card tone-${g.tone} reveal`}>
              <span className="card__bar">
                <span className="icon-tile"><Icon name={g.icon} size={19} /></span>
                <span className="card__bar-title">{d.groups[g.id].name}</span>
              </span>
              <span className="card__body area-card__body">
                <span className="area-card__count">
                  {proceduresInGroup(g.id).length} {d.ui.proceduresCount}
                </span>
                <span className="area-card__link">{d.ui.viewArea} <Icon name="arrow" size={16} className="icon--flip" /></span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="section__title reveal">{d.home.teamTitle}</h2>
        <p className="section__lead reveal">{d.home.teamLead}</p>
        <div className="grid grid--teams">
          {TEAMS.map((team) => {
            const members = physiciansInTeam(team.id);
            return (
              <Link key={team.id} to={`/physicians?team=${team.id}`}
                className={`card team-card tone-${team.tone} reveal`}>
                <span className="card__bar">
                  <span className="icon-tile"><Icon name="team" size={19} /></span>
                  <span className="card__bar-title">{d.teams[team.id].name}</span>
                </span>
                <span className="card__body team-card__body">
                  <span className="team-card__faces">
                    {members.slice(0, 6).map((p) => <Avatar key={p.slug} physician={p} size={40} />)}
                  </span>
                  <span className="area-card__count">{members.length} {d.ui.physiciansCount}</span>
                  <span className="area-card__link">{d.ui.viewTeam} <Icon name="arrow" size={16} className="icon--flip" /></span>
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="section">
        <h2 className="section__title reveal">{d.home.contactTitle}</h2>
        <Contact />
      </section>
    </>
  );
}
