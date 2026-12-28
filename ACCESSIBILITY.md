# Accessibility review · The Sandbox

Reviewed 27 December 2026 against **WCAG 2.2 AA** and the topics in the U.S. Department of Education OCR digital accessibility video series ([adata.org/ocr-videos](https://adata.org/ocr-videos/)). That page does not name a WCAG version; it cites Section 504 and ADA Title II.

**How it was checked:** scripted checks in Chrome on 12 pages (home, 01–06, Discovery Exchange, clubhouse, facilitator notes, kit, 05 paper version), plus reading the code. "Verified" means a check or screenshot confirmed it. "Likely" means the code shows it but nothing was tested with a person or assistive technology.

## What already works (verified)

| OCR topic / WCAG | Evidence |
|---|---|
| Headings (1.3.1, 2.4.6) | One `h1` per page and no skipped levels, on all 12 pages |
| Alternative text (1.1.1) | No `img` without `alt`. Every `svg role="img"` has a name; decorative art is `aria-hidden` (e.g. 12 instances in `c05-06-imagination.js`) |
| Buttons and form controls (4.1.2, 3.3.2) | 0 unnamed controls and 0 unlabeled inputs across 248 interactive elements on 12 pages |
| Keyboard and focus (2.1.1, 2.4.7) | Every focusable control changes visibly on focus (237 of 237, on 11 pages). The blocks have a full keyboard mode (Enter, arrows, R, Escape); 03's fold also opens with a click or Enter |
| Reflow and magnification (1.4.10) | No sideways scrolling at 320 px wide (≈400% zoom) on all 12 pages once animations settle |
| Language, title, skip link (3.1.1, 2.4.2, 2.4.1) | `lang="en"`, a unique title per page, "Skip to content" |
| Status messages (4.1.3) | Copy confirmations and block progress go through `aria-live` |
| Links (2.4.4) | Links that leave the site get "(opens in a new tab)" automatically (`js/app.js`) |
| Motion (2.3.3) | `prefers-reduced-motion` is honoured in 11 places; 01's animation has a pause button |
| Destructive actions (3.3.4) | Clearing answers asks first and says it can't be undone |
| Disabled buttons | Buttons that look faded are `aria-disabled`, so the contrast exemption applies |
| Captions | No video or audio on the site, so captions don't apply |
| Tables (1.3.1) | 03's evidence table uses `th scope="col"` and `th scope="row"` (`js/c03-evidence.js`) |

## Barriers found

All seven were fixed and rechecked on 27 December 2026.

| # | Issue | WCAG | Fix | How it was checked |
|---|---|---|---|---|
| 1 | The "you are here" strip could completely hide a focused control (04) and partly cover others in 01–04 | 2.4.11 Focus Not Obscured | `scroll-padding-bottom` keeps focus scrolling above the strip | Scripted focus test: 1 fully hidden before, 0 after. A few tall answer cards are still clipped at the edge, which AA allows |
| 2 | Blocks could only be moved by dragging with a pointer | 2.5.7 Dragging Movements | Tap a block to choose it, then tap where it should go; tap it again to let go. Choosing doesn't lift it, so nothing else moves | Simulated touch taps: chosen without moving anything, placed at the tapped spot, let go, double-tap still turns. Block tests and all three stress seeds pass |
| 3 | 02's photo drift and arrow, and 04's marquee bulbs and on-air light, loop with no on-page pause | 2.2.2 Pause, Stop, Hide | "Pause the motion" button on 02 and 04, like 01's. The choice is kept on this device only; with reduced motion on there is nothing to pause, so no button | Animations go from running to paused; the setting carries from 02 to 04 |
| 4 | Small grey labels on the home cards | 1.4.3 Contrast | Full Soft Stone, no transparency | 4.04:1 → 5.8:1 |
| 5 | Clubhouse window numbers | 1.4.3 Contrast | Soft Stone instead of `#5E5C57` | 3.0:1 → 5.8:1 |
| 6 | Window chips named only by `aria-label` on a plain `span`; lit vs shadow shown mainly by brightness | 4.1.2, 1.4.1 | Visually hidden text ("Window 1 is in the shadow"); a ring for shadow and a filled dot for light | Text present in the page; screenshot |
| 7 | At 320 px with wider text spacing, "Exchange" in the top menu ran off the screen | 1.4.10, 1.4.12 | Below 352 px the menu tightens and wraps to a second line | No overflow at 320 px, with or without spacing; one line at 375 px |

## What couldn't be tested

- **Screen readers** (VoiceOver, NVDA, JAWS): names were checked in code, but nobody listened.
- **Real phones, switch access, voice control, screen magnifiers.**
- **Contrast over photos and textures:** About 100 text items sit on images or gradients the script can't measure. Two spot screenshots (03, 06) looked fine.
- **Windows High Contrast:** there is a `forced-colors` rule, but it wasn't tested.
- **The outside AI tools** (Claude, Canva, Copilot, Lovable) are outside this site's control. Images made in Canva have no alt text when people show them to someone.
- **People:** nobody with a disability has used the site in this review, which is what the OCR series puts first.

## Fit with the IEEE standards

- **7005 data governance:** the site has no analytics, cookies or server. Answers stay in `localStorage` on the device, and people can clear them. None of the fixes above need any data.
- **7001 transparency:** links say when they leave the site and which tool they open.
- **7010 well-being:** nothing is marked unfinished, and people can leave whenever they like.
- **7003 algorithmic bias and 7014 emulated empathy:** the site runs no algorithm and has no chatbot, so these apply only to the outside tools.
- **Ruled out:** accessibility overlays, detecting assistive technology, or asking people about disabilities. Each would add profiling or data collection. The fixes here are controls people choose themselves (pause, tap-to-move) or follow settings they already chose (reduced motion).

## Keeping it accessible without extra work

1. **Add the checks to the test that already runs.** `tests/blocks.sh` already opens the site in Chrome; it can run the same structure, contrast, focus-hiding and 320 px checks used here and fail on a regression. Barrier 1 would have been caught that way.
2. **Use the palette pairs that pass.** Small text in Soft Stone (`#8B8A86`) fails on white and needs full opacity on dark. Use Charcoal or Midnight Black instead.
3. **Copy the existing patterns:** a pause button like 01's for any loop, `aria-disabled` for faded buttons, `aria-hidden` for decoration, keyboard and tap alternatives for anything dragged.
4. **Ask facilitators** to note any access problems in the notes they already take, and pass them on.
