# Fancy Components, adapted

Motion pieces adapted from [Fancy Components](https://www.fancycomponents.dev) by Daniel Petho
([source](https://github.com/danielpetho/fancy)), MIT licence — see `LICENSE-fancy-components.txt`.

| File | Original | Used in |
| --- | --- | --- |
| `VerticalCutReveal.tsx` | text/vertical-cut-reveal | Home section headings (Collection, Maker, Projects, Research); footer headline |
| `NumberTicker.tsx` | text/basic-number-ticker | Collection room counts (05 projects, 08 research) |
| `LetterSwap.tsx` | text/letter-swap-pingpong-anim | Collection room titles, triggered by the whole tile |
| `TextHighlighter.tsx` | text/text-highlighter | One phrase on the home page, one on the Curator's note |
| `UnderlineLink.tsx` → `UnderlineLink` | text/underline-goes-out-comes-in | "↗" text links on Home and the Curator's note |
| `UnderlineLink.tsx` → `UnderlineToBackgroundLink` | text/underline-to-background | Footer contact links (every page) |

Adaptations: framer-motion (already in the project) instead of `motion/react`; plain CSS in `app/fancy.css` instead of
Tailwind; the studio's black / white / orange palette and Inter; one shared ease curve; keyboard focus triggers every
hover effect; `prefers-reduced-motion` shows the finished state with no movement.
