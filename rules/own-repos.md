# Rules for my own repos

For repos I own. `shared.md` applies too. Examples of what I like are in `..\liked-examples\`.

## 1. README opening (before anything else)

The README starts with these two lines, before the title, logo or anything else:

بسم الله الرحمن الرحيم

والصلاة والسلام على نبينا محمد

- Shown as Arabic calligraphy, the largest thing in the README, with no lines under them.
- GitHub can't change fonts and draws lines under big headings, so use a centered transparent image with dark and
  light versions, the two lines in the alt text, and no `<h1>` in the README.
- Approved look: Aldhabi font, gold colouring. Examples: `alequab/Fahis`, `docs/opening-dark.png` and
  `docs/opening-light.png`.
- Leave out the ﷺ character (it renders tiny on GitHub).

```html
<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/opening-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="docs/opening-light.png">
  <img src="docs/opening-dark.png" alt="بسم الله الرحمن الرحيم، والصلاة والسلام على نبينا محمد" width="560">
</picture>

</div>
```

## 2. Title, badges and nav links (under the opening)

Centered, in this order: the project name (as `<h2>`, Arabic · English), the Arabic badges, the English badges,
the Arabic line of links, the English line of links. Arabic always comes first.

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

<h2>اسم المشروع · Project Name</h2>

<a href="LICENSE"><img alt="الترخيص: خاص" src="docs/readme/badge-ar-license.svg"></a> <a href="https://github.com/OWNER/REPO/releases/latest"><img alt="الإصدار: 1.0.0" src="docs/readme/badge-ar-release.svg"></a>

<a href="https://github.com/OWNER/REPO/releases/latest"><img alt="release" src="https://img.shields.io/github/v/release/OWNER/REPO?label=release&color=2ea44f"></a> <a href="LICENSE"><img alt="license" src="https://img.shields.io/github/license/OWNER/REPO?color=e36209"></a>

[البدء السريع](#البدء-السريع) · [لقطات الشاشة](#لقطات-الشاشة) · [التثبيت](#التثبيت)

[Quick start](#quick-start) · [Screenshots](#screenshots) · [How it works](#how-it-works) · [Install](#install) · [Security](#security)

</div>
```

## 3. Language order

- Arabic section first (inside `<div dir="rtl">`), English section second.
- Repo About text: both languages, Arabic first. The Arabic part has no Latin words and no full stops, because GitHub
  shows it left-to-right and they scramble its order.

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
- **Arabic section**: Arabic alerts, as pictures, because GitHub always writes a native alert's title in English and
  draws nothing inside `<div dir="rtl">`. `code\readme-images.mjs` draws them like GitHub's: Arabic title
  (ملاحظة، نصيحة، مهم، تحذير، تنبيه), the same icon and colours, the bar on the RIGHT, dark and light versions.
  The texts live in a JSON spec in the repo's tooling; the full text goes in the alt text. Remake after changing a text:

  ```powershell
  node code/readme-images.mjs <spec.json> <repo>\docs\readme
  ```

  ```html
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/alert-NAME-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="docs/readme/alert-NAME-light.svg">
    <img src="docs/readme/alert-NAME-dark.svg" alt="تنبيه: النص كاملًا">
  </picture>
  ```
- Check a README before pushing: render it with GitHub's API (`POST https://api.github.com/markdown`, mode `gfm`),
  count the `markdown-alert` boxes (any `[!NOTE]`-style text left did not render) and look at the page with the
  pictures (serve the repo folder on localhost; port 8765 is taken on this PC).

## 5. Icons

- Icons in headings or lists: plain Unicode emoji only where they add meaning (✔ ❌ ⚠), not decoration on every line.
- Logos in badges come from shields.io's `logo=` (Simple Icons names), not uploaded images.

## 6. Releases

- Every release's title and notes are in both languages, Arabic first, English second.

## 7. Scope

- Follow these rules for any README written or restructured for GitHub.
- Don't change READMEs in my other existing repos unless I ask.
- New repos are private unless I say otherwise.
