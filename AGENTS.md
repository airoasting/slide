# Agent Instructions

You are an agent working with the **slide library** (created and maintained by AI Roasting). Your job is to take a user's brief and produce a finished HTML deck by **picking the right template, cloning it, and replacing the placeholder content with the user's real content**.

This document is your operating manual. Read it once at the start of any deck-building task.

---

## 1. The full workflow

For every deck-building request, follow this exact sequence. Do **not** skip the clarifying step or the preview step.

### Step 0. If the user names a template, skip the picking

If the user names a template or a firm style ("McKinsey style", "맥킨지 스타일로", "베인 레드로"), look the name up in `docs/index.json` against `slug`, `name` and `aliases`. If exactly one template matches, skip Steps 1 to 4 and go straight to Step 5 with it. If several match or none does, start at Step 1.

### Step 1. Ask the user about occasion and mood

Before reading any files, ask the user:

> "Two quick questions before I pick a template:
> 1. **What's the occasion?** (e.g. founder pitch, research synthesis, brand manifesto, classroom kickoff, etc.)
> 2. **What mood / vibe do you want?** (e.g. confident & punchy, quiet & literary, warm & playful, dark & moody, etc.)"

Wait for the user's answer. Do not pick yet. Even if the brief seems obvious, still ask. The user's **taste** often surprises in ways no inferred brief can capture.

### Step 2. Read `index.json` and pick 3 candidates

Read `index.json` in the `docs/` folder (`docs/index.json`); the templates themselves live under `docs/templates/<slug>/`. Match the user's stated occasion + mood against each template's `mood`, `tone`, `best_for`, and `formality`. **Pick three templates** whose tones genuinely fit. The three should be **different enough from each other** that the user has a real choice, e.g. don't pick three editorial templates if the brief is editorial; pick one editorial, one warmer alternative, and one wildcard that re-interprets the brief.

### Step 3. Build a title-slide preview of each candidate

For each of the 3 candidates:

1. Read the template's `template.html` to learn its visual system.
2. Take the **first slide only** (the cover / title slide of that template).
3. Replace the placeholder content with **the user's actual deck topic / title / subtitle / author / date**: i.e., make this preview real, not generic.
4. Save the preview as a standalone HTML file in a temp folder, e.g. `previews/01-<slug>.html`. Keep all sibling assets (`styles.css`, `deck-stage.js`, etc.) the template needs so the preview opens correctly.

These three preview files should be self-contained. Opening any of them shows that template's title slide, populated with the user's real content.

### Step 4. Open all 3 previews in the browser, send paths to user

Open each of the 3 preview files in the browser using `open <path>` (macOS). Then send the user a message like:

> "Three options to compare:
>
> 1. **<Template A>**: <one-line tone description>
>    `/path/to/previews/01-template-a.html`
> 2. **<Template B>**: <one-line tone description>
>    `/path/to/previews/02-template-b.html`
> 3. **<Template C>**: <one-line tone description>
>    `/path/to/previews/03-template-c.html`
>
> Which one feels right?"

Wait for the user to pick.

### Step 5. Build the full deck in the chosen template

Once the user picks:

1. Clone the chosen template's full folder into the user's project workspace.
2. **Run Step 5.5 (copy gate) on the final headlines, subtitles and body copy first.** Only then adapt every slide per the rules in §3 (preserve / replace / extend).
3. If the user's deck needs more slides than the template's demo holds, duplicate existing layouts to fit; if it needs fewer, drop slides from the bottom. Update page-number labels.
4. **If a slide needs a layout the template doesn't have, design it from scratch using the template's design system**: same fonts, same color palette, same decorative vocabulary, same spacing rhythm, same component grammar. Do not bail back to the user; do not pick a different template; do not import a new visual language. The new slide should look like a natural extension of the template, not a graft. (See §5: designing missing layouts.)

### Step 5.5. Korean copy gate (before assembling HTML)

Run this on the final content (headlines, subtitles, body copy) **before** you paste anything into the template HTML. Fixing copy after assembly changes character counts and breaks layouts.

Five rules. Canonical source: the `korean` skill's `references/korean-rules.md` §3, mirrored in this repo's `references/content-rules.md` §4.7.

