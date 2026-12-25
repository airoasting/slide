# 덱 제작 안내 (에이전트용)

This repo is a Korean business slide library by AI Roasting: 50 HTML templates and 50 charts. When someone asks for a deck, choose a template that suits the meeting, copy it, and fill it with their material. The sections below cover choosing, building, checking and delivering, in that order.

---

## 1. From request to finished deck

### Step 0. If the user names a template, skip the picking

If the user names a template or a style ("전략 컨설팅 스타일로", "전략 컨설팅 보고서로"), look the name up in `docs/index.json` against `slug`, `name` and `aliases`. If exactly one template matches, skip Steps 1 to 4 and go straight to Step 5 with it. If several match or none does, start at Step 1. If the user names a real consulting firm's style, treat it as "전략 컨설팅 스타일" (consulting-deck) and never write the firm's name into the deck.

### Step 1. Settle the meeting and the impression

Two facts decide the template: who will sit in the room to decide what, and how the deck should come across (dry and numeric, warm, loud, calm). Take whatever the request already says. If one of the two is missing, ask for both in a single short message, in the user's language, and wait. If the user says to just go ahead, assume the most likely meeting, say what you assumed, and continue.

### Step 2. Shortlist three

`docs/index.json` lists every template with the fields explained in §2. Choose three that would each work for this meeting but look nothing alike: the safest fit, a second one with a different density or temperature, and one the user would not have thought of. The files are under `docs/templates/<slug>/`.

### Step 3. Make three covers with the real title

Copy each candidate's folder into a scratch folder such as `previews/`, keep only its cover, and put in the user's own title, subtitle, company, presenter and date. A cover with sample text tells the user nothing, so never show one. Each file has to open without the rest of the repo.

### Step 4. Let the user choose

Open the three covers in the browser (`open` on macOS). List the names, one line on how each feels, and each file path, then ask which one to use.

### Step 5. Fill the chosen template

1. Copy the template folder next to the user's project files. Leave the one in this repo untouched.
2. Write the storyline and all copy first and pass it through Step 5.5. Then place it in the HTML under the rules in §3.
3. Match the number of slides to the story, not to the sample. Repeat a layout when there is more to say, and cut slides that have nothing to say.
4. When no layout fits a message, draw a new one in the same visual language (§5) and keep going without asking.

### Step 5.4. Deck language

Write the deck in the language the user asks for, or, if they do not say, the language they wrote their content in. The templates are Korean samples; keep one design and change only the language. The site prompts carry the same rule in `scripts/build-prompts.mjs`; change both together.

1. Translate everything visible, including the words the scripts make (units, particles, dates, `목표`), `<title>` and `aria-label`. Set `<html lang>`. Search the finished file for leftover Hangul.
2. Skip Step 5.5 for decks that are not Korean. English headlines are short sentences in sentence case with no period. Japanese report headlines end in a noun or a plain verb; spoken decks use です・ます.
3. Pretendard has no Chinese characters. Use `Noto Sans JP` for Japanese and `Noto Sans SC` for Simplified Chinese, with system fallbacks.
4. Keep the user's currency. When the unit name changes, recompute the value, the size of one mark, the ticks and the maximum (`1,200억 원` is `KRW 120 billion`).
5. English runs longer. Cut words, never the font size.

### Step 5.5. Korean copy gate (before assembling HTML)

Run this on the final content (headlines, subtitles, body copy) **before** you paste anything into the template HTML. Fixing copy after assembly changes character counts and breaks layouts.

Five rules. Canonical source: the `korean` skill's `references/korean-rules.md` §3, mirrored in this repo's `references/content-rules.md` §4.7.

1. **One claim per headline.** Never join two claims with `~고,` / `~며,` / `~지만,`. The second claim goes to the body.
2. **Headline ≤ 40 characters, body sentence ≤ 60.** Split the claim; don't clip words.
3. **No human verbs on inanimate subjects.** Not `가격이 만들었다`, `쿠폰이 재방문을 사지 못했다`, `매장이 발목을 잡았다`. Metrics rise, fall, grow, shrink.
4. **No metaphor subjects.** Not `갈림길은`, `주범은`, `열쇠는`, `분수령은`, `승부처는`. Write `원인은`, `차이는`, `조건은`.
5. **No coinages.** Not `앱화`, `잔차`. Spell it out.

