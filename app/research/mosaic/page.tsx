import type { Metadata } from 'next';
import ProjectNav from '@/components/ProjectNav';
import { getProject } from '@/components/projects';
import { Reveal, Stagger, StaggerItem } from '@/components/Motion';

export const metadata: Metadata = {
  title: 'MOSAIC — The Space Between Memories | Deepthika S',
  description:
    'MOSAIC (Memories Of Space Assembled through Individual Contributions): an ongoing study asking whether SCALE Lab can be reconstructed solely from the spatial memories of its 32 former interns.',
};

const objectives = [
  'Understand how people remember the physical structure of a space after leaving it.',
  'Identify architectural features and objects that are consistently remembered.',
  'Examine differences in how individuals recall the positions, proportions and arrangements of objects.',
  'Investigate whether individual spatial memories can be combined to reconstruct a shared environment.',
  'Create a virtual 3D model of SCALE Lab using collective spatial recollections.',
  'Compare the memory-based reconstruction with the actual laboratory to examine similarities and differences.',
  'Explore whether the reconstructed model feels familiar to its contributors, even when it differs from the original environment.',
];

const steps = [
  {
    num: 'i',
    label: 'Individual wall reconstruction',
    body: 'Each participant receives four blank digital canvases (north, south, east and west walls) and draws whatever they remember: windows, doors, shelves, posters, clocks, furniture, workstations and models. No photographs or references; confidence is noted for each element.',
  },
  {
    num: 'ii',
    label: 'Overlaying the drawings',
    body: 'All 32 drawings of each wall are digitally aligned and placed on top of one another, each with its own colour or identifier, revealing where people remember the same features in roughly the same places.',
  },
  {
    num: 'iii',
    label: 'Finding common features',
    body: 'Overlays are analysed for recall frequency and positional agreement. If 24 of 32 participants remember a shelf, its recall frequency is 75%. Rarely remembered details are documented, not discarded.',
  },
  {
    num: 'iv',
    label: 'Building the 3D model',
    body: 'The most consistently remembered features and arrangements become a virtual 3D model of SCALE Lab. Where information is incomplete or uncertain, it is marked as such rather than invented.',
  },
  {
    num: 'v',
    label: 'Comparing with the real lab',
    body: 'The reconstruction is compared with the actual SCALE Lab: wall features, object placement, proportions, openings and overall layout, with positional error and spatial overlap where measurements allow.',
  },
  {
    num: 'vi',
    label: 'Participant feedback',
    body: 'The model is shown back to the 32 participants. Does it resemble the lab they remember? Is anything missing or out of place? Does it feel familiar, even where it differs from the real room?',
  },
];

const agreement = [
  {
    tier: 'Strong agreement',
    color: 'var(--accent)',
    title: 'Same feature, same place',
    body: 'For example, if 30 of 32 participants remember a window in approximately the same position.',
  },
  {
    tier: 'Partial agreement',
    color: '#9a9a96',
    title: 'Same feature, different places',
    body: 'If 18 participants remember a bookshelf but place it differently: agreement on the object, variation in its position.',
  },
  {
    tier: 'Individual recollection',
    color: '#d6d4cc',
    title: 'A detail few remember',
    body: 'If only 3 participants remember a particular poster, it is a less frequently recalled detail, kept in the archive rather than lost.',
  },
];

const comparison = [
  ['Wall features', 'Whether architectural elements were remembered correctly'],
  ['Object placement', 'Whether shelves, tables and displays were positioned accurately'],
  ['Proportions', 'How closely remembered dimensions match the actual space'],
  ['Openings', 'Whether doors and windows were remembered correctly'],
  ['Spatial arrangement', 'Whether the overall layout resembles the original laboratory'],
];

const analysis = [
  { title: 'A. Recall frequency', body: 'How often each architectural feature and object appears across the 32 sets of drawings.' },
  { title: 'B. Spatial agreement', body: 'Whether participants remember the same objects in approximately the same positions, orientations and proportions.' },
  { title: 'C. Individual recollections', body: 'Features appearing in only a few drawings, documented separately to understand individual variation in spatial memory.' },
  { title: 'D. Confidence of recall', body: 'Whether participants’ confidence ratings correspond to how accurately they actually remembered.' },
  { title: 'E. Physical accuracy', body: 'Feature matching, positional differences and spatial overlap between the reconstruction and the real SCALE Lab.' },
  { title: 'F. Individual experience', body: 'Whether the length of each internship, and the time since leaving, relate to differences in recall.' },
];

const questions = [
  'Can individual memories collectively create a representation that did not previously exist?',
  'Does combining memories produce a version of the space that is different from the original?',
  'Who becomes the author of a space reconstructed through collective recollection?',
  'Can a memory-based reconstruction feel more familiar to its contributors than an objectively accurate representation?',
];

