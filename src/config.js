// Pre-launch switches and asset slots.
// Set SHOW_REVIEW_NOTES to false for public launch (hides draft bar,
// review boxes and the #/review page). See docs/SITE_BUILD_PROMPT.md.
export const SHOW_REVIEW_NOTES = true;

// Official logo / artwork files go in public/ and are set here.
// Until a path is set, the site shows a clearly-marked text placeholder.
// Logos and badges are NEVER drawn or redrawn by hand.
export const LOGOS = {
  sheba: '', // e.g. 'logos/sheba-white.png' — official white logo for dark backgrounds
  leviev: '', // e.g. 'logos/leviev-lev-crop.png' — official Leviev Heart Center logo
  cathFull: '', // e.g. 'media/cathlab-heart-full.jpg' — department artwork down to "Cathlab"
  cathMark: '', // e.g. 'media/cathlab-heart-mark.jpg' — cropped S + heart mark, no text
  cathLogo: '', // still artwork shown under prefers-reduced-motion
  cathAnim: '', // e.g. 'media/cathlab-logo-anim.mp4' — 320x320, 8s, muted logo animation
};

export const BADGES = {
  newsweek: '', // official Newsweek/Statista badge file; never redrawn
  graphic: '', // Sheba "#6 in the world" graphic, kept for later, not shown
  placeholder: true,
};

export const BUILDING = {
  src: '', // e.g. 'media/heart-center-hero.jpg' (~1600px, landscape, building right of center)
  placeholder: true, // shows a "temporary photo" note while review notes are on
};

export const VIDEO = {
  src: '', // e.g. 'video/brand-film.mp4'
  poster: '', // e.g. 'video/brand-film-poster.jpg'
};

// Official physician portraits: map slug -> path in public/photos/.
// Until set, the round frame shows the physician's initials.
export const PHOTOS = {
  // 'issi-barbash': 'photos/issi-barbash.jpg',
};

// Email addresses are never printed on the site. Each contact card has a
// mail icon linked with mailto:. Replace this placeholder with the unit's
// real address before launch (flagged on the review page).
export const CONTACT_MAILTO = 'mailto:REPLACE-WITH-UNIT-EMAIL';
