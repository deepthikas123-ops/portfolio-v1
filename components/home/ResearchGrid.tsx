import Link from 'next/link';
import { getProject, projects, projectHref } from '@/components/projects';
import { researchVenue } from '@/components/home-data';
import { Stagger, StaggerItem } from '@/components/Motion';

/** Research as a four-column shelf of cards. Covers reuse the existing textured, greyscale-until-hover treatment. */
export default function ResearchGrid() {
  const list = projects.filter((p) => p.collection === 'research');
  const kaayaProject = getProject('kaaya', 'project');
  return (
    <Stagger as="ol" className="rs-grid">
      {list.map((p) => (
        <StaggerItem as="li" key={p.slug} className="rs-item">
          <Link href={projectHref(p)} className="index-card rs-card">
            <span className="rs-head">
              <span className="rs-tags">
                <span className="rs-id">STUDY {p.index}</span>
                {p.status === 'ongoing' && <span className="status-ongoing">Ongoing</span>}
              </span>
              <span className="rs-area">{p.discipline}</span>
            </span>
            <span className={`index-card-image rs-image ${p.coverClass ?? ''}`}>
              {p.cover ? <img src={p.cover} alt="" loading="lazy" /> : <span aria-hidden="true">{p.title}</span>}
            </span>
            <span className="rs-body">
              <span className="rs-title">{p.title}</span>
              <span className="rs-sub">{p.subtitle}</span>
            </span>
            <span className="rs-foot">
              <span className="rs-venue">{researchVenue[p.slug] ?? 'Research study'}</span>
              <span className="rs-arrow" aria-hidden="true">↗</span>
            </span>
          </Link>
          {p.slug === 'kaaya' && (
            <p className="rs-cross">
              The wearable itself: <Link href={projectHref(kaayaProject)}>KAAYA, P.{kaayaProject.index}</Link>
            </p>
          )}
        </StaggerItem>
      ))}
    </Stagger>
  );
}
