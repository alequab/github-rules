# Rules for my own repos

For repos I own. `shared.md` applies too. Examples of what I like are in `..\liked-examples\`.

## 1. README opening (before anything else)

The README starts with these two lines, before the title, logo or anything else:

بسم الله الرحمن الرحيم

والصلاة والسلام على رسول الله

- Shown **in Kufic, as one picture** (owner's choice, 2026-11-27): a plain centered `<img>` of
  `docs/readme/opening-kufic.svg`, made by `typing_svg.py --still` from the Arabic guide repo
  (`--font "Reem Kufi" --size 40 --color "#C9A24D" --width 560 --height 66`). GitHub can't choose a font for text,
  so a picture is the only way to show Kufic. The font is built into the picture, so every reader sees it.
- A plain `<img>`, never `<picture>` or the `#gh-dark-mode-only` trick: the GitHub phone app loads neither
  (arabic-readme-lab T32). Gold `#C9A24D` reads on dark and light pages, so one picture is enough.
- Both lines in the `alt` text, for screen readers and when the picture doesn't load.
- Leave out the ﷺ character (it renders tiny on GitHub). No `<h1>` in the README.

```html
<div align="center">

<img src="docs/readme/opening-kufic.svg" width="560" alt="بسم الله الرحمن الرحيم، والصلاة والسلام على رسول الله">

<h4 dir="rtl">اسم المشروع · Project Name</h4>

</div>
```

## 2. Title, badges and nav links (under the opening)

Centered, in this order: the project name (as `<h4 dir="rtl">`, Arabic · English, smaller than the opening; when the
Arabic part ends with a Latin word, put `&rlm;` after it: `العربية على GitHub&rlm; · Arabic on GitHub`),
the Arabic badges, the English badges, the Arabic line of links, the English line of links. Arabic always comes first.

- **Badges**: small and flat. Usual set: release, license, platform, main language/tool. Only badges that are true:
  no CI badge when CI doesn't run on GitHub.
  - **Colour by meaning**, the same in both rows: release green `2ea44f`, license orange `e36209` (closed) or blue
    (open source), platform its own colour (Windows `0078d4`), a tool its brand colour (Tauri `ffc131`, dark text).
  - **Arabic row**: Arabic label and value (الإصدار، الترخيص، المنصة، مبني على), drawn by
    `code\readme-images.mjs` as the repo's own SVGs in `docs\readme\`. Not shields.io: it breaks Arabic letters apart.
    GitHub ignores `dir="rtl"` on a badge row, so write the Arabic badges in REVERSE order in the source: the last one
    written shows on the right, where Arabic starts (checked on github.com 2026-11-21).
  - **English row**: shields.io. Public repo: dynamic badges (they read the repo). Private repo: shields.io can't read
    it, so static badges (`img.shields.io/badge/<label>-<value>-<colour>`).
  - Numbers in fixed badges (both rows) are updated by the repo's version-stamp tool, never by hand.
  - Each row on ONE line in the source: a line break between badges makes GitHub stack them.
- **Nav links**: one line, sections separated by ` · `, each linking to a heading in the README
  (for example Quick start · Screenshots · How it works · Install · Configuration · Security).
  Give the Arabic section its own line of Arabic links.

```html
<div align="center">

<h4 dir="rtl">اسم المشروع · Project Name</h4>

<a href="LICENSE"><img alt="الترخيص: خاص" src="docs/readme/badge-ar-license.svg"></a> <a href="https://github.com/OWNER/REPO/releases/latest"><img alt="الإصدار: 1.0.0" src="docs/readme/badge-ar-release.svg"></a>

<a href="https://github.com/OWNER/REPO/releases/latest"><img alt="release" src="https://img.shields.io/github/v/release/OWNER/REPO?label=release&color=2ea44f"></a> <a href="LICENSE"><img alt="license" src="https://img.shields.io/github/license/OWNER/REPO?color=e36209"></a>

[البدء السريع](#البدء-السريع) · [لقطات الشاشة](#لقطات-الشاشة) · [التثبيت](#التثبيت)

[Quick start](#quick-start) · [Screenshots](#screenshots) · [How it works](#how-it-works) · [Install](#install) · [Security](#security)

</div>
```

## 3. Language order

