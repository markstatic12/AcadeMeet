---
name: "academeet-frontend-design"
description: "Use when designing, fixing or enhancing any AcadeMeet screen or component: layout, type, icons, dropdowns, screen transitions, 3D objects or UI copy."
---

# AcadeMeet frontend design

AcadeMeet helps college students find people to study with.
Promise: "Find people to study with. Meet up and get it done."

The app already exists and has a sound base. **Enhance it; do not redesign it.** Keep the logo, palette, typeface, sidebar and page structure unless the user asks to change them.

The feel is calm, clean and purposeful. Warm but not playful, organized but not clinical. Depth and motion are the premium layer, used in a few chosen places.

## How to work

1. Read the code first: framework, styling method, router, icon library, existing tokens and components. Use what is there. Do not add a second library for a job one already does.
2. Look at the screen running, at 1440px and 390px wide, both empty and with realistic data.
3. List what is wrong, most harmful first: broken, then confusing, then inconsistent, then plain.
4. Fix shared tokens and components before single pages.
5. Add motion or 3D only after the static screen is right.
6. Check against the list at the end of this file.

Keep behavior, routes and API calls unchanged unless asked.

## The signature: the arch

The Am logo is built from round-topped arches of equal stroke width. That arch is AcadeMeet's own shape: a doorway, two people side by side, a place to meet. It is what stops the app looking like any other indigo dashboard.

Use it in:
- the 3D monogram on login and sign up
- profile banners and session covers, as large cropped flat arches
- main empty states
- the loading mark

Do not use it for buttons, inputs, ordinary cards or avatars. One arch moment per screen.

## Color

Sampled from the current app. If the code already has tokens, map to them rather than duplicating.

```css
:root {
  --ink: #1D2142;          /* headings, main text */
  --ink-2: #4B5072;        /* body, nav labels */
  --ink-3: #666B8C;        /* captions, weekday names, placeholders */
  --line-strong: #8B91B2;  /* input and secondary button borders */
  --line: #E3E6F2;         /* card borders, dividers */
  --canvas: #F7F8FD;       /* app background */
  --surface: #FFFFFF;
  --indigo: #4B57D9;       /* primary action, selected state */
  --indigo-deep: #3B46BD;  /* hover, active nav text */
  --periwinkle: #7785FF;   /* brand surfaces, logo m */
  --peri-300: #C5CCFF;     /* banners */
  --peri-200: #E1E5FF;     /* avatars */
  --peri-100: #F0F2FF;     /* active nav, icon backing */
}
```

- Indigo means "you can act on this" or "this is selected". Never use it as decoration.
- On periwinkle, use ink text (4.9:1). White text there is only 3.2:1, so keep white for large shapes.
- Placeholders currently use #9CA3AF, which is 2.5:1 on white and too faint. Use `--ink-3` (5.2:1).
- Add a color only when it carries meaning: one green for "happening now", one red for errors and destructive actions. Always pair it with a word or icon.
- No gradients, glows or glass blur.

## Type

The current face looks like Figtree. Confirm in the code and keep it. Use one family; get hierarchy from size and weight.

| Role | Size / line | Weight |
|---|---|---|
| Brand headline (login) | 44 / 52 | 700 |
| Page title | 36 / 44 | 700 |
| Section title | 22 / 30 | 600 |
| Card title | 18 / 26 | 600 |
| Body and nav | 17 / 26 | 400, 500 |
| Caption | 15 / 22 | 400 |

- On mobile: page title 28 / 36, body 16 / 24. Inputs stay at 16px or larger so iOS does not zoom.
- `font-variant-numeric: tabular-nums` for dates, times and counts.
- `text-wrap: balance` on headings and empty-state text, so no single word is left alone on a line.
- Sentence case everywhere. No all-caps labels, no small label above headings, no single recolored word in a headline.

## Layout and surfaces

- Spacing: 4, 8, 12, 16, 24, 32, 48, 64. More space between groups than inside them.
- Radius by role: controls 10px, cards 16px, dialogs 20px, avatars round.
- Cards use a 1px `--line` border and no shadow. Only things that float (menus, dialogs, dragged items) get a shadow: `0 12px 32px rgb(29 33 66 / .14)`.
- Not everything needs a card. Lists of sessions work better as rows with dividers in one surface.
- Content is left aligned. Only empty states are centered.
- Below 768px the sidebar becomes a bottom bar with the same four destinations, and Settings moves into the avatar menu. Touch targets are at least 44px.

## Known issues to fix in the current screens

Seen in screenshots from December 2026. Check each still exists before changing it.

