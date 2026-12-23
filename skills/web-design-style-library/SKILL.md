---
name: web-design-style-library
description: Curated, classified library of 70+ premium website design patterns (page and section transitions, preloaders, heroes, navigation menus, footers, services/project lists, WebGL showcases, named creative effects) with a section-to-style chooser, implementation plans, tech stacks, accessibility/performance rules and verified references. Use when designing or building a website, landing page, portfolio or agency site and you must choose AND implement a distinctive style for a specific section instead of generic templated UI.
---

# Web Design Style Library

A decision-and-implementation library distilled from nine curated design reels (page transitions, 3D sites, footers, navigation, preloaders, "name-them" effects, heroes, services sections, and a "$500 vs $20,000 website" overview). Each reel showed real award-level sites; every style was extracted, named, classified and given an implementation plan.

## 0. How an agent should use this file

1. **Identify the section** you are building (hero, nav, footer, services list, image gallery, loader, route change...). Open section 2 (Chooser) and shortlist 2-3 styles.
2. **Filter by constraints**: brand mood, audience, content volume, device mix, performance budget, team skill (section 3 has the filter table).
3. **Read the style card** (sections 5-13). Each has: look and choreography, best-for/avoid-for, implementation plan, tech, cost, references, gotchas.
4. **Apply the foundations** (section 4): baseline stack, motion tokens, reduced-motion, mobile fallback.
5. **Name the effect explicitly** in code comments, commit messages and any prompt you pass to another agent, using the canonical ID and name (e.g. `NV-9 Page drop navigation`). Reason: *AI tools do not produce these effects unless the effect is named and its choreography described.* The generic default output is the "AI slop" the reels warn about.
6. **Restraint rule**: one signature motion idea per page, supported by quiet defaults. Combining more than ~3 heavy effects on one page produces noise, jank and fatigue. See section 14 for compatible pairings.

Style ID prefixes: `PT` page transition, `SW` site-wide motion categories, `PL` preloader, `HR` hero, `NV` navigation, `FT` footer, `SV` services/project lists, `WG` 3D/WebGL showcase sites, `FX` named creative effects.

## 1. Core principles (from the source reels)

- **Choreography beats effect.** The narrator repeatedly credits sequencing (what moves first, what follows, easing) rather than the effect itself ("I think it's the choreography of both that makes it work"). Always specify an order of events and an easing, never just "animate in".
- **A preloader is mostly a short logo animation** that hands off into the hero. Cheap, instantly premium.
- **Every click should flow into the next page**; sections should not simply sit one after another.
- **Subtlety on parallax**: "keep it subtle".
- **Micro-interactions are invisible when present and make the site feel dead when absent.**
- **Media deserves an entrance**: photos and videos are the best assets; do not just drop them in.
- **Name it or you will not get it**: AI coding tools omit exotic effects unless prompted by name.

## 2. Chooser: section to candidate styles

| Section / job | First choices | Notes |
|---|---|---|
| Site entry / loading screen | PL-2, PL-3, PL-4, PL-7 (logo-led); PL-1 (portfolio); PL-6 (video brand) | Keep total <= 3.5 s; skip on repeat visits (sessionStorage) |
| Hero, brand/agency | HR-6, HR-4, HR-3 | Logo-to-hero handoff is the premium signal |
| Hero, product / SaaS / medical | HR-2, HR-5, FX-2 | Shrinking card or abstract video; before/after for transformation stories |
| Hero, B2B / industrial / logistics | HR-7, HR-1 | Circular or expanding frame keeps it confident, not flashy |
| Main navigation, minimal brand | NV-8, NV-2, NV-5 | Morphing pill/bar; fewer links |
| Main navigation, editorial/luxury | NV-6, NV-4, NV-10 | Serif drawer or push drawer |
| Main navigation, experimental/studio | NV-9, NV-7, NV-1, NV-3 | Page-drop or diagonal: signature move, use only with <= 6 links |
| Route change (multi-page) | PT-2, PT-6, PT-7 (safe); PT-3, PT-4 (stylish); PT-1, PT-5 (expressive) | Match to nav style (section 14) |
| Transition between sections | SW-1 | pinned clip/mask reveals, stacked sections |
| Footer, content-heavy | FT-4, FT-2, FT-1 | Parallax/sticky reveal keeps links readable |
| Footer, brand-statement | FT-3, FT-7, FT-5 | Giant wordmark footers |
| Footer, playful / structural | FT-6 | Staircase silhouette |
| Services list (3-8 items) | SV-8, SV-6, SV-9, SV-4, SV-3 | Hover reveals for desktop; accordion/stack for touch |
| Process / steps | SV-4 (stack), SV-1 (unfold), SV-3 (numbers) | Numbered, scroll-driven |
| Project/portfolio list | SV-10, SV-5, SV-8, WG-6, FX-5 | Image-forward |
| Showcasing personal photo / team portrait | FX-9, FX-6, FX-7 | Depth parallax for warm human feel; particle for tech persona |
| Showcasing a physical product | WG-3, FX-1, FX-3 | Spin on scroll, exploded view, liquid distortion for fashion/art |
| Showcasing many projects or posters | WG-1, WG-6, FX-5 | 3D gallery or infinite canvas, with list fallback |
| Gallery of related categories/destinations | FX-7, SW-6 | Accordion strips |
| Data / editorial / "technical" imagery | FX-8, FX-10 | ASCII or dither; strong identity, low accessibility load if decorative |
| Primary call-to-action button | FX-4 (hero CTA only), SW-7 | One hero-grade button per site |
| General polish layer | SW-3, SW-4, SW-5, SW-7 | Parallax subtle, scroll reveals, cursor, micro-interactions |

### Image-presentation chooser (use when the task is "show images")

| Image type | Pick | Avoid |
|---|---|---|
| Personal/portrait photo | FX-9 depth parallax, SW-3 gentle parallax | FX-8 ASCII (anonymises), heavy distortion |
| Photo of a person as a "tech/AI" persona | FX-6 particle portrait | Use on a healthcare/trust brand |
| Product shots | WG-3, FX-1, FX-3 | Particle effects that hide detail |
| Set of 4-7 categories or destinations | FX-7 accordion | More than 8 panels |
| Portfolio projects (6-20) | FX-5 spiral, WG-6 infinite canvas, SV-10 | Spiral with long project titles |
| Archive / hundreds of items | WG-6 infinite gallery | Anything needing equal-weight scanning |
| Scattered editorial photography | SW-6 media showcase, SW-4 scroll reveal | Static grids with no entrance |
| Video hero | HR-5 (masked in shape), PL-6 (clip open) | Autoplay with sound, unmuted |
| Before/after or transformation | FX-2 | Not comparable images |

## 3. Constraint filters

| Constraint | Prefer | Avoid or degrade |
|---|---|---|
| Mobile-first audience | PL-*, HR-1/2/3/6/7, NV-2/5/8/10, FT-1/2/4, SV-4/8 (tap) | WG-*, FX-4, FX-10, SV hover-only patterns without tap alternative |
| SEO-critical content | CSS/GSAP DOM-based styles | Canvas-only copy (WG-*, FX-8) |
| Low-end devices | clip-path, transform, opacity only | Large `backdrop-filter`, `MeshTransmissionMaterial`, particles > 200k, full-screen shaders |
| Accessibility regulated | Provide reduced-motion variants for every style; keep native links/buttons | Flashing (FX-10), hover-only information |
| Small team / short deadline | CSS-first: FT-4, SV-4, SV-9, FX-7, NV-5 | WebGL styles |
| Big hero budget | WG-*, FX-3/6/9/10 | Layering with a heavy preloader |
| Single-page site | PL, HR, SW, SV, FT, NV (no PT) | PT-* (no route change) |
| Static host, no JS framework | CSS View Transitions (cross-document), GSAP vanilla | SPA-only router tricks |

Difficulty scale: 1 CSS only; 2 GSAP basic; 3 GSAP timeline plus router or ScrollTrigger pinning; 4 shaders/WebGL basics; 5 production 3D pipeline. Perf risk: L / M / H.

## 4. Foundations (apply to every style)

### 4.1 Baseline stack
- **Animation:** GSAP 3 with ScrollTrigger, Flip, SplitText, DrawSVG, CustomEase. (As of GSAP 3.13 all plugins are free; verify the current licence on gsap.com before shipping commercial work.)
- **Smooth scroll:** Lenis, connected to ScrollTrigger:
  ```js
  const lenis = new Lenis();
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  ```
  Stop Lenis (`lenis.stop()`) while menus, modals or preloaders lock scroll.
- **Route transitions (multi-page):** Barba.js, Swup or Taxi with GSAP; or the native **View Transitions API** (same-document `document.startViewTransition()`; cross-document with `@view-transition { navigation: auto; }` plus `::view-transition-old(root)` / `::view-transition-new(root)` styling). Prefer native where browser support satisfies the audience; fall back to instant navigation.
- **React/Next:** Motion (`motion/react`) with `layout` / `layoutId` for shared-element morphs; GSAP via `useGSAP`; View Transitions through the framework router.
- **3D/WebGL:** Three.js, React Three Fiber + drei, or OGL (lightest). Postprocessing only when needed. Rapier for physics.
- **Vector/structure helpers:** SVG masks and `clip-path` (cheap, GPU-friendly), CSS `position: sticky`, CSS scroll-driven animations (`animation-timeline: scroll()/view()`) as a progressive enhancement.

### 4.2 Motion tokens (start here, then tune)
| Token | Value | Use |
|---|---|---|
| `ease-out-expo` | `cubic-bezier(0.16, 1, 0.3, 1)` / GSAP `expo.out` | Entrances, drawers, reveals |
| `ease-in-out-quart` | `cubic-bezier(0.76, 0, 0.24, 1)` / GSAP `power4.inOut` | Wipes, curtains, page transitions |
| `ease-hover` | `cubic-bezier(0.25, 1, 0.5, 1)` | Hover reveals |
| `ease-spring-soft` | GSAP `back.out(1.4)` / Motion spring `{stiffness:300,damping:24}` | Bounce on morph menus |
| Duration: micro | 0.15-0.35 s | Hovers, buttons |
| Duration: nav open/close | 0.5-0.9 s (close faster than open) | Menus |
| Duration: section/route | 0.8-1.4 s total (stagger inside) | Transitions |
| Duration: preloader | <= 3.5 s total | Never block longer than needed; release on real load |
| Stagger | 0.04-0.12 s per item | Letters 0.02-0.05 |

Use a custom curve (GSAP CustomEase) as a *site signature* and reuse it everywhere.

### 4.3 Accessibility, performance, resilience (mandatory)
1. **Reduced motion:** wrap every effect: `gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', ...)`; otherwise show final state with a simple fade or none.
2. **Real HTML first:** headings, links, buttons, alt text stay in the DOM even when visuals are WebGL or masked. Canvas is decorative (`aria-hidden="true"`).
3. **Keyboard and focus:** menus trap focus when open, `Esc` closes, focus returns to trigger; hover reveals must also work on `:focus-visible` and tap.
4. **Animate only** `transform`, `opacity`, `clip-path`, and (carefully) `filter`. Avoid animating `width/height/top/left` on large elements except tiny, bounded cases (accordion panels, `grid-template-rows`).
5. **Large blur** (`backdrop-filter`, `filter: blur`) is costly: limit area, avoid stacking, provide solid-color fallback via `@supports not (backdrop-filter: blur(1px))`.
6. **Scroll lock + layout shift:** reserve scrollbar gutter (`scrollbar-gutter: stable`) when locking.
7. **Preloader integrity:** release on real asset readiness (fonts, hero media), with timeout cap; never gate content for crawlers (render content in HTML, hide with JS class only).
8. **Mobile:** replace hover with tap, reduce counts (particles, panels), lower DPR (<= 1.5-2), disable cursor effects on `(hover: none)`.
9. **Flashing:** never exceed 3 flashes/second (affects FX-10, PL transitions).
10. **Cleanup:** kill ScrollTriggers/timelines on route change (`ctx.revert()`), dispose Three.js geometries/materials/textures.
11. **Test:** Lighthouse, a 4x CPU-throttled profile, iOS Safari (sticky + `100dvh` quirks), and reduced-motion on.

### 4.4 Implementation template (every style)
1. Markup: semantic DOM with the final state visible without JS.
2. Initial state: set via a class on `<html>` (e.g. `.js-anim`) added by script.
3. Timeline: build one `gsap.timeline({ defaults: { ease } })` per effect; keep it paused and expose `play/reverse`.
4. Triggers: route events (Barba hooks), scroll (ScrollTrigger), pointer, or load.
5. Fallback and cleanup.


---

## 5. PAGE TRANSITIONS (PT) — "every click flows into the next page"

**Category use:** multi-page sites (agency, portfolio, editorial, product). Skip for single-page sites, docs/dashboards and long-form content where speed matters more than delight.
**Shared stack:** Barba.js / Swup / Taxi + GSAP; or View Transitions API. Shared hook pattern:
```js
barba.init({ transitions: [{
  name: 'default',
  async leave({ current }) { await tl.out(current.container) },   // cover or exit
  async enter({ next })    { await tl.in(next.container) },       // reveal or enter
  once({ next })           { tl.intro(next.container) }           // first load
}]});
```
Rules: lock pointer events during the transition; scroll to top between `leave` and `enter`; re-init scripts and ScrollTriggers in `afterEnter`; keep total time 0.8-1.4 s; always provide a `prefers-reduced-motion` instant/fade variant.
**Shared references:** Codrops "Creating Custom Page Transitions in Astro with Barba.js and GSAP" (six transitions modelled on award sites) https://tympanus.net/codrops/2026/04/08/creating-custom-page-transitions-in-astro-with-barba-js-and-gsap/ · demo https://page-transitions-astro-barba-gsap.crnacura.workers.dev/ · code https://github.com/Ibaliqbal/codrops-barbajs-page-transition · Chrome View Transitions https://developer.chrome.com/docs/web-platform/view-transitions · MDN https://developer.mozilla.org/docs/Web/API/View_Transition_API · Barba https://barba.js.org/docs/getstarted/basic-transition · Swup https://swup.js.org/getting-started/animations/ · Osmo page-transition course https://www.osmo.supply/product/page-transition-course

### PT-1 · Blue scribble
- **Look/choreography:** On click a thick hand-drawn brand-colour line scribbles across the whole viewport, covering the old page; as the scribble finishes/erases it uncovers the new page. Source: Dutch studio site ("WIJ ZIJN MAKERS"; domain unconfirmed).
- **Best for:** playful agencies, creative studios, illustration/kids/food brands, hand-made identities. **Avoid:** legal, finance, medical, enterprise B2B.
- **Plan:** (1) Draw a looping scribble as one SVG `<path>` with a very thick `stroke` in brand colour, `vector-effect: non-scaling-stroke`, sized to overshoot the viewport. (2) On `leave`, animate `stroke-dashoffset` from length to 0 (DrawSVG) over ~0.9 s `power2.inOut`. (3) When covered, swap the container and reset scroll. (4) On `enter`, reverse by drawing the *end* (`drawSVG: '100% 100%'`) so the line "scribbles out" while the new page is below. (5) Optional: tiny sticker/doodle elements popping with `back.out`.
- **Tech:** SVG, GSAP DrawSVG, Barba/Swup. **Cost:** diff 2, perf L.
- **References:** the Codrops Astro+Barba demo (transition 5 draws an SVG stroke across the screen); DrawSVG docs https://gsap.com/docs/v3/Plugins/DrawSVGPlugin/ ; CodePen https://codepen.io/Cristian-M/pen/MWzRYWM
- **Gotchas:** author the path at 16:9 and use `preserveAspectRatio="xMidYMid slice"` so it covers portrait; make the scribble colour contrast with both pages.