- Arabic section first (inside `<div dir="rtl">`), English section second.
- Repo About text: both languages, Arabic first. GitHub's About box is always left-to-right and left-aligned; we can
  fix the word order but not the side. Build it as one right-to-left piece (changed 2026-11-27 after the phone app
  showed the Arabic and English mixed on one line):
  `RLI` + Arabic + `RLM` + ` · ` + English (first ~30 characters joined by no-break spaces) + `LRM` + `PDI`
  (RLI U+2067, PDI U+2069, RLM U+200F, LRM U+200E, no-break space U+00A0). RLM keeps the `·` and a Latin word
  ending the Arabic (`على GitHub`) with the Arabic. `arabic-readme-lab\code\arabic_text.py about`
  builds it.
  - The Arabic is read first and keeps its Latin words, brackets and full stops in place. Without any marks, keep
    the Arabic part free of Latin words and full stops.
  - The joined English words can't squeeze in beside the Arabic, so the Arabic gets its own line and the English
    starts the next one (measured at 272–420 px, 16–18 px text). LRM keeps the English full stop at its end. In one-line lists the
    Arabic sits to the right of the English.
  - Keep the Arabic short enough for ONE line (about 35 letters); a second Arabic line would start on the left.
  - Tested and refused: a new line (API error), U+2028 (shows nothing), flag emoji (show as letters on Windows).

  Write the text to a UTF-8 file from a Python or Node script (PowerShell 5.1 mangles the marks), then send the file:

  ```powershell
  gh api -X PATCH repos/OWNER/REPO -F description=@d.txt
  ```

## 3a. Arabic text in Markdown (README, docs, release notes)

Checked on github.com in the test repo `alequab/al-arabiya-arabic-on-github` (2026-11-26).

