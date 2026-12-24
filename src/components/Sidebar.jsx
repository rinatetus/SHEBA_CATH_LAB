import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { GROUPS, TEAMS, proceduresInGroup, physiciansInTeam } from '../data/index.js';
import { SHOW_REVIEW_NOTES } from '../config.js';
import { LANGS, useI18n } from '../i18n/index.jsx';
import Brand from './Brand.jsx';
import Icon from './Icon.jsx';

// Fixed 300px sidebar (250px at 721–1100px); below 880px it becomes a
// slide-in drawer opened by a ☰ button with a visible "Menu" label.
// All sidebar icons are turquoise #2AB998 only.
export default function Sidebar() {
  const { d, lang, setLang } = useI18n();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    document.body.classList.toggle('drawer-open', open);
    return () => document.body.classList.remove('drawer-open');
  }, [open ]);

  return (
    <>
      <div className="mobile-bar">
        <button type="button" className="menu-button" onClick={() => setOpen(true)}
          aria-expanded={open} aria-controls="sidebar">
          <Icon name="menu" size={22} /> <span>{d.ui.menu}</span>
        </button>
        <span className="mobile-bar__brand">{d.brand.cathLab} · {d.brand.leviev}</span>
      </div>
      {open && <button type="button" className="drawer-scrim" aria-label={d.ui.close} onClick={() => setOpen(false)} />}

      <aside id="sidebar" className={`sidebar ${open ? 'is-open' : ''}`}>
        <span className="sidebar__ring" aria-hidden="true" />
        <button type="button" className="sidebar__close" onClick={() => setOpen(false)} aria-label={d.ui.close}>
          <Icon name="close" size={20} />
        </button>
        <div className="sidebar__brand glass-card">
          <Brand />
        </div>

        <div className="lang-switch" role="group" aria-label="Language">
          {LANGS.map((l) => (
            <button key={l.code} type="button"
              className={lang === l.code ? 'is-active' : ''}
              onClick={() => setLang(l.code)} aria-pressed={lang === l.code}>
              {l.label}
            </button>
          ))}
        </div>

        <nav className="sidebar__nav" aria-label="Main">
          <NavLink to="/" end className="nav-link"><Icon name="home" size={18} /> {d.ui.overview}</NavLink>
          <NavLink to="/about" className="nav-link"><Icon name="building" size={18} /> {d.ui.department}</NavLink>
          <NavLink to="/contact" className="nav-link"><Icon name="calendar" size={18} /> {d.ui.contact}</NavLink>

          <h2 className="sidebar__section">{d.ui.procedures}</h2>
          <NavLink to="/procedures" end className="nav-link">
            <Icon name="pulse" size={18} /> {d.ui.allProcedures}
            <span className="nav-count">46</span>
          </NavLink>
          {GROUPS.map((g) => (
            <NavLink key={g.id} to={`/procedures/${g.id}`} className="nav-link">
              <span className={`nav-tile tone-${g.tone}`}><Icon name={g.icon} size={16} /></span>
              <span className="nav-link__text">{d.groups[g.id].name}</span>
              <span className="nav-count">{proceduresInGroup(g.id).length}</span>
            </NavLink>
          ))}

          <h2 className="sidebar__section">{d.ui.physicians}</h2>
          <NavLink to="/physicians" end className="nav-link">
            <Icon name="team" size={18} /> {d.ui.allPhysicians}
            <span className="nav-count">22</span>
          </NavLink>
          {TEAMS.map((team) => (
            <div key={team.id} className="nav-team">
              <Link to={`/physicians?team=${team.id}`} className="nav-team__name">
                {d.teams[team.id].name}
              </Link>
              {physiciansInTeam(team.id).map((p) => (
                <NavLink key={p.slug} to={`/physicians/${p.slug}`} className="nav-physician">
                  <span className="nav-physician__name">{p.name}</span>
                  <span className="nav-physician__title">{p.title || d.ui.titleToConfirm}</span>
                </NavLink>
              ))}
            </div>
          ))}

          {SHOW_REVIEW_NOTES && (
            <>
              <h2 className="sidebar__section">{d.ui.preLaunch}</h2>
              <NavLink to="/review" className="nav-link"><Icon name="check" size={18} /> {d.ui.review}</NavLink>
            </>
          )}
        </nav>
      </aside>
    </>
  );
}
