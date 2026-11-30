'use client';

/*
 * Adapted from Fancy Components — Basic Number Ticker
 * https://www.fancycomponents.dev/docs/components/text/basic-number-ticker
 * https://github.com/danielpetho/fancy/blob/main/src/fancy/components/text/basic-number-ticker.tsx
 * MIT © 2024 Daniel Petho (see ./LICENSE-fancy-components.txt)
 *
 * Changes: counts up once when it scrolls into view (not on mount); pads to two digits like the site's catalogue
 * numbers ("05", "08"); a slower, gentle ease-out (about 2.6s) so each number is readable; screen readers get the final number; reduced motion shows the final number.
 */

import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import { useEffect, useRef } from 'react';

type Props = { target: number; from?: number; pad?: number; duration?: number; className?: string };

export default function NumberTicker({ target, from = 0, pad = 2, duration = 2.6, className }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const reduce = useReducedMotion();
  const count = useMotionValue(from);
  const shown = useTransform(count, (v) => String(Math.round(v)).padStart(pad, '0'));

  useEffect(() => {
    if (reduce) {
      count.set(target);
      return;
    }
    if (!inView) return;
    count.set(from);
    const controls = animate(count, target, { duration, ease: [0.33, 1, 0.68, 1] });
    return () => controls.stop();
  }, [inView, reduce, target, from, duration, count]);

  return (
    <span ref={ref} className={className} aria-label={String(target).padStart(pad, '0')} role="img">
      <motion.span aria-hidden="true" className="fx-tick">{shown}</motion.span>
    </span>
  );
}