- **Direction**: in files, issues and comments GitHub gives every paragraph, heading and list item its own direction
  from its first letter. So Arabic lines sit on the right by themselves, and `<div dir="rtl">` does not change them.
  - A line that starts with a Latin word (also in inline code or a link) goes left-to-right (numbers and emoji first are fine) and its full stop jumps. Start it with `&rlm;`:
    `&rlm;Windows 11 هو النظام المدعوم.`
  - Keep `<div dir="rtl">` around the Arabic section anyway: tables need it (first column on the right), and release
    notes need it (they get no auto direction).
  - Keep Arabic lists tight (no blank lines between items): a loose list turns left to right, bullets on the left
    (T34).
  - Close the div around every code block: one without a language turns right to left inside it, and in the phone
    app (no dir="auto") every block inside it does.
    One with a language (```powershell) takes its direction from its first letter, div or not: start it with a
    Latin line (an English comment) when its first letter would be Arabic.
  - Inline code in Arabic text whose first or last character is a symbol (`&rlm;`, `<div dir="rtl">`, `[^1]`): that
    symbol jumps to the other side of the code. Put `&lrm;` before and after the code. Code that mixes Arabic and
    Latin (`$\text{نص}$`): put `&#x2066;` before it and `&#x2069;` after it instead. Attribute text like
    `align="left"` goes in code the same way, never plain.
  - Commit messages are plain left-to-right text (no Markdown, no auto direction, RLM does nothing). An Arabic line
    with a Latin word, number or full stop: wrap the line in RLI…PDI. A bilingual title is wrapped whole, like the
    About text (RLI + Arabic + RLM + ` · ` + English + LRM + PDI), so the commit list shows the Arabic on the right.
    `arabic-readme-lab\code\arabic_text.py commit msg.txt --out c.txt`, then `git commit -F c.txt` (T37).
    CSV files show as left-to-right tables and notebook cells ignore `dir="rtl"`: Arabic notes go in `.md` (T39).
  - Discussion titles, category names, poll questions and options, Gist descriptions: left-to-right fields, wrap
    Arabic with a Latin word, number or bracket in RLI…PDI, a bilingual line whole (T41, T42).
  - Numbers in groups inside Arabic text (`050 123 4567`, `10:30 - 11:00`) reverse their groups: `&#x2066;` before,
    `&#x2069;` after (T44). `<small>` is removed; `<sub>`/`<sup>` shrink Arabic to 12px, footnote marks only.
  - Writing: Arabic punctuation (، ؛ ؟), Modern Standard Arabic, headings/nav/buttons as verbal nouns (التثبيت, not
    ثبّت), one digit system per page, product names in Latin letters.
  - Search matches letters exactly: a word with tatweel or vowel marks is not found by its plain spelling. Keep both
    out of titles and searchable words (T40).
  - Justified paragraphs (both edges straight, like Word's Justify): `<div dir="rtl" align="justify">`. The browser
    widens spaces, no kashida. Phone app not verified (arabic-readme-lab T36).
  - A line that starts with math (`$V = I \times R$ هي...`) goes left-to-right too. Start it with `&rlm;` and a
    space: `&rlm; $V = I \times R$ هي معادلة الجهد.` Without the space (`&rlm;$V`) the math is not drawn.
- **Things that work as is** (website): Arabic heading links (also with vowel marks or English words), `<details>`, task lists,
  emoji, numbered lists, vowel marks, kashida (ـ), Mermaid labels (use `flowchart RL`).
- **Footnotes**: not GitHub's `[^1]` in Arabic: its list is drawn left-to-right at the very bottom of the page. Make
  them by hand inside the RTL div:

  ```markdown
  جملة لها حاشية.<sup>[١](#حاشية-١)</sup>

  **الحواشي**

  <a name="حاشية-١"></a>١. نص الحاشية. [↩](#اسم-القسم)
  ```
- **Don't use**: `>` quotes in the Arabic section (the bar stays on the left; use our Arabic alert pictures),
  `<bdi>` / `<bdo>` / `<font>` / `<span style>` / `<u>` (GitHub strips them), Arabic in `.txt` files (shown left to
  right as code; use `.md`).
- **Styles**: bold (`**`), strikethrough (`~~`), `<ins>` underline, `<mark>` highlight, `<sub>` / `<sup>` / `<small>`
  all work. Avoid italic: Arabic has none, the browser just slants it. Code font shows Arabic thin and spaced: keep
  Arabic out of code.
- **Sizes**: `#` and `##` (and HTML `<h1>` / `<h2>`) get a line under them; `<h3>` is the biggest without one;
  `<h5>` / `<h6>` are small and grey.
- **Colour**: only through math: `$\color{green}\text{نص}$`. It uses the math font and is small, so only for a word or
  two. `\colorbox` and `\fcolorbox` are refused.
- **Fonts**: GitHub uses the reader's system font; no way to pick one in text. A real Arabic font (Aldhabi, Sakkal
  Majalla, Arabic Typesetting...) only as a picture, dark and light versions, text in the alt text, like the opening.
- **Other pages** (`docs\*.md`) render the same as the README: same rules.
- **GitHub mobile app** (Android, checked 2026-11-27 on the private test repo) draws less than the website:
  - Math is not drawn: `$\color{...}\text{...}$` shows as raw LaTeX. So no math colour or math in Arabic text that
    must read well on a phone.
  - Mermaid is not drawn: the code shows. For a diagram that matters, add a picture of it too.
  - Task-list checkboxes sit on top of the Arabic words in RTL. No task lists in the Arabic section.
  - No auto direction: Arabic outside `<div dir="rtl">` is shown left to right, and `&rlm;` does not help. So every
    Arabic section goes in the RTL div (it already does by section 3). Test T33 of `alequab/al-arabiya-arabic-on-github`.
  - `<picture>` (dark/light pictures) did not load (broken icon plus the alt text), while a plain `<img>` badge did,
    both in private repos. So the alt text must always carry the full text. T32 compares `<img>`, `<picture>` and the
    `#gh-dark-mode-only` trick: owner to check on the phone.
  - What reads right in the app: Arabic inside the RTL div, lists, `<kbd>`, kashida, and the release title (the app
    sets it right to left from its first letter: Arabic on the right, English on the left).
  - The app keeps an old copy of a page for a while: pull down to refresh before judging a change.

## 3b. Names: repo, branches, tags, topics, files

- Repo names: English only. Arabic letters are turned into `-` (tested: `مختبر-عربي-lab` became `----lab`).
- Topics: English only. GitHub refuses Arabic topics.
- Branches: English. Arabic names work but show in small code font, become `%D8%...` in links and are hard to type in
  a terminal.
- Tags: Arabic tags work. Git, a fresh clone, checkout, releases and the latest-release API all handle them. They
  only cost something in file names and version tools. Tested 2026-11-27 (each with a release):

  | Tag | Shows on the Tags page | "Source code (zip)" file | Version tools (semver) |
  |---|---|---|---|
  | `v0.3.0` | fine | `arabic-readme-lab-0.3.0.zip` | read it |
  | `إصدار-0.5.0` | right to left: Arabic on the right, number on the left | `arabic-readme-lab--0.5.0.zip` | can't; a loose `\d+\.\d+\.\d+` search finds 0.5.0 |
  | `v0.6.0-إصدار` | number left, Arabic right | `arabic-readme-lab-0.6.0-.zip` | can't (non-ASCII pre-release part) |
  | `0.7.0-الإصدار` | number left, Arabic right, but typed number-first | `arabic-readme-lab-0.7.0-.zip` | can't |
  | `إصدار-٠.٤.٠` | fine | `arabic-readme-lab--.-.-.zip` (version lost) | can't |

  - Best Arabic tag: Arabic word + Western digits, `إصدار-1.2.0`. Never Arabic-Indic digits in a tag.
  - Not for repos whose tools read the tag as a version (an updater, a version-stamp script, `semver` sorting): keep
    `vX.Y.Z` there and put the Arabic in the release title. Check the repo's tools before switching.
  - Typing an Arabic tag in a terminal is awkward: create it from a script or copy it from the Tags page.
- File and folder names: English. Arabic names work but the link is `%D8%...` and `.md` sits on the wrong side.
- Labels and milestones: Arabic is fine. Wrap the name in RLI…PDI if it mixes in Latin words: `⁧تحسين (UI)⁩`.

## 4. Alerts (Note, Tip, Important, Warning, Caution)

Use GitHub's alert blocks for anything the reader must not miss, instead of bold text or plain quotes. GitHub draws
them with a coloured bar, an icon and a title. Pick by meaning:

| Alert | Colour | Use for |
|---|---|---|
| `[!NOTE]` | blue | Useful extra info, planned changes, where to read more |
| `[!TIP]` | green | A better way to do something, an optional shortcut |
| `[!IMPORTANT]` | purple | Something needed for it to work |
| `[!WARNING]` | yellow | Something that can go wrong if ignored (wrong version, data loss risk) |
| `[!CAUTION]` | red | Real risk or limits of the project; don't rely on it for X |

```markdown
> [!NOTE]
> Big changes are planned for the next version. Details: [discussion](https://github.com/OWNER/REPO/discussions/1).

> [!CAUTION]
> Don't rely on this for exact times.
```

- One alert per point, kept short (1–3 lines). Not more than about one alert per section, or they lose their effect.
- Alerts can't be nested and must not go inside other blocks (lists, tables, `<details>`).
- **English section**: GitHub's own alerts (above).
- **Arabic section**: GitHub's own alerts too, no pictures (owner's choice, 2026-11-27). Close the RTL div before the
  alert (alerts inside it are not drawn), and put the Arabic text in `<p dir="rtl">`, or the phone app shows it left
  to right (arabic-readme-lab T35). GitHub writes the title in English ("Note"); start the text with the Arabic word
  in bold so the Arabic reader has one:

  ```markdown
  > [!CAUTION]
  > <p dir="rtl"><b>تنبيه:</b> لا تعتمد عليه في الأوقات الدقيقة.</p>
  ```

  `code\readme-images.mjs` alert pictures (Arabic title, bar on the right) are no longer used for new READMEs.
