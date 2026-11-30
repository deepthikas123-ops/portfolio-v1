'use client';

/**
 * The museum exit: a visitor's ticket is stamped "Exhibition visited" on the way out.
 *
 * The scene is seen from above, like a counter photographed from overhead. The wooden stamp is one extracted
 * top-view photograph (public/assets/museum-exit/stamp-top.webp) with its orange rubber pad, so it keeps the same
 * shape throughout. Height above the paper is a single value `h` (0 = touching the paper, 1 = held high); the stamp's
 * size, its tilt and its cast shadow (offset, blur and darkness) are all derived from it, so the shadow always
 * agrees with the object. On contact the paper gives a little, the stamp presses, and the ink appears exactly under
 * the rubber; the stamp then lifts and is set down beside the ticket.
 *
 * Runs once per page visit when the counter scrolls into view; "Stamp again" replays it.
 * With reduced motion the finished counter is shown straight away.
 */

import Link from 'next/link';
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Reveal } from '@/components/Motion';
import '../app/museum-exit.css';

const A = '/assets/museum-exit';
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
type Pose = { x: number; y: number; h: number; rot: number };

/** Where the stamp rests after use, in stamp widths from the ink, per layout. */
const rest = (portrait: boolean): Pose => (portrait ? { x: 0.42, y: 1.16, h: 0, rot: 7 } : { x: 1.02, y: 0.3, h: 0, rot: 9 });
const start = (portrait: boolean): Pose => (portrait ? { x: 0.3, y: -1.1, h: 1, rot: -14 } : { x: 0.7, y: -0.95, h: 1, rot: -16 });

function useStampStyles(h: MotionValue<number>, x: MotionValue<number>, y: MotionValue<number>, rot: MotionValue<number>, press: MotionValue<number>) {
  const pct = (v: number) => `${v * 100}%`;
  return {
    stamp: {
      x: useTransform(x, pct),
      y: useTransform(y, pct), // x in stamp widths, y in stamp heights
      rotate: rot,
      scale: useTransform([h, press], ([hv, p]: number[]) => (1 + 0.34 * hv) * (1 - 0.018 * p)),
      rotateX: useTransform(h, (v) => v * 8),
    },
    shadow: {
      x: useTransform([x, h], ([xv, hv]: number[]) => `${(xv + 0.14 * hv) * 100}%`),
      y: useTransform([y, h], ([yv, hv]: number[]) => `${(yv + 0.26 * hv) * 100}%`),
      rotate: rot,
      scale: useTransform(h, (v) => 1 + 0.18 * v),
      opacity: useTransform(h, (v) => 0.62 - 0.4 * v),
      filter: useTransform(h, (v) => `blur(${(2.5 + 26 * v).toFixed(1)}px)`),
    },
  };
}

