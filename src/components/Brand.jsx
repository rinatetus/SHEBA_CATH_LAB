import React from 'react';
import { LOGOS } from '../config.js';
import { useI18n } from '../i18n/index.jsx';
import Icon from './Icon.jsx';

// Brand block: Sheba logo + Leviev Heart Center logo side by side with a
// thin divider, "Cath Lab & EP Departments" under them. Each slot swaps to
// an image when a file is set in config.LOGOS; until then it shows a
// clearly-marked text placeholder. Logos are never drawn by hand.
export default function Brand({ compact = false }) {
  const { d } = useI18n();
  return (
    <div className={`brand ${compact ? 'brand--compact' : ''}`}>
      <div className="brand__logos">
        {LOGOS.sheba
          ? <img className="brand__logo" src={LOGOS.sheba} alt={d.brand.sheba} />
          : <span className="brand__text-logo">{d.brand.sheba}<small>{d.ui.logoPlaceholder}</small></span>}
        <span className="brand__divider" aria-hidden="true" />
        {LOGOS.leviev
          ? <img className="brand__logo" src={LOGOS.leviev} alt={d.brand.leviev} />
          : <span className="brand__leviev-pill">{d.brand.leviev}</span>}
      </div>
      <div className="brand__cathline">
        {LOGOS.cathMark
          ? <img className="brand__mark" src={LOGOS.cathMark} alt="" />
          : <span className="brand__mark brand__mark--placeholder"><Icon name="heart" size={20} /></span>}
        <span className="brand__wordmark">{d.brand.cathLab}</span>
      </div>
      <p className="brand__departments">{d.brand.departments}</p>
    </div>
  );
}
