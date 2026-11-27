# Shared rules (every repo: mine and other people's)

These apply everywhere. Then add `own-repos.md` for my repos, or `contributing.md` for someone else's.

## Commits and pull requests
- Never credit Claude: no `Co-Authored-By: Claude`, no "Generated with Claude Code", in commits, PRs, issues or
  anything pushed.
- Rewriting commits already pushed needs my own go-ahead.
- Commit messages say what changed and why, in plain words.

## Arabic in issues, PRs and comments
- Titles are shown left to right: an Arabic title with a Latin word, number or bracket in it gets scrambled
  (a Latin word at the start lands at the far left, where an Arabic reader finishes). Wrap the title in RLI…PDI
  (U+2067 … U+2069), written from a script, not typed in PowerShell 5.1. A bilingual `Arabic · English` title is
  wrapped whole (RLI + Arabic + RLM + ` · ` + English + LRM + PDI), so lists show the Arabic on the right.
- Bodies and comments get auto direction per line: start a line that opens with a Latin word with `&rlm;`.
- Details and tests: `own-repos.md` sections 3a and 3b.

## Privacy
- No secrets, keys, tokens, passwords or private paths in anything pushed.
- No personal details (email, phone, address) unless I ask.

## Asking first
- Ask before pushing, opening a PR or issue, commenting, or creating a repo: it's public once posted.
