import Link from 'next/link';
import { projects, projectHref, type Project } from '@/components/projects';
import { projectCardCopy } from '@/components/home-data';
import { centres, pct, vennRegions, VIEW } from './venn-data';

const find = (key: string): Project => {
  const [collection, slug] = key.split(':');
  const p = projects.find((x) => x.collection === collection && x.slug === slug);
  if (!p) throw new Error(`Unknown work in Venn data: ${key}`);
  return p;
};
const blurb = (p: Project) => (p.collection === 'project' ? projectCardCopy[p.slug]?.line : undefined) ?? p.subtitle;

/**
 * The Maker as a three-circle Venn diagram. On wide screens every work floats inside the region of the circles it
 * belongs to; on narrow screens the circles shrink to a key and the works are listed under their region.
 */
export default function MakerVenn() {
  const circle = (c: { x: number; y: number }) => ({ cx: c.x, cy: c.y, r: 1 });
  return (
    <div className="vn">
      <div className="vn-stage">
        <svg className="vn-svg" viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}`} role="img" aria-label="Three overlapping circles: art, design and engineering. Each piece of work sits in the circles it draws on.">
          <circle className="vn-c" {...circle(centres.art)} />
          <circle className="vn-c" {...circle(centres.design)} />
          <circle className="vn-c" {...circle(centres.engineering)} />
        </svg>

        <p className="vn-label vn-label-art" style={pct(0, -1.6)}>
          <b>Art</b>
          <span>Visual exploration &amp; expression</span>
        </p>
        <p className="vn-label vn-label-design" style={pct(-0.78, 0.74)}>
          <b>Design</b>
          <span>People, context &amp; experience</span>
        </p>
        <p className="vn-label vn-label-engineering" style={pct(0.78, 0.74)}>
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
                return (
                  <li
                    key={it.key}
                    className="vn-item"
                    style={{ ...pct(it.x, it.y), ['--w' as string]: it.w, ['--ar' as string]: it.ar, ['--rot' as string]: `${it.rot ?? 0}deg` }}
                  >
                    <Link href={projectHref(p)} className="vn-link" aria-label={`${p.title}. ${blurb(p)}`}>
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
  );
}