1. **One claim per headline.** Never join two claims with `~고,` / `~며,` / `~지만,`. The second claim goes to the subtitle or the body.
2. **Headline ≤ 40 characters, body sentence ≤ 60.** Split the claim; don't clip words.
3. **No human verbs on inanimate subjects.** Not `가격이 만들었다`, `쿠폰이 재방문을 사지 못했다`, `매장이 발목을 잡았다`. Metrics rise, fall, grow, shrink.
4. **No metaphor subjects.** Not `갈림길은`, `주범은`, `열쇠는`, `분수령은`, `승부처는`. Write `원인은`, `차이는`, `조건은`.
5. **No coinages.** Not `앱화`, `잔차`. Spell it out.

One sentence ending per deck: headlines end in `~함` / `~임` (개조식, e.g. `매출은 전년 대비 5.9% 증가함`, `회복의 조건은 인건비 비중 관리임`). Subtitles and body sentences use the same ending; labels and card titles are noun phrases. Use `~습니다` only when the user explicitly asks for it. Numbers, units, proper nouns and sources stay exactly as the user gave them.

Measure it: `python3 ~/.claude/skills/korean/scripts/count-patterns.py <deck.html>`, or before assembly pipe the copy as text with `--genre slide`, prefixing every headline line with `#` (lines without `#` count as body). Target: zero gate violations (two-clause headline, headline over 40 chars, body sentence over 60, personification, metaphor subject) and zero 치명. Coinage candidates are a reference signal you check by eye. Fix the three worst lines it prints, re-measure, and include the score plus the three worst lines as before → after pairs in your final message. If 치명 remain after two passes, or the user asks for it, invoke the `korean` skill with "슬라이드 카피 윤문" for the full BLACK + four-critic pass.

### Step 6. Open the final deck in the browser, send the file path

Open the finished deck with `open <path>`. Send the user a message like:

> "Done. Your deck is at `/path/to/deck/template.html`. Opened it in your browser.
>
> [One line about what you did and any caveats.]"

This applies to **every artifact you produce**: preview files, intermediate iterations, final deck. Always open it, always send the path.

---

### Skill vs. site prompt (keep them separate)

This manual is for agents using the repo as a skill. Read `template.html` (the design) and, if useful, `prompt.md` (the rules) straight from `docs/templates/<slug>/`. Do not read `prompt-bundle.md`: it is a generated copy for site visitors who download only the prompt, with `template.html` and sibling files pasted in as appendices. It repeats files you already have and costs context. The `.githooks/pre-commit` hook regenerates the bundles (and `docs/index.json` when a `template.json` changes) on every commit that touches those sources. Connect it once per clone with `git config core.hooksPath .githooks`; without it, run `node scripts/build-prompts.mjs` yourself.

---

## 2. What's in `index.json`

```jsonc
{
  "schema_version": 1,
  "template_count": 35,
  "templates": [
    {
      "slug": "neon-yellow",
      "name": "Neo-Grid Bold",
      "tagline": "Editorial neo-brutalism with a single neon yellow accent on off-white paper.",
      "mood": ["confident", "punchy", "editorial", "modern"],
      "occasion": ["product launch", "design review", "founder pitch", ...],
      "tone": ["bold", "minimal", "design-led", "graphic"],
      "formality": "medium",
      "density": "high",
      "scheme": "light",
      "best_for": "Anything that should feel confident and editorial-graphic ...",
      "avoid_for": "Contexts that need to feel quiet, traditional, or warm ...",
      "slide_count": 12
    },
    ...
  ]
}
```

Field definitions:

| field | how to use it |
|---|---|
| `mood` | emotional adjectives. Match against the user's **feeling** keywords. |
| `occasion` | example use cases. Useful as soft signal, not a hard filter. |
| `tone` | voice / personality. Match against descriptors like "playful", "serious", "literary". |
| `formality` | `low` / `medium-low` / `medium` / `medium-high` / `high`. Sanity-check against the user's audience. |
| `density` | how much content per slide the template can hold. Match against the user's content volume. |
| `scheme` | `light` / `dark` / `mixed`. Hard signal if the user explicitly wants light or dark. |
| `best_for` | the **feeling** + example contexts. Lead with this when narrating your pick. |
| `avoid_for` | tone **clashes**, soft warning, not a veto. |
| `slide_count` | size of the demo deck. Hint for how many layouts the template demonstrates. |