One sentence ending per deck (exception: `keynote-mono`, `vista-cinema` and `townhall-letter` are spoken decks and use 합니다체 throughout). Headlines end in `~함` / `~임` (개조식, e.g. `매출은 전년 대비 5.9% 증가함`, `인건비 비중이 3분기 연속 하락함`). Body sentences use the same ending; labels and card titles are noun phrases. On content slides the subtitle under the headline is a noun phrase, never a sentence: it names what is shown, in which unit, as of when (e.g. `제품군별 3개년 기여 이익(억 원, 2026~2028년)`). A sentence such as `기여는 첫해 −12억 원임` does not go in the subtitle; move it into the content area as a note or summary line. The headline sits at the top of the header block and the subtitle sits just above the content area (a fixed 44 to 52px gap at 1600×900), because the subtitle titles the content. Within a deck every content slide puts the headline and the subtitle at the same positions and starts and ends the content area at the same vertical lines (templates mark them with `data-hd="title"`, `data-hd="sub"`, `data-hd="body"`; cover and divider slides carry `data-hd-skip`). Use `~습니다` only when the user explicitly asks for it, with one exception: words a person actually says (letter body, direct quotes, apologies, thanks and closing greetings) are written in polite `~습니다` (`감사합니다`, not `감사함`). Every deck, including playful or retro designs, uses a professional reporting tone: no slang, exclamation marks, puns or sentimental lines; state subject, number and comparison (canonical rules: `references/content-rules.md` §4.7). The deck title on the cover is a noun phrase, never a sentence (e.g. `구매 혁신 전략`, `2026년 3분기 사업 리뷰`); put the cover's claim in the cover subtitle as a `~함`/`~임` sentence. The cover subtitle is the one place for a sentence under a title; it never ends in commentary such as `~한 상황임`, `~하는 추세임`, `~양상임`. Numbers, units, proper nouns and sources stay exactly as the user gave them.

No page numbers inside slides (no `04 / 10`, no chapter numbers that mirror slide order, no fake timecodes, version or issue numbers); the page count shows only in the control bar at bottom right. Refer to other slides by chapter name. All text uses Pretendard only (Step 5.4 covers Japanese and Chinese); build hierarchy with weight and size, and set `font-variant-numeric: tabular-nums` on table and metric numbers.

Measure it: `python3 ~/.claude/skills/korean/scripts/count-patterns.py <deck.html>`, or before assembly pipe the copy as text with `--genre slide`, prefixing every headline line with `#` (lines without `#` count as body). Target: zero gate violations (two-clause headline, headline over 40 chars, body sentence over 60, personification, metaphor subject) and zero 치명. Coinage candidates are a reference signal you check by eye. Fix the three worst lines it prints, re-measure, and include the score plus the three worst lines as before → after pairs in your final message. If 치명 remain after two passes, or the user asks for it, invoke the `korean` skill with "슬라이드 카피 윤문" for the full BLACK + four-critic pass.

### Step 6. Hand it over

Open the finished file and report as described in §7.

---

### Skill vs. site prompt (keep them separate)

This manual is for agents using the repo as a skill. Read `template.html` (the design) and, if useful, `prompt.md` (the rules) straight from `docs/templates/<slug>/`. Do not read `prompt-bundle.md`: it is a generated copy for site visitors who download only the prompt, with `template.html` pasted in as an appendix and sibling files inlined into it. It repeats files you already have and costs context. The `.githooks/pre-commit` hook regenerates the bundles (and `docs/index.json` when a `template.json` changes) on every commit that touches those sources. Connect it once per clone with `git config core.hooksPath .githooks`; without it, run `node scripts/build-prompts.mjs` yourself.

---

## 2. Fields in `docs/index.json`

`templates` is an array of objects such as this one (shortened):

```jsonc
{
  "slug": "abacus-report",      // folder name under docs/templates/
  "name": "스타트업 실적 발표",    // name on the site
  "aliases": ["..."],           // other names a user may call it by
  "tagline": "...",             // one-sentence description
  "mood": ["..."], "tone": ["..."], "occasion": ["..."],
  "formality": "medium", "density": "medium", "scheme": "light",
  "best_for": "...", "avoid_for": "...",
  "slide_count": 10
}
```

- `best_for` and `avoid_for` carry the most weight. They say which meeting the template suits and where it would look out of place.
- `mood` and `tone` say how it comes across and how its copy sounds. Compare them with the impression from Step 1.
- `formality` guards against embarrassment: warn the user before putting a `low` template in front of a board.
- `density` should follow the material. Many tables call for `high`, a talk with one line per slide for `low`.
- `scheme` settles light or dark when the room or the user has a preference; `mixed` alternates both.
- `occasion` gives examples only. A meeting missing from the list can still be a good match.
- `slide_count` is the length of the sample, not a limit.

Open a template's HTML only after it has made the shortlist.

---

## 3. Working inside a template

### What stays as it is

