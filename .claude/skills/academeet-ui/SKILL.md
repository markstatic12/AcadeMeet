---
name: academeet-ui
description: Design rules for the AcadeMeet frontend. Read before creating or changing any screen, component, dropdown, dialog, form, style or UI copy in frontend/src, so the interface stays consistent, student-friendly and free of generic AI styling.
---

# AcadeMeet UI

> `academeet-frontend-design` is the main design guide. Where the two differ, follow that one.
> This file adds the component list and class names. One newer decision: the logo is now the
> cat reading a book (`src/assets/logo.svg`), and login uses `StudyHouse` instead of the Am
> monogram. Illustrations may keep their own small palette. The cat's entrance on login
> (`components/auth/catIntro.css`) and its quiet life after that
> (`catLife.js`) are the one exception to the motion rules, at the user's request. Keep the pause
> button and the reduced-motion check. The signed-in screens have their own motion, listed under Motion.

AcadeMeet helps students find, host and join study sessions. The interface should
feel **safe, easy and fresh**: a student should know what is happening, what to do
next, and who can see what, without having to work it out.

- **Safe**: say who can see things. Confirm what is hard to undo, offer Undo for the rest.
  Errors explain the fix and never blame.
- **Easy**: one main action per screen. Plain words. Controls look the same everywhere.
- **Fresh**: white space, flat colour, crisp type, and small cats where they help. Only the dashboard has a banner. Nothing overlaps: no
  shapes stepping out of their panel, cats peeking over edges, avatars on covers, or badges on pictures. Every
  other screen starts with a plain title on the page: no coloured bands, scenes or default covers.

## Never

These are what made the old interface look machine-made. Do not bring them back.

- Gradients of any kind, including on text, borders and image overlays
- Glows, coloured shadows, blurred orbs, glass or backdrop blur
- Decorative motion: pulsing, shaking, shimmer, hover scaling, entrances that replay on every visit
- Emoji as icons, or icons inside coloured tiles beside every heading
- Carousels, "Featured" badges, slogans, fake product mock-ups
- Invented data: no made-up statuses, dates, counts or default bios
- `alert()`, `confirm()`, native `<select>`, native date inputs
- Cards nested in cards, or a card around something that does not need one
- Hex colours or arbitrary values (`text-[10px]`, `bg-[#161A2B]`) in components

## Tokens

Defined in `frontend/tailwind.config.js`. The default Tailwind palette is switched
off on purpose, so `bg-gray-800` and `bg-gradient-to-r` do nothing.

| Use | Class |
|---|---|
| Page background / panels | `bg-canvas` / `bg-surface` |
| Text: main, secondary, meta | `text-ink` / `text-ink-soft` / `text-ink-faint` |
| Dividers and panel borders | `border-line` |
| Input borders | `border-control` |
| Main action, links | `brand-600`, hover `brand-700` |
| Selected or tinted background | `brand-50`, `brand-100` |
| Large flat brand areas only | `brand-400` with `text-ink`, never small white text |
| Where you are: active nav item, current step | `sun-400`, always with `text-ink` |
| Sidebar and phone tab bar | `brand-700` |
| Happening now, success | `green-50` + `green-600` |
| Needs care | `amber-50` + `amber-600` |
| Errors, destructive | `red-50` + `red-600` |

Colour always means something. Brand is for actions and selection; green is for
"happening now". If a colour carries no meaning, use a neutral.

**Type**: Figtree, chosen because it is friendly, easy to read, and has plain numerals for times and dates.
One family. `text-2xl` page title, `text-lg` section title, `text-base` body,
`text-sm` controls and secondary text, `text-xs` meta. Sentence case everywhere, no
all-caps labels. Weights: 400, 500, 600, and 700 for page titles only.

**Space**: multiples of 4. Page padding 16px on phones, 32px on desktop. 32px between
sections, 20px between form fields, 6px from label to control.

