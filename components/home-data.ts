/**
 * Presentation data for the home page's Research grid and Maker diagram.
 * Venues are the verified list already shown on the About page; nothing here is new content.
 */

/** Verified venue / status per research study, where one exists (keyed by slug). */
export const researchVenue: Record<string, string> = {
  'aesthetic-fingerprint': 'Accepted · IEEE AIxVR 2027, Canada',
  flavovr: 'Submitted · International Journal of Human–Computer Interaction',
  kaaya: 'Accepted · NeurIPS 2026 · Creative AI Track (Agency)',
  'the-calculator-fallacy': 'Submitted · 16th International Conference of the European Academy of Design (TRUST–DISTRUST)',
  'when-the-majority-is-wrong': '13th IEEE UPCON 2026',
  'when-a-hundred-machines-agree-to-disagree': 'Submitted · Information+ 2027, Politecnico di Milano',
};

/** Card copy for the Projects shelf on the home page (design type + one-line description). */
export const projectCardCopy: Record<string, { type: string; line: string }> = {
  'tactile-trails': { type: 'Inclusive Product Design', line: 'A toy that grows with your child' },
  setu: { type: 'Product & Systems Design', line: 'Cable-driven disaster relief rover' },
  'morse-code-logic-game': { type: 'Electronics & Interaction Design', line: 'A game of binary conversion' },
  'eco-shield': { type: 'Materials & Surface Design', line: 'Biomimetic UV coating for solar cells' },
  kaaya: { type: 'Wearable Interaction Design', line: 'Body movement to abstract art' },
};
