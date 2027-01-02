# Visual design system

Platform/framework-agnostic visual requirements for CalmColumn: tone, colour, themes, typography, spacing, motion, visual states. Interaction: [interaction-spec](../../experience/interaction-spec.md); screens: [screen-specs](../../experience/screen-specs.md); evidence: [visual research](research.md). Structured values: [tokens](tokens/README.md) and [themes](themes/README.md) (DTCG 2025.10, HSL); component catalogue: [components](components/README.md); component state designs: [component state mocks](components/mocks.html).

## Colour and tone

### Monochrome chrome

| ID | Priority | Requirement |
| --- | --- | --- |
| VIS-01 | P0 | All chrome — surfaces, backgrounds, nav, controls, icons, text, borders, focus, states — uses only black/white/gray shades. No hue for chrome, nav selection, primary buttons, starred/read/dismissed states, or feature areas. |
| VIS-02 | P0 | Grayscale warm and low-chroma (light aged-paper tint near white; warm charcoal dark), never blue-tinted/clinical or brown/beige. Large light fields use measured light aged-paper/ivory tones with near-white raised surfaces, not stark pure; dark fields use warm charcoal. Tone roles distinguish page, elevated surface, soft surface, hairline, primary/secondary/tertiary text, inverse text. |
| VIS-03 | P0 | Only user content adds colour: article images in Reader and favicons on cards/controls. Never tint or force content monochrome; never invert images in dark mode. No decorative colour/gradients/colour blocks. |

### Sparse functional accents

| ID | Priority | Requirement |
| --- | --- | --- |
| VIS-04 | P0 | Up to two low-chroma functional accents for rare moments, never decoration/routine chrome: **Caution** — destructive operations/errors/warnings (Reset presentation settings, sign-out confirmation, future destructive confirmations, refresh-failure banner); **Attention** — rare flow nudge/transient emphasis (Post-Version 0 onboarding primary action, one-time hint, "New articles"). Small elements only (icon/label/hairline/soft tint/compact marker), never large surfaces/body text; max one accented element per screen; always paired with text/icon/shape so meaning doesn't rely on hue; ordinary primary buttons monochrome. Both roles adopted; exact hues provisional and must pass AA contrast (4.5:1 text/3:1 UI) and calm validation. |

### Non-colour state cues

| ID | Priority | Requirement |
| --- | --- | --- |
| VIS-05 | P0 | All states (unread/in-progress/read, starred, read-later, selected, play/paused, on/off, pending, disabled) distinguishable without colour via fill/outline, icon shape, weight, tone contrast, position, progress line/label, visible text. No colour-only signalling in either theme. |

## Light mode, dark mode, and override

| ID | Priority | Requirement |
| --- | --- | --- |
| VIS-06 | P0 | **Appearance: System (default) / Light / Dark** in Account/Settings. System follows OS live without restart. Never asked during onboarding; remembered per reader; same preference persistence/sync rules ([Backend](../technical/design/backend.md)). |
| VIS-07 | P0 | Selected theme applied before first paint (no wrong-theme flash on launch/reload/navigation). Status bar, app window/theme colour, splash, app icon/home-screen appearance, offline shell match active theme. |
| VIS-08 | P0 | Dark mode preserves hierarchy/tone roles/state clarity. Depth via surface tone/hairlines, not heavy shadows. WCAG AA both themes; read text legible; images not inverted/washed out; focus/pending visible. Theme changes calm (short crossfade or instant with reduced motion), never flash. |

## Typography

| ID | Priority | Requirement |
| --- | --- | --- |
| VIS-09 | P0 | UI text — nav/labels/buttons/metadata/forms/system messages — clear, highly legible **sans-serif**, restrained hierarchy; sentence case titles; uppercase only small labels/eyebrows; never decorative/low-legibility. |
| VIS-10 | P0 | Article titles/body use distinct readable text face separate from UI sans; default **serif direction**; final faces tested for sustained reading on real mobile sizes/weights/both themes. No assumed serif-vs-sans advantage; Reading settings offer serif/sans/accessibility options. |
| VIS-11 | P0 | Reading text left-aligned (never justified); measure ~50–75 chars wide, max 80 (40 CJK); body leading ≥1.5; clear paragraph spacing; responsive reflow; 200% scaling without horizontal scroll/clipped controls; muted/read text still AA. |

