import VerticalCutReveal from '@/components/fancy/VerticalCutReveal';
import { UnderlineToBackgroundLink } from '@/components/fancy/UnderlineLink';

export default function Footer() {
  return <footer className="site-footer index-footer"><div className="footer-inner">
    <p className="index-footer-kicker">END OF CURRENT EXHIBITION</p>
    <p className="footer-cta"><VerticalCutReveal lines={[{ text: 'Consider this an open collection.' }, { text: 'I’m still adding to it.', em: true }]} /></p>
    <div className="footer-links"><UnderlineToBackgroundLink href="mailto:deepthikas123@gmail.com">Email</UnderlineToBackgroundLink><UnderlineToBackgroundLink href="https://www.linkedin.com/in/deepthika365" target="_blank" rel="noopener noreferrer">LinkedIn</UnderlineToBackgroundLink><UnderlineToBackgroundLink href="/Deepthika-S-Resume.pdf" download>Résumé</UnderlineToBackgroundLink></div>
    <div className="footer-base"><span>CURATED BY DEEPTHIKA S.</span><span>ART × DESIGN × ENGINEERING</span><span>© {new Date().getFullYear()} · ALL RIGHTS RESERVED</span></div>
  </div></footer>;
}
