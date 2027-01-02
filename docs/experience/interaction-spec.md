# UX interaction specification

Behavior, gestures, state, feedback, language. Visual requirements: [design-system.md](../foundations/visual/design-system.md); screen layouts: [screen-specs.md](screen-specs.md); controls detail: [content-controls.md](content-controls.md); mock directory: [mocks/index.html](../../mocks/index.html); research evidence: [experience research](research/README.md) and [reading state and external content](research/reading-state-and-external-content.md).

## Article state model (user-visible)

| Attribute | Values | Default | Changes | Visibility effect |
| --- | --- | --- | --- | --- |
| **Reading state** | unread / in progress / read | unread | First user-driven scroll (any actual movement) → in progress; opening/leaving top stays unread; end or content fitting on open → read; manual reading actions by state (unread Mark as read only; in progress Mark as read and Mark as unread; read Mark as unread only) | Show read off hides read; unread/in-progress stay |
| **Reading progress** | unstarted / remembered position | unstarted | Recorded on first user-driven scroll; updated while reading | Quiet line on in-progress cards; Reader resumes; never hides/ranks/advises |
| **Read later (deferred)** | no / yes | no | Reader bookmark, right swipe, card overflow, Reader More | Leaves Feed only; Later → Read later; stays Source/Favourites where eligible |
| **Starred** | no / yes | no | Visible star, Reader star, menus | Favourites membership; preserved across state changes |
| **Dismissed** | no / yes | no | Left swipe active lists, card/Reader menu, Dismissed Restore | Excluded from Feed/Later/Favourites/Source and all active lists; only Dismissed page |

### Visibility precedence

1. **Dismissed** strongest: never in Feed/Later/Favourites/Source regardless of reading/progress/defer/star/Show read; appears only on Dismissed (subject to its Show read).
2. **Include in Feed = off** removes source from main Feed only; source/articles remain in Later (if deferred), Favourites (if starred), Source view, Feed controls.
3. **Read later = yes** removes from main Feed only; in Later → Read later; remains Source/Favourites where eligible; undefer returns Feed next explicit refresh if eligible.
4. **Show read** on non-dismissed lists: off hides finished/read, keeps unread/in-progress; defaults Feed/Source off, Later/Favourites/Dismissed on.
5. **First X per feed** caps each source's contribution to main Feed only, after Dismissed/Read later/Show read; never mutates state; Source view shows all eligible.
6. **Starred** affects only Favourites membership/icon.
7. Dismissing/deferring/starring never change each other's state or reading/progress; restore/re-enable returns prior states unchanged. Full precedence: [content-controls.md](content-controls.md).

### State combinations (quick reference)

| Reading state | Later | Starred | Dismissed | Feed (Show read off) | Later → Read later | Later → In progress | Favourites | Dismissed page |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| unread | no | no | no | yes | no | no | no | no |
| in progress | no | no | no | yes (line) | no | yes | no | no |
| read | no | no | no | no | no | no | no | no |
| any | yes | no | no | no | yes | no | no | no |
| in progress | no | yes | no | yes (line) | no | yes | yes | no |
| any | any | any | yes | no | no | no | no | yes |

Reading has three states (unread → in progress → read); read later explicit, never inferred from unread. In-progress non-deferred stays Feed + Later → In progress until finished; explicitly deferred only Later → Read later, never In progress.

## Card anatomy

