import Link from 'next/link';
import { projects, projectHref } from '@/components/projects';
import { projectCardCopy } from '@/components/home-data';
import { Stagger, StaggerItem } from '@/components/Motion';

/** Projects as a shelf of cards that mirrors the Research cards: EXHIBIT tag, textured greyscale cover that warms on hover. */
export default function ProjectsGrid() {
  const list = projects.filter((p) => p.collection === 'project');
  return (
    <Stagger as="ol" className="rs-grid pj-grid">
      {list.map((p) => {
        const c = projectCardCopy[p.slug] ?? { type: p.discipline, line: p.subtitle };
        return (
        <StaggerItem as="li" key={p.slug} className="rs-item">
          <Link href={projectHref(p)} className="index-card rs-card">
            <span className="rs-head">
              <span className="rs-id">EXHIBIT {p.index}</span>
              <span className="rs-area">{c.type}</span>
            </span>
            <span className={`index-card-image rs-image ${p.coverClass ?? ''}`}>
              {p.cover ? <img src={p.cover} alt="" loading="lazy" /> : <span aria-hidden="true">{p.title}</span>}
            </span>
            <span className="rs-body">
              <span className="rs-title">{p.title}</span>
              <span className="rs-sub">{c.line}</span>
            </span>
            <span className="rs-foot">
              <span className="rs-venue">Explore case study</span>
              <span className="rs-arrow" aria-hidden="true">↗</span>
            </span>
          </Link>
        </StaggerItem>
        );
      })}
    </Stagger>
  );
}
