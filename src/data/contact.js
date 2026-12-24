// Contact units and official social accounts, exactly as specified (v6l).
// Email addresses are never printed; see CONTACT_MAILTO in src/config.js.

export const CONTACT_UNITS = [
  {
    id: 'invasive',
    tone: 'turquoise',
    name: 'Invasive Cardiology Unit (cardiac catheterization)',
    phones: [{ label: 'Phone', display: '03-5302683', href: 'tel:+97235302683' }],
    location: 'Ground floor (0), Heart, Chest and Vascular Center',
  },
  {
    id: 'pacemaker',
    tone: 'magenta',
    name: 'Pacemaker Clinic & Davidai Arrhythmia Center (adults)',
    phones: [
      { label: 'Appointments', display: '03-5305330', href: 'tel:+97235305330', hours: 'Sun–Thu 08:00–15:00' },
      { label: 'Nurse', display: '03-5305353', href: 'tel:+97235305353' },
      { label: 'Fax', display: '03-5307640', href: 'tel:+97235307640' },
    ],
    location: 'Heart Center building, floor 0',
  },
  {
    id: 'safra',
    tone: 'deepblue',
    name: "Safra Children's Heart Center",
    phones: [
      { label: 'Phone', display: '03-5308001', href: 'tel:+97235308001', hours: 'extension 8 · Sun–Thu 08:00–15:00' },
    ],
    location: 'Safra Children’s Hospital, Sheba Medical Center',
  },
];

// Only official Sheba accounts that Sheba's own sites link to.
// Order as in the Sheba Global footer: Facebook, LinkedIn, YouTube, X,
// Instagram, then TikTok. LinkedIn / YouTube exact URLs and the official
// TikTok account still need confirmation, so they render dimmed and
// unlinked (flagged on the review page) rather than with invented URLs.
export const SOCIAL = [
  { id: 'facebook', label: 'Facebook', handle: 'shebaonlineorg', href: 'https://www.facebook.com/shebaonlineorg' },
  { id: 'linkedin', label: 'LinkedIn', handle: 'Sheba company page', href: '' },
  { id: 'youtube', label: 'YouTube', handle: 'Sheba Global channel', href: '' },
  { id: 'x', label: 'X', handle: 'sheba_medical', href: 'https://x.com/sheba_medical' },
  { id: 'instagram', label: 'Instagram', handle: 'sheba.medical.center', href: 'https://www.instagram.com/sheba.medical.center' },
  { id: 'tiktok', label: 'TikTok', handle: 'to confirm', href: '' },
];
