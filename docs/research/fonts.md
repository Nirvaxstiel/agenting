# Font research for long-form reading

Scope: pick a typeface for `--sans` in the self-contained field guide ("Your AI
Subscription Can Do More"). The guide is one inlined HTML file, currently about
443 KB (442,924 bytes measured by the build), read at `0.91rem` body size (about 14.6 px at the default 16 px root),
with `line-height: 1.58`, Python code blocks, tables, tight negative heading
tracking, and readers on desktop and at 420 px. No CDN, no `<link>` to Google
Fonts, no external font request: any face chosen must be embedded as base64
woff2 in the built page.

Current tokens (`src/styles/01-tokens.css`):

```css
--sans: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
--mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace;
```

`Inter` is declared but never loaded (no `@font-face`, no `<link>`), so readers
already see Segoe UI on Windows, San Francisco on macOS, and Roboto on Android.
That is not a broken page. It is the same choice several large reading sites
make on purpose.

## Short answer

| Candidate | Licence | Designer / foundry | Measured latin woff2 | Base64 inline cost |
| --- | --- | --- | --- | --- |
| Inter (variable, wght) | SIL OFL 1.1 | Rasmus Andersson / Inter Project | 48,368 bytes | 64,492 chars (about 63 KiB) |
| Source Sans 3 (variable, wght) | SIL OFL 1.1 | Paul D. Hunt / Adobe Originals | 28,872 bytes | 38,496 chars (about 38 KiB) |
| Atkinson Hyperlegible (400 + 700 static) | SIL OFL 1.1 | Braille Institute + Applied Design Works | 34,732 bytes (two files) | 46,312 chars (about 45 KiB) |

Recommendation: **Inter variable**, base64 inlined. It is already named in the
token, its tall x-height holds up at 14.6 px and at 420 px, and its weight axis
covers the non-standard weights the CSS actually uses (450 to 840). Cost is
about 64 KB, roughly 15% on top of the 443 KB page. The exact fallback stack and
the trade-off are in section 4.

## 1. What reading-first sites do

Two patterns dominate. Mass-consumption sites either use the visitor's own
system font (zero bytes, native rendering, no third-party request) or self-host
a custom face for identity. Almost none of the giant sites rely on a remote
Google Fonts stylesheet for body copy.

| Site | Body / UI face | Webfont or system? | Why / source |
| --- | --- | --- | --- |
| YouTube | Roboto for UI, titles, comments; YouTube Sans for display and brand | Roboto webfont/system depending platform; YouTube Sans product webfont | Google's own design write-up says YouTube Sans was made to pair with "Roboto, the font developed by Google and in use as our system and body copy font" ([Google Design](https://design.google/library/youtube-sans-font)). Roboto itself is Apache 2.0 open source ([Google Open Source Blog, 2015](https://opensource.googleblog.com/2015/05/roboto-googles-signature-font-is-now.html)). |
| Medium | Charter for story body, UI sans around it | Licensed webfont, not system, not open source | Medium's own design post introduced Charter and Kievit in 2015; Charter was licensed, not public ([Medium Design, "Cast of characters"](https://medium.design/cast-of-characters-17eaa82755cf)). Georgia is the fallback; self-hosting Charter is not permitted without a licence. |
| GitHub | System sans stack, with Mona Sans VF (self-hosted variable) added at the head in 2026 | Historically pure system stack; now system fallbacks remain underneath a self-hosted variable face | Primer's token list is `'Mona Sans VF', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif` and the monospace stack is the usual `ui-monospace, SFMono-Regular, SF Mono, Menlo, Consolas, Liberation Mono, monospace` ([Primer typography](https://www.primer.style/product/primitives/typography/)). The Mona Sans change is visible in [primer/primitives#1332](https://github.com/primer/primitives/pull/1332); before it, GitHub shipped the system stack. |
| Stripe | Söhne for nearly all text; Source Code Pro for code | Proprietary self-hosted webfont, with `SF Pro Display` / system fallback | Measured from the live CSS: `sohne-var` served from Stripe's own CDN, Source Code Pro 500 for code, fallbacks `SF Pro Display, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica Neue, Ubuntu, sans-serif` ([Font Inspector](https://font-inspector.com/fonts-used-by/stripe), [What the Font](https://wtfont.app/site/stripe.com)). Söhne is a Klim Type Foundry commercial face; it cannot be copied for reuse. |
| GOV.UK | GDS Transport, light and bold only | Custom self-hosted webfont, **not** a system stack | GOV.UK's design system says services on `service.gov.uk` "must use the GDS Transport font" and non-GOV.UK services must not use it; the two-weight typeface is based on the Kinneir and Calvert road-sign lettering ([GOV.UK Design System: Typeface](https://design-system.service.gov.uk/styles/typeface/), [GOV.UK Brand: Typography](https://brand.design-system.service.gov.uk/typography/)). It is licensed for GOV.UK use, not a general open font. |
| Wikipedia | Body `sans-serif` system stack; headings Linux Libertine / Georgia | System stack for Latin body | MediaWiki's typography spec gives body copy as `font-family: sans-serif;` and headings as `"Linux Libertine", Georgia, Times, serif` ([MediaWiki Design/Typography](https://www.mediawiki.org/wiki/Design/Typography)). The Vector 2022 stylesheet still sets `html, body { font-family: @font-family-base; }` with the system stack rather than shipping a Latin webfont ([Vector typography.less](https://github.com/wikimedia/mediawiki-skins-Vector/blob/master/resources/skins.vector.styles/typography.less)). |
| Substack | `system-ui` for almost all UI and feed text; Cahuenga for brand headlines, Spectral optional in posts | Mostly system; brand display and some post fonts self-hosted | Third-party measurement of the logged-out feed found `system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif` setting about 95% of visible text; individual publications can select other fonts ([Font Inspector](https://font-inspector.com/fonts-used-by/substack)). Treat percentages as a measured snapshot, not a Substack statement. |
| Ghost | System font stack for UI; Casper uses Georgia for post content | System, after dropping Google Fonts in 2016 | Ghost's merged PR "Switch to new native system font stack" removed Google Fonts references and cited "faster rendering experience and fewer http requests" ([TryGhost/Ghost#7219](https://github.com/TryGhost/Ghost/pull/7219)). Casper's typography is documented as system UI plus Georgia for post content ([Ghost forum](https://forum.ghost.org/t/ghost-tips-tricks-6-change-casper-theme-fonts-using-google-fonts/16691)). |

What this says for our guide:

- A system stack is a legitimate, zero-cost, zero-request option. Wikipedia,
  Ghost, Substack, and (until recently) GitHub all rely on it for long reading
  surfaces and are not worse for it.
- The sites that do load a custom body face either self-host it (Stripe, GOV.UK,
  Medium's Charter, GitHub's Mona Sans) or treat the face as part of their
  identity. None of the faces worth copying from those sites are open licences.
- Self-hosting is the only option compatible with our one-file constraint. A
  Google Fonts `<link>` would add a third-party request and would break offline.

## 2. What makes long-form screen text pleasant

The typography literature converges on a small set of properties. They matter
more at 14.6 px than at 18 px, because small sizes give the rasterizer fewer
pixels to describe each letter.

**x-height.** A taller lowercase body makes text read larger and holds more
detail at small sizes. The RGD AccessAbility guidance recommends an x-height
between two thirds and three quarters of cap height, and notes the advantage is
"more pronounced at smaller font sizes" ([RGD AccessAbility](https://accessability.rgd.ca/legibility-and-readability/typeface-selection/)).
Too tall is also a problem: ascenders and descenders get cramped and letters
such as `h` and `n` start to look alike ([Pro Web Type](https://prowebtype.com/selecting-body-text/),
[MyFonts Font Manual](https://www.myfonts.com/a/font/content/the-font-manual/text-type-small-type-big-decisions/)).
The sweet spot is "generous, not enormous".

**Open apertures and counters.** The openings in `a, c, e, s` and the white
space inside `b, d, p, q, o` need enough area to survive at small sizes. Open
apertures help readers tell `c` from `o`; closed, Helvetica-like apertures hurt
at text sizes and for readers with low vision ([Pro Web Type](https://prowebtype.com/selecting-body-text/),
[RGD AccessAbility](https://accessability.rgd.ca/legibility-and-readability/typeface-selection/),
[Smashing Magazine](https://www.smashingmagazine.com/2012/05/how-to-choose-the-right-face-for-a-beautiful-body/)).
Distinct forms for `1 / I / l`, `B / 8`, `0 / O` help further, and are the whole
design thesis of Atkinson Hyperlegible ([Braille Institute](https://www.brailleinstitute.org/freefont/)).

**Spacing and rhythm.** Even sidebearings and an even gray texture matter as
much as individual glyph shapes. Type that is too tight (Helvetica) or uneven
in width (Futura) slows reading ([Smashing Magazine](https://www.smashingmagazine.com/2012/05/how-to-choose-the-right-face-for-a-beautiful-body/),
[RGD AccessAbility](https://accessability.rgd.ca/legibility-and-readability/typeface-selection/)).
This is a reason to be careful with the guide's tight heading tracking: negative
tracking can work on a 3 rem display heading but must not be applied to body
copy.

**Stroke contrast and weight.** Low to moderate contrast and medium weight read
best in running text; very thin strokes disappear and very heavy strokes fill
the counters. The Font Manual puts the optimal text stroke thickness around 18%
of x-height ([MyFonts](https://www.myfonts.com/a/font/content/the-font-manual/text-type-small-type-big-decisions/));
RGD warns that strokes heavier than about 1:5 stroke-to-height ratio are tiring
for extended reading ([RGD AccessAbility](https://accessability.rgd.ca/legibility-and-readability/typeface-selection/)).
Our CSS uses weights from 450 to 840; a family with a real weight axis handles
those gracefully instead of letting the browser smear 700 or fake heavier
weights.

**Size and leading.** Butterick puts comfortable web body text at 15 to 25 px
with line spacing of 120 to 145% and 45 to 90 characters per line
([Practical Typography](https://practicaltypography.com/typography-in-ten-minutes.html)).
Our body is at the low edge of that size range (about 14.6 px) and above the
leading range (1.58, which suits the denser tables and code). At 14.6 px, a tall
x-height and open apertures do more work than a larger nominal size. A face with
a smaller x-height than Segoe UI or Inter will look and feel smaller at the same
`rem` value; budget for bumping body size to 0.95 to 1 rem if choosing one.

**Windows and macOS rendering.** Windows uses DirectWrite/ClearType and can
render stems slightly heavier, especially at small sizes on 1x displays; macOS
uses grayscale smoothing and tends to render lighter. Faces designed for screen
UI at small sizes (Inter, Source Sans 3) have appropriate hinting and stem
weights; system faces (Segoe UI, SF Pro) are tuned by the OS vendor and are
essentially free. A face with very fine hairlines is the risk on Windows.

**Variable versus static cost.** One variable file replaces regular, bold, and
every intermediate weight, which usually wins when a page uses more than two
weights; a variable file is still larger than a single static instance
([web.dev variable fonts](https://web.dev/articles/variable-fonts),
[web.dev reduce webfont size](https://web.dev/articles/reduce-webfont-size),
[web.dev best practices](https://web.dev/articles/font-best-practices)).
The numbers here are close: Inter's variable latin file is 48,368 bytes, while
its static 400 + 700 files total 48,020 bytes, so the variable file costs almost
nothing extra and covers every weight the CSS asks for. For Source Sans 3 the
variable file (28,872 bytes) is actually smaller than the two static files
(31,292 bytes). Self-hosting also removes a third-party connection; web.dev
lists "the fastest font to deliver is a font that isn't requested in the first
place" and recommends system or variable fonts where possible.

## 3. Three candidates, licence-verified

All three licences below were read from the primary licence text in the
`google/fonts` repository on 2026-12-17. OFL 1.1 permits embedding, bundling,
and redistribution, including inside a single HTML file, provided the copyright
notice and licence accompany the font and no Reserved Font Name is used by a
modified version. Inter and Atkinson Hyperlegible declare no Reserved Font Name;
Source Sans 3 reserves the name "Source" (relevant only if we subset and rename
the font, which we do not need to do). Keep the OFL text with the font in the
source tree and in a comment or companion file with the distribution.

Sizes are the actual latin woff2 files fetched from Fontsource's jsDelivr mirror
(the same binaries Google Fonts serves for the latin subset), measured on
2026-12-17. Base64 length is the measured encoded length, about 1.33 times the
binary. These are file measurements, not estimates; what an inlined page gains
is the base64 length plus the small `@font-face` wrapper.

### Candidate A: Inter (variable, wght axis)

- **Licence:** SIL Open Font License 1.1, "Copyright 2020 The Inter Project
  Authors (https://github.com/rsms/inter)". Primary text:
  [google/fonts/ofl/inter/OFL.txt](https://github.com/google/fonts/blob/main/ofl/inter/OFL.txt).
- **Designer / foundry:** Rasmus Andersson and the Inter Project. Official
  project: [rsms.me/inter](https://rsms.me/inter/).
- **Why it reads well at 0.9rem:** designed specifically for computer screens
  and UI text, with a tall x-height, large open counters, and a 100 to 900
  weight axis. It is the closest open counterpart to Stripe's Söhne and GitHub's
  Mona Sans, which is not an accident: it is the default modern UI sans. The
  CSS already declares it, and the existing fallback list was written for it.
- **Windows/macOS:** ships clean TrueType outlines and hinted releases; reads
  solidly under DirectWrite and is a safe weight on macOS. Because it is denser
  than Segoe UI, the fallback swap changes line breaks a little; `font-display:
  swap` and the system fallbacks cover that. Tabular figures (`tnum`) are
  available for tables.
- **Weight range / CSS fit:** variable `wght` 100 to 900 covers the guide's 450,
  670, 720, 780, 820, 840 weights without synthetic bolding. Headings with
  negative tracking still work; do not add negative tracking to body copy.
- **Mono companion:** the existing `--mono` stack is fine; no mono webfont is
  needed. If a matching mono is wanted later, Source Code Pro (OFL 1.1) or
  JetBrains Mono (OFL 1.1) are the usual pairings. Measured latin 400 woff2:
  Source Code Pro 11,656 bytes (15,544 base64), JetBrains Mono 21,168 bytes
  (28,224 base64). Not recommended for this pass because it would double the
  font payload.
- **Cost:** variable latin woff2, 48,368 bytes, base64 64,492 chars, about
  64.5 KB added to the page (roughly 15% over 443 KB). Static 400 + 700 would be
  48,020 bytes binary and 64,028 base64 chars, essentially the same cost for
  fewer weights.

### Candidate B: Source Sans 3 (variable, wght axis)

- **Licence:** SIL Open Font License 1.1, "Copyright 2010-2020 Adobe
  (http://www.adobe.com/), with Reserved Font Name 'Source'". Primary text:
  [google/fonts/ofl/sourcesans3/OFL.txt](https://github.com/google/fonts/blob/main/ofl/sourcesans3/OFL.txt).
- **Designer / foundry:** Paul D. Hunt for Adobe Originals; official
  repository [adobe-fonts/source-sans](https://github.com/adobe-fonts/source-sans)
  ([Adobe Fonts](https://fonts.adobe.com/fonts/source-sans-3)).
- **Why it reads well at 0.9rem:** a humanist sans built for user-interface
  environments, with open apertures that are noticeably more open than
  Helvetica's, low stroke contrast, and a calmer, less geometric texture than
  Inter. It is an excellent long-form face and stays clear in tables and code
  annotations. Its x-height is a little smaller than Inter's, so the same
  `0.91rem` reads slightly smaller; if chosen, consider raising body copy to
  about 0.95 rem or keeping the existing 0.91 rem only after testing at 420 px.
- **Windows/macOS:** good ClearType rendering on Windows and clean on macOS;
  Adobe designed it for small UI sizes. Pairing with Source Code Pro keeps a
  single foundry voice for prose and Python blocks.
- **Weight range / CSS fit:** variable `wght` 200 to 900 covers the guide's
  weights. The reserved name "Source" only matters for modified versions; an
  unmodified embedded file is fine.
- **Mono companion:** Source Code Pro (OFL 1.1, Adobe), latin 400 woff2 11,656
  bytes, 15,544 base64 chars (about 15.5 KB). Optional; the existing `--mono`
  stack is adequate. If added, total font cost is 38,496 + 15,544 = 54,040
  base64 chars (about 53 KB), still below Inter alone.
- **Cost:** variable latin woff2, 28,872 bytes, base64 38,496 chars, about
  38.5 KB (roughly 9% over 443 KB). Static 400 + 700 would be 31,292 bytes
  binary, 41,724 base64 chars, so the variable file is cheaper.

### Candidate C: Atkinson Hyperlegible (400 + 700 static)

- **Licence:** SIL Open Font License 1.1, "Copyright 2020 Braille Institute of
  America, Inc." Primary text:
  [google/fonts/ofl/atkinsonhyperlegible/OFL.txt](https://github.com/google/fonts/blob/main/ofl/atkinsonhyperlegible/OFL.txt).
- **Designer / foundry:** Braille Institute of America with Applied Design
  Works (Brad Scott, Elliott Scott and team; later contributors including Linus
  Boman and Theodore Petrosky per Google Fonts). Official:
  [Braille Institute free font](https://www.brailleinstitute.org/freefont/),
  [Applied Design Works](https://helloapplied.com/atkinson-hyperlegible/).
- **Why it reads well at 0.9rem:** made for low-vision readers and built around
  character distinction: unambiguous `1 / I / l`, distinct `B / 8` and `0 / O`,
  angled spurs, longer tails, large open counters, and wider spacing. Those
  traits help every reader at small sizes, especially in dense tables and code
  labels. The trade-off is that the quirky forms and wider fit can feel busier
  than Inter in long paragraphs, and the wider glyphs reduce characters per
  line, so line length grows at the same width.
- **Windows/macOS:** high legibility at small sizes on both; the wide spacing is
  an asset on Windows ClearType. Because it is wider, check the 420 px layout
  and the table headers; long tokens may wrap sooner.
- **Weight range / CSS fit:** the classic family ships 400 and 700 only (plus
  italics). The guide's 450, 670, 720, 780, 820, 840 calls would be rounded or
  synthesized by the browser between those two masters. If the accessibility
  gain is the priority, also look at the newer Atkinson Hyperlegible Next
  family (verify its licence separately); this research measured the classic
  family.
- **Mono companion:** the existing `--mono` stack is fine. Atkinson has no mono
  companion; mixing it with Source Code Pro or JetBrains Mono is visually safe
  because both are neutral and open.
- **Cost:** two static latin woff2 files, 400 at 17,208 bytes (22,944 base64)
  and 700 at 17,524 bytes (23,368 base64), total 34,732 bytes binary and 46,312
  base64 chars, about 45 KB (roughly 10% over 443 KB). No variable file was
  measured; this is the static cost.

## 4. Recommendation and the trade-off

**Pick Inter variable, one latin woff2, base64 inlined.** Reasons, in order of
weight:

1. It is already the named face in `--sans`; embedding it makes the CSS mean
   what it says instead of silently falling back to Segoe UI.
2. At 14.6 px and 420 px, Inter's tall x-height and open counters leave the
   most usable glyph area per pixel; it is built for exactly this size.
3. Its 100 to 900 weight axis covers the guide's 450 to 840 weights, which is
   the one thing static 400/700 files cannot do cleanly. The measured variable
   file is within 1% of the static pair's size.
4. The fallback list is already correct for it, so the change is low-risk.

**The trade-off, stated plainly.** Adding Inter costs about 64.5 KB of base64
text, taking a 443 KB page to roughly 507 KB (about 15% larger). For a
one-file guide that people open once, 64 KB is a small price for consistent
rendering across Windows and macOS, but it is not free: on a slow connection it
is 64 KB more before the first paint of text, and `font-display: swap` will show
Segoe UI for a moment. The zero-byte alternative is to delete `Inter` from
`--sans` and deliberately keep the system stack. That is a real option, not a
cop-out: Wikipedia, Ghost, Substack, and GitHub's long history use it, and Segoe
UI and SF Pro are excellent reading faces. If the owner wants the smallest page
and native feel, choose the system stack and say so in the tokens.

If the goal shifts toward accessibility over visual neutrality, Atkinson
Hyperlegible is the honest second choice, at a lower 45 KB cost, accepting only
two weights and wider text. If the goal is the smallest embedded payload while
keeping a designed face, Source Sans 3 at about 38.5 KB is the cheapest path,
accepting its smaller x-height and a slightly larger body size.

**Exact fallback stack to keep** (unchanged other than adding quotes around
`Inter` and removing nothing):

```css
--sans: "Inter", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
```

Keep `--mono` exactly as it is:

```css
--mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace;
```

The documented `@font-face` for the chosen file (to be added only after the
owner approves; this research does not modify `src/`):

```css
@font-face {
  font-family: "Inter";
  font-style: normal;
  font-weight: 100 900;
  font-display: swap;
  src: url("assets/fonts/inter-latin-wght.woff2") format("woff2");
}
```

## 5. How it would be inlined (plan only, no src changes in this pass)

The build is 50 lines of stdlib Python and already has the pattern for this:
`tools/build.py` reads `src/index.html`, substitutes `<!--@include:...-->`
fragments, replaces `<link rel="stylesheet">` with `<style>` containing the CSS
file, replaces `<script src>` with inline scripts, and base64-encodes
`<img src="assets/...">` into `data:image/webp;base64,...`.

The smallest change that fits that pattern:

1. Add the font binary at `src/assets/fonts/inter-latin-wght.woff2` (and a
   sibling `OFL.txt` or a comment in `01-tokens.css` carrying the copyright and
   licence notice). Keep the file unmodified so the reserved-name clause is not
   triggered; no rename is needed for Inter anyway.
2. Add the `@font-face` block at the top of `src/styles/01-tokens.css`, using
   `url("../assets/fonts/inter-latin-wght.woff2")` so the raw source directory
   is also coherent, and update `--sans` as shown above.
3. In `tools/build.py`, add one regex and one helper next to `IMAGE` and
   `inline_image`, and apply it after the stylesheet has been inlined:

```python
FONT = re.compile(r'url\((["\']?)(?:\.\./)?(assets/fonts/[^"\')]+)\1\)')

def inline_font(match):
    path = SRC / match.group(2)
    if not path.exists():
        return match.group(0)
    encoded = base64.b64encode(path.read_bytes()).decode("ascii")
    return 'url("data:font/woff2;base64,' + encoded + '")'

# after LINK.sub(...):
html = FONT.sub(inline_font, html)
```

4. Run `python tools/build.py` and check the one-file constraint: the output
   should contain `data:font/woff2;base64,` and zero occurrences of
   `fonts.googleapis.com`, `fonts.gstatic.com`, or `assets/fonts/` in a `url()`
   that survives outside the base64 payload. The built file should grow by the
   base64 length (about 64.5 KB for Inter), from roughly 443 KB to roughly
   507 KB.

Notes: no preload tag is needed because the font is inline in the same HTML
document; there is no FOUT from a network fetch, only the decode cost of the
data URI, so `font-display: swap` is a harmless safety net. A latin-only subset
is the right scope for this guide (English prose and code); the Fontsource
latin file covers Basic Latin, Latin-1 Supplement, and Latin Extended-A, which
is ample. If the file were subsetted further with `pyftsubset`, rerun the
licence check: Source Sans 3 reserves the name "Source", Inter does not, and
keeping the original binary avoids the question entirely. Do not add a Google
Fonts `<link>` or `@import`; either would break the self-contained guarantee and
reintroduce a third-party request.

## Sources

- Google Design, "YouTube Sans: The Making of a Typeface":
  https://design.google/library/youtube-sans-font
- Google Open Source Blog, "Roboto: Google's signature font is now open source":
  https://opensource.googleblog.com/2015/05/roboto-googles-signature-font-is-now.html
- Medium Design, "Cast of characters" (Charter and Kievit):
  https://medium.design/cast-of-characters-17eaa82755cf
- Primer typography tokens: https://www.primer.style/product/primitives/typography/
- primer/primitives#1332 (Mona Sans VF): https://github.com/primer/primitives/pull/1332
- Font Inspector on Stripe: https://font-inspector.com/fonts-used-by/stripe
- What the Font on Stripe: https://wtfont.app/site/stripe.com
- GOV.UK Design System, Typeface: https://design-system.service.gov.uk/styles/typeface/
- GOV.UK Brand Guidelines, Typography: https://brand.design-system.service.gov.uk/typography/
- MediaWiki Design/Typography: https://www.mediawiki.org/wiki/Design/Typography
- Vector 2022 typography.less: https://github.com/wikimedia/mediawiki-skins-Vector/blob/master/resources/skins.vector.styles/typography.less
- Font Inspector on Substack: https://font-inspector.com/fonts-used-by/substack
- Ghost PR #7219, system font stack: https://github.com/TryGhost/Ghost/pull/7219
- Ghost forum, Casper fonts: https://forum.ghost.org/t/ghost-tips-tricks-6-change-casper-theme-fonts-using-google-fonts/16691
- RGD AccessAbility, Typeface selection: https://accessability.rgd.ca/legibility-and-readability/typeface-selection/
- Pro Web Type, Selecting Body Text: https://prowebtype.com/selecting-body-text/
- Smashing Magazine, choosing a text face: https://www.smashingmagazine.com/2012/05/how-to-choose-the-right-face-for-a-beautiful-body/
- MyFonts Font Manual, text type: https://www.myfonts.com/a/font/content/the-font-manual/text-type-small-type-big-decisions/
- Practical Typography, Typography in ten minutes: https://practicaltypography.com/typography-in-ten-minutes.html
- web.dev, Introduction to variable fonts: https://web.dev/articles/variable-fonts
- web.dev, Reduce web font size: https://web.dev/articles/reduce-webfont-size
- web.dev, Best practices for fonts: https://web.dev/articles/font-best-practices
- Inter project: https://rsms.me/inter/ and licence
  https://github.com/google/fonts/blob/main/ofl/inter/OFL.txt
- Source Sans 3: https://adobe-fonts.github.io/source-sans and licence
  https://github.com/google/fonts/blob/main/ofl/sourcesans3/OFL.txt
- Atkinson Hyperlegible: https://www.brailleinstitute.org/freefont/ and licence
  https://github.com/google/fonts/blob/main/ofl/atkinsonhyperlegible/OFL.txt
- Font files measured (Fontsource via jsDelivr):
  https://cdn.jsdelivr.net/npm/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2,
  https://cdn.jsdelivr.net/npm/@fontsource-variable/source-sans-3/files/source-sans-3-latin-wght-normal.woff2,
  https://cdn.jsdelivr.net/npm/@fontsource/atkinson-hyperlegible/files/atkinson-hyperlegible-latin-400-normal.woff2
  and `-700-normal.woff2`, plus the static 400/700 files for Inter and Source
  Sans 3, and `@fontsource/jetbrains-mono` / `@fontsource/source-code-pro`
  latin 400.