1. **Source line:** optional favicon + source name button (opens Source view) + relative publication time (e.g. "2h ago"; exact localised time in Reader meta, exposed on card via accessible label/optional desktop hover-focus tooltip; no long-press requirement). Source truncates first; source button separate accessible target/label, no nested clash with star/overflow. Deferred bookmark glyph and Read marker (on read) sit on this line.
2. **Title:** max 3 lines (clamped with ellipsis); long unbroken words wrap inside the card; serif/high-legibility; unread full contrast; read muted.
3. **Optional excerpt:** max 2 lines (clamped with ellipsis); long unbroken words wrap inside the card; muted; may be omitted by feed.
4. **State/controls:** always-visible star button (filled/outline, monochrome) top-right; small bookmark glyph when deferred; overflow `⋯` menu: Read later/Remove from Later, Star/Unstar, Dismiss/Restore, and reading actions by state (unread: Mark as read only; in progress: Mark as read and Mark as unread; read: Mark as unread only); Restore on Dismissed; desktop hover/focus also reveals Dismiss/Read later/Star.
5. **Reading footer:** below the excerpt (or title when there is no excerpt), when present — thin quiet progress line for in-progress cards followed by a quiet row with "In progress" label and/or compact reading metadata ("6 min · 1.2k words") when content is available. The "In progress" label remains visible when Show reading progress hides visual progress lines; never percentages, timers, countdowns, or time-left.

No numeric unread count/badge. **Thumbnails:** none Version 0; future optional setting; don't require them. **Density:** comfortable; card tap opens Reader; interactive children stop propagation; keyboard focusable with visible ring.

## Navigation & list shell

### Mobile
- Three bottom-nav destinations: **Feed, Later, Favourites** (icon + label; selected by filled icon + label emphasis, not colour). No count badges. **Dismissed** is a secondary page opened from Account → **Dismissed articles**.
- Top bars: Feed = title, Refresh, Show read, Feed controls, Account; Later = title, Show read, Feed controls, Account (no Refresh); Favourites same as Later; Dismissed = compact Back, title, Show read, Account (no Refresh/Feed controls; bottom nav shows origin tab selected); Source view = compact Back, source name, Refresh, Show read, Source controls (sliders).
- Dismissed page: opened from Account → **Dismissed articles**; Back returns to the previous list preserving scroll/state.
- Actions: Refresh ("Refresh articles"; Feed/Source only); Show read toggle (eye; pressed when on; off hides read, keeps unread/in-progress); Read later bookmark in Reader/right swipe/menu; Feed controls (sliders, opens S-19); Account (avatar/initial → menu with Help/Sign out). Narrow screens keep Show read/Feed controls/Refresh accessible; Account may collapse to overflow if needed. Desktop shows labels/tooltips.
- Snackbar above bottom nav, inset, message + optional Undo; ~6s; doesn't block scroll; live region.
- Restore exact list/cards/order/filters/scroll/states; no automatic refresh.
- Refresh explicit only (Feed/Source via top bar, pull optional, `r` desktop, contextual empty-state). No refresh Later/Favourites/Dismissed or launch/resume/reconnect/background.
- Refresh feedback: existing cards stay, busy control, announce "Refreshing…"; new cards insert calmly or while scrolled away keep position + text-only "New articles" pill (no number) scrolling top; zero new → transient "Up to date"; failure "Couldn't refresh. Showing saved articles." + Try again. Action-result status allowed; ambient freshness cues (timestamps/"new since last visit"/app-icon dots) forbidden.
- Scroll anchored to card; pill only after explicit refresh while scrolled.

### Desktop / tablet
Single centred column (~680–760px); whitespace not extra panels. Persistent top bar with left nav (Feed/Later/Favourites), title, Refresh (Feed/Source only), Show read, Feed controls, Account; Dismissed opens from Account → Dismissed articles; hover/focus reveals card actions; keyboard shortcuts. Reader centred page/overlay; Back returns preserving scroll.

### Touch safe areas
Bottom nav respects safe-area inset; top bar respects status bar; sheets account for keyboard.

## Swipe gestures

### Default mapping (MVP)

| Direction (LTR) | Feed/Later/Favourites/Source | Dismissed page |
| --- | --- | --- |
| **Left** | Dismiss | Restore (contextual) |
| **Right** | Read later / Remove from Later | Read later / Remove from Later (card stays; Undo) |

RTL mirrors physical direction; logical slots: trailing = Dismiss/Restore, leading = Read later. Star not default swipe (visible star/overflow/Reader star). Future customization changes slot actions only; long-press not primary/required.