You only need a deeper read of a template's actual HTML/CSS once you've shortlisted it.

---

## 3. How to adapt a chosen template

Once you've cloned the template's folder into the user's workspace, follow these rules.

### Always preserve (these ARE the design system)

- **Fonts.** Whatever the template imports from Google Fonts or declares in `font-family`, keep it. Never substitute.
- **Color palette.** All `:root` CSS variables and color values. Never recolor.
- **Layout grid.** The grid columns, the absolute positioning, the flex hierarchies. Don't restructure.
- **Slide-level CSS classes** (e.g. `.s-toc`, `.slide--quote`, `.layout-cover`). These carry the visual identity.
- **Decorative elements**: corner brackets, paper grain, geometric shapes, illustrated SVGs, hand-drawn doodles. They are part of the system, not optional ornament.
- **The navigation runtime**: whether it's `deck-stage.js`, an inline keyboard handler, scroll-snap, or nothing. Whatever the template uses, keep using.
- **The 16:9 stage and the fullscreen button.** Every template is 16:9 regardless of window shape. Templates with `deck-stage.js` scale a 1920×1080 canvas and carry a control bar (prev, count, next, Reset, fullscreen). All other templates wrap the body in `<div class="sl-frame">` (styled by `<style id="sl-169">`) and add a bottom-right fullscreen button (`.sl-fs`, also the F key) just before `</body>`. Keep both. Size new content in `cqw`/`cqh` (stage units), never `vw`/`vh` (window units), or it will overflow the stage when the window is not 16:9. Deck-stage templates are drawn in px at 1920×1080.

### Always replace (this is the user's content)

- **Headlines**: `<h1>`, `<h2>`, `<h3>`, etc.
- **Body copy**: `<p>`, list items, captions.
- **Numbers and stats**: placeholder values like `47%`, `2.4M`, `+142%`.
- **Names, dates, attributions**: author names, citation lines, "May 2026" placeholders.
- **Section labels and chrome text**: the `[Topic]`, `[Year]`, `[Studio]`, etc. tokens that templates use as authored placeholders.
- **Image placeholders**: replace `<div class="img-placeholder">Image Placeholder</div>` or `<img src="placeholder.jpg">` with the user's real image, **at the same dimensions**.

### Adding more slides (existing layout)

If the user has more content than the template's demo deck holds, duplicate an existing slide of the most appropriate layout and replace its content. Update page-number labels (`NN / TT`).

### Removing slides

Drop slides from the bottom if the user doesn't need them. Update page-number labels.

---

## 4. Tone-first matching

Templates have **tones**, not industries. The `best_for` and `avoid_for` fields describe how a template **feels**, not what industry it belongs to.

This means: **a confident editorial deck can carry a tech talk** if the user wants to feel design-led. **A playful pastel deck can carry a finance review** if the user is intentionally rejecting the formal-finance look. The user's taste wins.

When matching:

- **Lead with `mood` + `tone` + `best_for`.** Match the **feeling** the user wants.
- **Treat `avoid_for` as a soft warning, not a hard rule.** If the user has explicitly asked for the look that a template's `avoid_for` flags against, the user wins.
- **Use `formality` and `density` to sanity-check**: a low-formality template for a senior board presentation is probably the wrong call regardless of tone overlap, and you should flag that to the user.
- **Don't over-fit on `occasion`.** That field is example contexts, not the canon list.
- **In Step 1, ask about tone, not industry.** Good question: "Should this feel polished and authoritative, or warm and design-led?" Bad question: "Is this for finance or tech?"

---

## 5. Designing missing layouts (extending a template)

Some user briefs require a slide layout the chosen template doesn't include, e.g., a comparison table when the template only has process-flow and stat-grid layouts. In that case **design the missing slide using the template's existing design system**. Do not bail. Do not pick a different template. Do not import a new visual language.

The rules:

