'use client';

/*
 * Adapted from Fancy Components — Vertical Cut Reveal
 * https://www.fancycomponents.dev/docs/components/text/vertical-cut-reveal
 * https://github.com/danielpetho/fancy/blob/main/src/fancy/components/text/vertical-cut-reveal.tsx
 * MIT © 2024 Daniel Petho (see ./LICENSE-fancy-components.txt)
 *
 * Changes for The Deepthika Studio:
 * - takes an array of lines (each may be emphasised in orange) so headings keep their <br /> and <em> structure;
 * - starts when the heading scrolls into view (once), instead of on mount;
 * - uses the site's own ease-out curve rather than the original spring, so it feels controlled rather than bouncy;
 * - renders the plain text with no motion when the visitor prefers reduced motion;
 * - Tailwind classes replaced by the `fx-cut*` classes in app/fancy.css.
 */

import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Fragment, useRef } from 'react';

export type CutLine = { text: string; em?: boolean };

type Props = {
  lines: CutLine[];
  /** Seconds between words. */
  staggerDuration?: number;
  delay?: number;
  className?: string;
};

export default function VerticalCutReveal({ lines, staggerDuration = 0.055, delay = 0, className }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -12% 0px' });
  const reduce = useReducedMotion();
  const full = lines.map((l) => l.text).join(' ');

  if (reduce) {
    return (
      <span className={className}>
        {lines.map((l, i) => (
          <Fragment key={i}>
            {i > 0 && <br />}
            {l.em ? <em>{l.text}</em> : l.text}
          </Fragment>
        ))}
      </span>
    );
  }

  let n = 0;
  return (
    <span ref={ref} className={`fx-cut${className ? ` ${className}` : ''}`}>
      <span className="fx-sr">{full}</span>
      {lines.map((line, li) => {
        const words = line.text.split(' ');
        const Line = line.em ? 'em' : 'span';
        return (
          <Line key={li} className="fx-cut-line" aria-hidden="true">
            {words.map((w, wi) => {
              const i = n++;
              return (
                <Fragment key={wi}>
                <span className="fx-cut-word">
                  <motion.span
                    className="fx-cut-inner"
                    initial={{ y: '110%' }}
                    animate={{ y: inView ? '0%' : '110%' }}
                    transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: delay + i * staggerDuration }}
                  >
                    {w}
                  </motion.span>
                </span>
                {wi < words.length - 1 && ' '}
                </Fragment>
              );
            })}
          </Line>
        );
      })}
    </span>
  );
}
