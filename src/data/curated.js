// Curated roster: 5 teams, 22 physicians.
// Main titles follow the department specification (draft v6l). Where the
// specification gives no title, title is null and the site marks it
// "provided by the department / to confirm" — titles are never invented.

export const TEAMS = [
  { id: 'interventional', tone: 'turquoise' },
  { id: 'ep', tone: 'magenta' },
  { id: 'pediatric-cath', tone: 'deepblue' },
  { id: 'pediatric-ep', tone: 'purple' },
  { id: 'acute-pe', tone: 'deepblue' },
];

export const PHYSICIANS = [
  // Interventional & Structural Cardiology
  { slug: 'issi-barbash', name: 'Prof. Israel M. (Issi) Barbash', team: 'interventional', title: 'Head of the Invasive Cardiology Unit' },
  { slug: 'paul-fefer', name: 'Prof. Paul Fefer', team: 'interventional', title: 'Director of the Catheterization Service' },
  { slug: 'victor-guetta', name: 'Prof. Victor Guetta', team: 'interventional', title: 'Senior Physician, former Unit Director' },
  { slug: 'elad-maor', name: 'Prof. Elad Maor', team: 'interventional', title: 'Director of the Heart Failure Institute' },
  { slug: 'ehud-regev', name: 'Dr. Ehud Regev', team: 'interventional', title: null },
  { slug: 'yonatan-grossman', name: 'Dr. Yonatan Grossman', team: 'interventional', title: null },
  { slug: 'dan-elian', name: 'Dr. Dan Elian', team: 'interventional', title: 'Senior interventionalist, Director of the Heart Institute outpatient clinics' },
  { slug: 'amir-sharon', name: 'Dr. Amir Sharon', team: 'interventional', title: null },

  // Electrophysiology (Davidai Arrhythmia Center)
  { slug: 'eyal-nof', name: 'Prof. Eyal Nof', team: 'ep', title: 'Director of the Davidai Arrhythmia Center' },
  { slug: 'roy-beinart', name: 'Prof. Roy Beinart', team: 'ep', title: 'Director of the Department of Cardiology' },
  { slug: 'avi-sabbag', name: 'Prof. Avi Sabbag', team: 'ep', title: 'Head of the Cardiac Implantable Device (Pacemaker) Service' },
  { slug: 'moshe-katz', name: 'Dr. Moshe Katz', team: 'ep', title: null },
  { slug: 'igor-ariel-lipchenko', name: 'Dr. Igor-Ariel Lipchenko', team: 'ep', title: null, profilePending: true },
  { slug: 'anat-berkovitch', name: 'Dr. Anat Berkovitch', team: 'ep', title: 'Deputy Director, Department of Cardiology' },
  { slug: 'osnat-gurevitz', name: 'Dr. Osnat Gurevitz', team: 'ep', title: null },
  { slug: 'eyal-reuven-heller', name: 'Dr. Eyal-Reuven Heller', team: 'ep', title: null },
  { slug: 'eias-massalha', name: 'Dr. Eias Massalha', team: 'ep', title: null },

  // Pediatric Catheterization
  { slug: 'sharon-borik-chiger', name: 'Dr. Sharon Borik-Chiger', team: 'pediatric-cath', title: 'Director of Pediatric Interventional Cardiology' },
  { slug: 'gur-mainzer', name: 'Dr. Gur Mainzer', team: 'pediatric-cath', title: null },

  // Pediatric Electrophysiology & Pacing
  { slug: 'yoav-bolkier', name: 'Dr. Yoav Bolkier', team: 'pediatric-ep', title: null },
  { slug: 'shai-tejman-yarden', name: 'Dr. Shai Tejman-Yarden', team: 'pediatric-ep', title: 'Director of the Biomedical Engineering Hub, ARC' },

  // Acute Cardiac Care & Pulmonary Embolism
  { slug: 'shlomi-matetzky', name: 'Prof. Shlomi Matetzky', team: 'acute-pe', title: 'Director of the Intensive Cardiac Care Unit, Deputy Director of the Cardiology Division; leads the PE program' },
];