const outcomes = [
  {
    num: '1',
    label: 'Individual spatial memory archive',
    body: '32 sets of wall drawings, preserving how each former intern remembers the physical structure of SCALE Lab.',
  },
  {
    num: '2',
    label: 'Collective spatial reconstruction',
    body: 'Digitally overlaid wall drawings identifying the features, objects and arrangements most consistently remembered.',
  },
  {
    num: '3',
    label: 'Memory-based virtual 3D model',
    body: 'A digital reconstruction of SCALE Lab built from collective memory, compared with the actual physical environment.',
  },
];

const limitations = [
  { title: 'Time spent at SCALE Lab', body: 'Familiarity will differ with how long each participant worked there.' },
  { title: 'Time since leaving', body: 'Those who left more recently may remember certain details more clearly.' },
  { title: 'Drawing ability', body: 'Translating memory into drawing is hard; simple sketches and annotations are encouraged.' },
  { title: 'Alignment of drawings', body: 'Sketches will differ in scale and orientation, so a consistent reference system is needed to compare them.' },
  { title: 'Incomplete information', body: 'Details and dimensions that are not remembered are marked as uncertain.' },
  { title: 'Participant variation', body: 'Findings reflect this particular group of former interns and are not generalised to all occupants of similar spaces.' },
];