### Gesture mechanics
1. **Intent:** horizontal only when horizontal dominates vertical before small threshold; vertical scroll never triggers; diagonal resolves dominant axis.
2. **Follow:** card translates horizontally with finger (slight damping extremes), no simultaneous vertical drag.
3. **Underlay:** monochrome neutral tone with icon + text label (Dismiss; Read later/Remove from Later; Restore); direction/icon/label distinguish, never hue.
4. **Threshold:** commit past ~40% card width or fast flick past smaller threshold; below snaps back no change.
5. **Haptic:** optional light tick at commit threshold; respect system settings.
6. **One card at a time:** new swipe cancels other; scroll locks during horizontal swipe.
7. **Commit:** Dismiss/Restore collapses with snackbar "Dismissed · Undo"/"Restored · Undo"; Read later/Remove from Later on Feed leaves with "Saved to Later · Undo"; on Later removes from Read later with "Removed from Later · Undo"; other lists card stays + brief status/Undo where useful; no reading/progress/star/dismiss change.
8. **Reduced motion:** short fade/instant instead of slide/collapse while showing underlay/feedback; snackbar still appears.
9. **Scroll vs swipe:** vertical scroll works from any card area incl. text.
10. **Mouse/trackpad:** no drag-to-swipe requirement; hover/focus buttons + shortcuts primary; touch laptops optional.

### Threshold feedback copy
- Underlay left: **Dismiss**; commit snackbar *"Dismissed · Undo"*.
- Underlay right: **Read later** / **Remove from Later**; snackbar accordingly.
- Dismissed left: **Restore**; snackbar *"Restored · Undo"*.

## Card action menu & non-gesture controls

- **Star button:** visible top-right; toggles star/unstar; accessible label includes article title ("Star article: …"/"Unstar article: …").
- **Overflow menu `⋯`:** bottom sheet mobile/dropdown/popover desktop: Read later/Remove from Later; Star/Unstar; Dismiss (or Restore on Dismissed); reading actions by state: unread offers Mark as read only; in progress offers both Mark as read (finish) and Mark as unread (clear saved progress, reset unread); read offers Mark as unread only; close via outside/Escape/Close.
- **Reader bookmark:** toggles Read later/Remove from Later; accessible label includes state.
- **Reader More:** reading actions by state (same rules as overflow), Dismiss, Open original.
- **Desktop hover/focus:** reveals Dismiss, Read later, Star; `Tab` logical order.

### Keyboard shortcuts (desktop)

| Key | Context | Action |
| --- | --- | --- |
| `j`/`k` or ↓/↑ | Card list | Move card focus |
| `Enter`/`o` | Focused card | Open Reader |
| `s` | Card/Reader | Toggle star |
| `l` | Card/Reader | Read later/Remove from Later |
| `d` | Focused card | Dismiss (Restore on Dismissed) |
| `r` | Feed/Source | Refresh |
| `u` | Card/Reader | Toggle read/unread |
| `Esc` | Reader/sheet/dialog | Close, return focus |
| `Tab`/`Shift+Tab` | Everywhere | Standard focus order |
| `?` | Global desktop | Open Help |

No browser/system shortcut conflicts; mobile keyboard support optional.

## Read state and progress behavior

- **Three states:** unread → in progress → read. Opening unread stays unread at top; first user-driven scroll (any actual movement; keyboard/assistive included) → in progress; non-user-driven movement (restore, anchor/footnote jumps, layout shifts, resize, programmatic scroll) does not start or finish; opening/leaving at top stays unread (no cleanup for accidental open; remains in Feed with Show read off).
- **Progress recording:** once in progress remember scroll position; only in-progress shows quiet line; Reader restores position + slim indicator; no bar for never-scrolled unread; no percentages/numbers/timers/time-left/streaks/reminders.
- **Finishing:** reaching end marks read; content fitting on open marks read immediately; manual reading actions are always available by state (unread offers Mark as read only; in progress offers both Mark as read and Mark as unread; read offers Mark as unread only); Mark unread resets unread and clears saved progress.
- **Visual:** unread full contrast; in-progress full contrast + quiet line + accessible "In progress"; read muted (AA) + Read marker (check+label); never colour alone.
- **Return:** in-progress stays in place with line; read card stays in place read-styled until next explicit refresh even Show read off; never vanishes under reader.
- **Manual read toggle:** card menu/Reader; immediate; next explicit refresh applies Show read membership.
- **Read later:** separate explicit state; see Later; star is favourites not queue.

