import { TEAMS, PHYSICIANS } from './curated.js';
import procedureMedia from './procedure-media.json';

export { TEAMS, PHYSICIANS };

// Six procedure areas with their locked tones (spec v6).
export const GROUPS = [
  { id: 'diagnostic', tone: 'turquoise', icon: 'vessel', teams: ['interventional'] },
  { id: 'coronary', tone: 'magenta', icon: 'stent', teams: ['interventional'] },
  { id: 'structural', tone: 'deepblue', icon: 'valve', teams: ['interventional'] },
  { id: 'support', tone: 'purple', icon: 'pump', teams: ['interventional', 'acute-pe'] },
  { id: 'pe', tone: 'turquoise', icon: 'lungs', teams: ['acute-pe', 'interventional'] },
  { id: 'ep', tone: 'magenta', icon: 'bolt', teams: ['ep', 'pediatric-ep'] },
];

// 46 procedures: Diagnostic 7, Coronary 7, Structural 13,
// Circulatory support 3, Pulmonary embolism 3, EP & devices 13.
// Descriptions are plain-language explanations of what each procedure is;
// department-specific claims (volumes, "performed at Sheba" badges, source
// links) are added only from sourced material — see the review page.
const P = (slug, group, name, icon, description, indication) =>
  ({ slug, group, name, icon, description, indication });