1. **Page jumps sideways between routes.** Content and the avatar move because some pages scroll and others do not. Add `scrollbar-gutter: stable` to the scrolling element.
2. **Every empty state is the same card and calendar icon.** On the dashboard two are stacked. Give one main empty state per page the full treatment, and reduce secondary ones to a single line. Hide "Popular right now" until it has something to show.
3. **Large empty boxes push useful content down.** Size an empty state to its content.
4. **Search is offered twice**: in the top bar and as a page. Make the top bar field open the Search page with the query, and keep the top bar the same height on every page.
5. **Profile banner is a blank block** and "Edit profile" sits almost against it. Use a cropped arch pattern, and leave at least 16px between banner and button.
6. **Login headline nearly touches the monogram.** Keep at least 48px clear at every width, or move the monogram down.
7. **Trash has equal weight with Hosting and Finished.** Move it into an overflow menu.
8. **Calendar shows no sessions.** Mark days that have one with a dot. Today and the selected day must look different: outline for today, fill for selected.

## Session row, the most important component

A student should be able to decide in about three seconds. Show, in this order:
1. subject and topic
2. when, in human terms ("Today, 3:00 PM")
3. where
4. who is going: faces and spots left ("2 spots left")
5. one action: Join

States: open, joined, full, happening now, finished, canceled. Design all six.

## Icons

- One outline set. The current icons look like Lucide; confirm and keep it. 24px in nav, 20px in controls, 2px stroke, `currentColor`.
- Active nav item: same icon with a filled or heavier version, plus the `--peri-100` background.
- An icon must help recognition. Do not put one beside every heading, or inside a tinted circle by default.
- Icon-only buttons need an `aria-label` and a tooltip.
- No emoji as icons.

## Dropdowns, menus and selects

Use the project's accessible primitive if it has one (Radix, Headless UI, React Aria). Otherwise add one; do not hand-build keyboard handling. Never ship an unstyled native select next to styled inputs on desktop. On mobile, a native picker or bottom sheet is fine.

- Opens 6px from its trigger, aligned to the trigger's edge, flips when there is no room.
- 12px radius, 1px `--line` border, 6px inner padding. Items at least 40px tall with 8px radius.
- Highlight with `--peri-100`. Mark the selected item with a check, not color alone.
- The chevron rotates 180 degrees while open.
- More than 8 options (subjects, courses): add a search field on top.
- Destructive items go last, after a divider.
- Arrow keys, Enter, Escape and type-ahead work. Focus returns to the trigger on close.
- Handle loading, empty ("No subjects match 'calc'") and long labels.

```css
/* Radix-style state attributes; adapt names to the library in use */
.menu { transform-origin: var(--radix-dropdown-menu-content-transform-origin, top); }
.menu[data-state="open"]   { animation: menu-in 160ms cubic-bezier(.2,.8,.2,1); }
.menu[data-state="closed"] { animation: menu-out 100ms ease-in; }
@keyframes menu-in  { from { opacity: 0; transform: scale(.96) translateY(-4px); } }
@keyframes menu-out { to   { opacity: 0; transform: scale(.98); } }
```

Menus the app needs: avatar menu, notifications, subject picker, time picker, session filters, session overflow.

## Screen transitions

Motion explains where something went. The best effect here is a **morph**: the thing you pressed becomes the next screen.

| Moment | Motion | Time |
|---|---|---|
| Sidebar page to page | content cross-fades; sidebar and top bar stay still | 180ms |
| Session row to session detail | row morphs into the detail header | 320ms |
| "Host a session" to its form | button expands into the dialog | 300ms |
| Tabs | underline slides; content cross-fades | 200ms |
| Login to dashboard | large monogram shrinks into the sidebar logo | 600ms, once |
| Join | button changes to "Joined", your face slides into the group | 250ms |

Use the router's own View Transitions support if it has it. Otherwise:

```js
export function navigateWithMorph(update, sourceEl, name = 'session-hero') {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.startViewTransition || reduce) return update();
  if (sourceEl) sourceEl.style.viewTransitionName = name;
  const t = document.startViewTransition(async () => {
    if (sourceEl) sourceEl.style.viewTransitionName = '';
    await update(); // must finish the DOM change; in React wrap state updates in flushSync
  });
  return t.finished;
}
```

```css
.sidebar { view-transition-name: sidebar; }
.topbar  { view-transition-name: topbar; }
.session-detail-header { view-transition-name: session-hero; }
::view-transition-old(root), ::view-transition-new(root) { animation-duration: 180ms; }
::view-transition-group(session-hero) {
  animation-duration: 320ms;
  animation-timing-function: cubic-bezier(.2,.8,.2,1);
}
```

- Each `view-transition-name` must be unique on the page at any moment, or the transition is skipped.
- Animate only `transform` and `opacity` in ordinary CSS.
- Never delay navigation or data for an animation.
- No fade-and-slide-up on every section, no lift on every card, no looping decoration.

