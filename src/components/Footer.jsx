import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/index.jsx';
import Brand from './Brand.jsx';
import Social from './Social.jsx';
import Icon from './Icon.jsx';

export default function Footer() {
  const { d } = useI18n();
  return (
    <footer className="footer">
      <span className="footer__glowline" aria-hidden="true" />
      <div className="footer__inner">
        <div className="footer__brand glass-card">
          <Brand compact />
        </div>
        <div className="footer__col">
          <p className="footer__address"><Icon name="pin" size={17} /> {d.ui.address}</p>
          <Link className="btn btn--primary" to="/contact">
            <Icon name="calendar" size={18} /> {d.ui.contactButton}
          </Link>
        </div>
        <div className="footer__col">
          <h3>{d.ui.followSheba}</h3>
          <Social />
        </div>
      </div>
      <p className="footer__note">{d.ui.notMedicalAdvice}</p>
    </footer>
  );
}
