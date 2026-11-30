import Link from 'next/link';
import { Reveal } from '@/components/Motion';
import BadgeHero from '@/components/BadgeHero';
import Corkboard from '@/components/Corkboard';
import MissingPiece from '@/components/MissingPiece';
import ProjectsGrid from '@/components/home/ProjectsGrid';
import ResearchGrid from '@/components/home/ResearchGrid';
import MakerVenn from '@/components/home/MakerVenn';
import { projects } from '@/components/projects';

export default function Home() {
  const count = (c: 'project' | 'research') => String(projects.filter((p) => p.collection === c).length).padStart(2, '0');
  return <>
    <BadgeHero />

    <section className="index-note" id="collection"><div className="wrap index-note-wrap">
      <div className="index-note-grid">
        <Reveal><p className="index-section-kicker">01 / THE COLLECTION</p><h2>Not quite a portfolio.<br /><em>Not quite a diary.</em></h2></Reveal>
        <Reveal className="index-note-copy" delay={0.12}><p>I’m an electronics engineering student drawn to the space where useful things meet thoughtful experiences. I move between making, observing and asking questions: building physical prototypes, exploring digital interactions, and studying how people respond to technology.</p><p>This index brings those different threads together. There is no particular order to the exhibition. Neither is there to my brain.</p><Link href="/about" className="text-link">A little more about the curator ↗</Link></Reveal>
      </div>
      <nav className="cr-rooms" aria-label="Rooms in the collection">
        <a href="#projects" className="cr-room cr-orange"><span className="cr-n">{count('project')}</span><span className="cr-t">Projects</span><span className="cr-d">Things I have made</span><span className="cr-a" aria-hidden="true">↓</span></a>
        <a href="#research" className="cr-room cr-dark"><span className="cr-n">{count('research')}</span><span className="cr-t">Research</span><span className="cr-d">Questions I keep following</span><span className="cr-a" aria-hidden="true">↓</span></a>
        <a href="#curiosities" className="cr-room cr-light"><span className="cr-t">Cabinet</span><span className="cr-d">Things that shape how I think</span><span className="cr-a" aria-hidden="true">↓</span></a>
        <Link href="/about" className="cr-room cr-light"><span className="cr-t">Curator’s note</span><span className="cr-d">The ideas behind the work</span><span className="cr-a" aria-hidden="true">↗</span></Link>
      </nav>
    </div></section>

    <section className="index-maker-section vn-section" id="maker"><div className="wrap">
      <MakerVenn
        head={<><p className="index-section-kicker">02 / THE MAKER</p><h2>Somewhere between<br /><em>art, design & engineering.</em></h2></>}
        foot={<Link href="/about" className="text-link">Meet the maker ↗</Link>}
      />
    </div></section>

    <section className="index-collection-section" id="projects"><div className="wrap">
      <div className="index-section-heading"><div><p className="index-section-kicker">03 / THINGS I HAVE MADE</p><h2>Projects</h2></div><p>Prototypes, products and playful attempts at making an idea tangible.</p></div>
      <ProjectsGrid />
    </div></section>

    <section className="index-research-section" id="research"><div className="wrap">
      <div className="index-section-heading"><div><p className="index-section-kicker">04 / QUESTIONS I KEEP FOLLOWING</p><h2>Research</h2></div><p>Investigations into perception, interaction, creativity and the ways people relate to AI.</p></div>
      <ResearchGrid />
    </div></section>

    <section className="index-curiosities" id="curiosities"><div className="wrap">
      <div className="index-section-heading"><div><p className="index-section-kicker">05 / CABINET OF CURIOSITIES</p></div><p>A few interests that find their way into the way I think and make.</p></div>
      <Corkboard />
    </div></section>

    <MissingPiece />
  </>;
}
