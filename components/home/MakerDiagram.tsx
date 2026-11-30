'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { projects, projectHref } from '@/components/projects';
import { disciplineMap, type Discipline } from '@/components/home-data';

const LABEL: Record<Discipline, string> = { art: 'Art', design: 'Design', engineering: 'Engineering' };
const ORDER: Discipline[] = ['art', 'design', 'engineering'];

/**
 * The Maker: three overlapping forms (circle = art, square = design, triangle = engineering). Choosing one or more
 * highlights the work that combines exactly those disciplines (and more); the centre shows everything and the idea
 * that holds it together. Works with mouse, touch and keyboard (the forms and the chips are buttons).
 */
export default function MakerDiagram() {
  const [sel, setSel] = useState<Discipline[]>([]);
  const toggle = (d: Discipline) => setSel((s) => (s.includes(d) ? s.filter((x) => x !== d) : ORDER.filter((x) => x === d || s.includes(x))));
  const all = () => setSel([]);

  const works = useMemo(
    () =>
      projects
        .map((p) => ({ p, d: disciplineMap[`${p.collection}:${p.slug}`] ?? [] }))
        .filter((w) => w.d.length > 0),
    [],
  );
  const match = (d: Discipline[]) => sel.every((s) => d.includes(s));
  const count = works.filter((w) => match(w.d)).length;
  const on = (d: Discipline) => sel.includes(d);
  const status =
    sel.length === 0
      ? `All ${works.length} works`
      : `${count} ${count === 1 ? 'work combines' : 'works combine'} ${sel.map((d) => LABEL[d]).join(' + ')}`;

  return (
    <div className={`mkr${sel.length ? ' has-sel' : ''}`}>
      <div className="mkr-figure">
        <svg viewBox="0 0 400 390" className="mkr-svg" role="img" aria-label="Three overlapping forms: art, design and engineering, with me at the centre">
          <g className={`mkr-shape mkr-art${on('art') ? ' is-on' : ''}`} onClick={() => toggle('art')}>
            <circle cx="200" cy="128" r="104" />
          </g>
          <g className={`mkr-shape mkr-design${on('design') ? ' is-on' : ''}`} onClick={() => toggle('design')}>
            <rect x="52" y="160" width="190" height="190" />
          </g>
          <g className={`mkr-shape mkr-eng${on('engineering') ? ' is-on' : ''}`} onClick={() => toggle('engineering')}>
            <polygon points="240,140 352,350 128,350" />
          </g>
          <text x="200" y="64" className="mkr-label">ART</text>
          <text x="66" y="340" className="mkr-label" textAnchor="start">DESIGN</text>
          <text x="300" y="372" className="mkr-label">ENGINEERING</text>
        </svg>
        <button type="button" className={`mkr-me${sel.length === 0 ? ' is-on' : ''}`} onClick={all} aria-label="Me: show all work">
          ME
        </button>
      </div>

      <div className="mkr-side">
        <div className="mkr-chips" role="group" aria-label="Filter by discipline">
          {ORDER.map((d) => (
            <button key={d} type="button" className="mkr-chip" aria-pressed={on(d)} onClick={() => toggle(d)}>
              {LABEL[d]}
            </button>
          ))}
          <button type="button" className="mkr-chip mkr-reset" onClick={all} disabled={sel.length === 0}>
            Show all
          </button>
        </div>
        <p className="mkr-status" role="status" aria-live="polite">
          {status}
        </p>
        {sel.length === 0 && (
          <p className="mkr-idea">
            My work often begins with a human observation, takes shape through design, and finds its way into the world
            through technology.
          </p>
        )}
        <ul className="mkr-list">
          {works.map(({ p, d }) => {
            const hit = match(d);
            return (
              <li key={`${p.collection}-${p.slug}`} className={hit ? 'is-hit' : 'is-dim'}>
                <Link href={projectHref(p)} tabIndex={hit ? 0 : -1} aria-hidden={!hit || undefined}>
                  <span className="mkr-id">{p.collection === 'project' ? 'P' : 'R'}.{p.index}</span>
                  <span className="mkr-t">{p.title}</span>
                  <span className="mkr-d" aria-label={`Disciplines: ${d.map((x) => LABEL[x]).join(', ')}`}>
                    {ORDER.map((x) => (
                      <i key={x} className={d.includes(x) ? `on ${x}` : x} aria-hidden="true" />
                    ))}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
