/**
 * The Maker: where each piece of work sits in the Art / Design / Engineering Venn diagram.
 *
 * Placement is decided by the classification below (not by layout):
 *   Design only .............. Tactile Trails
 *   Engineering only ......... Morse Code, Calculator Fallacy, When the Majority Is Wrong
 *   Design × Engineering ..... SETU, Eco-Shield, Atomic User Model, Aesthetic Fingerprint, FLAVOVR, VAPOURS,
 *                              When 100 Machines Disagree
 *   Art × Design × Engineering  KAAYA (the project; the KAAYA research paper is not part of this map)
 *   Art only ................. nothing is classified here, so the region is left open
 *
 * Coordinates are in "r" units: r = circle radius, origin = centroid of the three circle centres, y points down.
 */

export type VennItem = {
  /** `collection:slug` in components/projects.ts */
  key: string;
  /** Short label shown under the thumbnail (the full title appears on hover). */
  label: string;
  x: number;
  y: number;
  /** Thumbnail width in r units. */
  w: number;
  /** Thumbnail aspect ratio, CSS `w / h`. */
  ar: string;
  rot?: number;
};

export type VennRegion = { id: 'design' | 'engineering' | 'design-engineering' | 'centre'; name: string; items: VennItem[] };

export const vennRegions: VennRegion[] = [
  {
    id: 'design',
    name: 'Design',
    items: [{ key: 'project:tactile-trails', label: 'Tactile Trails', x: -1.06, y: -0.12, w: 0.3, ar: '4 / 5', rot: -2 }],
  },
  {
    id: 'engineering',
    name: 'Engineering',
    items: [
      { key: 'project:morse-code-logic-game', label: 'Morse Code', x: 1.12, y: -0.36, w: 0.19, ar: '4 / 5', rot: 2 },
      { key: 'research:the-calculator-fallacy', label: 'Calculator Fallacy', x: 1.14, y: 0.05, w: 0.21, ar: '1 / 1', rot: -1.5 },
      { key: 'research:when-the-majority-is-wrong', label: 'When the Majority Is Wrong', x: 1.0, y: 0.45, w: 0.22, ar: '4 / 3', rot: 1.5 },
    ],
  },
  {
    id: 'design-engineering',
    name: 'Design × Engineering',
    items: [
      { key: 'project:setu', label: 'SETU', x: -0.375, y: 0.3, w: 0.19, ar: '4 / 3', rot: -1.5 },
      { key: 'project:eco-shield', label: 'Eco-Shield', x: -0.125, y: 0.3, w: 0.19, ar: '4 / 3', rot: 1 },
      { key: 'research:atomic-user-model', label: 'Atomic User Model', x: 0.125, y: 0.3, w: 0.19, ar: '4 / 3', rot: -1 },
      { key: 'research:aesthetic-fingerprint', label: 'Aesthetic Fingerprint', x: 0.375, y: 0.3, w: 0.19, ar: '4 / 3', rot: 1.5 },
      { key: 'research:flavovr', label: 'FLAVOVR', x: -0.22, y: 0.56, w: 0.19, ar: '4 / 3', rot: 1 },
      { key: 'research:vapours', label: 'VAPOURS', x: 0, y: 0.56, w: 0.19, ar: '4 / 3', rot: -1.5 },
      { key: 'research:when-a-hundred-machines-agree-to-disagree', label: 'When 100 Machines Disagree', x: 0.19, y: 0.56, w: 0.19, ar: '4 / 3', rot: 1 },
    ],
  },
  {
    id: 'centre',
    name: 'Art × Design × Engineering',
    items: [{ key: 'project:kaaya', label: 'KAAYA', x: 0, y: -0.4, w: 0.26, ar: '4 / 5' }],
  },
];

/**
 * Geometry (r = 1): three equal circles. Art sits above; its centre is SAD from each lower circle, and the two lower
 * circles (Design, Engineering) are SDE apart. The lower pair overlaps more than a regular Venn so the Design ×
 * Engineering region is roomy enough for seven works.
 */
export const SAD = 1.0;
export const SDE = 0.8;
export const centres = {
  art: { x: 0, y: -Math.sqrt(SAD * SAD - (SDE / 2) ** 2) },
  design: { x: -SDE / 2, y: 0 },
  engineering: { x: SDE / 2, y: 0 },
};
export const VIEW = { x: -1.42, y: -1.96, w: 2.84, h: 3.08 };
export const pct = (x: number, y: number) => ({
  left: `${(((x - VIEW.x) / VIEW.w) * 100).toFixed(3)}%`,
  top: `${(((y - VIEW.y) / VIEW.h) * 100).toFixed(3)}%`,
});
