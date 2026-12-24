// Dark mode. This step reads every colour in the stylesheets and gives it a dark partner, without changing the light look:
// "background: #fff" becomes "background: var(--d-w, #fff)". In the light look --d-w does not exist, so the browser takes #fff.
// The dark values themselves are in src/styles/dark.css. A picture of a light product gets the class list there and stays light.
const BG = [
  [/#(?:fff(?:fff)?|FFF(?:FFF)?)\b(?![0-9a-fA-F])|\bwhite\b/g, 'w'],
  [/var\(--(?:ink|night|r16-ink|r24-ink)\)|#(?:121212|111113|0C0C0E|111|000|1[0-9A-F]1[0-9A-F]1[0-9A-F])\b(?![0-9a-fA-F])/gi, 'k'],
  [/var\(--(?:panel|paper|stone|canvas)\)|#(?:F5F3EF|FAF9F7|F1EEE8|ECE8E1|EFECE6|F1F0EE|F4F2EE|F3F3F3|F4F4F4|F7F5F2|F3F0EA|EAE6DE|E7E3DC|F4F5F6|FBFAF8|EDEAE4|FAF8F5|F3F0EB|F6F3EE|F8F6F3|F2EFE9|EDE9E2|EAE5DC|EBE7DF|F6F4F0|FAFAF9|F0EDE7|E9E5DD|E8E3DA)\b/gi, 'p'],
  [/var\(--(?:line|hair|edge)\)|#(?:E3DFD8|D8D2C8|CFCAC2|C9C2B7|E3E3E3|D6D1C8|DDD8CF|E5E1DA|D9D4CB|E2E0DC|CFCFD3|DADADD)\b/gi, 'l'],
  [/#(?:FBE3D8|FFE1D6|FDEEE7|FFF1EC|FCE9E1|FFEDE6|FFF0EA|F9D9CC|FBE6DD|FFD9CB|FFE4DA|FFD8C9|FFE9E0|FFD9CC|FFF3EE)\b/gi, 'e'],
  [/#(?:E6F3EA|E6F4EA|E3F1E8|DDEFE3|EAF5EE|E8F3EC|E9F4EC|F0F8F3)\b/gi, 'n'],
];
const FG = [
  [/var\(--(?:ink|night|r16-ink|r24-ink)\)|#(?:121212|111113|0C0C0E|111|000|222|1A1A1A|1C1B1A|2A2927)\b(?![0-9a-fA-F])/gi, 't'],
  [/#(?:3B3A38|45433F|4B4946|3F3F3A|33312E|4A4844|4A4A50|55524C|444)\b(?![0-9a-fA-F])/gi, 's'],
  [/var\(--(?:graphite|r16-graphite)\)|#(?:5F5D5A|6B6862|7C766E|6A6A70|5C6068|757069|8A847B|77736C|6A665F|666)\b(?![0-9a-fA-F])/gi, 'g'],
  [/var\(--rust\)|#(?:A8380B|8F2F08|7A2806|9A3412|B23C0C)\b/gi, 'r'],
  [/#(?:1F6B3F|2E7D4F|1F8A4C|1E6B3C|256B43)\b/gi, 'q'],
  [/var\(--(?:line|hair|edge)\)|#(?:E3DFD8|D8D2C8|CFCAC2|C9C2B7|E3E3E3|D6D1C8|DDD8CF|E5E1DA|D9D4CB|E2E0DC)\b/gi, 'l'],
];
const swap = (v, list) => { const kept = []; for (const [re, k] of list) v = v.replace(re, (m) => { kept.push(`var(--d-${k}, ${m})`); return `\u0001${kept.length - 1}\u0002`; }); return v.replace(/\u0001(\d+)\u0002/g, (_, i) => kept[+i]); };
// Any other almost white grey (hover states, old greys) counts as paper, so that light text never lands on it.
const rest = (v) => v.replace(/(var\(--d-\w, )?#([0-9a-f]{6})\b/gi, (m, done, h) => { if (done) return m; const c = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); return Math.min(...c) >= 0xDC && Math.max(...c) - Math.min(...c) <= 8 ? `var(--d-p, ${m})` : m; });
const glass = (v) => v.replace(/rgba\(\s*255,\s*255,\s*255,\s*(\.\d+|0\.\d+)\s*\)/g, (m, a) => +a >= .6 ? `var(--d-c, ${m})` : m);
const veil = (v) => v.replace(/rgba\(\s*(?:18,\s*18,\s*18|17,\s*17,\s*19|0,\s*0,\s*0),\s*(\.\d+|0\.\d+)\s*\)/g, (m, a) => +a <= .16 ? `var(--d-h, ${m})` : m);
const plugin = () => ({ postcssPlugin: 'mango-dark', Declaration(d) {
  if (d.mango || /dark\.css/.test(d.source?.input?.file || '')) return; d.mango = 1;
  const p = d.prop.toLowerCase(); if (p.startsWith('--') || !/#|var\(|rgba\(|white/.test(d.value)) return;
  const onEmber = d.parent.nodes?.some((n) => /^background/.test(n.prop || '') && /ember\)|#FF582D/i.test(n.value) && !/gradient/.test(n.value));
  const pic = /url\(/.test(d.value), grad = /gradient\(/.test(d.value);
  const line = d.parent.nodes?.some((n) => /^(width|height)$/.test(n.prop || '') && /^(1|1\.5|2|2\.5|3)px$/.test(n.value)); // plus signs, menu lines, dividers
  if (/^background(-color)?$/.test(p) && line && /ink|#1/i.test(d.value)) d.value = swap(d.value, FG);
  else if (/^border/.test(p) && /rgba\(255/.test(d.value)) d.value = d.value.replace(/rgba\(\s*255,\s*255,\s*255,\s*(\.[4-9]\d*|0\.[4-9]\d*)\s*\)/g, (m) => `var(--d-h, ${m})`);
  else if (/^background(-color|-image)?$/.test(p) && !pic) d.value = rest(swap(grad ? d.value : veil(glass(d.value)), BG));
  else if (/^(color|fill|stroke|border.*|outline.*|text-decoration.*|caret-color|column-rule.*)$/.test(p) && !/radius|width$/.test(p)) { if (onEmber && p === 'color') return; d.value = swap(p === 'color' ? d.value : veil(d.value), p === 'color' ? FG.slice(0, -1) : FG); }
  else if (p === 'box-shadow') { let v = d.value.replace(/rgba\(\s*255,\s*255,\s*255,\s*(\.[4-9]\d*|0\.[4-9]\d*)\s*\)/g, (m) => `var(--d-h, ${m})`).replace(/#fff\b(?!f)/gi, (m) => `var(--d-w, ${m})`);
    if (/0 0 0 (1|1\.5|2|\.1em)/.test(v)) v = v.split(/,(?![^(]*\))/).map((x) => /0 0 0 (1|1\.5|2|\.1em)/.test(x) && !/d-[hw]/.test(x) ? swap(veil(x), FG) : x).join(','); d.value = v; }
} });
plugin.postcss = true;
export default plugin;