- The `:root` colors, the Pretendard font, the type sizes and the grid positions. These make fifty templates look like fifty templates.
- The motif and its meaning. In most templates the drawing is the chart: one bead, tag or swatch stands for a fixed amount. Redraw it from the new numbers so that counts and lengths still match the data.
- Class names, the `data-hd` marks, and the drawing functions fed by `DATA`.
- **The 16:9 stage and the control bar.** Every template is 16:9 regardless of window shape, and the area outside the stage is black on screen. Every template shows the same bottom-right control bar: prev, page count (`3 / 10`), next, a divider, fullscreen (also arrow keys and F). Templates wrap the body in `<div class="sl-frame">` (styled by `<style id="sl-169">`) and carry the shared `<div class="sl-fs sl-nav">` block (style plus script) just before `</body>`; it moves the page background into the stage, paints the outside black, and counts visible `.slide` (or `section`) elements itself. Keep both unchanged. Size new content in `cqw`/`cqh` (stage units), never `vw`/`vh` (window units), or it will overflow the stage when the window is not 16:9. On screen the control-bar code stacks every slide vertically in its own 16:9 cell so the deck scrolls like a page, with a gap between slides; fullscreen (button or F) switches to one-slide presentation at the slide in view. For this to work, each deck exposes `window.showSlide(i)` (0-based, updates the deck's current index, clears any transition lock), and everything a slide shows lives inside that slide element.

### What must be replaced

- Every company, person, date, number and sentence. All sample content is fictional, and one leftover sample figure discredits the deck.
- `AI ROASTING` and `Slide Library` marks: put the user's name or logo there, or remove the element.
- Chart values in `DATA`, the labels written near the chart, and the `출처:` line under it.
- Picture slots: use the user's image at the same size. Without an image, choose a layout that needs none.

### Changing the number of slides

Copy a whole `<section class="slide">` and give it its own `data-id`, or delete one. Only the first slide carries `active`. The control bar counts slides by itself, so there is no page number to edit.

---

## 4. Choosing by impression, not by industry

A template belongs to a way of speaking, not to a sector. A hospital and a game studio can use the same one if both want to sound calm and exact. So:

- Ask what the audience should feel and decide, not which industry it is.
- When the user picks a look that `avoid_for` warns about, mention the risk once and respect the choice.
- When two candidates tie, take the one whose density matches the amount of material.

---

## 5. Drawing a layout the template does not have

Name the one thing the slide has to show, then build it from parts already in the deck.

- Colors come from the existing variables. For a warning or a highlight, use the accent that is there.
- Text sizes, weights and line heights are copied from the nearest existing element of the same role.
- Margins, the title position and the top and bottom lines of the content area are the same as on the neighbouring slides.
- Boxes, rules, labels and pictures follow the motif. A plain rectangle among beads or tags stands out as a mistake.
- Put the slide between its neighbours and look at all three. If the new one is easy to pick out, revise it.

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
4. **Charts the template lacks are allowed.** Draw them in inline SVG or HTML/CSS with the template's color variables, fonts, stroke widths, label sizes and axis/grid style. No new colors. The one allowed library is the bundled chart catalog (`docs/charts/index.json`, rules in `references/chart-rules.md`), and only where its card fits the template.
5. **One accent.** Give the accent color only to the value (or group) that carries the conclusion; everything else stays in the template's neutrals.
6. **Titles state the conclusion.** Units go on the axis or legend, the source at the bottom of the slide.
7. **Keep the template's own measuring device.** Each template reads values in one signature way (water level, door angle, drawer depth). Put changes, before/after and schedules on that device as its `prompt.md` describes instead of falling back to plain bars. This outranks rule 3. Rescale the unit (what one cell is worth) to the user's numbers and print it on the slide.

### 5.2 Honest content and rough input

The Korean bundles carry these as §0.2 and §0.3 (`scripts/build-prompts.mjs`). Change both together.

- Claim only what the data shows. Without a control group write "함께 나타난 변화", not "원인". Label targets, forecasts and assumptions as such.
- Say bad news on slide 1 or 2, with the response and the deadline beside it.
- Recompute totals and shares. When rises and falls mix, the denominator of a contribution is the sum of the same-direction items, and the slide says so.
- A blank is "자료 없음", never 0. Leave it out of totals and say so in a note.
- A deck that asks for money shows amount, gain, payback and the bad case on one slide. The last headline says by when, what and how much.
- Speaking to employees, residents, applicants or customers: use 합니다체 in any template. For layoffs, accidents and apologies strip the decoration.
- The user's slide count beats the template's range. One slide means no cover: conclusion, one visual, two or three numbers, one request.
- Negative values go below the zero line. Losses are shown as a gap in won, not an achievement rate. Recompute scales and tick steps from the maximum.
- Mixed currencies: show the original and the converted value side by side with the rate. No rate given, no conversion.
- A brand color goes only where the accent was, and must keep 4.5:1 for body text (3:1 for large text).
- Before finishing, search for leftover example names, dates and Korean words inside the drawing functions and `aria-label`.

---

## 6. Mistakes to avoid

- Building from `prompt.md` alone. It holds the rules, while the drawing lives in `template.html`. Start from a copy of the HTML.
- Taking a slide from one template and a slide from another. Pick one template and extend it.
- Changing a color or a font because it seems close enough. If the look is wrong for the user, change the template.
- Deleting parts of the motif to make room. Cut words instead.
- Shrinking text until it fits. Shorten the sentence or split the slide.

---

## 7. Delivery

Whenever you produce a file, open it in the browser and give its absolute path on a line of its own. With the final deck, add in a few lines:

- which template you used and why it suits this meeting,
- the Step 5.5 result: score, gate violations, and the three worst lines before and after,
- anything the user should check, such as assumed figures or slides you drew yourself.

Leave out the work log.
