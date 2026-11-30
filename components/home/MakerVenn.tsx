'use client';

import Link from 'next/link';
import { useState, type ReactNode } from 'react';
import { projects, projectHref, type Project } from '@/components/projects';
import { projectCardCopy } from '@/components/home-data';
import { centres, pct, vennRegions, VIEW } from './venn-data';

const find = (key: string): Project => {
  const [collection, slug] = key.split(':');
  const p = projects.find((x) => x.collection === collection && x.slug === slug);
  if (!p) throw new Error(`Unknown work in Venn data: ${key}`);
  return p;
};
type Disc = 'art' | 'design' | 'engineering';
const ORDER: Disc[] = ['art', 'design', 'engineering'];
const LABEL: Record<Disc, string> = { art: 'Art', design: 'Design', engineering: 'Engineering' };
const REGION_DISC: Record<string, Disc[]> = {
  design: ['design'],
  engineering: ['engineering'],
  'design-engineering': ['design', 'engineering'],
  centre: ['art', 'design', 'engineering'],
};
const blurb = (p: Project) => (p.collection === 'project' ? projectCardCopy[p.slug]?.line : undefined) ?? p.subtitle;

/**
 * The Maker as a three-circle Venn diagram. On wide screens every work floats inside the region of the circles it
 * belongs to; on narrow screens the circles shrink to a key and the works are listed under their region.
 */
export default function MakerVenn({ head, foot }: { head: ReactNode; foot: ReactNode }) {
  const [sel, setSel] = useState<Disc[]>([]);
  const [hot, setHot] = useState<string | null>(null);
  const toggle = (d: Disc) => setSel((s) => (s.includes(d) ? s.filter((x) => x !== d) : ORDER.filter((x) => x === d || s.includes(x))));
  const match = (d: Disc[]) => sel.every((x) => d.includes(x));

  const works = vennRegions
    .flatMap((r) => r.items.map((it) => ({ it, d: REGION_DISC[r.id] ?? [], p: find(it.key) })))
    .sort((a, b) => (a.p.collection === b.p.collection ? Number(a.p.index) - Number(b.p.index) : a.p.collection === 'project' ? -1 : 1));
  const count = works.filter((w) => match(w.d)).length;
  const status =
    sel.length === 0
      ? `All ${works.length} works`
      : `${count} ${count === 1 ? 'work combines' : 'works combine'} ${sel.map((d) => LABEL[d]).join(' + ')}`;

  const circle = (c: { x: number; y: number }) => ({ cx: c.x, cy: c.y, r: 1 });
  return (
    <div className="mk">
      <div className="mk-head">{head}</div>
      <div className="mk-ctrl">
        <div className="mk-chips" role="group" aria-label="Filter by discipline">
          {ORDER.map((d) => (
            <button key={d} type="button" className="mk-chip" aria-pressed={sel.includes(d)} onClick={() => toggle(d)}>
              {LABEL[d]}
            </button>
          ))}
          <button type="button" className="mk-chip mk-reset" onClick={() => setSel([])} disabled={sel.length === 0}>
            Show all
          </button>
        </div>
        <p className="mk-status" role="status" aria-live="polite">{status}</p>
      </div>
      <div className="mk-fig">
    <div className={`vn${sel.length ? ' has-sel' : ''}`}>
      <div className="vn-stage">
        <svg className="vn-svg" viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}`} role="img" aria-label="Three overlapping circles: art, design and engineering. Each piece of work sits in the circles it draws on.">
          <circle className={`vn-c${sel.includes('art') ? ' is-on' : ''}`} {...circle(centres.art)} />
          <circle className={`vn-c${sel.includes('design') ? ' is-on' : ''}`} {...circle(centres.design)} />
          <circle className={`vn-c${sel.includes('engineering') ? ' is-on' : ''}`} {...circle(centres.engineering)} />
        </svg>

        <p className="vn-label vn-label-art" style={pct(0, -1.6)}>
          <b>Art</b>
          <span>Visual exploration &amp; expression</span>
        </p>
        <p className="vn-label vn-label-design" style={pct(-0.8, 0.6)}>
          <b>Design</b>
          <span>People, context &amp; experience</span>
        </p>
        <p className="vn-label vn-label-engineering" style={pct(0.8, 0.6)}>
          <b>Engineering</b>
          <span>Technology, systems &amp; making</span>
        </p>
        <span className="vn-cap" style={pct(-0.68, -0.5)} aria-hidden="true">Art × Design</span>
        <span className="vn-cap" style={pct(0.68, -0.5)} aria-hidden="true">Art × Engineering</span>
        <span className="vn-cap vn-cap-all" style={pct(0, -0.66)} aria-hidden="true">Art × Design × Engineering</span>
        <span className="vn-cap vn-cap-de" style={pct(0, 1.06)} aria-hidden="true">Design × Engineering</span>
      </div>

      <ul className="vn-key" aria-hidden="true">
        <li><b>Art</b> Visual exploration &amp; expression</li>
        <li><b>Design</b> People, context &amp; experience</li>
        <li><b>Engineering</b> Technology, systems &amp; making</li>
      </ul>

      <div className="vn-regions">
        {vennRegions.map((region) => (
          <section key={region.id} className={`vn-region vn-region-${region.id}`} aria-label={region.name}>
            <h3 className="vn-region-name">{region.name}</h3>
            <ul className="vn-list">
              {region.items.map((it) => {
                const p = find(it.key);
                const cover = p.coverClass?.includes('fit-contain');
                const hit = match(REGION_DISC[region.id] ?? []);
                return (
                  <li
                    key={it.key}
                    className={`vn-item${hit ? '' : ' is-dim'}${hot === it.key ? ' is-hot' : ''}`}
                    style={{ ...pct(it.x, it.y), ['--w' as string]: it.w, ['--ar' as string]: it.ar, ['--rot' as string]: `${it.rot ?? 0}deg` }}
                  >
                    <Link href={projectHref(p)} className="vn-link" tabIndex={hit ? 0 : -1} aria-label={`${p.title}. ${blurb(p)}`}>
                      <span className={`vn-thumb${cover ? ' is-contain' : ''}`}>
                        {p.cover ? <img src={p.cover} alt="" loading="lazy" /> : null}
                      </span>
                      <span className="vn-title">{it.label}</span>
                      <span className="vn-pop" aria-hidden="true">
                        <b>{p.title}</b>
                        <span>{blurb(p)}</span>
                        <i>{p.collection === 'project' ? `Exhibit ${p.index}` : `Study ${p.index}`} ↗</i>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
      </div>

      <ul className="mk-list">
        {works.map(({ it, d, p }) => {
          const hit = match(d);
          return (
            <li key={it.key} className={hit ? 'is-hit' : 'is-dim'} onMouseEnter={() => setHot(it.key)} onMouseLeave={() => setHot(null)}>
              <Link href={projectHref(p)} tabIndex={hit ? 0 : -1} onFocus={() => setHot(it.key)} onBlur={() => setHot(null)}>
                <span className="mk-id">{p.collection === 'project' ? 'P' : 'R'}.{p.index}</span>
                <span className="mk-t">{p.title}</span>
                <span className="mk-d" aria-label={`Disciplines: ${d.map((x) => LABEL[x]).join(', ')}`}>
                  {ORDER.map((x) => (
                    <i key={x} className={d.includes(x) ? `on ${x}` : x} aria-hidden="true" />
                  ))}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="mk-foot">{foot}</div>
    </div>
  );
}
