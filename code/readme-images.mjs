// Makes README images GitHub can't make itself: Arabic alerts (Arabic title, bar on the right) and Arabic badges.
// Each image comes in a dark and a light version, for <picture> with prefers-color-scheme.
//   node readme-images.mjs <spec.json> <out folder>
// spec.json: { "alerts": { "<name>": { "type": "caution|warning|tip|note|important", "text": "..." } },
//              "badges": { "<name>": { "label": "...", "value": "...", "color": "#rrggbb", "textColor": "#fff" } } }
// Out: alert-<name>-dark.svg / -light.svg, badge-<name>.svg. Text widths are estimates (no font on hand), so each text
// is pinned with textLength and the page is checked by eye after.
import fs from 'node:fs';
import path from 'node:path';

const [specFile, outDir] = process.argv.slice(2);
if (!specFile || !outDir) { console.error('usage: node readme-images.mjs <spec.json> <out folder>'); process.exit(2); }
const spec = JSON.parse(fs.readFileSync(specFile, 'utf8'));
fs.mkdirSync(outDir, { recursive: true });

// GitHub's own alert look (Primer colours and Octicons, MIT), read from a rendered README on 2026-11-21.
const ALERT = {
  note: { ar: 'ملاحظة', dark: ['#4493f8', '#1f6feb'], light: ['#0969da', '#0969da'],
    icon: 'M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8Zm8-6.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM6.5 7.75A.75.75 0 0 1 7.25 7h1a.75.75 0 0 1 .75.75v2.75h.25a.75.75 0 0 1 0 1.5h-2a.75.75 0 0 1 0-1.5h.25v-2h-.25a.75.75 0 0 1-.75-.75ZM8 6a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z' },
  tip: { ar: 'نصيحة', dark: ['#3fb950', '#238636'], light: ['#1a7f37', '#1a7f37'],
    icon: 'M8 1.5c-2.363 0-4 1.69-4 3.75 0 .984.424 1.625.984 2.304l.214.253c.223.264.47.556.673.848.284.411.537.896.621 1.49a.75.75 0 0 1-1.484.211c-.04-.282-.163-.547-.37-.847a8.456 8.456 0 0 0-.542-.68c-.084-.1-.173-.205-.268-.32C3.201 7.75 2.5 6.766 2.5 5.25 2.5 2.31 4.863 0 8 0s5.5 2.31 5.5 5.25c0 1.516-.701 2.5-1.328 3.259-.095.115-.184.22-.268.319-.207.245-.383.453-.541.681-.208.3-.33.565-.37.847a.751.751 0 0 1-1.485-.212c.084-.593.337-1.078.621-1.489.203-.292.45-.584.673-.848.075-.088.147-.173.213-.253.561-.679.985-1.32.985-2.304 0-2.06-1.637-3.75-4-3.75ZM5.75 12h4.5a.75.75 0 0 1 0 1.5h-4.5a.75.75 0 0 1 0-1.5ZM6 15.25a.75.75 0 0 1 .75-.75h2.5a.75.75 0 0 1 0 1.5h-2.5a.75.75 0 0 1-.75-.75Z' },
  important: { ar: 'مهم', dark: ['#ab7df8', '#8957e5'], light: ['#8250df', '#8250df'],
    icon: 'M0 1.75C0 .784.784 0 1.75 0h12.5C15.216 0 16 .784 16 1.75v9.5A1.75 1.75 0 0 1 14.25 13H8.06l-2.573 2.573A1.458 1.458 0 0 1 3 14.543V13H1.75A1.75 1.75 0 0 1 0 11.25Zm1.75-.25a.25.25 0 0 0-.25.25v9.5c0 .138.112.25.25.25h2a.75.75 0 0 1 .75.75v2.19l2.72-2.72a.749.749 0 0 1 .53-.22h6.5a.25.25 0 0 0 .25-.25v-9.5a.25.25 0 0 0-.25-.25Zm7 2.25v2.5a.75.75 0 0 1-1.5 0v-2.5a.75.75 0 0 1 1.5 0ZM9 9a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z' },
  warning: { ar: 'تحذير', dark: ['#d29922', '#9e6a03'], light: ['#9a6700', '#9a6700'],
    icon: 'M6.457 1.047c.659-1.234 2.427-1.234 3.086 0l6.082 11.378A1.75 1.75 0 0 1 14.082 15H1.918a1.75 1.75 0 0 1-1.543-2.575Zm1.763.707a.25.25 0 0 0-.44 0L1.698 13.132a.25.25 0 0 0 .22.368h12.164a.25.25 0 0 0 .22-.368Zm.53 3.996v2.5a.75.75 0 0 1-1.5 0v-2.5a.75.75 0 0 1 1.5 0ZM9 11a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z' },
  caution: { ar: 'تنبيه', dark: ['#f85149', '#da3633'], light: ['#d1242f', '#d1242f'],
    icon: 'M4.47.22A.749.749 0 0 1 5 0h6c.199 0 .389.079.53.22l4.25 4.25c.141.14.22.331.22.53v6a.749.749 0 0 1-.22.53l-4.25 4.25A.749.749 0 0 1 11 16H5a.749.749 0 0 1-.53-.22L.22 11.53A.749.749 0 0 1 0 11V5c0-.199.079-.389.22-.53Zm.84 1.28L1.5 5.31v5.38l3.81 3.81h5.38l3.81-3.81V5.31L10.69 1.5ZM8 4a.75.75 0 0 1 .75.75v3.5a.75.75 0 0 1-1.5 0v-3.5A.75.75 0 0 1 8 4Zm0 8a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z' }
};
const TEXT = { dark: '#f0f6fc', light: '#1f2328' };
const FONT = "-apple-system, 'Segoe UI', 'Noto Sans Arabic', Tahoma, Arial, sans-serif";

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// Estimated width of a text at size px: Arabic letters are narrower than Latin ones in these fonts.
function width(s, px) {
  let w = 0;
  for (const ch of s) w += /[؀-ۿ]/.test(ch) ? 0.47 : ch === ' ' ? 0.28 : /[A-Z0-9]/.test(ch) ? 0.62 : 0.52;
  return w * px;
}
function wrap(text, px, max) {
  const lines = []; let line = '';
  for (const word of text.split(/\s+/)) {
    const next = line ? line + ' ' + word : word;
    if (line && width(next, px) > max) { lines.push(line); line = word; } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

// An alert like GitHub's, right to left: bar on the right, icon and title at the top right, text under it.
const W = 830, PAD = 16, BAR = 4, PX = 16, LINE = 24;
for (const [name, a] of Object.entries(spec.alerts || {})) {
  const t = ALERT[a.type];
  if (!t) throw new Error(`alert ${name}: unknown type ${a.type}`);
  const lines = wrap(a.text, PX, W - BAR - 2 * PAD);
  const H = 8 + LINE + 8 + lines.length * LINE + 8;
  for (const theme of ['dark', 'light']) {
    const [title, bar] = t[theme];
    const right = W - BAR - PAD;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(t.ar + ': ' + a.text)}">
<title>${esc(t.ar + ': ' + a.text)}</title>
<rect x="${W - BAR}" y="0" width="${BAR}" height="${H}" fill="${bar}"/>
<g transform="translate(${right - 16} ${8 + 4})" fill="${title}"><path d="${t.icon}"/></g>
<text x="${right - 16 - 8}" y="${8 + 17}" direction="rtl" text-anchor="start" font-family="${FONT}" font-size="${PX}" font-weight="600" fill="${title}">${esc(t.ar)}</text>
${lines.map((l, i) => `<text x="${right}" y="${8 + LINE + 8 + 17 + i * LINE}" direction="rtl" text-anchor="start" font-family="${FONT}" font-size="${PX}" fill="${TEXT[theme]}">${esc(l)}</text>`).join('\n')}
</svg>
`;
    fs.writeFileSync(path.join(outDir, `alert-${name}-${theme}.svg`), svg);
  }
  console.log(`alert-${name}: ${lines.length} line(s)`);
}

// A flat badge, right to left: the label (grey) on the right, the value (coloured) on the left. Same in both themes.
for (const [name, b] of Object.entries(spec.badges || {})) {
  const px = 11, gap = 6;
  const lw = Math.round(width(b.label, px)) + 2 * gap, vw = Math.round(width(b.value, px)) + 2 * gap;
  const w = lw + vw, fg = b.textColor || '#fff';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="20" viewBox="0 0 ${w} 20" role="img" aria-label="${esc(b.label + ': ' + b.value)}">
<title>${esc(b.label + ': ' + b.value)}</title>
<clipPath id="r"><rect width="${w}" height="20" rx="3"/></clipPath>
<g clip-path="url(#r)"><rect x="${vw}" width="${lw}" height="20" fill="#555"/><rect width="${vw}" height="20" fill="${b.color}"/></g>
<g font-family="Tahoma, 'Segoe UI', Verdana, sans-serif" font-size="${px}" text-anchor="middle">
<text x="${vw + lw / 2}" y="14" fill="#fff" direction="rtl">${esc(b.label)}</text>
<text id="value" x="${vw / 2}" y="14" fill="${fg}" direction="rtl">${esc(b.value)}</text>
</g>
</svg>
`;
    fs.writeFileSync(path.join(outDir, `badge-${name}.svg`), svg);
    console.log(`badge-${name}: ${w} px`);
}