export default function MosaicPage() {
  const p = getProject('mosaic', 'research');

  return (
    <article>
      {/* ---------- Hero ---------- */}
      <section className="paper-hero grain">
        <div className="glow" aria-hidden="true" />
        <span className="ghost" aria-hidden="true">
          {p.index}
        </span>
        <div className="hero-grid">
          <Reveal as="figure" className="card" delay={0.15}>
            <img
              src="/images/covers/card-mosaic.jpg"
              alt="Illustration: many hand-drawn versions of the same wall overlaid, with a window, a door, a shelf and a desk; one version is traced in orange"
            />
            <figcaption>
              Illustration of the method, not participant data: many remembered versions of one
              wall, overlaid. One recollection is traced in orange.
            </figcaption>
          </Reveal>
          <div className="copy">
            <Reveal delay={0.3}>
              <p className="kicker">Research · Spatial Memory</p>
              <p className="mosaic-status">
                <span className="status-ongoing">Ongoing</span>
                <span>Study in progress at SCALE Lab</span>
              </p>
              <h1>
                MOSAIC.
                <span className="small">Memories Of Space Assembled through Individual Contributions</span>
              </h1>
              <p className="sub">The Space Between Memories</p>
            </Reveal>
            <Reveal delay={0.45}>
              <p className="desc">
                Can we recreate a place solely through the memories of the people who once inhabited
                it? Thirty-two interns have worked at SCALE Lab over the years. Each carries a
                slightly different mental picture of the same room. MOSAIC asks what happens when
                those <strong>32 remembered versions</strong> are drawn, overlaid and rebuilt as one.
              </p>
            </Reveal>
            <Reveal delay={0.6}>
              <div className="tags">
                <span>Spatial Memory</span>
                <span>Collective Recall</span>
                <span>Participatory Research</span>
                <span>3D Reconstruction</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- The idea ---------- */}
      <section className="paper-narrative">
        <div className="wrap">
          <Reveal>
            <h2 className="section-title">The Idea</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="intro">
              Every person experiences and remembers a physical space differently. One intern might
              remember the exact position of a workstation; another, the arrangement of bookshelves,
              posters or models; someone else, the windows, doors or furniture. All 32 occupied the
              same laboratory, yet each holds a <strong>slightly different representation</strong> of it.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="intro">
              Instead of photographs, drawings or floor plans, participants will independently draw
              the four walls of the lab from memory. The drawings will be aligned and overlaid to
              find what is most consistently recalled, built into a virtual 3D model, and compared
              with the real room. Remembering a space is not an exact reproduction: people forget,
              misplace and fill in gaps. MOSAIC treats that as material, not noise.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ---------- Research question ---------- */}
      <section className="dark-section quote-band grain">
        <div className="glow" aria-hidden="true" />
        <div className="wrap">
          <Reveal as="p">
            Can we recreate a place solely through the{' '}
            <span className="accent">memories</span> of the people who once inhabited it?
          </Reveal>
        </div>
      </section>

      {/* ---------- Objectives ---------- */}
      <section className="commitments grain">
        <div className="wrap">
          <Reveal>
            <h2>Research Objectives</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="lead">
              From how one person remembers a room to whether a group can rebuild it:{' '}
              <span className="accent">recall, agreement, reconstruction and familiarity.</span>
            </p>
          </Reveal>
          <Stagger className="commit-grid mosaic-objectives">
            {objectives.map((o, i) => (
              <StaggerItem key={o}>
                <div className="n">{String(i + 1).padStart(2, '0')}</div>
                <p>{o}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ---------- Method ---------- */}
      <section className="pipeline">
        <div className="wrap">
          <Reveal>
            <h2 className="section-title">Method</h2>
            <p className="intro">
              <strong>Participants:</strong> 32 former SCALE Lab interns, each reconstructing the lab
              independently and without photographs, floor plans or architectural references. The
              length of each internship and the time since leaving will also be recorded. Drawing
              ability does not matter; the aim is to capture each person’s mental picture of the space.
            </p>
          </Reveal>
          <Stagger className="stage-grid mosaic-steps">
            {steps.map((s) => (
              <StaggerItem key={s.label} className="stage-item">
                <div className="num">{s.num}</div>
                <div className="label">{s.label}</div>
                <p>{s.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ---------- Reading the overlay ---------- */}
      <section className="shells">
        <div className="wrap">
          <Reveal>
            <h2 className="section-title">Reading the Overlay</h2>
            <p className="intro">
              Stacking all 32 drawings of a wall shows how strongly people agree. The figures below
              are worked examples of how a feature would be read, not results. The original drawings
              are always kept, so no individual recollection is lost in the combination.
            </p>
          </Reveal>
          <Stagger className="shell-grid mosaic-agreement">
            {agreement.map((a) => (
              <StaggerItem key={a.tier} className="shell-col" style={{ borderTopColor: a.color }}>
                <div className="tier">{a.tier}</div>
                <h4>{a.title}</h4>
                <p>{a.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ---------- Comparison with the real lab ---------- */}
      <section className="paper-narrative">
        <div className="wrap">
          <Reveal>
            <h2 className="section-title">Remembered vs. Real</h2>
            <p className="intro">
              Once the memory-based model is complete, it will be set against the actual SCALE Lab.
            </p>
          </Reveal>
          <Reveal className="table-wrap" y={0}>
            <table className="data-table text-cols mosaic-table">
              <caption>What the comparison will examine.</caption>
              <thead>
                <tr>
                  <th>Parameter</th>
                  <th>What we investigate</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((r) => (
                  <tr key={r[0]}>
                    <td>{r[0]}</td>
                    <td>{r[1]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      {/* ---------- Analysis ---------- */}
      <section className="open">
        <div className="wrap">
          <Reveal>
            <h2 className="section-title">Analysis</h2>
            <p className="intro">
              Drawings, spatial annotations and feedback will be analysed visually, quantitatively
              and qualitatively.
            </p>
          </Reveal>
          <Stagger className="open-grid">
            {analysis.map((a) => (
              <StaggerItem key={a.title} className="iter-panel grain">
                <h4>{a.title}</h4>
                <p>{a.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ---------- The creative dimension ---------- */}
      <section className="dark-section statement-band grain">
        <div className="glow" aria-hidden="true" />
        <div className="wrap">
          <Reveal as="h2">
            Memory as Collective Creation<span className="accent">.</span>
          </Reveal>
          <Reveal as="p" delay={0.15}>
            Remembering a space is itself a reconstruction: people keep some elements, leave out
            others and fill the gaps with their own experience. Brought together, 32 interpretations
            produce a <span className="accent">representation no single participant could have
            made</span>, shaped by what was retained, what was forgotten and how the recollections
            were combined.
          </Reveal>
          <Reveal delay={0.25}>
            <ul className="mosaic-questions">
              {questions.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ---------- Expected outcomes ---------- */}
      <section className="pipeline">
        <div className="wrap">
          <Reveal>
            <h2 className="section-title">Expected Outcomes</h2>
          </Reveal>
          <Stagger className="stage-grid mosaic-outcomes">
            {outcomes.map((o) => (
              <StaggerItem key={o.label} className="stage-item">
                <div className="num">{o.num}</div>
                <div className="label">{o.label}</div>
                <p>{o.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ---------- Limitations ---------- */}
      <section className="open">
        <div className="wrap">
          <Reveal>
            <h2 className="section-title">Limitations &amp; Considerations</h2>
          </Reveal>
          <Stagger className="open-grid">
            {limitations.map((l) => (
              <StaggerItem key={l.title} className="iter-panel grain">
                <h4>{l.title}</h4>
                <p>{l.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal>
            <p className="intro mosaic-consent">
              Participants will be told the purpose of the research, and their consent obtained,
              before their drawings are collected or shown.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ---------- Closing ---------- */}
      <section className="dark-section closing grain" style={{ background: 'var(--dark-3)' }}>
        <div className="glow" aria-hidden="true" />
        <div className="wrap">
          <Reveal as="p">
            A place may have one physical form,
            <br />
            but it can have <span className="accent">32 different remembered forms.</span>
          </Reveal>
        </div>
      </section>
      <ProjectNav slug="mosaic" />
    </article>
  );
}