- Check a README before pushing: render it with GitHub's API (`POST https://api.github.com/markdown`, mode `gfm`),
  count the `markdown-alert` boxes (any `[!NOTE]`-style text left did not render), run
  `python code/check_arabic_md.py README.md` (from the Arabic guide repo), and look at the live page on
  github.com with `arabic-readme-lab\code\page_audit.js` pasted in the browser console (`auditArabic("web")`, then
  `auditArabic("phone")`, which copies the phone app), and once by eye in the phone app.

## 5. Icons

- Icons in headings or lists: plain Unicode emoji only where they add meaning (✔ ❌ ⚠), not decoration on every line.
- Logos in badges come from shields.io's `logo=` (Simple Icons names), not uploaded images.

## 6. Releases

- Every release's title and notes are in both languages, Arabic first, English second.
- Title: `الإصدار 1.2.0، وصف قصير · Release 1.2.0, short description`, wrapped whole like the About text (RLI +
  Arabic + RLM + ` · ` + English + LRM + PDI), so the release list shows the Arabic on the right (T46).
- Notes: the Arabic part inside `<div dir="rtl">` (release notes get no auto direction: without the div the Arabic
  list sits on the left with its full stops on the wrong side), then `---`, then the English part.

  ```markdown
  <div dir="rtl">

  ## ما الجديد

  - &rlm;Windows 11 هو النظام المدعوم.

  </div>

  ---

  ## What's new

  - Windows 11 is the supported system.
  ```

## 6a. Packages and social preview

- Not tested yet: publishing a test package needs the `write:packages` token scope, and the social preview image can
  only be uploaded in the repo's Settings page. Same plan when we do: a package's page shows its own README and
  description, so the README and About rules apply.

## 7. Scope

- Follow these rules for any README written or restructured for GitHub.
- Don't change READMEs in my other existing repos unless I ask.
- New repos are private unless I say otherwise.
