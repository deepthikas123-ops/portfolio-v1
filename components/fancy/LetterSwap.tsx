'use client';

/*
 * Adapted from Fancy Components — Letter Swap (ping-pong)
 * https://www.fancycomponents.dev/docs/components/text/letter-swap
 * https://github.com/danielpetho/fancy/blob/main/src/fancy/components/text/letter-swap-pingpong-anim.tsx
 * MIT © 2024 Daniel Petho (see ./LICENSE-fancy-components.txt)
 *
 * Changes: the swap is triggered by the surrounding link (hover or keyboard focus), so a whole collection tile flips
 * its title like a split-flap gallery sign; a gentle tween instead of a spring; no lodash (a simple state guard
 * replaces the debounce); nothing moves when reduced motion is preferred.
 */

import { stagger, useAnimate, useReducedMotion } from 'framer-motion';
import { useEffect, useRef } from 'react';

type Props = { label: string; staggerDuration?: number; className?: string };

export default function LetterSwap({ label, staggerDuration = 0.025, className }: Props) {
  const [scope, animate] = useAnimate();
  const reduce = useReducedMotion();
  const on = useRef(false);

  useEffect(() => {
    const host = (scope.current as HTMLElement | null)?.closest('a, button') as HTMLElement | null;
    if (!host || reduce) return;
    const t = { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const, delay: stagger(staggerDuration) };
    const start = () => {
      if (on.current) return;
      on.current = true;
      animate('.fx-ls-a', { y: '130%' }, t);
      animate('.fx-ls-b', { y: '0%' }, t);
    };
    const end = () => {
      if (!on.current) return;
      on.current = false;
      animate('.fx-ls-a', { y: '0%' }, t);
      animate('.fx-ls-b', { y: '-130%' }, t);
    };
    host.addEventListener('mouseenter', start);
    host.addEventListener('mouseleave', end);
    host.addEventListener('focus', start);
    host.addEventListener('blur', end);
    return () => {
      host.removeEventListener('mouseenter', start);
      host.removeEventListener('mouseleave', end);
      host.removeEventListener('focus', start);
      host.removeEventListener('blur', end);
    };
  }, [animate, reduce, scope, staggerDuration]);

  return (
    <span ref={scope} className={`fx-ls${className ? ` ${className}` : ''}`}>
      <span className="fx-sr">{label}</span>
      {label.split('').map((ch, i) => (
        <span key={i} className="fx-ls-cell" aria-hidden="true">
          <span className="fx-ls-a">{ch}</span>
          <span className="fx-ls-b">{ch}</span>
        </span>
      ))}
    </span>
  );
}