export const PROCEDURES = [
  // Diagnostic (7)
  P('coronary-angiography', 'diagnostic', 'Coronary angiography', 'vessel',
    'A thin catheter is guided to the heart and contrast dye is injected so the coronary arteries can be seen on X-ray, showing exactly where narrowings or blockages are.',
    'Chest pain, suspected coronary artery disease, or planning of further treatment.'),
  P('right-heart-catheterization', 'diagnostic', 'Right heart catheterization', 'gauge',
    'A catheter measures pressures and oxygen levels inside the right side of the heart and the pulmonary arteries.',
    'Pulmonary hypertension, heart failure assessment and transplant or valve-procedure planning.'),
  P('ffr', 'diagnostic', 'FFR — fractional flow reserve', 'gauge',
    'A pressure-sensing wire measures how much a coronary narrowing actually limits blood flow, so treatment is given only where it helps.',
    'Intermediate coronary narrowings where the need for a stent is unclear.'),
  P('ivus', 'diagnostic', 'IVUS — intravascular ultrasound', 'waves',
    'A tiny ultrasound probe inside the artery shows the vessel wall and plaque from within and guides precise stent placement.',
    'Complex coronary disease, left-main disease and stent optimization.'),
  P('oct', 'diagnostic', 'OCT — optical coherence tomography', 'eye',
    'Near-infrared light creates a very high-resolution image of the inside of the artery, revealing plaque detail and stent coverage.',
    'Unclear lesions, stent failure and detailed plaque assessment.'),
  P('coronary-function-testing', 'diagnostic', 'Coronary function testing', 'pulse',
    'Physiological tests of the small coronary vessels and of vessel spasm, for patients whose arteries look open but who still have angina.',
    'Angina with non-obstructive coronary arteries (ANOCA / INOCA).'),
  P('left-ventriculography', 'diagnostic', 'Left ventriculography & hemodynamics', 'heart',
    'Contrast imaging and pressure measurements of the left ventricle show how strongly the heart pumps and how its valves behave.',
    'Assessment of pumping function and valve disease before treatment decisions.'),

  // Coronary intervention (7)
  P('pci-stent', 'coronary', 'PCI — coronary angioplasty & stenting', 'stent',
    'A balloon opens a narrowed coronary artery and a small metal mesh tube (stent) keeps it open, restoring blood flow to the heart muscle.',
    'Acute coronary syndromes and stable angina from a significant narrowing.'),
  P('complex-pci-cto', 'coronary', 'Complex PCI & chronic total occlusion (CTO)', 'vessel',
    'Advanced techniques to open heavily calcified, branching or completely blocked arteries that have been closed for months.',
    'Long-standing complete blockages and complex multi-vessel disease.'),
  P('atherectomy', 'coronary', 'Rotational / orbital atherectomy', 'drill',
    'A tiny rotating burr or crown gently sands away hard calcium inside the artery so a balloon and stent can expand fully.',
    'Severely calcified coronary narrowings.'),
  P('lithotripsy', 'coronary', 'Intravascular lithotripsy', 'shock',
    'A balloon delivers gentle acoustic shock waves that crack calcium in the artery wall, allowing the vessel to open.',
    'Calcified coronary disease that resists balloon expansion.'),
  P('drug-coated-balloon', 'coronary', 'Drug-coated balloon', 'balloon',
    'A balloon coated with medication treats the narrowing and delivers the drug to the artery wall without leaving a permanent implant.',
    'In-stent restenosis and selected small-vessel disease.'),
  P('left-main-bifurcation-pci', 'coronary', 'Left-main & bifurcation PCI', 'branch',
    'Stenting of the left main artery or of a point where an artery splits in two, using dedicated two-stent or provisional techniques.',
    'Left-main disease and complex bifurcation narrowings.'),
  P('coronary-thrombectomy', 'coronary', 'Coronary thrombectomy', 'clot',
    'A catheter aspirates or removes blood clot from a blocked coronary artery during a heart attack.',
    'Large clot burden during acute myocardial infarction.'),

  // Structural heart (13)
  P('tavi', 'structural', 'TAVI — transcatheter aortic valve implantation', 'valve',
    'A new aortic valve is delivered through a catheter, usually from the leg, and expanded inside the diseased valve — without open-heart surgery.',
    'Severe aortic stenosis, especially at elevated surgical risk.'),
  P('teer-mitral', 'structural', 'TEER — mitral valve clip repair', 'clip',
    'A small clip is placed on the mitral valve leaflets through a catheter, reducing leakage by bringing the leaflets together.',
    'Significant mitral regurgitation in patients unsuitable for surgery.'),
  P('teer-tricuspid', 'structural', 'TEER — tricuspid valve clip repair', 'clip',
    'The same clip technology applied to the tricuspid valve on the right side of the heart to reduce severe leakage.',
    'Severe tricuspid regurgitation with right-heart failure symptoms.'),
  P('laao', 'structural', 'LAAO — left atrial appendage occlusion', 'plug',
    'A small occluder device seals the left atrial appendage, the pouch where most stroke-causing clots form in atrial fibrillation.',
    'Atrial fibrillation when long-term blood thinners cannot be taken.'),
  P('pfo-closure', 'structural', 'PFO closure', 'plug',
    'A double-disc device closes a patent foramen ovale, a small opening between the upper chambers of the heart.',
    'Selected patients after a cryptogenic stroke with a PFO.'),
  P('asd-closure', 'structural', 'ASD closure', 'plug',
    'A catheter-delivered occluder closes an atrial septal defect, a hole between the two upper chambers.',
    'ASD with significant left-to-right shunt and right-heart enlargement.'),
  P('paravalvular-leak-closure', 'structural', 'Paravalvular leak closure', 'plug',
    'Small plugs seal leaks that develop around a previously implanted surgical or transcatheter valve.',
    'Symptomatic paravalvular leak causing heart failure or hemolysis.'),
  P('basilica', 'structural', 'BASILICA', 'blade',
    'A catheter technique that splits a valve leaflet with an electrified wire so a new valve can be implanted without blocking the coronary arteries.',
    'Valve-in-valve TAVI at risk of coronary obstruction.'),
  P('sesame', 'structural', 'SESAME', 'blade',
    'A catheter technique that lacerates the septal muscle to widen the outflow tract before transcatheter mitral valve replacement.',
    'TMVR at risk of left-ventricular outflow tract obstruction.'),
  P('tmvr', 'structural', 'TMVR — transcatheter mitral valve replacement', 'valve',
    'A replacement mitral valve is implanted by catheter, including valve-in-valve and valve-in-ring procedures.',
    'Failed mitral bioprosthesis or ring, or selected native mitral disease.'),
  P('ttvr', 'structural', 'TTVR — transcatheter tricuspid valve replacement', 'valve',
    'A replacement tricuspid valve is delivered by catheter to treat severe leakage on the right side of the heart.',
    'Severe tricuspid regurgitation unsuitable for clip repair or surgery.'),
  P('tpvr', 'structural', 'TPVR — transcatheter pulmonary valve replacement', 'valve',
    'A new pulmonary valve is implanted by catheter, often in patients with congenital heart disease and a failing outflow conduit.',
    'Pulmonary valve or conduit failure, mainly in congenital heart disease.'),
  P('balloon-valvuloplasty', 'structural', 'Balloon valvuloplasty', 'balloon',
    'A balloon is inflated across a narrowed mitral or aortic valve to stretch it open and relieve the obstruction.',
    'Rheumatic mitral stenosis and selected aortic stenosis.'),

  // Mechanical circulatory support (3)
  P('iabp', 'support', 'IABP — intra-aortic balloon pump', 'balloon',
    'A balloon in the aorta inflates and deflates in rhythm with the heartbeat, supporting blood pressure and coronary flow.',
    'Cardiogenic shock and high-risk coronary intervention.'),
  P('impella', 'support', 'Microaxial flow pump (Impella)', 'pump',
    'A miniature pump placed across the aortic valve draws blood from the left ventricle and pushes it into the aorta, unloading the heart.',
    'Cardiogenic shock and protected high-risk PCI.'),
  P('va-ecmo', 'support', 'VA-ECMO', 'circuit',
    'Blood is oxygenated and pumped by an external circuit, temporarily taking over the work of both heart and lungs.',
    'Refractory cardiogenic shock and cardiac arrest in selected patients.'),

  // Pulmonary embolism (3)
  P('ekos-thrombolysis', 'pe', 'Catheter-directed thrombolysis (EKOS)', 'clot',
    'A catheter delivers clot-dissolving medication directly into the pulmonary arteries, with ultrasound assistance (EKOS) to help it penetrate the clot.',
    'Intermediate-high or high-risk pulmonary embolism.'),
  P('pe-thrombectomy', 'pe', 'Mechanical thrombectomy for PE', 'lungs',
    'Large-bore catheters physically extract clot from the pulmonary arteries, rapidly relieving strain on the right heart.',
    'Pulmonary embolism when thrombolysis is unsuitable or insufficient.'),
  P('pert', 'pe', 'PERT — pulmonary embolism response team', 'team',
    'A multidisciplinary team that rapidly assesses every significant pulmonary embolism and coordinates catheter, surgical or medical treatment.',
    'Acute pulmonary embolism requiring urgent, coordinated decision-making.'),

  // Electrophysiology & devices (13)
  P('af-ablation-rf', 'ep', 'Atrial fibrillation ablation (radiofrequency)', 'flame',
    'Catheters map the heart’s electrical activity and use radiofrequency energy to isolate the triggers of atrial fibrillation, usually around the pulmonary veins.',
    'Symptomatic atrial fibrillation despite medication.'),
  P('cryoablation', 'ep', 'Cryoablation', 'snow',
    'A freezing balloon isolates the pulmonary veins in a single application to treat atrial fibrillation.',
    'Paroxysmal atrial fibrillation.'),
  P('pfa', 'ep', 'PFA — pulsed-field ablation', 'bolt',
    'Short electrical pulses selectively destroy heart-muscle cells causing arrhythmia while sparing nearby structures such as the esophagus and nerves.',
    'Atrial fibrillation, including persistent forms.'),
  P('svt-ablation', 'ep', 'SVT ablation', 'pulse',
    'Precise ablation of the small electrical circuit or extra pathway causing supraventricular tachycardia, often curative in one procedure.',
    'AVNRT, AVRT / WPW and focal atrial tachycardia.'),
  P('vt-ablation', 'ep', 'Ventricular tachycardia ablation', 'flame',
    'Detailed mapping and ablation of scar-related circuits causing dangerous ventricular rhythms, including epicardial approaches when needed.',
    'Recurrent VT or ICD shocks despite medication.'),
  P('pacemaker', 'ep', 'Pacemaker implantation', 'device',
    'A small pulse generator with leads to the heart keeps the heart rate from falling too low.',
    'Symptomatic bradycardia and heart block.'),
  P('leadless-pacemaker', 'ep', 'Leadless pacemaker', 'capsule',
    'A self-contained capsule pacemaker (such as Micra) is implanted directly inside the heart through a leg vein — no pocket, no leads.',
    'Bradycardia when a conventional system is unsuitable or high-risk.'),
  P('icd', 'ep', 'ICD — implantable cardioverter-defibrillator', 'heart-bolt',
    'A device that continuously monitors the rhythm and can deliver a shock to stop life-threatening ventricular arrhythmias.',
    'Survivors of cardiac arrest and patients at high risk of sudden death.'),
  P('crt', 'ep', 'CRT — cardiac resynchronization therapy', 'leads',
    'Pacing of both ventricles in coordination so the heart contracts efficiently again in selected heart-failure patients.',
    'Heart failure with reduced ejection fraction and wide QRS.'),
  P('conduction-system-pacing', 'ep', 'Conduction-system pacing', 'leads',
    'Pacing the heart’s own conduction system (His bundle or left bundle branch area) for a more physiological heartbeat.',
    'Bradycardia and selected heart-failure patients needing pacing.'),
  P('lead-extraction', 'ep', 'Lead extraction', 'hook',
    'Specialized sheaths free and remove infected or failed pacemaker / ICD leads from the veins and heart.',
    'Device infection, lead failure or venous obstruction.'),
  P('loop-recorder', 'ep', 'Implantable loop recorder', 'chip',
    'A tiny monitor placed under the skin records the heart rhythm for years to capture rare, unexplained episodes.',
    'Unexplained fainting or suspected hidden atrial fibrillation.'),
  P('radioablation', 'ep', 'Stereotactic radioablation', 'radiation',
    'Focused radiation, delivered without catheters, treats ventricular tachycardia that cannot be reached or controlled by other means.',
    'Refractory ventricular tachycardia in selected patients.'),
];