**Shape**: `rounded-full` for anything one line tall: buttons, inputs, selects, badges, nav items, menu items,
chips. `rounded-xl` for taller controls (textarea, tags box, privacy cards) and popovers. `rounded-lg` for panels,
lists, date tiles and notices. `rounded-2xl` (28px) for the banner and main panels. `shadow-pop` is only for things that float.

**Motion**: it shows where something went, and each piece plays once.
- Login to dashboard: the page opens from the button, the study house travels into the banner, the parts arrive once
  (`arrives` with `--order`). Logout runs it backwards. Use `useNightfall`, and `useLogout`.
- Screen to screen: a short page turn (`lib/pageTurn.js`). Links get it on their own through `AppLayout`.
- A session's date travels from its row to its page (`data-travels`, `data-lands`).
- The yellow pill slides in the sidebar, `Tabs` and `Stepper`. Menus and dialogs fade in over 120ms.
- Only the banner's cat and house keep moving, with a pause button.
On the index page (`/`) parts come in once on scroll with `Seen`, the `enter` classes and
`turn()` from `components/home`. Login and signup have the cat. Going from `/` to login or signup uses `useNightfall` from `lib/nightfall`; use it for any new link or button there.
Buttons on `/` and Log out get `hover-fill`. All of it stops for `prefers-reduced-motion`.

## Components

Use what is in `frontend/src/components/ui` before writing markup.

| Need | Use |
|---|---|
| Action or link styled as one | `Button`, `IconButton` (always give `label`) |
| Form row with label, hint, error | `Field` around `Input`, `Textarea`, `PasswordInput`, `Select`, `DatePicker`, `TimeSelect` |
| Dropdown for choosing a value | `Select` |
| Dropdown of actions | `Menu` |
| Anything floating | `Popover` |
| Modal | `Dialog` |
| "Are you sure?" | `await confirmDialog({...})` from `lib/feedback` |
| Success or failure message | `notify.success()`, `notify.error()` from `lib/feedback` |
| Views of the same thing | `Tabs`, with `Swap` around what changes |
| A form longer than one screen | `Stepper`, or `Tabs` for settings. Do not make people scroll through a form. Keep the numbers plain, with nothing overlapping them |
| A study session in any list | `SessionList` / `SessionRow` in `components/sessions` |
| A session as a picture card | `SessionCard` |
| A person | `Avatar`, `PersonRow` |
| Loading, empty, failed | `ListSkeleton`, `EmptyState` (give it a `cat`), `ErrorState` |
| Drawings | `components/scenes`: `CatPicture` (pick what the cat is `doing` to match the words beside it), `Sky` with `useSky()` |

Every screen sits inside `AppLayout` (or `AuthLayout`) and starts with `PageHeader`.
Icons come from `src/icons` only, one outline set, `h-4 w-4` or `h-5 w-5`.

## Loading data

Use `useLoad(load, initial, key)`. The key keeps the data in `lib/screenCache.js`, so a screen opened again shows at once
and refreshes quietly. Use `useKeptState(key, initial)` for filters, tabs and drafts. The cache is in memory only and is
cleared at login and logout. Never put it in localStorage: students share computers.

## Copy

- Buttons say what happens: "Join session", "Move to trash". Never "Submit" or "OK".
- The same action keeps its name in the button, the dialog and the message after it.
- Errors say what went wrong and what to do: "That password isn't right. Check with the host and try again."
- Empty screens say what will appear there and offer the next step.
- Privacy is stated plainly: "Only people with the password can see the time and place."
- No exclamation marks, hype or slogans.

## Before you finish

1. Check at 375px and at desktop width. No sideways scrolling; targets at least 40px on phones.
2. Use it by keyboard: visible focus, Escape closes overlays, focus returns to the trigger.
3. Check loading, empty, error and long-text states, not only the full one.
4. Search the diff for `gradient`, `blur`, `animate-`, `alert(`, `<select` and `#` colours.
