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

Centered, in this order: the project name (as `<h2>`, Arabic · English), a row of badges, then one line of links to
the README's main sections.

- **Badges**: small and flat, from shields.io, purple value (`6f42c1`). Usual set: release, license, CI status,
  main language/tool version. Only badges that are true: no CI badge when CI doesn't run on GitHub.
  - Public repo: dynamic badges (they read the repo and stay current).
  - Private repo: shields.io can't read it, so use static badges (`img.shields.io/badge/<label>-<value>-6f42c1`),
    and the repo's version-stamp tool must update the release badge's number.
  - All badges on ONE line in the source: a line break between them makes GitHub stack them.
- **Nav links**: one line, sections separated by ` · `, each linking to a heading in the README
  (for example Quick start · Screenshots · How it works · Install · Configuration · Security).
  Give the Arabic section its own line of Arabic links.

```html
<div align="center">

<h2>اسم المشروع · Project Name</h2>

<a href="https://github.com/OWNER/REPO/releases/latest"><img alt="release" src="https://img.shields.io/github/v/release/OWNER/REPO?label=release&color=6f42c1"></a>
<a href="LICENSE"><img alt="license" src="https://img.shields.io/github/license/OWNER/REPO?color=6f42c1"></a>
<a href="https://github.com/OWNER/REPO/actions"><img alt="ci" src="https://img.shields.io/github/actions/workflow/status/OWNER/REPO/ci.yml?label=ci&logo=github"></a>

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
- Alerts don't work inside an HTML block: inside `<div dir="rtl">` GitHub shows `[!NOTE]` as plain text. In the
  Arabic section, close the div before the alert and open it again after:

  ```markdown
  </div>

  > [!WARNING]
  > النص بالعربية

  <div dir="rtl">
  ```
- The title word (Note, Caution…) is always drawn in English by GitHub.
- Check a README before pushing: render it with GitHub's API (`POST https://api.github.com/markdown`, mode `gfm`)
  and count `markdown-alert` boxes; any `[!NOTE]`-style text left means an alert didn't render.

## 5. Icons

- Icons in headings or lists: plain Unicode emoji only where they add meaning (✔ ❌ ⚠), not decoration on every line.
- Logos in badges come from shields.io's `logo=` (Simple Icons names), not uploaded images.

## 6. Releases

- Every release's title and notes are in both languages, Arabic first, English second.

## 7. Scope

- Follow these rules for any README written or restructured for GitHub.
- Don't change READMEs in my other existing repos unless I ask.
- New repos are private unless I say otherwise.