- **Same fonts.** Use the same `font-family` declarations the template uses for h1 / h2 / body / mono. Same weights, same letter-spacing, same line-heights.
- **Same color palette.** Use the existing `:root` CSS variables. If the new layout needs a "warning" or "highlight" color and one isn't in the palette, pick the closest existing accent rather than introducing a new hex.
- **Same decorative vocabulary.** If the template uses corner brackets, paper grain overlays, hand-drawn doodles, geometric shapes, etc., your new slide should use the same vocabulary. A bare slide with no decoration in a template full of ornament will look broken.
- **Same spacing rhythm.** If the template uses `padding: 64px` on its slides, your new slide does too. If it uses an 8-column grid with 24px gutter, so do you.
- **Same component grammar.** If the template's stat cards use a specific structure (large number → label → description → mono caption), reuse that structure for new stat-like elements rather than inventing a different one.
- **Same chrome.** Top label / bottom page-number / corner mark, match whatever the rest of the deck shows.
- **Same navigation behavior.** A new slide must integrate with the template's existing nav (deck-stage / inline keyboard / scroll-snap). Add it as a sibling section / div in the same way existing slides are structured.

A good test: open your new slide between two existing slides in the deck. If it visibly **belongs** (same fonts, same colors, same decorations, same rhythm), you've succeeded. If it looks like a different template grafted on, you've failed; redo it.

### 5.1 Charts and visuals

Data decks fail when every insight gets the same bar chart and nothing tells the viewer where to look first. Pick the visual per slide, from the conclusion backwards. The site prompt bundles carry the same rules in Korean (§0.1, generated by `scripts/build-prompts.mjs`); change both together.

1. **Conclusion first, chart second.** For each slide, write the one thing the audience must see first as a sentence (what, compared with what, by how much). Decide which comparison proves it, then pick the chart.
2. **Match the form to the comparison.**
   - Change over time: line chart, time-series bars
   - Size across items: horizontal bars, sorted largest first
   - Composition or contribution: stacked bars, waterfall (bridge) chart
   - Gain or loss against a baseline: diverging bars around zero
   - Two points in time: dumbbell chart
   - Relationship between two metrics: scatter plot
   - Sequence or schedule: timeline, step flow, roadmap
   - One number is the message: big-number card
   - Status or rating per item: table, Harvey balls, heatmap
3. **Make each slide visibly different.** Use a different chart or visual on each slide so every page reads as a new point. Several insights must not become the same bar chart repeated. Adjacent slides never share the same chart form or layout. If the same form is truly needed, change the sort, the highlighted bar and the annotation so the conclusion looks different.
4. **Charts the template lacks are allowed.** Draw them in inline SVG or HTML/CSS with the template's color variables, fonts, stroke widths, label sizes and axis/grid style. No new colors, no new chart library; keep any library the template already uses.
5. **One accent.** Give the accent color only to the value (or group) that carries the conclusion; everything else stays in the template's neutrals.
6. **Titles state the conclusion.** Units go on the axis or legend, the source at the bottom of the slide.

---

## 6. Common pitfalls (design)

- **Don't build from `prompt.md` alone.** `prompt.md` describes the rules; the design lives in `template.html`. Always clone `template.html` and replace content. Rebuilding from the prompt gets the palette and fonts right but the layouts, components and decoration wrong.
- **Don't substitute fonts.** "Inter is similar enough", no, the typography is the design system. If the original Cormorant Garamond doesn't load, fix the import, don't replace the family.
- **Don't recolor.** Even small accent shifts break the palette's harmony.
- **Don't combine layouts from different templates.** Each template is a closed visual system. Mixing slide A from `rough-grid` with slide B from `neon-yellow` will look amateur. (This is **different** from §5: extending one template is fine; mashing two templates is not.)
- **Don't strip "extra" decoration thinking it's noise.** Corner brackets, paper grain, SVG ornaments, they are part of the identity.
- **Don't try to "modernize" old templates**: they're working as designed. If a template feels dated, pick a different template, don't edit the existing one.

---

## 7. Output contract

After **every artifact** you produce (title-slide previews, intermediate iterations, the final deck), do both of these:

1. **Open the file in the browser.** Use `open /absolute/path/to/file.html`. Don't just announce it; actually open it.
2. **Send the user the absolute file path** in your message, on its own line, formatted as a path so it's clickable.

For the final deck, also include:
- A one-line note about which template you picked and why (the **tone match**).
- The copy-gate result from Step 5.5: score, gate violations, and the three worst lines as before → after pairs.
- Any caveats (e.g., "I designed slides 4 and 7 from scratch using the template's design system since you needed a comparison table and a 4-column timeline that the demo deck didn't include").

Do not narrate every step you took. The user wants the artifact + the path + a one-line rationale, not a transcript.
