'use client';

/*
 * Two underline treatments adapted from Fancy Components:
 *
 * GoesOutComesIn — https://www.fancycomponents.dev/docs/components/text/underline-animation
 *   https://github.com/danielpetho/fancy/blob/main/src/fancy/components/text/underline-goes-out-comes-in.tsx
 * UnderlineToBackground — https://www.fancycomponents.dev/docs/components/text/underline-to-background
 *   https://github.com/danielpetho/fancy/blob/main/src/fancy/components/text/underline-to-background.tsx
 * MIT © 2024 Daniel Petho (see ./LICENSE-fancy-components.txt)
 *
 * Changes: rendered as real links (next/link for internal pages, <a> otherwise) so they keep their meaning; also run
 * on keyboard focus; the underline sits where the site's existing 1px rule was; the background version fills with
 * the studio orange and turns the text black (contrast ≈ 6:1); no motion when reduced motion is preferred.
 */

import Link from 'next/link';
import { motion, useAnimationControls, useReducedMotion } from 'framer-motion';
import { useRef, useState } from 'react';

type Common = {
  href: string;
  children: React.ReactNode;
  className?: string;
  target?: string;
  rel?: string;
  download?: boolean | string;
};

const isInternal = (href: string) => href.startsWith('/') && !/\.(pdf|png|jpe?g)$/i.test(href);

function Anchor({ href, children, className, target, rel, download, ...rest }: Common & Record<string, unknown>) {
  if (isInternal(href) && !download) {
    return (
      <Link href={href} className={className} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={className} target={target} rel={rel} download={download} {...rest}>
      {children}
    </a>
  );
}

/** The underline slides out to the right and draws itself back in from the left. */
export function UnderlineLink({ children, className, ...p }: Common) {
  const controls = useAnimationControls();
  const busy = useRef(false);
  const reduce = useReducedMotion();

  const run = async () => {
    if (busy.current || reduce) return;
    busy.current = true;
    const t = { duration: 0.42, ease: [0.22, 1, 0.36, 1] as const };
    await controls.start({ width: '0%', transition: t, transitionEnd: { left: 'auto', right: 0 } });
    controls.set({ left: 0, right: 'auto' });
    await controls.start({ width: '100%', transition: t });
    busy.current = false;
  };

  return (
    <Anchor {...p} className={`fx-ul${className ? ` ${className}` : ''}`} onMouseEnter={run} onFocus={run}>
      <span className="fx-ul-text">{children}</span>
      <motion.span className="fx-ul-line" aria-hidden="true" initial={{ width: '100%', right: 0, left: 'auto' }} animate={controls} />
    </Anchor>
  );
}

/** The underline rises into a full orange block behind the text (hover or keyboard focus). */
export function UnderlineToBackgroundLink({ children, className, ...p }: Common) {
  const reduce = useReducedMotion();
  const [on, setOn] = useState(false);
  const t = reduce ? { duration: 0 } : { type: 'spring' as const, damping: 30, stiffness: 300 };
  const h = { onMouseEnter: () => setOn(true), onMouseLeave: () => setOn(false), onFocus: () => setOn(true), onBlur: () => setOn(false) };
  return (
    <Anchor {...p} {...h} className={`fx-ub${className ? ` ${className}` : ''}`}>
      <motion.span className="fx-ub-bg" aria-hidden="true" initial={false} animate={{ height: on ? '100%' : '1px' }} transition={t} />
      <motion.span className="fx-ub-text" initial={false} animate={{ color: on ? 'rgba(23,23,23,1)' : 'rgba(255,255,255,1)' }} transition={t}>
        {children}
      </motion.span>
    </Anchor>
  );
}
