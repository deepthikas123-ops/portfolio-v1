'use client';

/*
 * Adapted from Fancy Components — Text Highlighter
 * https://www.fancycomponents.dev/docs/components/text/text-highlighter
 * https://github.com/danielpetho/fancy/blob/main/src/fancy/components/text/text-highlighter.tsx
 * MIT © 2024 Daniel Petho (see ./LICENSE-fancy-components.txt)
 *
 * Changes: only the in-view, left-to-right mode is kept (the one used here); the default yellow is replaced by a pale
 * tint of the studio orange so black text keeps full contrast; it waits until most of the phrase is visible and
 * draws slowly like a curator's marker; reduced motion shows the highlight already drawn.
 */

import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';

type Props = { children: React.ReactNode; color?: string; delay?: number; className?: string };

export default function TextHighlighter({ children, color = 'rgba(240, 82, 35, 0.2)', delay = 0.25, className }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });
  const reduce = useReducedMotion();
  const drawn = reduce || inView;

  return (
    <motion.span
      ref={ref}
      className={`fx-hl${className ? ` ${className}` : ''}`}
      style={{
        backgroundImage: `linear-gradient(${color}, ${color})`,
        backgroundRepeat: 'no-repeat',
        backgroundPosition: '0% 0%',
        boxDecorationBreak: 'clone',
        WebkitBoxDecorationBreak: 'clone',
      }}
      initial={{ backgroundSize: reduce ? '100% 100%' : '0% 100%' }}
      animate={{ backgroundSize: drawn ? '100% 100%' : '0% 100%' }}
      transition={reduce ? { duration: 0 } : { duration: 1.1, ease: [0.65, 0, 0.35, 1], delay }}
    >
      {children}
    </motion.span>
  );
}