## Layout, spacing, shape, and depth

| ID | Priority | Requirement |
| --- | --- | --- |
| VIS-12 | P0 | Single-column phone layout with generous whitespace/margins/vertical rhythm; grouping via spacing before borders; touch targets ≥44×44px. Desktop/tablet centred reading-width column, no extra panels. |
| VIS-13 | P0 | Small consistent rounded shape family (cards/inputs, pill metadata/segmented controls, top-rounded sheets, larger dialogs); depth via surface tone/hairlines + soft minimal shadows; concentric radii. No glassmorphism, heavy blur, bevels, or texture. |
| VIS-14 | P0 | One monochrome line-icon family ([Iconography](#iconography)), using the family's outline and filled glyphs consistently; filled for active/selected/starred where the family provides it, outline inactive; paired with labels/accessible names where meaning non-universal; no emoji UI icons. |
| VIS-15 | P0 | Onboarding/empty illustrations use same monochrome line language (simple geometric/line diagrams); no stock photos/coloured spot illustrations/gradient blobs. Only content imagery: article images/favicons. |

## Motion and transitions

| ID | Priority | Requirement |
| --- | --- | --- |
| VIS-16 | P0 | Nothing appears/vanishes abruptly. Transition startup, skeleton→content, cached content, new cards, removal/return (Dismiss/Restore/Undo), Show read, sheets/dialogs/snackbars, Reader open/close, pushed screens, tabs, star fill, read dimming, progress line, theme. |
| VIS-17 | P0 | Calm but not slow: input feedback immediate; animation never blocks taps/typing/scrolling/navigation; interruptible. Provisional guidance: micro 100–150ms, standard 180–240ms, large surfaces ≤300ms; smooth decelerating entry, slightly faster exit; no bounce/overshoot/spring wobble/elastic. |
| VIS-18 | P0 | Consistent choreography: sheets slide from edge + scrim fades; dialogs fade/minimal lift; pushed screens slide/reverse on Back; tab/list changes crossfade/settle; removals collapse/fade; undo reinserts calmly; scrim fades concurrently. Never move scroll unless explicitly requested ("New articles"). |
| VIS-19 | P0 | Forbidden: ambient/looping animation, autoplay, parallax, confetti, flashing, shimmering skeletons, scroll hijacking, animated backgrounds. Loading skeletons may use one slow, low-contrast opacity pulse (no shimmer) and crossfade to content; reduced motion keeps them static. |
| VIS-20 | P0 | Reduced motion: movement → instant or short fades; swipe drag still tracks finger, but commit/removal no slide/collapse; theme/dialog instant/fade; skeleton pulse stops. No information/task depends on animation. |

## Interactive states and overlays

| ID | Priority | Requirement |
| --- | --- | --- |
| VIS-21 | P0 | Every interactive element defines rest/hover (pointer devices)/pressed/focus/selected/disabled/pending/error. Immediate subtle pressed feedback; visible high-contrast inset focus treatment in both themes — 2px ring with inner contrast gap on controls, focus border plus inset halo on fields — incl. inputs/cards/chips/switches/sheets, so it never clips at component, sheet, scroll-container, or screen edges. Interactive controls use a pointer cursor on pointer devices even though the product is mobile-first; disabled uses not-allowed, pending uses progress; control labels are not text-selectable while article content and fields remain selectable. Disabled legible, not misleading. |
| VIS-22 | P0 | Overlays use plain translucent neutral scrim, no heavy blur. Sheets anchored with drag/close; dialogs centred with clear title/actions; snackbars inset above bottom nav and never cover primary action. Overlays trap focus, close on Escape/Back/scrim where safe, return focus to opener. No blocking modal spinner. |
| VIS-23 | P0 | System surfaces match theme: status bar, safe areas, keyboard-avoiding sheets, app window title/theme colour, offline banner, empty/error states. Article images responsive max-width, stable layout while loading, calm fallback; missing favicon → monochrome initial. |
| VIS-24 | P0 | State changes never shift layout: pending, selected, status, helper, and error feedback update in place or within reserved space; cards, rows, and controls keep stable dimensions unless the reader explicitly expands/collapses content or removes an item. |

### Automatic and delayed responses

| ID | Priority | Requirement |
| --- | --- | --- |
| VIS-25 | P0 | Automatic, non-user-initiated, or delayed UI responses must transition calmly and must not appear or vanish abruptly or paint intermediate screens; flashes during these responses are defects. This includes auth completion after browser handoff or an async wait. Other transitions remain governed by VIS-16. |

## Iconography

- **Family:** Phosphor Icons is the single monochrome line-icon family for app chrome and controls. Use the family's regular outline glyph by default; do not mix custom or third-party icon shapes.
- **States:** Use the family's filled glyph where provided for active/selected/starred states: star when starred, bookmark when read later, and eye on the active Show read toggle. Other active states use stronger tone or weight; shape and fill never rely on colour alone (VIS-05, VIS-14).
- **Sizes:** 18px standard, 14px small, 12px xsmall. Glyphs inherit `currentColor` and never carry their own colour.
- **Geometry:** Use glyphs as supplied by the family; do not restyle stroke width, joins, caps, or optical alignment per icon. If a needed glyph is missing, raise it rather than drawing a one-off.
- **Mocks:** Static mocks embed the same Phosphor glyphs as inline SVG symbols; mock icon artwork is not a separate icon family.

## Accessibility summary

- WCAG AA contrast both themes; states never colour-only (VIS-02/05/08/21).
- Visible focus ring every interactive element; logical order; overlays trap/return focus (VIS-21/22).
- 200% text scaling no horizontal scroll/clipped controls; readable measure/spacing (VIS-11).
- Reduced motion respected; direct manipulation preserved (VIS-20).
- Targets ≥44×44px; icons labelled/accessible names (VIS-12/14).
- Images retain alt/fallback; missing favicon doesn't break layout (VIS-03/23).

## Review notes and mock coverage

- Accent roles adopted; hues provisional pending contrast/calm validation. Mocks use muted ochre Attention on deferred Post-Version 0 onboarding primary actions; muted clay Caution on Reset presentation settings/refresh-error banner only; everything else warm monochrome.
- Light/dark theme values are documented in DTCG 2025.10 HSL tokens under [`themes/`](themes/README.md), resolved through [`tokens/tokens.resolver.json`](tokens/tokens.resolver.json); `mocks/mock.css` mirrors the same illustrative values in `hsl()` so lightness/saturation can be adjusted directly. Light is anchored to measured aged-paper samples as a light tint near white: field L*≈98, raised cards near white, soft/sunken/line tones from the same sample family; AA contrast verified including faint text. Research values in [visual research](research.md#visual-system-colour-themes-typography-and-motion).
- Reading face uses serif direction by default; final parent faces tested later in light/dark/mobile.
- Mocks via the [mock directory](../../../mocks/index.html); frames live under their use case or journey, sharing local [`mock.css`](../../../mocks/mock.css). Component anatomy, rules, and token usage live in the [component catalogue](components/README.md); HTML state designs for every UI control and block live in the [component state mocks](components/mocks.html) (M-95–M-108). Mocks assume a global base reset (border-box, zero default spacing/borders, unstyled headings/lists/controls, base UI sans and line-height); component styles declare their own type, spacing, markers, and controls. The top-right **Preview dark theme** switch works on every page for light/dark review. Representative dark: M-24 Feed, M-25 Reader, M-26 Feed controls.
- Theme setting wording: **Appearance: System / Light / Dark** in Account/Settings.