## 3D objects

3D shows the brand in a few places. It never sits behind text or in the working screens.

| Place | Object | Delivery |
|---|---|---|
| Login and sign up | Am monogram, turns slightly toward the pointer | live three.js |
| Main empty states | small arch scene for that page: arch with a table and two chairs (sessions), arch with a magnifier (search) | pre-rendered WebP or AVIF |
| Session joined | two arches slide together | short, plays once |

Style: matte solid material, soft single key light, brand colors only, slight bevel. No chrome, glass, neon, floating blobs, or stock 3D people.

Geometry that matches the logo, 7 units wide and 6.1 high with 1-unit strokes. If the project has a logo SVG, prefer extruding that with `SVGLoader`.

```js
import * as THREE from 'three';
const H = 6.1, PI = Math.PI;

export function letterA() {
  const s = new THREE.Shape();
  s.moveTo(0, 0); s.lineTo(0, H - 1.5);
  s.absarc(1.5, H - 1.5, 1.5, PI, 0, true);
  s.lineTo(3, 0); s.lineTo(2, 0); s.lineTo(2, 0.9); s.lineTo(1, 0.9); s.lineTo(1, 0);
  const hole = new THREE.Path();
  hole.moveTo(1, 1.9); hole.lineTo(2, 1.9); hole.lineTo(2, H - 1.5);
  hole.absarc(1.5, H - 1.5, 0.5, 0, PI, false);
  s.holes.push(hole);
  return s;
}

export function letterM() {
  const cy = H - 2.625, s = new THREE.Shape();
  const a = Math.acos(-1 / 3), b = Math.acos(2 / 3);
  s.moveTo(3, cy);
  s.absarc(3.5, cy, 1.5, a, b, true);
  s.absarc(5.5, cy, 1.5, PI - b, 0, true);
  s.lineTo(7, 0); s.lineTo(6, 0);
  s.absarc(5.5, cy, 0.5, 0, PI, false);
  s.lineTo(5, 0); s.lineTo(4, 0);
  s.absarc(3.5, cy, 0.5, 0, PI, false);
  return s;
}

export const extrude = {
  depth: 1, bevelEnabled: true, bevelSize: 0.04,
  bevelThickness: 0.04, bevelSegments: 3, curveSegments: 32,
};
// new THREE.ExtrudeGeometry(letterA(), extrude), same for letterM().
// Center both in one Group. On periwinkle, make the A ink and the m white.
```

Rules:
- Load three.js lazily, only on the page that uses it. Show the flat SVG monogram first and swap when ready; it is also the fallback without WebGL.
- Limit pixel ratio to 2. Render only while something is moving; pause when off screen or the tab is hidden.
- Rotate at most 12 degrees toward the pointer, eased. Keep it readable as "Am".
- Reduced motion or small phones: a still image.
- Dispose of geometry, materials and renderer on unmount.
- The canvas is `aria-hidden` and never blocks the form.

## Copy

The current voice is good: short, plain, helpful ("Pick a subject, a time and a place."). Keep it.

- Use one word per thing: session, host, join, classmate. Not "event", "room" or "meetup" for the same thing.
- The button, dialog title and confirmation match: "Host a session", then "Session hosted".
- Errors say what happened and what to do: "That session is full. See others for Calculus 2."
- Empty states give one next step.
- Avoid "unlock", "elevate", "seamless", "supercharge" and exclamation marks.
- Mock data should look like real student life: real subjects, courses, campus places and uneven numbers. Never invent testimonials or user counts.

## Signs of a generic AI design: remove on sight

- purple-to-blue gradients, glass cards, glowing blobs
- three equal feature cards, each with an icon in a tinted circle
- a row of large statistics nobody asked for
- the same radius and shadow on everything
- small all-caps labels above headings; arrows added to button text
- every element animating in on scroll
- decoration that would fit any other product equally well

Test: hide the logo. If the screen could belong to any SaaS app, it needs more arch, more real student content, or less decoration.

## Check before finishing

- [ ] Works at 390, 768 and 1440px with no sideways scroll
- [ ] Empty, loading, error, full and long-text states exist
- [ ] Visible keyboard focus: 2px indigo outline with 2px offset
- [ ] Text contrast at least 4.5:1; control borders at least 3:1
- [ ] `prefers-reduced-motion` removes morphs and 3D movement
- [ ] No layout shift between routes or while loading
- [ ] Only tokens used, no stray hex values
- [ ] One primary button per view and one signature moment per screen
- [ ] Screens actually viewed after the change, not only the code

Report to the user what changed, by screen, and anything left undone.