### PT-2 · Fade and sweep
- **Look:** Old page fades out while a soft dark gradient sweeps across the screen; new page fades in under the sweep. Source: ICOMAT (https://www.icomat.co.uk/, confirmed).
- **Best for:** premium tech, engineering, automotive/aerospace, any dark and cinematic brand. Safest, most universal transition. **Avoid:** very playful brands.
- **Plan:** (1) Fixed overlay `div` with `linear-gradient(90deg, transparent, #000 40%, #000 60%, transparent)` sized 200% width. (2) `leave`: fade old container to opacity 0.3 while overlay translates left→right (`xPercent: -100 → 100`), 0.9 s `power3.inOut`. (3) Mid-sweep swap containers. (4) `enter`: new container opacity 0→1 with slight `y: 20→0`. (5) Native option: cross-document View Transition with custom `::view-transition-old/new` keyframes plus a gradient pseudo-element.
- **Tech:** GSAP or View Transitions. **Cost:** diff 1-2, perf L.
- **References:** Codrops Astro+Barba default transition; Chrome VT docs.
- **Gotchas:** keep gradient subtle; avoid banding by adding 2% noise overlay.

### PT-3 · Color stack
- **Look:** Old page moves down, shrinks and fades; coloured layers stack; the new page enters from the bottom. Source: MindMarket (https://mindmarket.com/, confirmed; GSAP + DatoCMS).
- **Best for:** colourful brands with strong palettes, SaaS marketing, education, consultancies. **Avoid:** monochrome luxury (colour is the point).
- **Plan:** (1) Per-page colour token (`data-theme-color`). (2) `leave`: old container `scale: 0.92, y: 8vh, opacity: 0.4` over 0.8 s while 2-3 colour layers (next page colours) rise with 0.08 s stagger. (3) `enter`: new container from `yPercent: 100 → 0`, radius `32px → 0`. (4) Remove layers; refresh ScrollTrigger.
- **Tech:** GSAP, Barba/Taxi. **Cost:** diff 2-3, perf L-M.
- **References:** Codrops Astro+Barba (current page scales/fades while next rises); Webflow recreation https://webflow.com/made-in-webflow/website/mind-market-recreation
- **Gotchas:** the old page must be fixed-positioned during exit to avoid scroll jump; set `transform-origin: 50% 0`.

### PT-4 · Diagonal clip reveal
- **Look:** A diagonal wipe (polygon clip-path) uncovers the new page; the new page's title blurs in. Source: Estrela Studio (https://estrela.studio/, confirmed; GSAP, Astro).
- **Best for:** design studios, portfolios, fashion, editorial. **Avoid:** content-dense apps.
- **Plan:** (1) New container absolutely stacked above old with `clip-path: polygon(0 100%, 0 100%, 0 100%)` (collapsed). (2) Tween to `polygon(0 0, 140% 0, 0 100%)`-style sweeping triangle then full `polygon(0 0,100% 0,100% 100%,0 100%)` over 1 s `power4.inOut`. (3) Old container shifts `yPercent: -10` for depth. (4) Title: `filter: blur(14px)→0` and `y: 30→0`, 0.7 s, starts at 60% of the wipe.
- **Tech:** CSS clip-path, GSAP, SplitText. **Cost:** diff 2, perf L-M (blur on small text only).
- **References:** Codrops "Image Layer Animations with Clip-Path" https://tympanus.net/codrops/2023/10/31/image-layer-animations-with-clip-path (code https://github.com/codrops/LayersAnimation/) ; CSS-Tricks https://css-tricks.com/animating-with-clip-path
- **Gotchas:** polygons must have equal point counts for interpolation; overshoot beyond 100% to avoid corner gaps.

### PT-5 · Bending images
- **Look:** The next page slides up from underneath; text and images enter with staggered choreography and images appear to bend/skew as they settle. Source: a "Creative Developer" portfolio (domain unconfirmed).
- **Best for:** photographers, creative developers, image-led portfolios. **Avoid:** text-first sites.
- **Plan:** (1) Next container `yPercent: 100 → 0` with old container `yPercent: -20` parallax. (2) Images initially `skewY: 6°`, `scaleY: 1.15`, `yPercent: 20`; settle to 0 with `expo.out`. (3) Headline lines stagger up via SplitText masks (`yPercent:110→0`). (4) For true bend use WebGL planes with a vertex shader bending along Y by velocity (OGL/Three).
- **Tech:** GSAP (CSS skew version) or OGL/Three (shader version), Barba. **Cost:** diff 3 (CSS) / 4 (WebGL), perf M.
- **References:** Codrops "Scroll-Revealed WebGL Gallery with GSAP, Three.js, Astro and Barba.js" https://tympanus.net/codrops/?p=107628 ; "Seamless 3D Transitions with Webflow, GSAP and Three.js" https://tympanus.net/codrops/?p=110760
- **Gotchas:** skew can reveal edges: wrap images in `overflow:hidden` and scale them up.

### PT-6 · Clip reveal
- **Look:** Old page moves up while the new page opens out of a small centred box (inset clip-path) until it fills the screen; a marquee-style title ("Technology / Technology") slides during the reveal. Source: CoffeeTech (https://www.coffee-tech.com/, confirmed).
- **Best for:** industrial, manufacturing, hardware, architecture. Very safe and elegant. **Avoid:** none specific.
- **Plan:** (1) New container `clip-path: inset(40% 35% 40% 35% round 12px)`. (2) Tween to `inset(0% 0% 0% 0% round 0px)` 1.1 s `power4.inOut`. (3) Old container `yPercent: -15`. (4) Inside the box show an infinite marquee of the next page title (`xPercent` loop) fading out at 70%.
- **Tech:** GSAP, `clip-path: inset()`, Barba. **Cost:** diff 2, perf L.
- **References:** Codrops clip-path layers (above); Codrops "SVG Mask Transitions on Scroll" https://tympanus.net/codrops/2026/03/11/svg-mask-transitions-on-scroll-with-gsap-and-scrolltrigger/ (demo https://tympanus.net/Tutorials/SVGMaskScrollTransition/)
- **Gotchas:** animate `inset` not width/height; add `will-change: clip-path` only during the transition.

### PT-7 · Logo cover
- **Look:** A cover panel slides up from the bottom carrying a tiny animated logo; as it rises it reveals the new page underneath, then exits. Source: Dapper (https://www.dapper.agency/, confirmed).
- **Best for:** any brand with a mark: agencies, startups, SaaS. The most reusable, lowest-risk pattern. **Avoid:** none.
- **Plan:** (1) Fixed cover `div` (brand colour/dark) at `yPercent: 100`, logo SVG centred. (2) `leave`: cover `yPercent: 100 → 0` (0.7 s `power4.inOut`), logo draws or scales in. (3) Swap content while fully covered. (4) `enter`: cover `yPercent: 0 → -100` (reveals new page), logo fades slightly earlier. (5) Optional curved top edge via SVG path morph.
- **Tech:** GSAP, SVG logo, Barba/Swup. **Cost:** diff 2, perf L.
- **References:** Osmo "Pixelated page transition" https://www.osmo.supply/resource/pixelated-page-transition ; barba example https://github.com/barbajs/barba-page-transition-example
- **Gotchas:** on first load run an `once` variant (see PL-*), so the cover and the preloader share one asset.

---

## 6. SITE-WIDE MOTION CATEGORIES (SW) — "the difference between a $500 and a $20,000 website"

These seven categories are the layers of polish. Treat them as a checklist: a premium site has *some* of each, tuned subtly.

### SW-1 · Section transitions
- **Look:** Sections do not just sit one after the other: the next section arrives via curved reveal, pixel-block dissolve, heat-gradient arch, or a pinned image expanding into the next section.
- **Best for:** between hero and content, between big thematic chapters. **Avoid:** every section boundary (once or twice per page).
- **Plan:** (1) Pin the outgoing section (`ScrollTrigger pin: true, scrub: 1`). (2) Choose the mask: `clip-path: inset()` growing, SVG `<mask>` of random grid cells (pixel dissolve), or a radial/curved SVG path morph. (3) Drive with `scrub`. (4) Next section content staggers in at 60% progress.
- **Tech:** GSAP ScrollTrigger, SVG masks, Lenis. **Cost:** diff 3, perf L-M.
- **References:** Codrops SVG mask transitions (above); "Ideas for Pixel Page Transitions" https://tympanus.net/codrops/?p=71437 ; Codrops Telha Clarke case study (image expands into next section) https://tympanus.net/codrops/2026/02/25/reshaping-telha-clarkes-digital-home-from-wordmark-to-motion-system/
- **Gotchas:** pin spacing; ensure total scroll length stays bounded (<= 1.5 viewport heights per transition).

### SW-2 · Page transitions
See section 5.

### SW-3 · Parallax
- **Look:** layers move at slightly different speeds: hero photo behind a floating UI card; portrait images drifting against text.
- **Best for:** hero imagery, split layouts, team/profile pages. **Avoid:** text blocks (reading jitter), mobile at large amplitude. "Keep it subtle": 5-15% travel.
- **Plan:** (1) Wrap image in `overflow:hidden` container, scale image 1.15. (2) `gsap.fromTo(img, {yPercent:-8}, {yPercent:8, ease:'none', scrollTrigger:{trigger:container, scrub:true}})`. (3) Foreground cards get opposite or no movement. (4) CSS-native alternative: `animation-timeline: view()` with `@supports`.
- **Tech:** GSAP ScrollTrigger / ScrollSmoother / Lenis. **Cost:** diff 1-2, perf L.
- **References:** Codrops "Layered Zoom Scroll Effect with ScrollSmoother" https://tympanus.net/codrops/2025/10/29/building-a-layered-zoom-scroll-effect-with-gsap-scrollsmoother-and-scrolltrigger/ ; GSAP scroll hub https://gsap.com/scroll/ ; Codrops infinite parallax grid https://tympanus.net/codrops/2025/06/11/building-an-infinite-parallax-grid-with-gsap-and-seamless-tiling/ . Live: https://111w57.com/ , https://estrela.studio/
- **Gotchas:** use `data-speed`-style tokens (0.9/1.1), not ad-hoc numbers; disable under reduced motion.

### SW-4 · Scroll animations
- **Look:** Elements arrive as you scroll: stacked "OUR SERVICES 01/02/03" cards sliding over each other, text lines rising, images unmasking.
- **Best for:** every content section. **Avoid:** above-the-fold critical copy (render visible without waiting).
- **Plan:** (1) Define 3 reusable reveals: `fade-up`, `mask-line` (SplitText lines inside overflow hidden), `scale-image`. (2) Apply via data attributes: `data-reveal="mask-line"`. (3) `ScrollTrigger.batch` for lists. (4) Stacking cards: `position: sticky; top: calc(var(--i) * 2rem)` plus scale-down of covered card via ScrollTrigger.
- **Tech:** GSAP ScrollTrigger, SplitText, CSS sticky. **Cost:** diff 2, perf L.
- **References:** GSAP ScrollTrigger docs https://gsap.com/docs/v3/Plugins/ScrollTrigger ; stacking cards pens https://codepen.io/GreenSock/pen/MWmVwpX , https://codepen.io/GreenSock/pen/gOBqgNm ; forum thread https://gsap.com/community/forums/topic/39367-scrolltrigger-stacking-cards-animation-logic-to-create-any-effect-yes-even-yours/ . Live: https://mindmarket.com/ , https://unitedcarriers.com/
- **Gotchas:** don't re-animate on every scroll direction (`once: true`) unless scrubbed.

### SW-5 · Cursor interactions
- **Look:** Elements react to the pointer: giant "SAY HELLO" letters shift/swap as the cursor passes; text blocks swap content (e.g. IDENTITIES / SYSTEMS / GUIDELINES) on hover; custom cursor changes label.
- **Best for:** contact sections, studio sites, hover-rich lists. **Avoid:** touch devices (gate with `(hover: hover) and (pointer: fine)`).
- **Plan:** (1) Track pointer with `gsap.quickTo(el, 'x'/'y', {duration:.4, ease:'power3'})`. (2) Per-letter proximity effect: compute distance to each letter span and map to `fontVariationSettings`/`y`. (3) Custom cursor follower with state classes (`is-link`, `is-media`). (4) Magnetic buttons: offset by 20-30% of pointer delta inside bounds.
- **Tech:** GSAP quickTo, Motion `useMotionValue`, variable fonts. **Cost:** diff 2, perf L.
- **References:** Codrops "Hover animations for terminal-like typography" https://tympanus.net/codrops/2024/06/19/hover-animations-for-terminal-like-typography/ ; "Letter Effects and Interaction Ideas" https://tympanus.net/codrops/2017/07/05/letter-effects-and-interaction-ideas-part-2/ ; Motion magnetic example https://motion.dev/examples/react-cursor-magnetic ; Codrops crosshair cursor https://tympanus.net/codrops/2021/05/26/how-to-code-a-crosshair-mouse-cursor-with-distortion-hover-effect/
- **Gotchas:** keep native cursor visible on forms; never hide the system cursor on text inputs.

### SW-6 · Media showcase
- **Look:** Photos/videos get a real entrance: scattered floating photos on a dark field, drifting at different depths and revealing as you scroll.
- **Best for:** story/about sections, nonprofit and culture sites, brand galleries. **Avoid:** where users need to compare images in a grid.
- **Plan:** (1) Absolutely position 6-10 images with different sizes/z-depth (`data-depth`). (2) Each: `scale 0.8→1`, `opacity 0→1`, `y` offset by depth, scrubbed. (3) Pin the container and sequence images with a timeline. (4) Add a click-to-open overlay with GSAP Flip for the focus state.
- **Tech:** GSAP ScrollTrigger + Flip. **Cost:** diff 3, perf M (many large images: use `loading=lazy`, `srcset`).
- **References:** Codrops "Infinite GSAP Scroll Gallery with Parallax and Flip" https://tympanus.net/codrops/2026/07/30/building-an-infinite-gsap-scroll-gallery-with-parallax-and-flip-transitions/ ; Awwwards image-grid scroll ideas https://www.awwwards.com/inspiration/scroll-animation-ideas-for-image-grids ; Motion scroll image reveal https://motion.dev/examples/react-scroll-image-reveal
- **Gotchas:** provide alt text and a non-animated grid fallback.

### SW-7 · Micro-interactions
- **Look:** Small reactions: card lift, button fill, icon nudge, underline draw, click ripple, focus ring animation.
- **Best for:** everything interactive. **Avoid:** over-animating primary form controls (they must feel instant).
- **Plan:** (1) Define 4 tokens: `hover-lift`, `button-fill`, `underline-draw`, `press-scale(.97)`. (2) Use CSS transitions (0.2-0.35 s `ease-hover`). (3) Magnetic or springy ones with Motion. (4) Audit: every clickable element must have hover, active and focus states.
- **Tech:** CSS, Motion, GSAP. **Cost:** diff 1, perf L.
- **References:** Motion examples https://motion.dev/examples ; magnetic pull https://motion.dev/ui/components/magnetic-pull ; Hover.dev on 21st.dev https://21st.dev/@TomIsLoading/library/hover-dev . Live: https://unitedcarriers.com/ , https://telhaclarke.com.au/
- **Gotchas:** don't hide state changes in colour only (accessibility).

---

## 7. PRELOADERS (PL) — "you only have a few seconds to get someone excited"

**Key insight from the reel:** most great preloaders are simply *a short logo animation* that hands off to the hero. Cheap, and instantly premium.
**Category rules:** total <= 3.5 s; progress is real (fonts + hero media), with a minimum display of ~1.2 s so it never flashes; show once per session (`sessionStorage`); lock scroll while active; content must exist in HTML for crawlers; skip entirely under reduced motion (fade only).
**Shared stack:** GSAP timeline + SplitText + CustomEase + Flip (to carry the logo into the header/hero position). Hand-off pattern:
```js
const tl = gsap.timeline({ defaults:{ ease:'power4.inOut' }, onComplete: () => { lenis.start(); document.documentElement.classList.add('is-loaded'); } });
tl.from('.loader__logo', { yPercent:100, duration:.8 })
  .to('.loader__logo', { yPercent:-100, duration:.6 }, '+=.3')
  .to('.loader', { yPercent:-100, duration:1 }, '<.1')
  .from('.hero__title .line', { yPercent:110, stagger:.08, duration:1, ease:'expo.out' }, '-=.6');
```
**Shared references:** Codrops Telha Clarke case study (two-step wordmark loader; GSAP, ScrollTrigger, Lenis, Taxi) https://tympanus.net/codrops/2026/02/25/reshaping-telha-clarkes-digital-home-from-wordmark-to-motion-system/ · Codrops stagger text reveals https://tympanus.net/codrops/2020/06/17/making-stagger-reveal-animations-for-text/ · Codrops intro image trail https://tympanus.net/codrops/2022/05/03/image-trail-animation-for-an-intro/ · DEV "sleek preloader with GSAP timeline" https://dev.to/israelmitolu/how-to-create-a-sleek-preloader-animation-using-gsap-timeline-41ob · Webflow loader with Flip https://webflow.com/made-in-webflow/website/loader-with-gsap-timeline-and-flip · Awwwards Fluid Glass intro https://www.awwwards.com/inspiration/intro-animation-fluid-glass · Awwwards "pre-loader monolith" https://www.awwwards.com/inspiration/pre-loader-monolith · The details.so library has ~260 preloaders (https://www.details.so/inspo).

### PL-1 · Portfolio zoom
- **Look:** While loading, all project thumbnails tile onto the screen; the camera then "dives" (scale-up) into the first project, which becomes the hero.
- **Best for:** portfolios, studios, galleries, photographers: the loader *is* the pitch. **Avoid:** sites without strong imagery; slow connections (images must preload).
- **Plan:** (1) Preload 8-16 thumbnails (low-res). (2) Place in a grid with random stagger fade/scale-in (0.04 s apart). (3) Use GSAP Flip: record state of the first thumbnail, re-parent to hero container, `Flip.from(state, {scale:true, duration:1.2, ease:'power4.inOut'})`. (4) Other thumbnails fade out. (5) Hero headline reveals.
- **Tech:** GSAP Flip, image preloading. **Cost:** diff 3, perf M.
- **References:** Webflow Flip loader (above); Codrops infinite scroll gallery with Flip https://tympanus.net/codrops/2026/07/30/building-an-infinite-gsap-scroll-gallery-with-parallax-and-flip-transitions/
- **Gotchas:** keep the thumbnails the same aspect as the hero crop to avoid a pop; domain of the reel's site unconfirmed.

### PL-2 · Slice letters
- **Look:** The studio name appears in horizontally sliced/glitched letters that resolve into clean type, then lift up to reveal the site. Source: Telha Clarke (https://telhaclarke.com.au/, confirmed).
- **Best for:** architecture, design studios, fashion, type-led brands. **Avoid:** long names (> 18 characters on mobile).
- **Plan:** (1) Render name twice-sliced: split into 4-6 horizontal bands with `clip-path: inset(top 0 bottom 0)` clones. (2) Offset bands on X (`±8vw`) and animate to 0 with stagger. (3) Add subtle scale jitter then settle. (4) Whole word `yPercent: -100` while the page below un-clips. (5) Variable fonts: animate `wdth`/`wght` for a bonus.
- **Tech:** GSAP, SplitText (chars), clip-path. **Cost:** diff 3, perf L.
- **References:** Codrops Telha Clarke write-up (above).
- **Gotchas:** keep the accessible name in a single visually-hidden element; clones `aria-hidden`.

### PL-3 · Curtain lift
- **Look:** A solid-colour screen with a centred logo/title ("111 / W / 57"); the background panel lifts up like a curtain revealing the hero, taking the logo with it; hero text then enters. Source: 111 W 57 (https://111w57.com/ confirmed; the preloader detail itself not verified).
- **Best for:** real estate, luxury, hospitality, architecture. Extremely elegant and simple. **Avoid:** loud brands.
- **Plan:** (1) Curtain `div` full-screen with neutral/brand colour; logo stacked vertically in serif. (2) Wait for readiness. (3) Curtain and logo both `yPercent: -100` (same tween) with `power4.inOut`, 1.1 s. (4) Hero image scale `1.15 → 1` for settling. (5) Hero text via mask-line reveal.
- **Tech:** GSAP. **Cost:** diff 1-2, perf L.
- **References:** Awwwards "pre-loader monolith" (curtain-style); Codrops stagger reveals.
- **Gotchas:** keep the curtain colour equal to the page's first screen for a seamless first paint.

### PL-4 · Gradient sweep
- **Look:** The logo draws in line-by-line, then a gradient swipe-and-fade reveals the hero. Source: ICOMAT (https://www.icomat.co.uk/, confirmed).
- **Best for:** dark premium, engineering, materials, automotive. **Avoid:** light playful brands.
- **Plan:** (1) Logo split into lines/paths; reveal each via `clip-path`/stroke with 0.12 s stagger. (2) A gradient overlay (`linear-gradient` from black to transparent) translates across with `xPercent`. (3) Overlay and loader fade out; hero `opacity 0→1`, `scale 1.05→1`. (4) Tie into PT-2 so route and load feel identical.
- **Tech:** GSAP, SVG logo. **Cost:** diff 2, perf L.
- **Gotchas:** avoid animating huge gradient `background-position`; translate an element instead.

### PL-5 · Spinning cube
- **Look:** A tiny icon (cube/dot) spins, then slides left to make space for the wordmark; then the hero rises from the bottom and zooms in. Source: Fluid Glass (https://fluid.glass, confirmed; intro credited to Exo Ape on Awwwards).
- **Best for:** startups, product studios, architecture/materials. **Avoid:** nothing specific.
- **Plan:** (1) Icon rotates with CSS 3D or Three.js mini-scene (`rotateY` 360°). (2) Icon `x: -50%` while wordmark width/opacity expands (use Flip or `clip-path` reveal). (3) Hero rises `yPercent: 100→0` and `scale 0.9→1` (zoom). (4) Loader fades.
- **Tech:** GSAP, CSS 3D or Three.js. **Cost:** diff 3, perf L-M.
- **References:** Awwwards Fluid Glass intro https://www.awwwards.com/inspiration/intro-animation-fluid-glass ; case study https://www.awwwards.com/fluid-glass-case-study.html
- **Gotchas:** a 3D icon as inline SVG/CSS is enough; avoid loading Three.js just for the loader.

### PL-6 · Blurred clip
- **Look:** The hero video opens through an expanding clip with fine easing while text enters simultaneously; a brief blur-to-sharp on the video. Source: a vodka brand ("Born From The Untouched Wilderness"; domain unconfirmed).
- **Best for:** beverage, travel, film, luxury product with strong video. **Avoid:** weak/low-res video.
- **Plan:** (1) Video `clip-path: inset(48% 40% 48% 40%)` + `filter: blur(12px)`. (2) Tween to `inset(0)` and `blur(0)` over 1.4 s with CustomEase (slow-start, long tail). (3) Headline lines enter at the same time with 0.08 s stagger. (4) Preload poster, start video muted + `playsinline`.
- **Tech:** GSAP CustomEase, `<video>`. **Cost:** diff 2, perf M (blur on video).
- **Gotchas:** keep blur radius <= 12px and short duration; poster frame must match first video frame.

### PL-7 · Hero drop
- **Look:** Brand-colour screen with animated logo; as the logo moves up, the hero drops in from the top and the title enters at the bottom. Source: Joby (https://www.jobyaviation.com/, confirmed).
- **Best for:** mobility, SaaS, aviation, any bold single-colour brand. **Avoid:** photo-light brands.
- **Plan:** (1) Loader bg = brand colour; logo SVG draws. (2) Logo `yPercent: -150` while hero `yPercent: -100 → 0` (opposite direction creates the "drop"). (3) Hero card has rounded bottom corners revealing brand colour beneath (as in the reel). (4) Title/subtitle `y: 40 → 0` after settle.
- **Tech:** GSAP. **Cost:** diff 2, perf L.
- **Gotchas:** ensure the hero image's focal point survives 100dvh vs address-bar changes.

---

## 8. HERO SECTIONS (HR) — "you don't need much more than that to have a premium hero"

**Category rules:** the hero must be usable immediately (headline + CTA visible without waiting more than ~1.5 s after load); LCP image/video preloaded; the animation is the *entrance* or a *scroll behaviour*, not decoration. Pair HR styles with PL logo hand-offs when the brand has a mark.
**Shared stack:** GSAP + ScrollTrigger (scrub) + SplitText; CSS clip-path/mask; Lenis.

### HR-1 · Expanding hero reveal
- **Look:** Short logo animation, then a small framed window grows into the full hero. Source: underground-mining/industrial brand ("Your trusted partner in underground mining"; domain unconfirmed). Same site shows NV-10.
- **Best for:** heavy industry, mining, energy, infrastructure, cinematic brand films. **Avoid:** text-heavy heroes.
- **Plan:** (1) Hero media container `width: 28vw; height: 34vh; border-radius: 16px; clip/position: center`. (2) After logo anim, tween to `100vw/100vh`, radius 0 (or animate `clip-path: inset()` instead of size). (3) Content (nav, headline, CTA) fades in at 70%. (4) Scroll variant: scrub the same tween as the user scrolls (pinned).
- **Tech:** GSAP (`clip-path: inset(...)` preferred), optional Flip. **Cost:** diff 2, perf L.
- **References:** Codrops ImageExpansionTypography https://github.com/codrops/ImageExpansionTypography ; expandable video block with GSAP https://medium.com/@bogdanfromkyiv/expandable-video-block-with-gsap-6b4b4cea98c4 ; CodePens https://codepen.io/GreenSock/pen/VwajbQj , https://codepen.io/joebentaylor/pen/PwWKBrX
- **Gotchas:** keep video object-fit cover and scale the inner video slightly opposite (1.2→1) for parallax.

### HR-2 · Shrinking hero
- **Look:** Classic full-bleed hero that shrinks into a rounded card as the user starts scrolling, exposing the next section's background ("You're a doctor. Not a machine.").
- **Best for:** healthcare, SaaS, consumer apps, editorial brands; works well on mobile. **Avoid:** when the hero must stay full-bleed.
- **Plan:** (1) Hero wrapper `position: sticky; top:0; height:100svh`. (2) ScrollTrigger scrub: `scale: 1 → 0.9`, `borderRadius: 0 → 32px`, `y` slightly. (3) Next section overlaps with `margin-top:-100svh`-style stacking. (4) Inner image counter-scales (1.1→1). (5) CSS-only alternative: scroll-driven animations (`animation-timeline: view()`).
- **Tech:** GSAP ScrollTrigger or CSS scroll-driven animations. **Cost:** diff 2, perf L.
- **References:** CodePen https://codepen.io/Mocni/pen/bNEmMBN ; 21st.dev hero-scrub https://21st.dev/@jean.duthil13/components/hero-scrub ; Chrome shrinking header on scroll https://developer.chrome.com/docs/modern-web-guidance/guides/ui-atoms/shrinking-header-on-scroll
- **Gotchas:** use `100svh`; avoid `overflow:hidden` on ancestors that breaks `sticky`.

### HR-3 · Minimal hero reveal
- **Look:** Quick logo animation, a small swipe, hero fades in. Super simple. Source: ICOMAT (https://www.icomat.co.uk/).
- **Best for:** any brand wanting restraint; the default recommendation for B2B and technical products. **Avoid:** brands needing high-energy first impression.
- **Plan:** (1) Dark loader with logo fade-up (0.6 s). (2) Swipe: `scaleX` line or gradient across. (3) Hero `opacity 0→1`, image `scale 1.08→1`, headline mask-lines 0.08 s stagger. (4) Total 1.8-2.2 s.
- **Tech:** GSAP. **Cost:** diff 1, perf L.

### HR-4 · Bold typography reveal
- **Look:** Logo fills (progress as fill), loading screen slides up, and a massive wordmark (e.g. "SCRIBE") dominates the hero. Source: Better Off / SCRIBE (https://betteroff.studio/ title confirmed; the SCRIBE credit unconfirmed).
- **Best for:** studios, subscription design services, fashion, campaigns, startups with a short punchy name. **Avoid:** long brand names; low-contrast palettes.
- **Plan:** (1) Fit the word to container width using `font-size: 22vw` or a fit-text routine (SVG `<text textLength>`). (2) Loader: logo SVG filled via `clip-path`/`linearGradient` progress. (3) Loader `yPercent:-100`. (4) Letters rise with SplitText chars stagger 0.03 s (`yPercent:100→0`, overflow hidden). (5) Supporting copy and CTA fade last.
- **Tech:** GSAP SplitText, fluid type (`clamp`, `vw`). **Cost:** diff 2, perf L.
- **References:** Codrops stagger reveal https://tympanus.net/codrops/2020/06/17/making-stagger-reveal-animations-for-texts/
- **Gotchas:** huge type must still reflow on mobile: test 320 px; keep a real `<h1>`.

### HR-5 · Abstract video hero
- **Look:** Straightforward layout (text left); on the right a video plays *inside an abstract blob/shape* mask. Source: "Orchid" assistant landing page (identity unconfirmed; the Awwwards "Orchid" entry resolved to a Framer template, so treat as a pattern).
- **Best for:** AI/SaaS products, wellness, fintech with a soft brand; shows motion without a busy photo. **Avoid:** brands needing literal product imagery.
- **Plan:** (1) Create the shape as SVG path (`<clipPath>`/`<mask>`) or CSS `mask-image: url(shape.svg)`. (2) Place muted looping `<video>` (webm + mp4, poster). (3) Optional gentle morph of the mask path (GSAP MorphSVG/flubber or CSS `d: path()`). (4) Soft blur gradient fallback image.
- **Tech:** CSS mask / SVG clipPath, `<video>`. **Cost:** diff 2, perf M.
- **References:** web.dev clipping/masking https://web.dev/learn/css/paths-shapes-clipping-masking ; CSS-Tricks https://css-tricks.com/?p=270378 ; CodePen https://codepen.io/rboyce/pen/jOxYgQL
- **Gotchas:** compress video (< 2 MB loop), `prefers-reduced-motion` shows poster.

### HR-6 · Animated logo reveal
- **Look:** Letters slide into place one by one, then the entire logo moves up to reveal the website beneath. Source: Telha Clarke (https://telhaclarke.com.au/). Author's stated favourite.
- **Best for:** studios, architects, boutique agencies. This is the highest-premium-per-effort entry. **Avoid:** brands without a distinctive wordmark.
- **Plan:** (1) Split wordmark into chars. (2) `yPercent:110→0` with 0.04 s stagger. (3) Slice/jitter flourish (see PL-2). (4) Wordmark + loader `yPercent:-100`; hero image revealed through a rising white/black panel. (5) Wordmark may Flip into the nav logo.
- **Tech:** GSAP SplitText + Flip. **Cost:** diff 2-3, perf L.
- **References:** Codrops Telha Clarke case study (loader and `revealTitle`).

### HR-7 · Circular hero reveal
- **Look:** A quick circular reveal (clip-path circle grows from centre) with a subtle text animation and a good display font. Source: United Carriers (https://unitedcarriers.com/ confirmed; GSAP, Three.js, Webflow).
- **Best for:** logistics, transport, B2B services, sustainability: confident geometry, low risk. **Avoid:** nothing specific.
- **Plan:** (1) Hero `clip-path: circle(0% at 50% 50%)`. (2) Tween to `circle(72vmax at 50% 50%)` (72vmax guarantees full coverage on any aspect ratio). (3) Image `scale 1.2→1`. (4) Headline lines mask-reveal after 50%. (5) Can run on scroll (scrub) or on load.
- **Tech:** GSAP clip-path circle. **Cost:** diff 1-2, perf L.
- **References:** Webflow "circle clip on scroll" https://webflow.com/made-in-webflow/website/circle-clip-on-scroll ; "GSAP circle mask" https://webflow.com/made-in-webflow/website/gsap-circle-mask ; CodePen https://codepen.io/GreenSock/pen/QWJBjRO ; GSAP forum https://gsap.com/community/forums/topic/32322-clip-path-to-gsap-animation
- **Gotchas:** use `at` coordinates from the click/CTA position for a more intentional feel.

---

## 9. NAVIGATION (NV) — "navigations you've probably never seen"

**Category rules:** 4-7 primary links work best for the dramatic styles; the button must be a real `<button aria-expanded aria-controls>`; menu is `role="dialog"`/`nav` landmark with focus trap, `Esc` to close, scroll lock (`lenis.stop()`), focus return; staggered link reveal (mask-line, 0.05 s) after the container finishes opening; closing is ~30% faster than opening; mobile uses the same pattern or a simplified sheet.
**Shared stack:** GSAP timelines (`.reversed()` toggle) + CustomEase, GSAP Flip for button→panel morphs, or Motion `layout`/`layoutId` in React.
**Shared references:** Osmo "Side Navigation with Wipe Effect" (staggered colour panels, GSAP + CustomEase) https://osmo.supply/resource/side-navigation-with-wipe-effect · Codrops "Expanding Rounded Menu Animation" https://tympanus.net/codrops/2022/03/15/expanding-rounded-menu-animation · Codrops "Playful Clip Menu with easeReverse" https://tympanus.net/codrops/2026/04/22/a-playful-clip-menu-with-gsaps-easereverse/ · GSAP Flip https://gsap.com/docs/v3/Plugins/Flip.md · Motion layout animations https://motion.dev/docs/react-layout-animations · Navbar gallery https://navbar.gallery (600+ real navbars) and Codrops write-up https://tympanus.net/codrops/discover/navbar-gallery/ · details.so has ~269 navigation examples.
**Toggle skeleton:**
```js
const tl = gsap.timeline({ paused:true, defaults:{ ease:'power4.inOut', duration:.7 } });
tl.set('.menu',{display:'block'}).fromTo('.menu__panel',{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0% 0)'})
  .from('.menu__link',{yPercent:110,stagger:.05,ease:'expo.out'},'-=.3');
btn.onclick = () => (open = !open) ? (tl.timeScale(1).play(), lenis.stop()) : (tl.timeScale(1.4).reverse(), lenis.start());
```

### NV-1 · Morphing navigation
- **Look:** Opening morphs the menu button into a panel and images stream in; clicking a link morphs again with new images (item-specific). Source: a leather/tannery site ("Accelerate Ahead"; domain unconfirmed).
- **Best for:** brands with product categories + imagery (materials, fashion, interiors). **Avoid:** > 6 links, text-only sites.
- **Plan:** (1) Panel starts as a small rounded rect matching the button rect. (2) Flip: capture button state, re-style as panel (`width/height/radius`), `Flip.from` 0.8 s `power4.inOut`. (3) Image tiles stagger-in (`clip-path: inset(100% 0 0 0)→0`). (4) On link hover/click: crossfade tile set for that link and re-morph before navigating (combine with a PT style).
- **Tech:** GSAP Flip, or Motion `layoutId`. **Cost:** diff 3-4, perf M.
- **References:** Codrops "Menu to Grid Layout Animation" https://tympanus.net/codrops/2022/09/19/menu-to-grid-layout-animation ; "Morphing Buttons Concept" https://tympanus.net/codrops/2014/05/12/morphing-buttons-concept/ ; Tuts+ button-to-modal with GSAP https://webdesign.tutsplus.com/build-a-button-to-modal-animation-with-gsap--cms-109059t
- **Gotchas:** Flip with `border-radius` needs `scale: false` and explicit sizes; keep menu content out of the Flip target to avoid distortion.

### NV-2 · Top morphing navigation
- **Look:** Navigation stays at the top; opening grows the bar into a compact menu panel with a small bounce. Source: Sunday Robotics ("Say hello to Memo"; domain unconfirmed).
- **Best for:** modern product sites with few links (3-6) and a friendly tone. **Avoid:** mega-menus.
- **Plan:** (1) Fixed bar with `border-radius: 999px`. (2) On open, tween `height` (or `clip-path`) to content height with `back.out(1.4)`; `border-radius` 999px → 24px. (3) Links fade-up (0.04 s stagger). (4) Page content gets a scrim or slight blur.
- **Tech:** GSAP or Motion springs. **Cost:** diff 2, perf L.
- **References:** Codrops Expanding Rounded Menu (add bounce ease); Motion layout https://motion.dev/docs/react-layout-animations ; Framer Unfolding Morph Menu https://www.framer.com/marketplace/components/unfolding-morph-menu/
- **Gotchas:** measure natural height with `auto` via `gsap.set(height:'auto')` then animate from px; avoid layout thrash on resize.

### NV-3 · Layered drawer
- **Look:** Menu comes down from the top in several colour layers appearing one after another, final layer holds the links. Source: Joby (https://www.jobyaviation.com/; the menu detail itself unverified).
- **Best for:** bold, saturated brands; shows palette depth. **Avoid:** muted luxury; more than 4 layers.
- **Plan:** (1) 3 absolutely positioned panels in brand colours (`yPercent:-100`). (2) Timeline: panel1 → 0, panel2 → 0 (+0.08 s), panel3 → 0; links stagger in. (3) Close in reverse with shorter durations. (4) Optional curved bottom edges via SVG path.
- **Tech:** GSAP + CustomEase. **Cost:** diff 2, perf L.
- **References:** Osmo side nav wipe (rotate to top); Freefrontend staggered curtain menu https://freefrontend.com/code/staggered-panel-curtain-menu-2026-02-03/ ; CodePen https://codepen.io/zank/pen/qBLaRNY ; Framer Staggered Menu FX https://www.framer.com/marketplace/components/staggered-menu-fx
- **Gotchas:** ensure text contrast on the final layer; set `will-change: transform` only during animation.

### NV-4 · Right side drawer (push)
- **Look:** Menu enters from the right and pushes the website over, as though it was beneath the page. Source: dark aerial-map brand site (unconfirmed).
- **Best for:** editorial, architecture, travel, nonprofit. **Avoid:** layouts with horizontal scrolling.
- **Plan:** (1) Menu fixed `right:0; width: 40vw; z-index:0` under a `.page` wrapper (`z-index:1`, `background`). (2) Open: `.page { xPercent: -40, scale: .96, borderRadius: 24px, transformOrigin: left center }`. (3) Links stagger. (4) Clicking the dimmed page closes.
- **Tech:** GSAP; CSS transform. **Cost:** diff 2, perf L-M (transforming entire page).
- **References:** Framer Push Navbar Overlay https://www.framer.com/marketplace/components/push-navbar-overlay/ ; Squarestylist push slide-out https://squarestylist.squarespace.com/squarespace/squarespace-slide-out-menu-push ; DigitalOcean full-screen menus https://digitalocean.com/community/tutorials/building-full-screen-css3-menus-with-tons-of-creative-demos
- **Gotchas:** transforming the page wrapper breaks `position: fixed` children (they become relative to the wrapper); keep fixed elements outside the wrapper or move the header into the transform.

### NV-5 · Bottom morphing navigation
- **Look:** A bar sits at the bottom of the screen; opening grows it upward into the menu. Source: dark analytics SaaS (unconfirmed).
- **Best for:** apps/dashboards-like marketing sites, mobile-first products (thumb reach). **Avoid:** sites with bottom cookie banners or chat widgets without z-index planning.
- **Plan:** (1) Fixed `bottom: 1rem; left:50%; translateX(-50%)` pill. (2) Open: height grows with `transform-origin: bottom`, radius 999→28px; menu items fade-up. (3) Backdrop scrim fades. (4) Respect iOS safe area (`env(safe-area-inset-bottom)`).
- **Tech:** Motion layout, or GSAP Flip. **Cost:** diff 2, perf L.
- **References:** Codrops Expanding Rounded Menu (mirror to bottom); 21st.dev Motion Navigation Menu https://21st.dev/community/components/unlumen/motion-navigation-menu ; Motion tutorial https://motion.dev/tutorials/react-layout-animation
- **Gotchas:** conflicts with mobile browser toolbars; test Safari bottom bar.

### NV-6 · Serif side drawer
- **Look:** A drawer grows out of the menu button, links set in an elegant serif. Source: fashion/eyewear site (unconfirmed).
- **Best for:** luxury, fashion, hospitality, wine, jewellery. **Avoid:** tech/utility brands.
- **Plan:** (1) Drawer origin at the button (`transform-origin` = button centre or `clip-path: circle(0 at btnX btnY)`). (2) Expand to full-height side panel (`clip-path: inset()` or width). (3) Links in a high-contrast serif (e.g., Canela/Cormorant style), sizes 28-44 px, italics for hovers. (4) Secondary links (account, language) small beneath.
- **Tech:** GSAP clip-path, serif webfont with `font-display: swap`. **Cost:** diff 2, perf L.
- **References:** Awwwards "Expanding menu - State Bird" https://www.awwwards.com/inspiration/expanding-menu-state-bird ; Codrops Expanding Rounded Menu ; Osmo side nav.
- **Gotchas:** compute button coords on open (not on load) to handle resize.

### NV-7 · Diagonal full screen
- **Look:** The whole website slides diagonally downward, and the full-screen menu enters on the diagonal too. Source: exo ape (agency).
- **Best for:** studios and agencies wanting a signature move. **Avoid:** content-heavy brands; > 6 links.
- **Plan:** (1) Page wrapper `x: 15vw, y: 100vh` (or `rotate:-4°`) with `transformOrigin: top left`. (2) Menu behind it with a `clip-path: polygon()` diagonal wipe (60° edge). (3) Links stagger along the diagonal direction. (4) Close reverses.
- **Tech:** GSAP; polygon clip-path. **Cost:** diff 3, perf M.
- **References:** Codrops "Fullscreen Clip Animation" https://tympanus.net/codrops/?p=70833 ; Framer Push Navbar Overlay (add y movement). No exact tutorial exists; build from NV-4 + polygon.
- **Gotchas:** test overflow scrollbars during page translate.

### NV-8 · Minimal top morph
- **Look:** A small pill at the top stretches into the menu on open; product images float around the menu. Source: "Your catalog, instantly re-shot" product site (unconfirmed).
- **Best for:** AI/SaaS and e-commerce tooling; light, airy sites. **Avoid:** heavy dark editorial.
- **Plan:** like NV-2 but with width expansion first (pill width → 560 px), then height; floating images placed around via `y` sine float and `scale 0→1` stagger.
- **Tech:** Motion `layout` or GSAP. **Cost:** diff 3, perf L.
- **References:** Codrops Expanding Rounded Menu; Motion layout tutorial; Framer Unfolding Morph Menu.
- **Gotchas:** keep the floating images decorative (`alt=""`).

### NV-9 · Page drop navigation
- **Look:** Opening the nav drops the entire page downward; the *other pages* appear above it as tall vertical cards (e.g., "By the Sea", "Evergreen", "Urban Living", "Rare Gems"), which you can click. Source: Realevate (domain unconfirmed). Author: "I've never seen such a layout."
- **Best for:** property, portfolios with a few big categories (3-5), editorial with chapters. **Avoid:** > 6 destinations; utility sites.
- **Plan:** (1) Wrap page in `.page` (`position:fixed; inset:0; overflow:auto` or translate the document root). (2) Cards container behind at top. (3) Open: `.page y: 70vh`, `scale .98`; cards `yPercent:-30→0`, stagger 0.06; hover raises a card. (4) Click card → run PT (e.g., PT-6) and navigate. (5) Esc/click on dropped page closes.
- **Tech:** GSAP, Barba. **Cost:** diff 3, perf M.
- **References:** Framer "Push Down Navigation" https://www.framer.com/marketplace/components/push-down-navigation/ (closest); Codrops Menu to Grid https://tympanus.net/codrops/2022/09/19/menu-to-grid-layout-animation
- **Gotchas:** show a clear "you are here" label; trap focus within cards; keep scroll position.

### NV-10 · Push-down drawer
- **Look:** The whole website moves down and the links appear underneath (top drawer). Author: "one of my favourite navigations." Source: the mining brand (same as HR-1).
- **Best for:** corporate/industrial and portfolio sites; very understandable. **Avoid:** none specific.
- **Plan:** (1) Menu layer fixed at top, `z-index: 0` (links in 2-3 columns). (2) `.page` `y: menuHeight (e.g. 28vh)`, rounded top corners, `box-shadow`. (3) Links stagger. (4) A visible close affordance on the page top.
- **Tech:** GSAP or CSS transforms. **Cost:** diff 2, perf L-M.
- **References:** Framer Push Down Navigation; Elegant Themes slide-down push menu https://www.elegantthemes.com/blog/divi-resources/how-to-create-a-slide-down-push-menu-in-divi ; Noble Desktop CSS slide-down nav https://nobledesktop.com/learn/web-design/slide-down-top-nav-using-only-css
- **Gotchas:** same fixed-children issue as NV-4; set menu height from content, not fixed vh, on small screens.

---

## 10. FOOTERS (FT) — "your last chance to impress your visitors"

**Category rules:** the footer must still contain complete, crawlable links (sitemap, contact, legal, social); effects are scroll-linked with limited extra scroll length; the final resting state must be a stable, readable layout; `prefers-reduced-motion` shows the final state.
**Shared stack:** CSS `position: sticky` / fixed-reveal pattern, GSAP ScrollTrigger (scrub), `backdrop-filter`, SplitText.
**Shared references:** footer gallery https://www.footer.design/ (fetched; ~66 pages) · MaxiBestOf footer section https://maxibestof.one/sections/footer (~1,200 examples) · details.so footer library (~383) https://www.details.so/inspo · Motion "Footer reveal" https://motion.dev/ui/components/footer-reveal · Osmo footer parallax https://www.osmo.supply/resource/footer-parallax-effect · Piccalil.li sticky revealing footer https://piccalil.li/blog/sticky-revealing-footer · Awwwards footer collection https://www.awwwards.com/jeje-chan/collections/footers/ · article https://www.awwwards.com/15-excellent-creative-website-footers.html
**Reveal-footer pattern (CSS):**
```css
.footer { position: sticky; bottom: 0; z-index: 0; }
main    { position: relative; z-index: 1; background: var(--bg); }
```
(or `position: fixed; z-index:-1` plus `margin-bottom` on `main` equal to footer height; add `transform: translate3d(0,0,0)` for Safari.)

### FT-1 · Frosted glass footer
- **Look:** The hero shrinks while scrolling, then the footer slides over it with a frosted blur over the imagery. Source: "The First Portuguese Coffee" (domain unconfirmed).
- **Best for:** image-led brands (coffee, travel, hospitality, outdoor) where the last view is a photo. **Avoid:** flat colour pages (nothing to blur).
- **Plan:** (1) Fixed full-bleed last-section image. (2) Footer panel `background: rgba(10,10,10,.35); backdrop-filter: blur(24px) saturate(1.2)` rising from bottom (sticky or `yPercent` scrub). (3) Content links appear with stagger. (4) Fallback solid `rgba(10,10,10,.85)` when unsupported.
- **Tech:** CSS backdrop-filter, ScrollTrigger. **Cost:** diff 2, perf M (blur area).
- **References:** web.dev backdrop-filter https://web.dev/articles/backdrop-filter ; Josh Comeau https://joshwcomeau.com/css/backdrop-filter ; Motion Footer reveal (fetched).
- **Gotchas:** nested backdrop-filters fail in Chrome when the parent has opacity/transform; keep it on one layer.

### FT-2 · Background reveal footer
- **Look:** A photo fades in behind, text turns white, then the footer card rises over it; giant wordmark at bottom. Source: Zenarate (domain unconfirmed).
- **Best for:** SaaS/B2B with a human photo; content-heavy footers. **Avoid:** photo-less brands.
- **Plan:** (1) Last section with `data-theme="light"`; sticky background image layer opacity 0→1 (scrub). (2) Heading colour tween `#111→#fff`. (3) Footer card slides over (`yPercent: 100→0`) with rounded top. (4) Wordmark at card bottom `font-size: 20vw`.
- **Tech:** ScrollTrigger scrub, color tweens. **Cost:** diff 2-3, perf L-M.
- **References:** Osmo Footer Parallax Effect (shift + dark overlay fade); Motion Footer reveal.
- **Gotchas:** contrast during mid-transition; use `mix-blend-mode` sparingly.

### FT-3 · Stretching letters footer
- **Look:** Entering the footer, the giant letters of a word ("BORING") each stretch downward to different lengths. Source: Normal is Boring (https://normalisboring.es/, confirmed).
- **Best for:** studios with a witty/bold wordmark, editorial brands. **Avoid:** long words; sites needing sober tone.
- **Plan:** (1) SplitText chars; each `transform-origin: top`. (2) Pre-assign random targets `scaleY: gsap.utils.random(1.3, 3.2)` (use serif high-contrast display font). (3) ScrollTrigger scrub from `scaleY:1`. (4) Container `overflow:hidden`; letters anchored to bottom edge so they appear to drip/stretch upward or downward consistently. (5) Hover can re-trigger.
- **Tech:** GSAP SplitText, ScrollTrigger. **Cost:** diff 2, perf L.
- **References:** No exact tutorial; Codrops text-reveal article and Osmo CodePen https://codepen.io/osmosupply/pen/pvvKezw ; Awwwards fullscreen footer text example https://www.awwwards.com/inspiration/fullscreen-footer-text-animation-and-page-transition-noxediem-creative-production
- **Gotchas:** scaling text distorts strokes: use a font with consistent stroke or `scaleY` only on display words; provide the real word text for screen readers.

### FT-4 · Parallax footer
- **Look:** Super minimal: the footer emerges from under the last section with a slight parallax, in the exact brand colour (lime green) that matches the hero asset. Source: AUAR (company confirmed; site domain unconfirmed).
- **Best for:** the universal safe choice for any site with content-rich footer. **Avoid:** none.
- **Plan:** (1) Use reveal-footer CSS (sticky/fixed under `main`). (2) Inside footer: `yPercent: -20 → 0` scrub for the parallax. (3) Footer colour = accent from the last visual.
- **Tech:** CSS + optional ScrollTrigger. **Cost:** diff 1, perf L.
- **References:** Piccalil.li sticky revealing footer (fetched); Hongkiat CSS on-scroll footer reveal https://hongkiat.com/blog/css-only-on-scroll-reveal ; Osmo footer parallax.
- **Gotchas:** Safari needs `translate3d`; footer taller than viewport breaks sticky: switch to normal flow on short screens.

### FT-5 · Blurred logo footer
- **Look:** A huge logo sits half-behind the footer; the footer blurs the part of the logo it covers. Source: dark site "Create Bold. Deliver Better." (unconfirmed).
- **Best for:** dark, product/agency sites with a strong icon. **Avoid:** logos that don't survive cropping.
- **Plan:** (1) Giant SVG logo positioned at footer top. (2) Footer panel overlaps lower half with `backdrop-filter: blur(20px)` and gradient mask (`mask-image: linear-gradient(to bottom, transparent, #000 30%)`) so the blur ramps in. (3) Optional slight logo parallax.
- **Tech:** CSS only possible. **Cost:** diff 2, perf M.
- **References:** web.dev backdrop-filter; Motion footer reveal.
- **Gotchas:** blur edge hard line: use mask to feather.

### FT-6 · Staircase footer
- **Look:** Steps slide in from both sides as you scroll, forming a stepped silhouette at the bottom of the page. Source: Viru (dark green; domain unconfirmed).
- **Best for:** agriculture, construction, architecture, mountains/terrain themes; playful structure. **Avoid:** minimalist luxe.
- **Plan:** (1) Build stepped edge as SVG polygon or 4-6 stacked blocks on each side. (2) ScrollTrigger scrub: left blocks `xPercent: -100→0`, right `100→0` staggered (outermost first). (3) Footer content sits in the centre notch. (4) On mobile reduce to 2-3 steps.
- **Tech:** GSAP stagger, SVG. **Cost:** diff 2, perf L.
- **References:** none dedicated; build from stagger-xPercent pattern (GSAP docs) or SVG polygon mask with ScrollTrigger.

### FT-7 · Hover image footer
- **Look:** Giant wordmark footer: hovering each letter turns it into a photo (letter-shaped image window). Source: HABITAT (domain unconfirmed).
- **Best for:** brand/culture agencies, creative collectives, brand-statement footers. **Avoid:** touch-only audiences (no hover; add auto-cycle).
- **Plan:** (1) Each letter is an inline-block span with `background-clip:text` and `-webkit-text-fill-color: transparent` (or SVG `<mask>`) and a `background-image` of a brand photo. (2) Default: solid fill; on `mouseenter`: swap to image (`background-size: cover`) with a quick scale. (3) On touch: cycle letters on viewport entry (IntersectionObserver). (4) Preload images.
- **Tech:** CSS background-clip text, GSAP. **Cost:** diff 2, perf L.
- **References:** Codrops "Menu Image Animation on Hover" https://tympanus.net/codrops/2020/07/01/creating-a-menu-image-animation-on-hover/ ; Framer Wordmark Footer https://www.framer.com/marketplace/components/wordmark-footer/ ; CodePen https://codepen.io/pablomgx/pen/raabaqX
- **Gotchas:** use ultra-bold letterforms so the photo is readable; provide real text for SEO.

---

## 11. SERVICES / PROJECT LIST SECTIONS (SV) — "ten services sections that don't feel like AI slop"

**Category rules:** a services list is a *list*: keep every row a real heading + text in the DOM (SEO, screen readers); hover effects need tap/focus equivalents; numbering (01, 02...) and giant section headings are recurring signature devices; use one motion idea per section (unfold, stack, expand, hover-reveal), never several.
**Pick by content:** 3-5 rich services -> SV-4, SV-3, SV-1; 5-8 services with images -> SV-8, SV-6, SV-9; process/steps -> SV-4, SV-3; project list -> SV-10, SV-5, SV-8; dark/premium -> SV-7, SV-5, SV-10; light/editorial -> SV-8, SV-9, SV-1.
**Shared stack:** GSAP ScrollTrigger (scrub, pin), CSS `position: sticky`, CSS grid `grid-template-rows: 0fr -> 1fr` for height accordions, GSAP `quickTo` for cursor follow, Flip for layout changes.
**Shared references:** Awwwards services-section example https://www.awwwards.com/inspiration/services-page-inodia · MaxiBestOf services sections (e.g. Graphic Hunters) https://maxibestof.one/sections/graphic-hunters-section-feature-cgrpr3 · details.so Features/Scroll libraries https://www.details.so/inspo · Craftwork sections https://craftwork.design/curated/sections

### SV-1 · Unfolding rows (Graphic Hunters)
- **Look:** Giant "SERVICES" heading; rows (Brand, Campaign, Content, Product...) literally *unfold* like folded paper as you scroll, each revealing its description and image thumbnails. Source: https://www.graphichunters.com/ (confirmed).
- **Best for:** creative agencies with 4-6 services and strong imagery. **Avoid:** > 7 rows, small screens (reduce to fade-up).
- **Plan:** (1) Each row `transform-origin: top center; transform: perspective(900px) rotateX(-90deg)`. (2) ScrollTrigger per row: scrub to `rotateX: 0`, preceded by `opacity` ramp, `end: '+=60%'`. (3) Row content (description, tag chips, images) fades after 70%. (4) Optional fold shading via gradient overlay opacity tied to rotation.
- **Tech:** GSAP ScrollTrigger, CSS 3D. **Cost:** diff 3, perf M.
- **References:** Codrops "3D Scroll-Driven Text Animations with CSS and GSAP" https://tympanus.net/codrops/2025/11/04/creating-3d-scroll-driven-text-animations-with-css-and-gsap/ ; "Exploring 3D Image Rotations on Scroll" https://tympanus.net/codrops/?p=116660 ; 21st.dev Unfold Services Ledger https://21st.dev/@kedhareswer/components/unfold-services-ledger.md
- **Gotchas:** `perspective` on the parent not each row to avoid inconsistent vanishing point.

### SV-2 · Diagonal entry with cursor-reactive images (Grail)
- **Look:** Section enters at a diagonal (skewed), rows scale into place and tiny images react to cursor movement; countdown/pink-purple branded UI. Source: Grail (domain unconfirmed).
- **Best for:** consumer apps, community/launch products, brands with a playful palette. **Avoid:** conservative corporate.
- **Plan:** (1) Section wrapper `skewY: 6deg -> 0` and `yPercent: 15 -> 0` scrubbed. (2) Rows `scale: .92 -> 1`, stagger. (3) Images follow cursor within row bounds via `quickTo` (`x/y` = pointer delta * 0.08) plus slight rotation. (4) Disable on touch.
- **Tech:** GSAP ScrollTrigger + quickTo. **Cost:** diff 3, perf L.
- **References:** Codrops "Sticky Grid Scroll" https://tympanus.net/codrops/?p=106424 ; Codrops hover image tutorial https://tympanus.net/codrops/2020/07/01/creating-a-menu-image-animation-on-hover/
- **Gotchas:** skew can show gaps at section edges; overscan wrapper by 5%.

### SV-3 · Horizontal-expanding rows with oversized numbers (Vooban)
- **Look:** As you scroll, rows expand horizontally; huge blue "01 / 02 / 03" numerals anchor each row. Source: Vooban (Quebec AI/software firm; domain unconfirmed).
- **Best for:** process/phase explanations (training, workshops, methodology), B2B/AI/consulting. **Avoid:** image-heavy services.
- **Plan:** (1) Each row a grid: `[number][title][detail]`. (2) Initial row width 60% / numbers 10-14vw in accent colour; scrub row to 100% width, detail text reveals (opacity + `xPercent`). (3) Stagger rows by ScrollTrigger start offsets. (4) Keep the numbers as real list markers (`<ol>`).
- **Tech:** GSAP ScrollTrigger scrub on width/`flex-basis` (few rows only) or CSS grid columns. **Cost:** diff 2-3, perf L-M.
- **References:** GSAP forum "pin stacking items with scrubbing" https://gsap.com/community/forums/topic/32904-pin-stacking-items-with-scrubbing-scrolltrigger-to-move-as-one/ ; CodePen https://codepen.io/GreenSock/pen/YzygYvM
- **Gotchas:** width animation causes layout: constrain to <= 6 rows or use `clip-path`/transform faking.

### SV-4 · Stacking rows (OH Architecture)
- **Look:** "Overview of our 6-stage process": each numbered row (01 Sketch design, 02 Design development, 03 Development application...) slides over the previous as you scroll, like stacking cards. Source: OH Architecture (Awwwards profile https://www.awwwards.com/sites/oh-architecture; real domain not extracted).
- **Best for:** processes, timelines, case-study chapters, FAQs of consequence; the most robust and accessible option. **Avoid:** many tiny rows.
- **Plan:** (1) Each card `position: sticky; top: calc(var(--i) * 1.25rem); min-height: 70vh`. (2) As the next card covers it: ScrollTrigger scrub `scale 1 -> .94`, `filter: brightness(.7)`. (3) Number "(01)" top-left, title top-right, image + copy below (as in the reel). (4) Rounded top corners reinforce stacking.
- **Tech:** CSS sticky (+ optional GSAP). **Cost:** diff 1-2, perf L.
- **References:** CodyHouse "How to stack cards" https://codyhouse.co/tutorials/how-stacking-cards ; GSAP forum https://gsap.com/community/forums/topic/33618-scrolltrigger-card-stacking/ ; CodePens https://codepen.io/enbee81/pen/MWKxrvP , https://codepen.io/tutsplus/pen/yLZBExg
- **Gotchas:** sticky fails inside `overflow: hidden` ancestors.

### SV-5 · Vertically expanding rows with image parallax (DHK Architects)
- **Look:** "All projects" rows grow vertically as you scroll, revealing project images with a parallax; dark UI. Source: DHK Architects (https://dhk.co.za, domain seen in search; behaviour not verified).
- **Best for:** architecture, real estate, studios with large project photography. **Avoid:** text-only services.
- **Plan:** (1) Rows `height: 12vh` collapsed (title only). (2) Active row (nearest viewport centre) animates to `60vh` (`grid-template-rows: 0fr -> 1fr` for the media wrapper). (3) Inner image `yPercent: -10 -> 10` scrub. (4) Other rows dim to 0.5 opacity.
- **Tech:** CSS grid transition + ScrollTrigger. **Cost:** diff 3, perf M.
- **References:** DEV "Accordion height animation with CSS grid" https://dev.to/francescovetere/css-trick-transition-from-height-0-to-auto-21de ; Stefan Judis https://www.stefanjudis.com/snippets/how-to-animate-height-with-css-grid/
- **Gotchas:** layout shifts: set `contain: layout` on rows; prevent scroll-jank by using `scrollTrigger.refresh()` after height change.

### SV-6 · Hover invert and hidden image (United Carriers)
- **Look:** "How we bring people on board": hovering a row flips it to black background / white text and reveals a hidden image. Source: https://unitedcarriers.com (confirmed).
- **Best for:** process steps, team roles, careers lists; strong contrast makes the interaction legible. **Avoid:** touch-only (add tap-to-expand).
- **Plan:** (1) Row `background: transparent`; hover/focus-visible -> `background: #000; color: #fff` (0.3 s). (2) Image container `clip-path: inset(0 100% 0 0)` -> `inset(0)` or width 0 -> 120px (`ease-hover`). (3) Arrow/number translates. (4) Keyboard focus triggers the same.
- **Tech:** CSS (+ GSAP for image). **Cost:** diff 1-2, perf L.
- **References:** Codrops hover image tutorial (above).
- **Gotchas:** don't hide essential content in the revealed image.

### SV-7 · Micro-detail hover list (Kaleida)
- **Look:** Dark list: on hover the row's text shifts, a button appears, and a video/image slides in with beautiful easing ("the little details"). Source: Kaleida (domain unconfirmed).
- **Best for:** production/creative/film studios; premium dark portfolios. **Avoid:** busy layouts.
- **Plan:** (1) Row grid with columns for title, descriptor, media slot (collapsed). (2) On hover: title `x: 24px`, descriptor fades, CTA `opacity 0->1 + y 8->0`, media slot `width: 0 -> 28vw` via `clip-path` with a custom cubic-bezier (0.22,1,0.36,1). (3) Video `play()` on hover, `pause()` + reset on leave. (4) Other rows dim.
- **Tech:** Motion/GSAP, `<video>`. **Cost:** diff 2-3, perf L-M.
- **References:** Codrops hover image tutorial; Motion layout animations https://motion.dev/docs/react-layout-animations
- **Gotchas:** lazy-load the video on first hover; muted + `playsinline`.

### SV-8 · Cursor-following image reveal (Paris by Emily)
- **Look:** Classic: hovering a row shows an image that follows the cursor, with a coloured row highlight (pastel). Source: Paris by Emily (https://www.awwwards.com/sites/paris-by-emily; real domain not extracted).
- **Best for:** tours, courses, events, menus, services with ≥1 image each; the most flexible pattern for 5-10 rows. **Avoid:** touch-only; when image is critical information.
- **Plan:** (1) Single floating `div.preview` (fixed, `pointer-events:none`). (2) Rows `mouseenter` set preview image `src`/crossfade and highlight colour; preview `scale .8->1`, rotate +-4deg. (3) `quickTo` x/y with 0.35 s smoothing; clamp to viewport. (4) Row highlight colour per-item via `data-color`.
- **Tech:** GSAP quickTo. **Cost:** diff 2, perf L.
- **References:** Codrops "Menu Image Animation on Hover" (fetched); Wix Studio Academy https://www.wix.com/studio/academy/tutorials/cursor-follow-image-reveals ; GSAP forum https://gsap.com/community/forums/topic/27593-mouse-hover-image-reveal-background-color-change/ ; DEV https://dev.to/saidmounaim/image-reveal-animation-with-html-css-and-gsap-pfd
- **Gotchas:** preload all preview images; hide on `(hover: none)` and show inline thumbnails instead.

### SV-9 · Collapsed rows that expand (Estrela Studio)
- **Look:** "What we do": rows start collapsed with title + number; hover/expand reveals description and image; sand/cream palette. Source: https://estrela.studio/ (confirmed).
- **Best for:** studios/agencies with 3-6 services; accessible with proper accordion semantics. **Avoid:** > 8 rows.
- **Plan:** (1) Use `<details>`/button-accordion semantics (`aria-expanded`). (2) Expanded panel wrapper `display:grid; grid-template-rows: 0fr -> 1fr; transition .6s`. (3) Image inside scales `1.1 -> 1` and fades. (4) Desktop hover opens, click toggles; only one open at a time (GSAP Flip for smoother reflow).
- **Tech:** CSS grid transition, GSAP Flip optional. **Cost:** diff 1-2, perf L.
- **References:** Stefan Judis grid-height snippet; Framer Reveal List - Image https://www.framer.com/marketplace/components/reveal-list-image/ ; Codrops Expanding Image Menu (concept) https://tympanus.net/codrops/2011/03/16/expanding-image-menu/
- **Gotchas:** inner element needs `overflow: hidden; min-height: 0` for 0fr to collapse.

### SV-10 · Hover enlarges and reveals extra images (Griflan)
- **Look:** "Featured Digital Work": dark list with project rows; hovering a row enlarges its thumbnails and reveals additional images. Source: Griflan (https://labs.griflan.com/ is Griflan Labs; the exact site unconfirmed).
- **Best for:** portfolios and case-study indexes with several images per project. **Avoid:** projects with a single image.
- **Plan:** (1) Each row holds 3-6 thumbs in a horizontal strip at small scale. (2) On hover: strip `scale 1 -> 1.25`, hidden thumbs `opacity 0->1, x offset -> 0` with stagger 0.04. (3) Row title color inverts. (4) Click opens case page (PT).
- **Tech:** GSAP stagger/Flip. **Cost:** diff 2, perf L-M.
- **References:** Codrops "Motion Hover Effect for a Background Image Grid" https://tympanus.net/codrops/?p=50073 ; HoverGrid repo https://www.github.com/codrops/HoverGrid

---

## 12. 3D / WEBGL SHOWCASE SITES (WG) — "websites that are 3D and absolutely insane"

**Category rules:** these are whole-site concepts, not drop-in components; use only when the brief rewards spectacle (studio, launch, product reveal, award entry); budget 4-8 weeks of senior front-end time for a production-level result; always ship a lightweight fallback.
**Shared stack:** Three.js or React Three Fiber (+ drei, postprocessing), OGL for light WebGL, GSAP ScrollTrigger and Lenis for scroll sync, Draco/Meshopt geometry + KTX2 textures, Rapier for physics, Spline/Blender for authoring.
**Shared cautions:** cap DPR at 1.5-2; one canvas (fixed) synced with DOM sections; compress assets; static poster/video fallback on mobile and low-power GPUs; honour reduced-motion with static render; real HTML for text; a visible loader (see PL-*) because payloads are heavy.
**Shared references:** R3F examples https://docs.pmnd.rs/react-three-fiber/getting-started/examples · Codrops Discover mesh3d https://tympanus.net/codrops/discover/mesh3d/ · Awwwards WebGL https://awwwards.com/websites/webgl and collection https://www.awwwards.com/teoross/collections/webgl/ · awesome-threejs https://github.com/hrithikwins/awesome-threejs · Three.js Journey https://threejs-journey.com/lessons · Lusion BTS blog https://blog.lusion.co/oryzo-bts-part-1-7-concept-and-creative-direction · Active Theory https://www.awwwards.com/sites/active-theory-v5 · luruke awesome-casestudy https://www.Github.com/luruke/awesome-casestudy

### WG-1 · Flying posters (gallery)
- **Look:** Posters spin as a carousel, then fly into a 3D gallery space as the camera moves through. Source: "Upward" (domain unconfirmed).
- **Best for:** poster/print/art portfolios, exhibitions, merch drops. **Avoid:** informational sites.
- **Plan:** (1) One plane mesh per poster (texture, `MeshBasicMaterial`). (2) Carousel: place on a circle; rotate with scroll velocity; add shader bend (vertex `z` offset by `sin`). (3) Transition: GSAP timeline moves camera along a path (author in Blender, export, or CatmullRomCurve3) into a grid/room layout. (4) Click poster -> detail overlay (DOM).
- **Tech:** R3F + drei `ScrollControls`, GSAP. **Cost:** diff 4-5, perf M-H.
- **References:** Codrops scroll-reactive 3D gallery https://tympanus.net/codrops/2026/03/09/building-a-scroll-reactive-3d-gallery-with-three-js-velocity-and-mood-based-backgrounds/ ; on-scroll 3D carousel https://tympanus.net/codrops/2025/05/07/on-scroll-3d-carousel/ ; WebGL carousel with R3F+GSAP https://tympanus.net/codrops/2023/04/27/building-a-webgl-carousel-with-react-three-fiber-and-gsap ; Blender camera path gallery https://tympanus.net/codrops/2026/07/07/building-a-scroll-driven-3d-gallery-using-a-blender-camera-path-with-three-js-and-gsap/ ; Framer flying-posters component https://marketplace.framer.com/marketplace/components/flying-posters ; Awwwards 3D galleries https://www.awwwards.com/inspiration/3d-interactive-gallery-design-threads

### WG-2 · Particle forest / world as points
- **Look:** A whole forest (or place) rendered as interactive dots; pointer disturbs it. Source: "Everywhere" (unconfirmed).
- **Best for:** environmental, spatial/scanning/LiDAR, AI and data brands. **Avoid:** sites needing literal photographic detail.
- **Plan:** (1) Convert scan/mesh to point cloud (PLY/GLB). (2) `THREE.Points` with custom `ShaderMaterial` (size attenuation, additive blending). (3) GPGPU (`GPUComputationRenderer`) for pointer forces and flow. (4) Scroll moves camera/uniforms. (5) LOD: lower count on mobile.
- **Tech:** Three.js GPGPU. **Cost:** diff 5, perf H.
- **References:** Codrops GPGPU particles https://tympanus.net/codrops/2024/12/19/crafting-a-dreamy-particle-effect-with-three-js-and-gpgpu/ ; interactive particles https://tympanus.net/codrops/2019/01/17/interactive-particles-with-three-js/ ; Phantom.land particle system https://tympanus.net/codrops/?p=96211
- **Gotchas:** > 1M points hurts mobile; overdraw cost scales with point size.

### WG-3 · Product spins on scroll
- **Look:** A product spins in 3D as you scroll, with text floating around it. Source: Oryzo cork coaster (https://oryzo.ai/, built by Lusion).
- **Best for:** single hero products, hardware launches, packaging. **Avoid:** catalogues of dozens of SKUs.
- **Plan:** (1) `useGLTF` model + HDRI environment. (2) Fixed canvas; DOM sections scroll above. (3) GSAP ScrollTrigger scrubs model rotation/position/camera between keyframes per section. (4) Text blocks pinned with scale/opacity. (5) Mobile: image sequence or video fallback.
- **Tech:** R3F + drei, GSAP. **Cost:** diff 4, perf M.
- **References:** Lusion Oryzo BTS part 1 (fetched) and part 2 https://blog.lusion.co/oryzo-bts-part-2-7-3d-design-and-motion-graphics ; Codrops cinematic 3D scroll https://tympanus.net/codrops/2025/11/19/how-to-build-cinematic-3d-scroll-experiences-with-gsap/ ; DEV R3F + GSAP https://dev.to/wawasensei/scroll-animations-with-react-three-fiber-and-gsap-273j ; Landing Love https://www.landing.love/sites/oryzo/
- **Gotchas:** keep model < 3-5 MB; use scrub smoothing.

### WG-4 · Action spiral (glass object with projects orbiting)
- **Look:** A glass object (flower-covered) at the centre; projects spiral around it. Source: dark purple studio site (unconfirmed).
- **Best for:** studio showreels, launch sites, creative technologists. **Avoid:** low-end audiences.
- **Plan:** (1) Centre object with `MeshTransmissionMaterial` + `Environment`. (2) Project planes placed on a helix (`x=cos(t)*r, y=t*h, z=sin(t)*r`). (3) Scroll rotates helix, camera follows. (4) DOM overlay for titles/links.
- **Tech:** R3F + drei. **Cost:** diff 5, perf H (transmission renders scene twice: lower samples/res, fallback cheap refraction).
- **References:** Codrops "Warping 3D Text Inside a Glass Torus" https://tympanus.net/codrops/2025/03/13/warping-3d-text-inside-a-glass-torus/ ; glass/plastic in Three.js https://tympanus.net/codrops/2021/10/27/creating-the-effect-of-transparent-glass-and-plastic-in-three-js/ ; ScrollSpiral https://github.com/ViggoZ/ScrollSpiral ; circle text on scroll https://tympanus.net/codrops/?p=86085 ; Awwwards spiral gallery https://www.awwwards.com/inspiration/3d-spiral-gallery-creative-apes-marketplace

### WG-5 · Dynamic hand (site built around 3D hand)
- **Look:** The entire site revolves around a 3D hand that interacts with the page (green hand, "JOB"). Source: Field-style site (unconfirmed).
- **Best for:** playful tools, hiring/marketplaces, tactile brands. **Avoid:** accessibility-critical contexts without pointer fallbacks.
- **Plan:** (1) Rigged GLTF hand (bones/morph targets). (2) Pointer position -> inverse-kinematic-like targets (lerp bones) or pre-baked poses blended by scroll. (3) DOM buttons react to hand proximity. (4) Optional webcam control via MediaPipe (opt-in).
- **Tech:** R3F, GLTF skeleton; MediaPipe optional. **Cost:** diff 5, perf M-H.
- **References:** Codrops "3D Hand Controller Using a Webcam with MediaPipe and Three.js" https://tympanus.net/codrops/2024/10/24/creating-a-3d-hand-controller-using-a-webcam-with-mediapipe-and-three-js/ ; https://github.com/collidingScopes/threejs-handtracking-101
- **Gotchas:** webcam needs permission and a pointer fallback; the reel's effect is probably pointer-driven rather than webcam-driven.

### WG-6 · Infinite gallery
- **Look:** An endless wall of projects that you drag in any direction; glass shards variant ("70%" red). Source: unconfirmed.
- **Best for:** archives, large portfolios, mood-board homepages. **Avoid:** when users need orderly scanning or filtering.
- **Plan:** (1) Tile grid wrapped modulo grid size around the camera (orthographic). (2) Pointer drag with inertia; wheel moves too. (3) Texture atlas/lazy-load nearby tiles only. (4) Click opens project; arrows + list view for accessibility.
- **Tech:** OGL/Three, or DOM + transforms for ~100 tiles. **Cost:** diff 4, perf M.
- **References:** Codrops "Infinite Canvas: seamless pan-anywhere image space" https://tympanus.net/codrops/2026/01/07/infinite-canvas-building-a-seamless-pan-anywhere-image-space/ ; OGL infinite auto-scrolling gallery https://tympanus.net/codrops/2021/01/05/creating-an-infinite-auto-scrolling-gallery-using-webgl-with-ogl-and-glsl-shaders/ ; circular gallery https://tympanus.net/codrops/2021/02/23/creating-an-infinite-circular-gallery-using-webgl-with-ogl-and-glsl-shaders/ ; repo https://github.com/bizarro/infinite-webl-gallery ; tag `infinite` https://tympanus.net/codrops/tag/infinite

---

## 13. NAMED CREATIVE EFFECTS (FX) — "10 website effects AI won't add unless you NAME them"

**Category rules:** each of these is a *named* effect; the prompt/spec must contain the exact name plus the choreography. Use at most 1-2 per page, placed where the content justifies them (see "Best for"). Every effect has a static fallback and a reduced-motion state.
**Prompt pattern:** `Implement FX-7 "Image accordion" for the destinations section: 5 vertical image strips, hover expands one to 60% width, others compress, labels rotate 90deg until active; 0.6s expo.out; tap-to-expand on touch; keyboard focusable; reduced-motion = no transition.`
**Shared references:** Codrops tutorials hub https://tympanus.net/codrops/ · demos by tag https://tympanus.net/codrops/demos/?tag=dithering · Maxime Heckel post-processing https://blog.maximeheckel.com/posts/post-processing-as-a-creative-medium/ · Paper Shaders https://shaders.paper.design/llms.txt and docs https://www.mintlify.com/paper-design/shaders/introduction · Unicorn Studio https://unicorn.studio/docs/getting-started/ · WebGL for Designers https://tympanus.net/codrops/?p=111205

### FX-1 · Exploded view
- **Look:** Scrolling breaks a product/dish/device apart into labeled components, then reassembles it. Source: BAAN (a Thai restaurant site; pad thai ingredients fly apart, then plate returns; domain unconfirmed).
- **Best for:** products with parts (hardware, food, cosmetics, packaging), "how it works" sections. **Avoid:** products with no meaningful components.
- **Plan:** (1) Prepare parts as separate layers: PNG/SVG cut-outs (2D version) or named nodes in a GLB (3D version). (2) Pin the section; GSAP ScrollTrigger timeline moves each part from assembled to exploded offsets (`x/y/rotate/scale` or 3D `position`), staggered. (3) Labels: DOM text with leader lines (SVG `line` drawing via DrawSVG; for 3D project positions to 2D with `vector.project(camera)`). (4) Reverse to reassemble at the end of the pin.
- **Tech:** GSAP ScrollTrigger (2D) or R3F/Three + GSAP (3D). **Cost:** diff 3 (2D) / 4 (3D), perf L / M.
- **References:** Codrops "On-scroll folding 3D cardboard box" https://tympanus.net/codrops/2022/12/13/how-to-code-an-on-scroll-folding-3d-cardboard-box-animation-with-three-js-and-gsap ; cinematic 3D scroll https://tympanus.net/codrops/2025/11/19/how-to-build-cinematic-3d-scroll-experiences-with-gsap/ ; scroll-based animations in Three.js https://tympanus.net/codrops/2022/01/05/crafting-scroll-based-animations-in-three-js/ ; R3F + GSAP https://dev.to/wawasensei/scroll-animations-with-react-three-fiber-and-gsap-273j
- **Gotchas:** bound the pin length (<= 250vh); provide a static labelled diagram on mobile/reduced motion.

### FX-2 · Before/after hero
- **Look:** A draggable divider in the hero: one side shows one hero (e.g. sketch), the other a completely different hero (photo), each with its own headline ("First a line. Then a house."). Source: Linjeverk (domain unconfirmed).
- **Best for:** transformation stories: architecture (sketch -> built), renovation, skincare, retouching, rebrand. **Avoid:** unrelated content pairs.
- **Plan:** (1) Two full hero layers stacked; top layer `clip-path: inset(0 0 0 var(--pos))`. (2) Divider handle with pointer events (`setPointerCapture`), `touch-action: pan-y`. (3) Use `<input type="range">` for accessible control (visually integrated). (4) Layers can contain full hero content, not only images. (5) Intro animation: divider sweeps 20% once to teach the interaction.
- **Tech:** CSS clip-path, Pointer Events; `img-comparison-slider` or `react-compare-image` if images only. **Cost:** diff 2, perf L.
- **References:** Emil Kowalski "The magic of clip-path" https://emilkowal.ski/ui/the-magic-of-clip-path ; Osmo before/after split slider https://www.osmo.supply/resource/before-after-split-slider ; https://www.npmjs.com/package/img-comparison-slider ; https://github.com/pndlm/react-compare-image
- **Gotchas:** keyboard arrows must move the divider; announce position via `aria-valuenow`.

### FX-3 · Liquid distortion
- **Look:** A photo ripples and melts into the next section as you scroll; liquid black-and-white ink character (ORVEL). Source: ORVEL (unconfirmed).
- **Best for:** fashion, art, music, creative studios, transitions between hero and content. **Avoid:** product detail pages needing accurate imagery.
- **Plan:** (1) Mirror DOM `<img>` into WebGL planes (OGL/Three) positioned from `getBoundingClientRect`. (2) Fragment shader displaces UVs using noise/displacement texture; strength = Lenis scroll velocity (smoothed). (3) Optional mouse-hover ripple uniform. (4) Transition between two textures with a `mix` driven by scroll progress. (5) Fallback to the DOM images if WebGL is unavailable.
- **Tech:** OGL or Three.js + GLSL, Lenis. **Cost:** diff 4, perf M.
- **References:** Codrops distortion and grain on scroll with shaders https://tympanus.net/codrops/2024/07/18/how-to-create-distortion-and-grain-effects-on-scroll-with-shaders-in-three-js/ ; gooey image hover https://tympanus.net/codrops/2019/10/23/making-gooey-image-hover-effects-with-three-js/ ; interactive WebGL hover https://tympanus.net/codrops/2020/04/14/interactive-webgl-hover-effects/ ; LiquidDistortion https://github.com/codrops/LiquidDistortion/ ; creative WebGL image transitions https://tympanus.net/codrops/2019/11/05/creative-webgl-image-transitions/
- **Gotchas:** keep DOM and canvas scroll in sync (same scroll source); reduce strength under reduced motion.

### FX-4 · Venom button
- **Look:** A hero CTA ("Get tickets") grows black tendrils that grab the cursor; the page reacts. Source: VENOM tickets site (lime green; unconfirmed).
- **Best for:** one hero CTA on event, music, gaming, streetwear or film sites. **Avoid:** repeated use, forms, B2B.
- **Plan:** (1) Native `<a>/<button>` as the hit target. (2) Draw tendrils on a canvas/SVG: N bezier "ropes" from the button to the cursor, with spring physics (verlet) or an SVG goo filter (`feGaussianBlur` + `feColorMatrix`) with blobs following via `quickTo`. (3) On click: burst + route transition. (4) Page reacts: background pulse, cursor changes to hand. (5) Disable on touch/reduced motion, falling back to a hover fill.
- **Tech:** Canvas 2D or SVG filter, GSAP quickTo. **Cost:** diff 4, perf M (goo filters repaint heavily on large areas).
- **References:** Codrops Gooey Cursor Effect https://tympanus.net/codrops/2023/06/07/gooey-cursor-effect/ ; Creative Gooey Effects https://tympanus.net/codrops/2015/03/10/creative-gooey-effects/ ; Distorted button effects with SVG filters https://tympanus.net/codrops/2016/05/11/distorted-button-effects-with-svg-filters/ ; 21st.dev liquid magnetic button https://21st.dev/@sh20raj/components/liquid-magnetic-button ; SVG metaballs https://dev.to:443/antogarand/svg-metaballs-35pj
- **Gotchas:** extremely high personality: only for brands that fit.

### FX-5 · Spiral gallery
- **Look:** Instead of a grid, projects orbit slowly around the central headline in a spiral. Source: N°31-style studio site (unconfirmed).
- **Best for:** portfolios of 8-30 visual projects; creative developers; studio homepages. **Avoid:** projects distinguished mainly by text.
- **Plan:** (1) DOM version: container `transform-style: preserve-3d`; each item `rotateY(i*step) translateZ(r)` or position along a spiral with polar coordinates; GSAP rotates the group with scroll/time. (2) WebGL version: R3F planes on a helix/ellipse around DOM headline. (3) Hover pauses the orbit and enlarges item; click opens project. (4) Reduce item count on mobile.
- **Tech:** CSS 3D + GSAP, or R3F. **Cost:** diff 3 (CSS) / 4 (WebGL), perf M.
- **References:** ScrollSpiral https://github.com/ViggoZ/ScrollSpiral (mirror https://gitee.com/mirrors_codrops/ScrollSpiral) ; Codrops scroll-reactive 3D gallery ; circle text on scroll https://tympanus.net/codrops/?p=86085 ; Framer Media Spiral Gallery https://framer.com/marketplace/components/media-spiral-gallery/ ; Awwwards spiral gallery
- **Gotchas:** items must be focusable links; pause orbit under reduced motion.

### FX-6 · Particle portrait
- **Look:** A photo of a person turns into a cloud of dots that move in 3D (cursor-reactive). Source: Kin (unconfirmed; "Hello, I'm Kin").
- **Best for:** AI, creative-technologist, personal brand sites with a tech/cyber persona. **Avoid:** healthcare, finance, anything needing trust through realism.
- **Plan:** (1) Load image to a hidden canvas; sample pixels on a grid; keep points above a luminance threshold. (2) `THREE.Points`: position from grid, size/colour from luminance, Z from a depth map (optional). (3) Vertex shader adds noise and pointer repulsion; or GPGPU for physics. (4) Scroll disperses the particles. (5) Keep the real `<img>` for fallback and accessibility.
- **Tech:** Three.js/R3F Points, GLSL. **Cost:** diff 4, perf M (50-200k points mobile cap).
- **References:** Codrops interactive particles https://tympanus.net/codrops/2019/01/17/interactive-particles-with-three-js/ ; GPGPU dreamy particles https://tympanus.net/codrops/2024/12/19/crafting-a-dreamy-particle-effect-with-three-js-and-gpgpu/ ; Phantom.land face particle system https://tympanus.net/codrops/?p=96211 ; https://github.com/jjroox/interactive-particles

### FX-7 · Image accordion
- **Look:** A row of narrow vertical image strips; hovering one stretches it open while others squeeze (Summits mountains with a giant word beneath). Source: Summits (unconfirmed).
- **Best for:** 4-7 destinations, categories, team members, collections; works great in CSS only. **Avoid:** > 8 panels, images that need detail at narrow widths.
- **Plan:** (1) Flex row, each `.panel { flex: 1; transition: flex .6s cubic-bezier(.16,1,.3,1); overflow:hidden }`. (2) `.panel:hover, .panel:focus-within, .panel.is-active { flex: 5 }` wrapped in `@media (hover:hover)`. (3) Image `object-fit: cover; object-position` tuned; label rotated `writing-mode: vertical-rl` until active. (4) Mobile: vertical stack or tap-to-expand. (5) Optional GSAP Flip for richer motion and content reveal.
- **Tech:** CSS flex (+ Flip). **Cost:** diff 1, perf L.
- **References:** Codrops Image Accordion with CSS3 https://tympanus.net/codrops/2012/06/06/image-accordion-with-css3/ ; CSSScript accordion image gallery https://www.cssscript.com/accordion-image-gallery/ ; expandable cards https://www.cssscript.com/responsive-expandable-cards-accordion-slider/ ; DEV flex hover expand https://dev.to/jqueryscript/css-accordion-slider-with-flex-hover-expand-animation-4014
- **Gotchas:** animating `flex` triggers layout: fine for <= 6 panels.

### FX-8 · ASCII animation
- **Look:** A video or image is redrawn as text characters frame by frame (the Furlong galloping horse), on a retro paper palette with typewriter type. Source: Furlong (unconfirmed).
- **Best for:** data/finance/analytics, developer tools, sports timing, editorial and retro-tech brands; also as a hero accent. **Avoid:** warm human portraits.
- **Plan:** (1) Choose method: (a) WebGL shader mapping cell luminance to a glyph atlas (best), (b) canvas 2D downsample + `fillText` per cell, (c) pre-render ASCII frames as text/sprite for static hosting. (2) Monospace font, fixed cell size; ramp like ` .:-=+*#%@`. (3) Animate by feeding video frames or an image sequence; add pointer-reveal (cursor "uncovers" the real image like in the reel). (4) Cap fps (24) and resolution on mobile.
- **Tech:** OGL/WebGL shader, canvas 2D. **Cost:** diff 3-4, perf M.
- **References:** Codrops "Creating an ASCII Shader Using OGL" https://tympanus.net/codrops/2024/11/13/creating-an-ascii-shader-using-ogl/ ; "Efecto: real-time ASCII and dithering with WebGL shaders" https://tympanus.net/codrops/2026/01/04/efecto-building-real-time-ascii-and-dithering-effects-with-webgl-shaders ; "Secrets behind rendering anything as ASCII" https://polar.sh/emilwidlund/posts/the-secrets-behind-rendering-anything-as-ascii ; video ASCII player https://github.com/Im-Rises/video-stream-ascii-player ; https://www.thisisgrow.com/labs/ascii-shader
- **Gotchas:** `aria-hidden` on the canvas; autoplay video must be muted + `playsinline`.

### FX-9 · 3D parallax (depth map)
- **Look:** A flat photo becomes 3D: foreground (the woman's hand) separates from the background, moving with the cursor (Hothouse). Source: Hothouse (unconfirmed).
- **Best for:** portraits, hero photography, team photos, lifestyle/editorial: the right choice for *personal photos*. **Avoid:** busy images with fine hair/transparency (edge tearing), mobile without gyro handling.
- **Plan:** (1) Generate a depth map (Depth Anything / MiDaS), save as grayscale PNG the same size as the photo. (2) Fragment shader: `uv += (depth - .5) * mouseOffset * strength`. (3) Smooth pointer with `quickTo`; on mobile use `DeviceOrientation` (request iOS permission). (4) Keep offset small (0.01-0.03) and optionally inpaint the background to reduce stretching. (5) Static image under reduced motion.
- **Tech:** OGL/Three/R3F or plain WebGL, GLSL. **Cost:** diff 3-4, perf L-M.
- **References:** three.js depth portrait guide https://flavioow.github.io/threejs-depth-portrait/docs/en/guide/creating-the-parallax-effect.html and getting started https://flavioow.github.io/threejs-depth-portrait/docs/en/guide/getting-started.html ; Codrops img-auto-parallax https://tympanus.net/codrops/discover/img-auto-parallax/ ; WebGPU "fake 3D" https://shi-yan.github.io/webgpuunleashed/2D_Techniques/implementing_fake_3d.html ; Framer Depth Parallax https://www.framer.com/marketplace/components/depth-parallax/

### FX-10 · Dither explosion
- **Look:** An image (eclipse, "Six minutes of night at noon") is drawn in tiny dots; scrolling bursts it into streaks of light. Source: Noon Night (unconfirmed).
- **Best for:** space/science/music/film/experimental brands; hero or story moment. **Avoid:** accessibility-sensitive audiences unless strictly slow; conservative brands.
- **Plan:** (1) Full-screen shader with ordered (Bayer) dithering using a threshold matrix (1-bit or 2-colour). (2) Scroll progress uniform drives radial stretch (`uv` polar scale), threshold offset, and streak length (radial blur sampling). (3) Lower internal resolution (DPR 1) because dithering looks better chunkier. (4) Static dithered image fallback.
- **Tech:** Three/OGL post-processing, GSAP ScrollTrigger, Lenis. **Cost:** diff 4, perf M-H.
- **References:** Codrops "Building a Real-Time Dithering Shader" https://tympanus.net/codrops/2025/06/04/building-a-real-time-dithering-shader/ ; "Interactive WebGL Backgrounds: Bayer Dithering" https://tympanus.net/codrops/2025/07/30/interactive-webgl-backgrounds-a-quick-guide-to-bayer-dithering/ ; Maxime Heckel "Art of Dithering" https://blog.maximeheckel.com/posts/the-art-of-dithering-and-retro-shading-web ; "Shades of Halftone" https://blog.maximeheckel.com/posts/shades-of-halftone/ ; https://github.com/niccolofanton/dithering-shader ; tag page https://tympanus.net/codrops/tag/dithering/
- **Gotchas:** flashing: keep bursts slow, no > 3 flashes/second; respect reduced-motion.

---

## 14. Compatible pairings (build a coherent system, not a pile of effects)

| If you choose... | Pair with | Why / rule |
|---|---|---|
| PL-3 Curtain lift | HR-3, SW-3 (subtle) | Quiet luxe system; same colour as first screen |
| PL-2 Slice letters | HR-6, PT-7 | One wordmark idea reused at load, hero and route change |
| PL-4 Gradient sweep | PT-2, HR-3 | Sweep language repeats on route change |
| PL-7 Hero drop | NV-3, PT-7 | Brand-colour system, bold |
| PL-6 Blurred clip | HR-5/video hero, FT-1 | Video brand: keep one video voice |
| PL-1 Portfolio zoom | SV-10, WG-6, FX-5 | Image-first portfolio |
| HR-2 Shrinking hero | FT-1 or FT-4, SW-4 | Scroll-led narrative: reveal at the end |
| HR-7 Circular reveal | PT-6, NV-10 | Geometric, confident B2B |
| NV-4 / NV-10 push drawers | PT-6 or PT-7 | Page already translates; use cover/clip transitions, not slides |
| NV-9 Page drop | PT-6 (clip from card) | Card -> full page continuity |
| NV-2/5/8 morph pills | PT-2, PT-7 | Small-scale nav -> calm transitions |
| NV-1 morph with images | PT-3 or PT-4 | Image colour carries into next page |
| SV-4 stacking rows | FT-4 | Sticky language ends in a sticky footer |
| SV-8 cursor reveal | FT-7 | Hover-image language repeats in footer |
| FX-9 depth parallax | HR-2, SW-3 | Human warmth + gentle motion |
| FX-3 / FX-10 shaders | PL-6 / PL-4, minimal DOM | Do not stack 3 shader effects; one signature shader |
| WG-* sites | PL-5 loader, PT-7, simple NV-2/NV-5 | Keep chrome calm so the canvas is the star |

**Do not combine:** two different transition grammars (e.g. PT-1 scribble + PT-6 clip), two push-drawers, WG-* + heavy SV scroll pins, FX-4 on multiple CTAs, a long preloader + 3D payload without progress.

## 15. Recipes by site type (a ready starting point)

| Site type | Loader | Hero | Nav | Route | Sections | Footer |
|---|---|---|---|---|---|---|
| Architecture / real estate | PL-3 | HR-3 or HR-7 | NV-4 / NV-9 | PT-6 | SV-4 or SV-5, SW-3, FX-2 (sketch-to-built) | FT-4 |
| Design studio / agency | PL-2 | HR-6 / HR-4 | NV-7 / NV-1 / NV-3 | PT-4 / PT-7 | SV-8 / SV-10, SW-5, FX-3 | FT-3 / FT-7 |
| Portfolio (individual) | PL-1 | HR-4 | NV-8 | PT-7 | FX-5 / WG-6, FX-9 (portrait), SW-6 | FT-7 |
| SaaS / AI product | PL-4 (or none) | HR-5 / HR-2 | NV-2 / NV-5 / NV-8 | PT-2 | SW-4, SV-3 (steps), SW-7 | FT-2 / FT-4 |
| Industrial / logistics / B2B | PL-4 | HR-1 / HR-7 | NV-10 | PT-6 | SV-6 / SV-4, SW-1 | FT-4 |
| Luxury / fashion / hospitality | PL-3 | HR-3 / HR-6 | NV-6 | PT-2 | FX-3, SV-9, SW-6 | FT-1 |
| Product launch / hardware | PL-5 | HR-2 + WG-3 | NV-5 | PT-7 | FX-1, WG-3 | FT-5 |
| Restaurant / food | PL-7 | HR-2 | NV-6 | PT-3 | FX-1 (exploded dish), SV-8 (menus) | FT-1 |
| Events / music / youth culture | PL-6 | HR-4 | NV-3 / NV-7 | PT-1 | FX-4 (one CTA), FX-10, WG-1 | FT-3 |
| Dev tool / data / fintech | none / PL-4 | HR-5 | NV-8 | PT-2 | FX-8 (ASCII), SW-5 | FT-5 |

## 16. Prompt templates for agents

**Naming rule:** reference `ID Name`, state the section, the trigger, the choreography (ordered), the easing/duration, the tech, fallbacks, and the verification step.

```text
Implement {ID Name} for the {section} of {site}.
Trigger: {on load | on scroll (scrub) | on hover | on route change | on click}.
Choreography (in order): 1) ... 2) ... 3) ...
Motion: durations {..}s, easing {expo.out / power4.inOut / custom bezier}, stagger {..}s.
Stack: {GSAP + ScrollTrigger + Lenis | Barba | R3F | CSS only}.
Constraints: reduced-motion = {static final state}; touch = {tap alternative}; mobile = {simplified}; keep semantic HTML/SEO.
Acceptance: no layout shift, 60 fps on throttled CPU, keyboard accessible, ScrollTriggers killed on route change.
```

Worked example:
```text
Implement HR-7 "Circular hero reveal" for the home hero of a freight-forwarding site.
Trigger: on load after PL-4 completes. Choreography: 1) hero clip-path circle(0%) at 50% 55% -> circle(72vmax) over 1.2s power4.inOut; 2) image scale 1.2->1 (1.6s expo.out); 3) headline lines mask-reveal 0.08s stagger starting at 50% of the circle; 4) nav + CTA fade in last.
Stack: GSAP + SplitText. Reduced-motion: show final state with 0.3s fade. Mobile: same, 0.9s.
```

**Design-brief-to-style prompt (for an orchestrating agent):**
```text
Given the brief, produce a Style Plan: for each section (loader, hero, nav, route, key sections, footer) choose ONE style ID from the web-design-style-library, justify with brand mood + content + audience + device mix + perf budget, list its dependencies, and flag conflicts using section 14. Output a table, then implement section by section, committing each with the style ID in the message.
```

## 17. Reference library

### 17.1 Curated inspiration libraries (the source reels' creator and peers)
- **details.so** — https://www.details.so/inspo (fetched): curated library of real production-site examples; counts seen at research time: Footer 383, Preloader 260, Hero 453, Page Transition 150, Section Transition 121, Scroll Animations 551, Navigation 269, Cursor Interaction 173, Pinned Scroll 228, Features 496, Button 179, Carousel 153. Vault with copyable code: https://www.details.so/vault . A beta "Details MCP" is advertised at https://www.details.so/mcp (lets AI tools query the library). The reels' "400 footers / 250 preloaders" match these counts closely; treat as the same library at a different date. Paid Pro tier (price at research time $9/mo).
- **footer.design** — https://www.footer.design/ (separate footer gallery; ~66 pages).
- **Navbar Gallery** — https://navbar.gallery (600+ navbars).
- **MaxiBestOf** — https://maxibestof.one/sections/footer (footers; also services/feature sections).
- **Awwwards** — inspiration pages (per-component showcases, e.g. https://www.awwwards.com/inspiration/page-transition-5), collections https://www.awwwards.com/collections/ , page-transitions collection https://www.awwwards.com/daveholloway/collections/page-transitions/ , article https://awwwards.com/page-transitions-creative-examples-resources-and-some-tips.html
- **Codrops** — tutorials/demos: https://tympanus.net/codrops/ ; tags https://tympanus.net/codrops/hub/tag/barba-js , https://tympanus.net/codrops/tag/page-transition , https://tympanus.net/codrops/hub/tag/view-transition ; Codrops Discover mesh3d https://tympanus.net/codrops/discover/mesh3d/
- **Osmo Supply** — https://www.osmo.supply/collection (GSAP/Webflow resources: page transitions, footer parallax, side navigation, before/after slider; some paid).
- **Other galleries** — Godly https://godly.website · Land-book https://land-book.com · SiteInspire https://siteinspire.com · Dark Mode Design https://darkmodedesign.com · Hoverstat.es https://hoverstat.es · Lapa Ninja https://www.lapa.ninja · Communication Arts Web Picks https://www.commarts.com/webpicks/joby-aviation · Craftwork sections https://craftwork.design/curated/sections · Muzli footers https://muz.li/inspiration/footer-design/ · Landing Love https://www.landing.love/sites/oryzo/ · inspiration directories https://uiuxshowcase.com/resources/godly-website/ and https://toools.design/blog-posts/ultimate-list-100-best-inspiration-sites-to-inspire-designers

### 17.2 Libraries and documentation
- GSAP https://gsap.com/docs/v3/ (ScrollTrigger https://gsap.com/docs/v3/Plugins/ScrollTrigger , Flip https://gsap.com/docs/v3/Plugins/Flip.md , DrawSVG https://gsap.com/docs/v3/Plugins/DrawSVGPlugin/ , scroll hub https://gsap.com/scroll/)
- Lenis (smooth scroll), Barba.js https://barba.js.org/docs/getstarted/basic-transition , Swup https://swup.js.org/getting-started/animations/ , Taxi (page transitions)
- View Transitions: https://developer.chrome.com/docs/web-platform/view-transitions and https://developer.mozilla.org/docs/Web/API/View_Transition_API
- Motion https://motion.dev/examples (React layout animations https://motion.dev/docs/react-layout-animations ; Footer reveal https://motion.dev/ui/components/footer-reveal )
- Three.js / R3F / drei: https://docs.pmnd.rs/react-three-fiber/getting-started/examples ; react-three-rapier https://github.com/pmndrs/react-three-rapier ; OGL (light WebGL) ; Three.js Journey https://threejs-journey.com/lessons
- No-code/low-code shader tools: Unicorn Studio https://unicorn.studio/docs/getting-started/ ; Paper Shaders https://www.mintlify.com/paper-design/shaders/introduction ; Framer marketplace components (flying posters, depth parallax, staggered menu, push-down navigation, etc.).
- Web platform: web.dev backdrop-filter https://web.dev/articles/backdrop-filter ; clipping/masking https://web.dev/learn/css/paths-shapes-clipping-masking ; Josh Comeau backdrop filter https://joshwcomeau.com/css/backdrop-filter

### 17.3 Live example sites that were confirmed during research
ICOMAT https://www.icomat.co.uk/ (PT-2, PL-4, HR-3) · MindMarket https://mindmarket.com/ (PT-3) · Estrela Studio https://estrela.studio/ (PT-4, SV-9) · CoffeeTech https://www.coffee-tech.com/ (PT-6) · Dapper https://www.dapper.agency/ (PT-7) · Telha Clarke https://telhaclarke.com.au/ (PL-2, HR-6) · 111 W 57 https://111w57.com/ (PL-3) · Fluid Glass https://fluid.glass (PL-5) · Joby https://www.jobyaviation.com/ (PL-7, NV-3) · Better Off https://betteroff.studio/ (HR-4) · United Carriers https://unitedcarriers.com/ (HR-7, SV-6) · Normal is Boring https://normalisboring.es/ (FT-3) · Graphic Hunters https://www.graphichunters.com/ (SV-1) · Oryzo https://oryzo.ai/ (WG-3) · DHK Architects https://dhk.co.za (SV-5; domain only).

## 18. Provenance, confidence and caveats

- **Source:** nine vertical reels by two creators (one curating web-design libraries; one showing 10 named effects). Each video was transcribed (Whisper small.en) and every 2 seconds of frames was inspected; on-screen captions confirmed style names. Counts: transitions 7, 3D sites 6, footers 7, navigation 10, site-wide categories 7, preloaders 7, effects 10, heroes 7, services 10 (= 71 styles).
- **Site names** in "Source" lines come from on-screen captions and the audio; the audio transcriber mis-hears brand names. A name marked "unconfirmed" was not verifiable through search; do not link it as authoritative.
- **Implementation plans** are an engineering synthesis (technique + choreography seen in the reel), not the original sites' code. Tutorials listed are the *closest equivalents*; where none exist the card says so.
- **URL status:** every URL here was returned by search or fetched on 2026-12-14. Pages can move: if a link fails, search the title on Codrops/Awwwards. Prices, counts and licences (GSAP, details.so) change: verify before relying on them.
- **Respect:** study the sites for pattern and choreography; do not copy their code, assets, copy, brand or imagery.

## 19. Pre-flight checklist (run before finishing any section)

1. One signature motion idea per section; total heavy effects on page <= 3.
2. Style ID recorded in code comments/commit.
3. Works without JS (content visible), with reduced motion, on touch, at 320 px and 1920 px.
4. Keyboard path works (menus, accordions, sliders); visible focus.
5. LCP image/video preloaded; preloader releases on real readiness; no CLS.
6. 60 fps on 4x CPU throttle; DPR capped for WebGL; assets compressed.
7. ScrollTriggers/timelines/GL resources cleaned on route change.
8. Conflicts checked with the pairing table (section 14).
