import Link from 'next/link';
import { Reveal } from '@/components/Motion';
import BadgeHero from '@/components/BadgeHero';
import Corkboard from '@/components/Corkboard';
import MissingPiece from '@/components/MissingPiece';
import MuseumExit from '@/components/MuseumExit';
import ProjectsGrid from '@/components/home/ProjectsGrid';
import ResearchGrid from '@/components/home/ResearchGrid';
import MakerDiagram from '@/components/home/MakerDiagram';
import { projects } from '@/components/projects';
import VerticalCutReveal from '@/components/fancy/VerticalCutReveal';
import NumberTicker from '@/components/fancy/NumberTicker';
import LetterSwap from '@/components/fancy/LetterSwap';
import TextHighlighter from '@/components/fancy/TextHighlighter';
import { UnderlineLink } from '@/components/fancy/UnderlineLink';

export default function Home() {
  const count = (c: 'project' | 'research') => projects.filter((p) => p.collection === c).length;
  return <>
    <BadgeHero />

    <section className="index-note" id="collection"><div className="wrap index-note-wrap">
      <div className="index-note-grid">
        <div><Reveal><p className="index-section-kicker">01 / THE COLLECTION</p></Reveal><h2><VerticalCutReveal lines={[{ text: 'Not quite a portfolio.' }, { text: 'Not quite a diary.', em: true }]} /></h2></div>
        <Reveal className="index-note-copy" delay={0.12}><p>I’m an electronics engineering student drawn to the space where useful things meet thoughtful experiences. I move between making, observing and asking questions: building physical prototypes, exploring digital interactions, and studying how people respond to technology.</p><p>This index brings those different threads together. <TextHighlighter>There is no particular order to the exhibition.</TextHighlighter> Neither is there to my brain.</p><UnderlineLink href="/about" className="text-link">A little more about the curator ↗</UnderlineLink></Reveal>
      </div>
      <nav className="cr-rooms" aria-label="Rooms in the collection">
        <a href="#projects" className="cr-room cr-orange"><NumberTicker className="cr-n" target={count('project')} /><span className="cr-t"><LetterSwap label="Projects" /></span><span className="cr-d">Things I have made</span><span className="cr-a" aria-hidden="true">↓</span></a>
        <a href="#research" className="cr-room cr-dark"><NumberTicker className="cr-n" target={count('research')} /><span className="cr-t"><LetterSwap label="Research" /></span><span className="cr-d">Questions I keep following</span><span className="cr-a" aria-hidden="true">↓</span></a>
        <a href="#curiosities" className="cr-room cr-light"><span className="cr-t"><LetterSwap label="Cabinet" /></span><span className="cr-d">Things that shape how I think</span><span className="cr-a" aria-hidden="true">↓</span></a>
        <Link href="/about" className="cr-room cr-light"><span className="cr-t"><LetterSwap label="Curator’s note" /></span><span className="cr-d">The ideas behind the work</span><span className="cr-a" aria-hidden="true">↗</span></Link>
      </nav>
    </div></section>

    <section className="index-maker-section" id="maker"><div className="wrap">
      <p className="index-section-kicker">02 / THE MAKER</p>
      <h2><VerticalCutReveal lines={[{ text: 'Somewhere between' }, { text: 'art, design & engineering.', em: true }]} /></h2>
      <MakerDiagram />
      <UnderlineLink href="/about" className="text-link">Meet the maker ↗</UnderlineLink>
    </div></section>

    <section className="index-collection-section" id="projects"><div className="wrap">
      <div className="index-section-heading"><div><p className="index-section-kicker">03 / THINGS I HAVE MADE</p><h2><VerticalCutReveal lines={[{ text: 'Projects' }]} /></h2></div><p>Prototypes, products and playful attempts at making an idea tangible.</p></div>
      <ProjectsGrid />
    </div></section>

    <section className="index-research-section" id="research"><div className="wrap">
      <div className="index-section-heading"><div><p className="index-section-kicker">04 / QUESTIONS I KEEP FOLLOWING</p><h2><VerticalCutReveal lines={[{ text: 'Research' }]} /></h2></div><p>Investigations into perception, interaction, creativity and the ways people relate to AI.</p></div>
      <ResearchGrid />
    </div></section>

    <section className="index-curiosities" id="curiosities"><div className="wrap">
      <div className="index-section-heading"><div><p className="index-section-kicker">05 / CABINET OF CURIOSITIES</p></div><p>A few interests that find their way into the way I think and make.</p></div>
      <Corkboard />
    </div></section>

    <MissingPiece />

    <MuseumExit />
  </>;
}