## Later and read later

- **Action:** Reader bookmark, card overflow, right swipe. Deferring removes Feed only; preserved Source/Favourites where eligible.
- **Later:** bottom-nav destination; two sections. **Read later** = explicitly deferred non-dismissed (unread/in-progress/read), newest saved first; stays until removed even after reading/finishing. **In progress** = started-unfinished non-dismissed not deferred; most recently read first; still in Feed/eligible lists. No item in both; empty sections hidden; both empty → Later empty. Show read on; no Refresh/counts.
- **Removing from Later:** returns Feed next explicit refresh if eligible (included/Show read/within First X); else Source/Favourites; Undo snackbar; other states unchanged.
- **Independence:** defer doesn't mark read/change progress/star/dismiss; dismiss preserves defer/reading/progress/star; dismissed excluded from Later; restore returns Later if deferred, Feed if eligible/not deferred, Favourites if starred.
- **Persistence:** durable per user, sync where available, offline queue; saved-account restore/switch/offline validation follows [Auth](../foundations/technical/design/auth.md#saved-accounts-and-account-actions).

---

## Show read control

Top bar of Feed/Later/Favourites/Dismissed/Source view (mirrored in Feed controls). Eye icon, pressed/filled + optional text/tooltip **Show read**; off outline/not pressed; state not colour-only. On reveals read immediately in timestamp order dimmed + Read marker; off removes read immediately with scroll anchored nearest remaining card. Remembered per page/synced; defaults Feed/Source off, Later/Favourites/Dismissed on. Dismissed never returned to other pages. Empty result shows the relevant empty state ("You're all caught up..."/Show read).

### Content controls (summary)

- **Feed controls (S-19)** from sliders in list top bars: Reading (Show read sync top bar; off hides finished, keeps unread/in-progress); Each feed (global Newest per feed: All default/First 1/3/5/10/Custom whole 1–100; helper); Your sources (searchable summary rows → Source controls S-20; tap source name/favicon on card → Source view S-21; no Add a feed row Version 0; no sources "No sources yet."); Reset presentation settings (confirmed; resets include/limits only; never reading/progress/later/star/dismiss/onboarding/gesture hint).
- **First X:** caps each source's Feed contribution after Dismissed/Read later/Show read; capped items never mutated, stay Source/Favourites/Later where eligible; recompute initial load + explicit refresh; no backfill on dismiss/defer/finish; change limit applies on sheet close with "Feed limit updated"; no counts.
- **Include in Feed:** excludes source from Feed only; stays subscribed/visible Favourites/Source/controls. All off → Feed empty + Open Feed controls.
- **Source view:** all non-dismissed eligible source cards newest-first, no First X cap, Show read off default; quiet limit/exclusion note + Change/Include; same card actions. Details: [content-controls.md](content-controls.md).

### First launch & onboarding (summary)

- Version 0 no first-run onboarding/Add feed. Direct Feed; no sources → empty Feed "No sources yet" + Refresh/Feed controls. No Welcome.
- Post-Version 0 deferred: Welcome S-17 → Add feed → S-18 first-feed success. Version 0 keeps one quiet dismissible inline hint on first populated list: *"Swipe left to dismiss, right to read later — or use the buttons and card menu."* Once per account, never modal, recallable Help. Deferred details: [onboarding.md](onboarding.md).

---

## Reading settings and immersive mode

- **Entry:** Account → **Reading settings** (S-24); no Aa button in Reader.
- **Live preview:** sample block updates with text size/spacing/width/typeface.
- **Controls:** presets **Compact/Open/Relaxed** (fine controls still editable); Text size; Line spacing; Page width (keeps readable measure; respects system scaling); Reading typeface incl. accessibility option (default serif direction; final faces tested later); **Show reading progress** on/off (off hides visual lines only; In progress/Later In progress/resume remain); **Immersive reading** Tap page to show/hide controls (default) or Off; Reset reading settings.
- **Immersive:** tap non-link article area toggles Reader chrome; no auto-hide on scroll; links/controls work; Escape/keyboard focus reveals; screen-reader access kept; reduced motion instant; no reading stats/streaks/countdowns/time-left.

## Reader behavior

- Opens from card with calm slide/fade (reduced motion fade/instant); respects Reading settings.
- Structure: top bar Back, Read later bookmark, Star, More `⋯`; quiet progress indicator for in-progress (thin line top/bottom; no percentage); title, meta (source · exact publication date/time; reading time + word count when available), optional hero/excerpt, body (sanitised, respects typography, responsive images, scrollable code/tables), Open original link. More: Contents (multi-heading), reading actions by state (unread Mark as read only; in progress Mark as read and Mark as unread; read Mark as unread only), Dismiss, Open original. Contents quiet sheet lists headings; jumping marks current section; no counts. Footnotes open readable note view/popover or jump with return-to-position/Back. External links open outside app.
- Reading state: open unread stays unread at top; first user-driven scroll → in progress; in-progress restores position + indicator; end/fits → read; manual mark available.
- Back restores list/scroll/toggle; in-progress line; read stays in place; returns origin list (Later/Favourites/Dismissed/Source).
- Bookmark toggles later without changing other states; from Feed return removes Feed card *"Saved to Later · Undo"*; other lists stay/status.
- Dismiss from Reader closes to previous list, removes card, Undo restores without reopening Reader.
- Unavailable/offline: title/meta + notice *"This article isn't available offline. Open original when you're back online."* with Retry when online; cached shows normally; offline reading still records state/progress. External links safe; no social sharing/social features first release.

---

## Feedback, loading, empty, and error states

### Global feedback rules
Optimistic/instant UI; failures roll back with plain message; snackbar removals with Undo (~6s, live region, one at a time; recovery Dismissed/re-star). Copy: "Dismissed · Undo", "Restored · Undo", "Removed from favourites · Undo", "Saved to Later · Undo", "Removed from Later · Undo". Inline errors near failed control; toasts brief failure. Automatic, non-user-initiated, or delayed responses transition calmly without flashing intermediate screens.

### Refresh feedback
Only explicit refresh Feed/Source. Busy control + live "Refreshing…", existing cards stay. New at top insert calmly/announce "New articles"; scrolled away → text pill "New articles" (no number) scrolls top. Zero new → transient "Up to date" (~2–3s, live region; no timestamp/freshness marker). Failure with cache → persistent banner "Couldn't refresh. Showing saved articles." + Try again; no cache normal error. Offline keeps banner/cached cards and explains failure. Action-result feedback allowed; ambient/persistent freshness (last-updated, new-since-visit, icon dots) forbidden.

### Empty states

| Context | Heading | Copy | Actions |
| --- | --- | --- | --- |
| Feed Show read off, no unread/in-progress | "You're all caught up" | "Nothing new right now. Take a break, or look back at what you've read." | **Show read** |
| Feed Show read on, truly empty | "No articles yet" | "When your feeds publish something, it will show up here." | **Refresh** |
| Feed no sources | "No sources yet" | "Feeds available to your account will appear here after you refresh." | **Refresh** · Feed controls |
| Feed no sources included | "No sources are included in Feed" | "Turn a source back on in Feed controls to see its articles here." | **Open Feed controls** |
| Feed waiting first articles | "Your feed is ready" | "Nothing has arrived yet. New articles will show up here after you refresh." | **Refresh** · View Feed controls |
| Favourites empty | "No favourites yet" | "Tap the star on any card to keep something here." | **Go to Feed** |
| Later empty | "Nothing in Later yet" | "Open an article to start it, or swipe right on a card to save it for later." | **Go to Feed** |
| Dismissed empty | "Nothing dismissed" | "Swipe left on a card you don't want to see again. You can always find it here." | **Go to Feed** |
| Source view empty | source name | "No articles from this source right now." (+ Show read if relevant) | **Show read** if applicable; Back |
| Discovery no feeds (Post-Version 0) | "No feed found" | guidance + bullets | **Edit address** · Try again |

### Loading states
Lists: 3–5 skeleton cards matching real card dimensions only when no saved view; slow, low-contrast pulse (static under reduced motion); no spinner takeover; saved view restored exactly. Reader: skeleton title/body lines; cached immediate. Post-Version 0 add feed discovery: inline "Looking for a feed…" + activity, Cancel; submit button "Adding…" disabled/form visible. Never full-screen blocking spinner.

### Error states
Calm plain language, no raw codes (optional expandable details). Feed/refresh fail with cache: slim banner "Couldn't refresh. Showing saved articles." + Try again. No cache/load fail: "Couldn't load your feed." + "Check your connection and try again." + Try again. Article content fail: metadata + "This article couldn't be loaded." + Retry + Open original. Action fail: rollback + brief toast "Couldn't save that change. Try again." (specific dismiss/star). Offline: banner "Offline — showing saved articles"; no blocking modal.

### Offline & pending
Slim non-blocking banner below top bar; auto-clears reconnect. Queued actions update UI immediately with **no per-item pending marker**; banner copy **"Offline — showing saved articles. Changes will sync when you're back online."** No pending counts/badges/opacity (opacity ambiguous with read dimming). On reconnect sync queued actions in order; failures roll back with notice (F-15); reconnect never fetches new articles/refreshes. Uncached article offline: metadata + notice; no blank screen. Offline/rollback announced politely; Undo local.

---

## Add feed interaction details (Post-Version 0 — deferred)

> Post-Version 0 deferred; no Add feed entry points Version 0.

- Entry (Post-Version 0): Feed controls → Your sources → Add a feed; empty-state CTA; Welcome/onboarding first-feed/Add another; long-term Settings/Feeds. No top-bar `+`.
- Full-screen sheet/page mobile, modal/page desktop.
- Focus URL field on open; Enter/Go submits; Escape/close prompts discard if entered/changed advanced options.
- Paste helper: native paste; if clipboard access and URL present, offer inline user-initiated "Paste" suggestion (never read clipboard silently).
- Address handling: trim; scheme optional; normalize; reject empty/malformed inline.
- Multiple candidates: single-select list; preserve scroll/selection; back retains address.
- Preview: editable feed name; **no category picker in quick path** (dropped); helper errors inline.
- More options disclosure: chevron + small text summary ("Defaults"/"Custom settings"); no counts.
- Advanced accordions collapsed; helper/inline validation/error summary; Reset defaults; Test/Preview where useful.
- Form/values persist through errors/session re-auth; dirty back asks *"Discard this feed?"* [Keep editing] [Discard].
- Success: clear confirmation; Add another resets URL (no category); Done returns previous page. Duplicate: clear message; Done/Go to Feed; no changes.

---

## Copy & tone

Warm, plain, concise. Copy needs a genuine reader need; otherwise omit it. Do not add supporting sentences, helper text, empty-state copy, marketing claims, roadmap notes, implementation details, or design rationale to fill a surface. "feed"/"URL" fine; technical terms only advanced sections with explanation. Avoid guilt ("unread", "catch up", "behind"); reader copy prefers "new"/"not read yet". No exclamation marks in errors; reassurance without cheerfulness. Sentence case headings/buttons; page titles Feed/Later/Favourites/Dismissed.

Key microcopy table:

| Context | Copy |
| --- | --- |
| Connect to reader | "Connect to your reader" / "Choose your reader service." · Service placeholder "Select a service" · "Continue" |
| Local sign-in | "Sign in to your reader" / "Enter a username. New usernames create a local user on this device." · "Sign in" · "Back" |
| Invalid local username | "Enter a username to continue." |
| Sign-in redirect | "Signing you in…" / "Taking you to your reader's sign-in. You'll come straight back here." · "Open browser" · "Cancel" |
| Sign-in credentials | "Sign in to your reader" · "Sign in" |
| Invalid credentials | "That username or password didn't work. Check your details and try again." |
| Reader unreachable | "Couldn't reach your reader. Check the server address and your connection, then try again." |
| Local network access missing (Android 17+) | "Check the server address and your connection. If your reader is on your local network, allow local network access for CalmColumn." / "… allow local network access for CalmColumn in settings." · **Allow local network** or **Open settings** · **Try again** · **Change server** |
| Sign-in cancelled / external redirect failed | "Sign-in wasn't completed. Try again when you're ready." · **Try again** / **Change server** (not shown for in-app Cancel/system Back/leaving `/redirect`, which returns quietly, or while already signed in) |
| Sign-in unauthorised | "This account isn't set up for this reader yet. Contact your administrator." |
| Signed out | "You're signed out" / "Connect to your reader to continue." · "Connect" |
| Session expired | "Your session expired" / "Sign in again to continue where you left off." · **Not now** · **Sign in** |
| Dismiss undo | "Dismissed · Undo" |
| Restore undo | "Restored · Undo" |
| Unstar undo | "Removed from favourites · Undo" |
| Read later undo | "Saved to Later · Undo" |
| Remove from Later undo | "Removed from Later · Undo" |
| Dismiss failure | "Couldn't dismiss that. Try again." |
| Star failure | "Couldn't save that. Try again." |
| Read later failure | "Couldn't save that to Later. Try again." |
| Progress save failure | "Couldn't save your place. Try again." |
| Offline banner | "Offline — showing saved articles. Changes will sync when you're back online." |
| Refresh loading | "Refreshing…" (polite, no count) |
| Later sections | "Read later" / "In progress" |
| Later bookmark | "Read later" / "Remove from Later" |
| Reader progress label | "In progress" (no percentage/time) |
| Card metadata | "6 min · 1.2k words"; Reader: "6 min read · 1,240 words" |
| Reading settings | "Reading"/"Reading settings"; presets Compact/Open/Relaxed; Text size/Line spacing/Page width/Reading font/Show reading progress/Immersive reading; "Tap page to show/hide controls"/"Off"; Reset reading settings |
| Outline | "Contents" |
| Refresh zero | "Up to date" (transient, no timestamp) |
| Refresh error cache | "Couldn't refresh. Showing saved articles." |
| Uncached offline reader | "This article isn't available offline. Try again when you're connected." |
| New articles pill | "New articles" (no number) |
| First-populated hint | "Swipe left to dismiss, right to read later — or use the buttons and card menu." · Dismiss (once, recall Help) |
| Feed empty (unread) | "You're all caught up" / "Nothing new right now. Take a break, or look back at what you've read." |
| Feed no sources | "No sources yet" / "Feeds available to your account will appear here after you refresh." · Refresh · Feed controls |
| Feed no sources included | "No sources are included in Feed" / "Turn a source back on in Feed controls to see its articles here." |
| Feed waiting | "Your feed is ready" / "Nothing has arrived yet. New articles will show up here after you refresh." |
| Feed controls | "Feed controls"; helper "Limits how many of the newest articles each source adds to Feed. Older articles stay unread and are always available from the source."; toast "Feed limit updated" |
| Source notes | "Feed shows the newest 5 from this source. You're seeing everything here." / "Not included in Feed" |
| Reset presentation | "Reset presentation settings" / "Reset Feed controls?" |
| Post-Version 0 deferred | Onboarding copy in [onboarding.md](onboarding.md); Add feed "Add a feed", helper "Paste a website address and we'll look for its feed, or paste the feed address directly.", "Looking for a feed…", "We found more than one feed", "Choose the one you want to follow.", "We couldn't find a feed on that page.", "You're already following this feed.", "Feed added", "More options" |

---

## Accessibility requirements

- **Focus:** visible inset focus treatment in both themes (2px ring with inner contrast gap on controls; focus border plus inset halo on fields; never clipped at edges); logical tab order skip link → top bar → list controls → cards/actions → bottom nav. Sheets/dialogs (Feed/Source controls) trap focus, Escape closes, return to opener. Source-name buttons in cards labelled "Open source view: <source>" and don't trigger Reader.
- **Controls:** Show read, bookmark, Feed controls, First X selectors, Include switches, custom numeric input keyboard operable with roles/labels/errors announced; single-choice semantics; no unread/hidden/progress-percentage counts in accessible names; reduced motion honored on list change.
- **Reading settings:** keyboard/screen-reader operable, labelled values/announced changes, accessible preview label; supports WCAG text-spacing/resize; typeface includes accessibility option; progress/immersive clear toggles.
- **Outline/footnotes:** Contents sheet traps/returns focus; headings buttons; selection scrolls; note views return focus/position; no counts.
- **Immersive:** tap/keyboard/Escape reveal controls; focus never lost; screen readers keep access; hidden chrome never removes only control copy.
- **Card/Reader:** cards expose title/source/time/reading state (unread/in progress/read)/read-later/star/progress without percentage; action labels include title; dismiss/restore/star/defer/undo via polite live region; custom accessibility actions where supported so swipe not required.
- **Gestures:** no function requires swipe; overflow/visible buttons/bookmark parity; simple straight-line swipes, no path gestures; star visible; read later bookmark/menu/right swipe; Refresh visible + `r` + announcements; pull optional.
- **Targets:** ≥44×44px incl. star/overflow/chips/nav.
- **Colour/contrast:** WCAG AA both themes; states by weight/icon/label/progress + tone; chrome monochrome with sparse functional accents.
- **Motion:** prefers-reduced-motion, no autoplay/animated GIFs, short subtle transitions.
- **Text scaling:** 200% no clipping critical controls; titles wrap; no fixed-height truncating actions.
- **Help:** durable Account item + `?` desktop explains gestures/read later/progress/refresh/shortcuts; no trap.
- **Media:** alt text from source; missing images don't break layout.
- **Forms:** visible labels (not placeholder-only); errors aria-describedby; required/optional clear; helper associated. Helper and error share one reserved message slot; an error replaces the helper in place without shifting layout, and fields without a helper reserve a message line if an error can appear. Credential sign-in uses provider-supplied labels/help, optionally tailored by the selected service representation; password show/hide with accessible name applies only to secret fields; autofill/password-manager support; never echoes a password; invalid credentials preserve entered values (password stays masked). The local backend's username-only step has one non-secret field and no password field.

---

## Responsive & platform behavior

- **Phone portrait (primary):** single column; three-item bottom nav; top actions; full-width cards 16px side margins; sheets full-height/full-width.
- **Phone landscape/small tablet:** same column; bottom nav may become side rail if wide; readable card width.
- **Desktop/tablet landscape:** centred max-width column; top nav; hover/focus actions; pointer cursor on interactive controls; shortcuts; Post-Version 0 Add feed centred dialog/page; no three-pane clutter.
- **Installable app:** desktop app window and mobile home-screen icon, theme-matched background; bundled offline shell; deep links resolve signed-in or after backend sign-in.
- **RTL:** mirror swipe/layout; logical slots (leading = Read later, trailing = Dismiss/Restore; visual star button stays button); icons/text mirror.
- **System back:** dismisses the top sheet or dialog first (same as Escape/safe close), otherwise returns through pushed screens preserving state. Later and Favourites return to Feed; Android root Feed exits. Reader, Source, Dismissed, and Post-Version 0 Add feed/onboarding push flows follow the same rule.
- **Safe areas:** top/bottom insets; nav/snackbar above gesture bar.
- **Global:** no notifications; no unread counts/progress percentages in tab title, icon, share previews, accessibility labels; word count/read time allowed metadata only; progress never triggers notifications/recommendations/ranking.