export const groupById = (id) => GROUPS.find((g) => g.id === id);
export const proceduresInGroup = (id) => PROCEDURES.filter((p) => p.group === id);
export const physicianBySlug = (slug) => PHYSICIANS.find((p) => p.slug === slug);
export const physiciansInTeam = (teamId) => PHYSICIANS.filter((p) => p.team === teamId);

// One icon per procedure, chosen by what the procedure does.
export function procIcon(procedure) {
  return procedure.icon;
}

// Team-level association only: the specification does not assign individual
// procedures to individual physicians, so chips show the responsible team(s)
// and are labelled as such. Individual assignments are added only from
// sourced profiles (see review page).
export function teamsForProcedure(procedure) {
  return groupById(procedure.group)?.teams || [];
}

export function physiciansFor(procedure) {
  const teamIds = teamsForProcedure(procedure);
  return PHYSICIANS.filter((p) => teamIds.includes(p.team));
}

// Info / video slots per procedure, filled from procedure-media.json
// with no code changes: { info: {en, ru, he, ar}, video: {src, poster} }.
export function mediaFor(slug) {
  return procedureMedia[slug] || { info: {}, video: {} };
}

export const initials = (name) =>
  name.replace(/^(Prof\.|Dr\.)\s+/, '').split(/[\s-]+/).filter(Boolean)
    .slice(0, 2).map((w) => w[0]).join('').toUpperCase();
