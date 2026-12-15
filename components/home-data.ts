/**
 * Presentation data for the home page's Research grid and Maker diagram.
 * Venues are the verified list already shown on the About page; nothing here is new content.
 */

export type Discipline = 'art' | 'design' | 'engineering';

/** Verified venue / status per research study, where one exists (keyed by slug). */
export const researchVenue: Record<string, string> = {
  'aesthetic-fingerprint': 'Accepted · IEEE AIxVR 2027, Canada',
  flavovr: 'Submitted · International Journal of Human–Computer Interaction',
  kaaya: 'Accepted · NeurIPS 2026 · Creative AI Track (Agency)',
  'the-calculator-fallacy': 'Submitted · 16th International Conference of the European Academy of Design (TRUST–DISTRUST)',
  'when-the-majority-is-wrong': '13th IEEE UPCON 2026',
  'when-a-hundred-machines-agree-to-disagree': 'Submitted · Information+ 2027, Politecnico di Milano',
  mosaic: 'Study in progress · SCALE Lab',
};

/**
 * Which disciplines each piece of work draws on, for the interactive Maker diagram.
 * An editorial reading of each project's own discipline label; to be confirmed by Deepthika.
 */
export const disciplineMap: Record<string, Discipline[]> = {
  'project:tactile-trails': ['design', 'art'],
  'project:setu': ['design', 'engineering'],
  'project:morse-code-logic-game': ['engineering', 'design'],
  'project:eco-shield': ['engineering', 'design'],
  'project:kaaya': ['art', 'design', 'engineering'],
  'research:atomic-user-model': ['engineering', 'design'],
  'research:aesthetic-fingerprint': ['design', 'engineering'],
  'research:flavovr': ['design', 'art'],
  'research:kaaya': ['art', 'engineering'],
  'research:vapours': ['art', 'design', 'engineering'],
  'research:the-calculator-fallacy': ['design'],
  'research:when-the-majority-is-wrong': ['engineering'],
  'research:when-a-hundred-machines-agree-to-disagree': ['design', 'engineering'],
};

/** Card copy for the Projects shelf on the home page (design type + one-line description). */
export const projectCardCopy: Record<string, { type: string; line: string }> = {
  'tactile-trails': { type: 'Inclusive Product Design', line: 'A toy that grows with your child' },
  setu: { type: 'Product & Systems Design', line: 'Cable-driven disaster relief rover' },
  'morse-code-logic-game': { type: 'Electronics & Interaction Design', line: 'A game of binary conversion' },
  'eco-shield': { type: 'Materials & Surface Design', line: 'Biomimetic UV coating for solar cells' },
  kaaya: { type: 'Wearable Interaction Design', line: 'Body movement to abstract art' },
};