export default function MuseumExit() {
  const reduce = useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  const inView = useInView(stage, { once: true, amount: 0.55 });
  const [phase, setPhase] = useState<'idle' | 'running' | 'done'>('idle');
  const [portrait, setPortrait] = useState(false);
  const played = useRef(false);

  // one physical state for the whole scene
  const h = useMotionValue(1);
  const x = useMotionValue(0.7);
  const y = useMotionValue(-0.95);
  const rot = useMotionValue(-16);
  const press = useMotionValue(0);
  const stampOn = useMotionValue(0);
  const ink = useMotionValue(0);
  const inkScale = useMotionValue(1.04);
  const paperY = useMotionValue(36);
  const paperRot = useMotionValue(-4);
  const paperOn = useMotionValue(0);
  const paperScale = useMotionValue(1);
  const paperShadow = useTransform(paperScale, (s) => {
    const k = (1 - s) / 0.01; // 0 at rest, 1 when pressed
    return `drop-shadow(0 ${(9 - 5 * k).toFixed(1)}px ${(14 - 8 * k).toFixed(1)}px rgba(40,30,20,${(0.2 + 0.08 * k).toFixed(2)})) drop-shadow(0 1px 1px rgba(40,30,20,.18))`;
  });
  const s = useStampStyles(h, x, y, rot, press);
  const shadowOpacity = useTransform([s.shadow.opacity, stampOn], ([a, b]: number[]) => a * b);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 700px)');
    const set = () => setPortrait(mq.matches);
    set();
    mq.addEventListener('change', set);
    return () => mq.removeEventListener('change', set);
  }, []);

  const place = useCallback((p: Pose) => {
    x.set(p.x); y.set(p.y); h.set(p.h); rot.set(p.rot);
  }, [x, y, h, rot]);

  // finished counter, no motion
  const showFinal = useCallback(() => {
    place(rest(portrait));
    stampOn.set(1); ink.set(0.92); inkScale.set(1); paperY.set(0); paperRot.set(0); paperOn.set(1); paperScale.set(1); press.set(0);
    setPhase('done');
  }, [place, portrait, stampOn, ink, inkScale, paperY, paperRot, paperOn, paperScale, press]);

  const run = useCallback(async (withTicket: boolean) => {
    setPhase('running');
    const p = portrait;
    const go = (mv: MotionValue<number>, to: number, o: Parameters<typeof animate>[2] = {}) => animate(mv, to, o as never);

    // make sure the photographs are ready, so nothing pops in mid-move
    await Promise.all(
      [`${A}/stamp-top.webp`, `${A}/ticket-stub.webp`].map((src) => {
        const i = new Image(); i.src = src; return i.decode().catch(() => undefined);
      }),
    );

    if (withTicket) {
      // 02 — the ticket is laid on the counter
      paperOn.set(0); paperY.set(36); paperRot.set(-4);
      await Promise.all([
        go(paperOn, 1, { duration: 0.5, ease: 'easeOut' }),
        go(paperY, 0, { duration: 1, ease: [0.22, 1, 0.36, 1] }),
        go(paperRot, 0, { duration: 1.1, ease: [0.22, 1, 0.36, 1] }),
      ]);
      await wait(150);
    } else {
      // replay: lift the stamp back off the counter and clean the ticket
      await Promise.all([go(h, 0.6, { duration: 0.5, ease: 'easeOut' }), go(ink, 0, { duration: 0.5 })]);
    }

    // 03 — the stamp is brought in, held high above the ticket
    const s0 = start(p);
    // carried in from the side (not faded in: a solid object should never look see-through)
    if (withTicket) { place({ x: s0.x + 0.9, y: s0.y - 0.35, h: 1.15, rot: s0.rot - 10 }); stampOn.set(0); }
    await Promise.all([
      go(stampOn, 1, { duration: 0.16 }),
      go(h, 1, { duration: 0.9, ease: [0.22, 1, 0.36, 1] }),
      go(x, s0.x, { duration: 0.9, ease: [0.22, 1, 0.36, 1] }),
      go(y, s0.y, { duration: 0.9, ease: [0.22, 1, 0.36, 1] }),
      go(rot, s0.rot, { duration: 0.9, ease: [0.22, 1, 0.36, 1] }),
    ]);
    await wait(180);

    // descends and squares up to the ticket, slowing as it nears the paper
    const ease = [0.45, 0, 0.25, 1] as const;
    await Promise.all([
      go(x, 0, { duration: 1.05, ease }),
      go(y, 0, { duration: 1.05, ease }),
      go(h, 0.1, { duration: 1.05, ease }),
      go(rot, 0, { duration: 1.1, ease }),
    ]);
    await wait(90);

    // 04 — contact: weight goes through the handle, the paper gives, ink transfers
    await go(h, 0, { duration: 0.11, ease: [0.5, 0, 1, 1] });
    ink.set(1); inkScale.set(1.025);
    await Promise.all([
      go(press, 1, { duration: 0.12, ease: 'easeOut' }),
      go(paperScale, 0.99, { duration: 0.12, ease: 'easeOut' }),
      go(inkScale, 1, { duration: 0.3, ease: 'easeOut' }),
    ]);
    await wait(200);
    await Promise.all([
      go(press, 0, { duration: 0.16, ease: 'easeIn' }),
      go(paperScale, 1, { duration: 0.3, ease: [0.22, 1, 0.36, 1] }),
    ]);

    // lifts straight up, peeling away from the paper…
    go(ink, 0.92, { duration: 1.6, ease: 'easeOut' }); // wet ink settles into the paper (runs on its own)
    await Promise.all([
      go(h, 0.42, { duration: 0.5, ease: [0.3, 0, 0.2, 1] }),
      go(y, -0.08, { duration: 0.5, ease: [0.3, 0, 0.2, 1] }),
    ]);
    // …is carried to the side…
    const r = rest(p);
    await Promise.all([
      go(x, r.x, { duration: 0.85, ease: [0.45, 0, 0.25, 1] }),
      go(y, r.y, { duration: 0.85, ease: [0.45, 0, 0.25, 1] }),
      go(rot, r.rot, { duration: 0.9, ease: [0.45, 0, 0.25, 1] }),
      go(h, 0.16, { duration: 0.85, ease: [0.45, 0, 0.25, 1] }),
    ]);
    // …and set down on the counter
    await go(h, 0, { duration: 0.32, ease: [0.5, 0, 0.9, 0.6] });

    // 05
    setPhase('done');
  }, [portrait, place, h, x, y, rot, press, stampOn, ink, inkScale, paperY, paperRot, paperOn, paperScale]);

  useEffect(() => {
    if (played.current) return;
    if (reduce) { played.current = true; showFinal(); return; }
    if (!inView) return;
    played.current = true;
    run(true);
  }, [inView, reduce, run, showFinal]);

  // keep the resting stamp in the right spot if the layout switches between landscape and portrait
  useEffect(() => {
    if (phase === 'done') place(rest(portrait));
  }, [portrait]); // eslint-disable-line react-hooks/exhaustive-deps

  const done = phase === 'done';

  return (
    <section className="mx" id="exit" aria-labelledby="mx-title">
      <div className="wrap mx-grid">
        <div className="mx-intro">
          <Reveal>
            <p className="index-section-kicker">06 / THE EXIT</p>
            <h2 id="mx-title">You’ve reached the end.</h2>
            <p className="mx-lede">Every exhibition has an exit. Here’s a little something for the way out.</p>
          </Reveal>
        </div>

          <motion.div
            className="mx-done"
            initial={false}
            animate={done ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: reduce ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden={!done}
          >
            <p className="mx-done-title">Exhibition completed.</p>
            <p className="mx-done-copy">Thank you for spending a little time here.</p>
            <div className="mx-links">
              <Link href="/#collection" className="mx-link" tabIndex={done ? 0 : -1}>Back to the collection <span aria-hidden="true">↑</span></Link>
              <a href="mailto:deepthikas123@gmail.com" className="mx-link" tabIndex={done ? 0 : -1}>Say hello <span aria-hidden="true">↗</span></a>
            </div>
            <button type="button" className="mx-replay" onClick={() => run(false)} disabled={!done} tabIndex={done ? 0 : -1}>
              Stamp it again <span aria-hidden="true">↺</span>
            </button>
          </motion.div>

        <div className="mx-stage" ref={stage}>
          <div className={`mx-frame${portrait ? ' is-portrait' : ''}`}>
            {/* a blank exhibit tag lies under the ticket */}
            <motion.img className="mx-tag" src={`${A}/archival-tag.webp`} alt="" loading="lazy" decoding="async" style={{ opacity: paperOn }} />

            <motion.div
              className="mx-ticket"
              style={{ y: paperY, rotate: paperRot, opacity: paperOn, scale: paperScale, filter: paperShadow }}
            >
              <img className="mx-ticket-img" src={`${A}/ticket-stub.webp`} alt="" loading="lazy" decoding="async" />
              <div className="mx-ticket-body">
                <div className="mx-stub" aria-hidden="true"><span>ADMIT ONE</span><span>Nº 001</span></div>
                <div className="mx-main">
                  <p className="mx-house"><span>DEEPTHIKA STUDIO</span><span className="mx-no">Nº 001</span></p>
                  <p className="mx-title">Museum of<br />Curiosities</p>
                  <p className="mx-kind">A visitor’s ticket</p>
                  <dl className="mx-fields">
                    <div><dt>Exhibition</dt><dd>A little bit of everything</dd></div>
                    <div><dt>Visitor</dt><dd>You</dd></div>
                  </dl>
                  <p className="mx-thanks">Thank you for looking closer.</p>
                </div>
              </div>
              {/* the impression: ring from the extracted ink mark, recoloured to the studio orange; text set in Inter */}
              <motion.div className="mx-ink" style={{ opacity: ink, scale: inkScale }} aria-hidden={!done}>
                <span className="mx-ink-ring" />
                <span className="mx-ink-text">Exhibition<br />visited</span>
              </motion.div>
              {done && <span className="fx-sr">Stamped: Exhibition visited.</span>}
            </motion.div>

            {/* the paperclip holds the stub */}
            <motion.img className="mx-clip" src={`${A}/paperclip.webp`} alt="" loading="lazy" decoding="async" style={{ opacity: paperOn, y: paperY, rotate: paperRot }} />

            <motion.div className="mx-stamp-shadow" style={{ ...s.shadow, opacity: shadowOpacity }} aria-hidden="true" />
            <motion.div className="mx-stamp" style={{ ...s.stamp, opacity: stampOn }} aria-hidden="true">
              <span className="mx-stamp-rubber" />
              <img src={`${A}/stamp-top.webp`} alt="" loading="lazy" decoding="async" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
