// Original character + prop kit, drawn as SVG (stickers) or directly on canvas (rigs).
// Style rules (see docs/CHARACTER_STYLE.md): peg-doll bodies, huge round heads, dot eyes,
// thin dark outline, soft cel shading, contact shadow; places/flags become characters via
// googly eyes + rubber-hose arms with white cartoon gloves.
import { svgImage, clamp, lerp, ease } from './core.js';

const OUT = '#26190f';

function face(expr, cx, cy, skin) {
  const eye = (x) => {
    switch (expr) {
      case 'smug':
      case 'happy':
        return `<path d="M${x - 9} ${cy + 4} q9 -11 18 0" fill="none" stroke="${OUT}" stroke-width="5" stroke-linecap="round"/>`;
      default:
        return `<ellipse cx="${x}" cy="${cy}" rx="6" ry="7.5" fill="${OUT}"/>`;
    }
  };
  const brows = {
    angry: `<path d="M${cx - 34} ${cy - 22} l22 9 M${cx + 34} ${cy - 22} l-22 9" stroke="${OUT}" stroke-width="6" stroke-linecap="round"/>`,
    worried: `<path d="M${cx - 32} ${cy - 13} l20 -8 M${cx + 32} ${cy - 13} l-20 -8" stroke="${OUT}" stroke-width="5" stroke-linecap="round"/>`,
    smug: `<path d="M${cx - 33} ${cy - 18} q11 -6 21 0 M${cx + 12} ${cy - 21} q11 -5 21 2" fill="none" stroke="${OUT}" stroke-width="5" stroke-linecap="round"/>`,
  }[expr] || '';
  const mouth = {
    neutral: `<path d="M${cx - 9} ${cy + 30} h18" stroke="${OUT}" stroke-width="4.5" stroke-linecap="round"/>`,
    angry: `<path d="M${cx - 12} ${cy + 34} q12 -9 24 0" fill="none" stroke="${OUT}" stroke-width="4.5" stroke-linecap="round"/>`,
    worried: `<ellipse cx="${cx}" cy="${cy + 32}" rx="6" ry="7" fill="${OUT}"/>`,
    smug: `<path d="M${cx - 6} ${cy + 30} q12 8 20 -4" fill="none" stroke="${OUT}" stroke-width="4.5" stroke-linecap="round"/>`,
    happy: `<path d="M${cx - 14} ${cy + 26} q14 18 28 0 z" fill="${OUT}"/><path d="M${cx - 8} ${cy + 33} q8 5 16 0" fill="#d8605a"/>`,
  }[expr] || '';
  return eye(cx - 23) + eye(cx + 23) + brows + mouth +
    `<ellipse cx="${cx - 38}" cy="${cy + 18}" rx="9" ry="5" fill="#ff7a6a" opacity="0.25"/>` +
    `<ellipse cx="${cx + 38}" cy="${cy + 18}" rx="9" ry="5" fill="#ff7a6a" opacity="0.25"/>`;
}

// ---------------------------------------------------------------------------------------------
// PEG-DOLL people (reference construction): ONE continuous silhouette — round dome head flowing
// straight into a slightly flared body, no neck, no legs. Face = flat soft skin, two small black
// vertical-oval dot eyes at ~55% of the head, tiny line mouth, optional short brows. Costume,
// hair and hat carry the identity. Thin warm-dark outline, soft painterly (airbrushed) shading,
// faint paper grain. Optional arms are just black strokes on the body sides.
// viewBox 0 -70 200 370 (silhouette 20..180 x 28..296)
const SIL = 'M24 122 C24 60 58 28 100 28 C142 28 176 60 176 122 L181 256 C182 284 160 295 132 296 L68 296 C40 295 18 284 19 256 Z';
const LINE = '#3a2a1f';

function pegFace(expr) {
  const ey = 112, ex = [79, 121];
  const dot = (x) => `<ellipse cx="${x}" cy="${ey}" rx="5.6" ry="7.4" fill="#17110d"/>`;
  let eyes = ex.map(dot).join('');
  let brows = '', mouth = `<path d="M93 142 h14" stroke="#2a1c14" stroke-width="3.4" stroke-linecap="round"/>`;
  if (expr === 'smug') {
    eyes = ex.map((x) => `<path d="M${x - 7} ${ey - 1} h14" stroke="#17110d" stroke-width="3.6" stroke-linecap="round"/><path d="M${x - 5.5} ${ey} a5.5 5 0 0 0 11 0z" fill="#17110d"/>`).join('');
    mouth = `<path d="M92 142 q9 5 17 -3" fill="none" stroke="#2a1c14" stroke-width="3.4" stroke-linecap="round"/>`;
  }
  if (expr === 'happy') {
    mouth = `<path d="M90 138 q10 11 20 0" fill="none" stroke="#2a1c14" stroke-width="3.6" stroke-linecap="round"/>`;
  }
  if (expr === 'worried') {
    brows = `<path d="M70 97 l14 -5 M130 97 l-14 -5" stroke="#2a1c14" stroke-width="4.2" stroke-linecap="round"/>`;
    mouth = `<ellipse cx="100" cy="143" rx="4.5" ry="5.5" fill="#2a1c14"/>`;
  }
  if (expr === 'angry') {
    brows = `<path d="M68 94 l17 7 M132 94 l-17 7" stroke="#2a1c14" stroke-width="4.8" stroke-linecap="round"/>`;
    mouth = `<path d="M92 145 q8 -5 16 0" fill="none" stroke="#2a1c14" stroke-width="3.4" stroke-linecap="round"/>`;
  }
  return eyes + brows + mouth;
}

function pegDoll({ skin = '#f2cfae', skinHi = '#fbe3cc', skinLo = '#dcae88', outfit = '', hair = '', front = '', hat = '', expr = 'neutral', arms = false }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -70 200 370" width="400" height="740">
  <defs>
    <clipPath id="sil"><path d="${SIL}"/></clipPath>
    <radialGradient id="skin" cx="0.36" cy="0.3" r="0.8"><stop offset="0" stop-color="${skinHi}"/><stop offset="0.55" stop-color="${skin}"/><stop offset="1" stop-color="${skinLo}"/></radialGradient>
    <linearGradient id="side" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0.16"/><stop offset="0.45" stop-color="#fff" stop-opacity="0"/><stop offset="0.75" stop-color="#000" stop-opacity="0.06"/><stop offset="1" stop-color="#000" stop-opacity="0.26"/></linearGradient>
    <linearGradient id="foot" x1="0" y1="0" x2="0" y2="1"><stop offset="0.75" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.22"/></linearGradient>
    <filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5"/></filter>
    <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 0.5  0 0 0 0 0.4  0 0 0 0 0.3  0 0 0 0.10 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>
  </defs>
  <g clip-path="url(#sil)">
    <rect x="0" y="0" width="200" height="300" fill="url(#skin)"/>
    ${hair}
    ${outfit}
    <ellipse cx="100" cy="172" rx="70" ry="9" fill="#000" opacity="0.16" filter="url(#soft)"/>
    <rect x="0" y="0" width="200" height="300" fill="url(#side)"/>
    <rect x="0" y="0" width="200" height="300" fill="url(#foot)"/>
    <rect x="0" y="0" width="200" height="300" fill="#fff" filter="url(#grain)"/>
  </g>
  ${pegFace(expr)}
  ${front}
  ${arms ? `<path d="M35 186 Q26 222 33 258 M165 186 Q174 222 167 258" fill="none" stroke="#18120e" stroke-width="6.5" stroke-linecap="round"/>` : ''}
  <path d="${SIL}" fill="none" stroke="${LINE}" stroke-width="3"/>
  ${hat}
  </svg>`;
}

// Basotho king — woven conical mokorotlo hat, patterned wool blanket, short grey beard.
export function kingSVG(expr = 'neutral') {
  const outfit = `
    <path d="M0 168 Q50 158 80 164 L100 186 L120 164 Q150 158 200 168 L200 300 L0 300 Z" fill="#26457f"/>
    <path d="M0 168 Q50 158 80 164 L100 186 L120 164 Q150 158 200 168 L200 182 Q150 172 122 178 L100 200 L78 178 Q50 172 0 182 Z" fill="#1c3566" opacity="0.9"/>
    <path d="M10 236 Q100 226 190 236 L190 252 Q100 242 10 252 Z" fill="#e8b23a"/>
    <path d="M10 255 Q100 245 190 255 L190 262 Q100 252 10 262 Z" fill="#b8352b"/>
    ${[52, 100, 148].map((x) => `<g transform="translate(${x} 212)"><path d="M0 -11 L4 -4 L11 0 L4 4 L0 11 L-4 4 L-11 0 L-4 -4 Z" fill="#e8b23a"/><circle r="2.6" fill="#b8352b"/></g>`).join('')}
    ${[28, 76, 124, 172].map((x) => `<circle cx="${x}" cy="280" r="4" fill="#e8b23a"/>`).join('')}
    <path d="M100 186 Q96 240 104 300" stroke="#152a52" stroke-width="5" fill="none" opacity="0.6"/>`;
  const front = `<path d="M84 150 Q100 170 116 150 Q114 166 100 170 Q86 166 84 150 Z" fill="#4a423c"/>
    <path d="M86 152 Q100 166 114 152" fill="none" stroke="#6f655c" stroke-width="1.6"/>`;
  const hat = `
    <ellipse cx="100" cy="50" rx="72" ry="13" fill="#000" opacity="0.18" filter="url(#soft)"/>
    <path d="M30 46 Q100 64 170 46 Q148 30 116 -20 Q100 -38 84 -20 Q52 30 30 46 Z" fill="#d7ad62" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>
    ${[-8, 4, 16, 28, 40].map((y, i) => `<path d="M${74 - i * 9} ${y} Q100 ${y + 8 + i * 1.6} ${126 + i * 9} ${y}" fill="none" stroke="#a37a37" stroke-width="2.4" opacity="0.85"/>`).join('')}
    <path d="M100 -30 L100 46" stroke="#a37a37" stroke-width="1.6" opacity="0.6"/>
    <path d="M30 46 Q100 64 170 46 L172 52 Q100 72 28 52 Z" fill="#b98b44" stroke="${LINE}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M90 -26 Q100 -50 110 -26" fill="none" stroke="${LINE}" stroke-width="7"/>
    <path d="M90 -26 Q100 -50 110 -26" fill="none" stroke="#d7ad62" stroke-width="3.5"/>
    <circle cx="100" cy="-46" r="6" fill="#d7ad62" stroke="${LINE}" stroke-width="2.6"/>
    <path d="M58 30 Q80 -8 94 -24" fill="none" stroke="#f3d79b" stroke-width="4" opacity="0.6" stroke-linecap="round"/>`;
  return pegDoll({ skin: '#8c5b3c', skinHi: '#b07a55', skinLo: '#6f452c', outfit, front, hat, expr });
}

// Boer settler — wide-brim felt hat, full brown beard, olive frock coat over a white shirt.
export function boerSVG(expr = 'neutral') {
  const outfit = `
    <path d="M0 168 Q50 160 80 166 L100 210 L120 166 Q150 160 200 168 L200 300 L0 300 Z" fill="#5a5336"/>
    <path d="M80 166 L100 210 L120 166 L112 166 L100 196 L88 166 Z" fill="#f2efe6"/>
    <path d="M80 166 L100 230 L70 300 L58 300 L88 214 Z" fill="#4a442c"/>
    <path d="M120 166 L100 230 L130 300 L142 300 L112 214 Z" fill="#4a442c"/>
    ${[232, 256, 280].map((y) => `<circle cx="100" cy="${y}" r="3.6" fill="#caa24a" stroke="#6b5420" stroke-width="1"/>`).join('')}`;
  const front = `<path d="M62 128 Q64 186 100 194 Q136 186 138 128 Q128 150 100 152 Q72 150 62 128 Z" fill="#7a4d2a" stroke="${LINE}" stroke-width="2.4"/>
    <path d="M78 156 q4 14 2 26 M100 160 v26 M122 156 q-4 14 -2 26" stroke="#5a361b" stroke-width="2" fill="none" opacity="0.8"/>
    <path d="M86 140 Q100 134 114 140" fill="none" stroke="#5a361b" stroke-width="5" stroke-linecap="round"/>`;
  const hat = `
    <ellipse cx="100" cy="54" rx="80" ry="12" fill="#000" opacity="0.2" filter="url(#soft)"/>
    <path d="M54 44 Q56 -4 100 -6 Q144 -4 146 44 Z" fill="#6a4a2c" stroke="${LINE}" stroke-width="3"/>
    <path d="M56 34 Q100 44 144 34 L146 44 Q100 54 54 44 Z" fill="#2f2216"/>
    <ellipse cx="100" cy="46" rx="96" ry="16" fill="#7b5634" stroke="${LINE}" stroke-width="3"/>
    <path d="M70 10 Q80 -2 96 -4" fill="none" stroke="#9a7650" stroke-width="4" opacity="0.7" stroke-linecap="round"/>`;
  return pegDoll({ skin: '#f0c7a4', skinHi: '#fbdcc0', skinLo: '#d5a37f', outfit, front, hat, expr });
}

export function wagonSVG() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 200" width="840" height="400">
  <g stroke="${OUT}" stroke-width="4" stroke-linejoin="round">
    <path d="M300 128 q-6 -40 30 -46 l34 -4 q22 -2 30 14 l8 20 q2 14 -10 16 l-8 0 l0 40 l-12 0 l-2 -30 l-30 4 l-2 26 l-12 0 l-2 -30 q-18 -2 -24 -10z" fill="#9b6236"/>
    <path d="M372 78 q-4 -18 -22 -20 M392 82 q8 -16 24 -14" fill="none" stroke-width="5"/>
    <circle cx="384" cy="96" r="3" fill="${OUT}"/>
    <path d="M60 120 Q60 30 160 26 Q260 30 262 120 Z" fill="#f4ecd8"/>
    <path d="M100 116 Q98 44 120 34 M160 116 V28 M220 116 Q222 44 200 34" fill="none" stroke="#c9bb97" stroke-width="5"/>
    <path d="M60 120 Q60 30 160 26 Q260 30 262 120 Z" fill="none"/>
    <rect x="44" y="116" width="236" height="26" rx="4" fill="#8a5a2b"/>
    <line x1="280" y1="132" x2="318" y2="128" stroke-width="6"/>
  </g>
  ${[[86, 156, 34], [236, 160, 28]].map(([x, y, r]) => `<g stroke="${OUT}" stroke-width="4"><circle cx="${x}" cy="${y}" r="${r}" fill="#6b4524"/><circle cx="${x}" cy="${y}" r="${r - 8}" fill="none" stroke="#a87a4a" stroke-width="3"/>${[0, 45, 90, 135].map((a) => `<line x1="${x}" y1="${y}" x2="${x + Math.cos(a * Math.PI / 180) * (r - 4)}" y2="${y + Math.sin(a * Math.PI / 180) * (r - 4)}" stroke="#a87a4a" stroke-width="3"/><line x1="${x}" y1="${y}" x2="${x - Math.cos(a * Math.PI / 180) * (r - 4)}" y2="${y - Math.sin(a * Math.PI / 180) * (r - 4)}" stroke="#a87a4a" stroke-width="3"/>`).join('')}<circle cx="${x}" cy="${y}" r="6" fill="${OUT}"/></g>`).join('')}
  </svg>`;
}

// Flat-topped sandstone mountain (Thaba Bosiu style mesa)
export function mesaSVG() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 170" width="840" height="340">
  <defs><linearGradient id="r" x1="0" x2="1"><stop offset="0" stop-color="#e0a865"/><stop offset="0.6" stop-color="#c98a4b"/><stop offset="1" stop-color="#a5693a"/></linearGradient></defs>
  <path d="M10 166 L70 60 Q80 40 110 36 L310 34 Q340 38 352 60 L412 166 Z" fill="url(#r)" stroke="${OUT}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M52 94 L370 92 M36 124 L388 122 M22 150 L400 148" stroke="#9a5f33" stroke-width="5" opacity="0.6"/>
  <path d="M70 60 Q80 40 110 36 L310 34 Q340 38 352 60 Q210 74 70 60 Z" fill="#6fae3e" stroke="${OUT}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M300 34 L352 60 L412 166 L330 166 Z" fill="#000" opacity="0.12"/>
  </svg>`;
}

export function unionJackSVG() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 30" width="600" height="300">
  <clipPath id="c"><rect width="60" height="30"/></clipPath>
  <g clip-path="url(#c)">
  <rect width="60" height="30" fill="#012169"/>
  <path d="M0 0 L60 30 M60 0 L0 30" stroke="#fff" stroke-width="6"/>
  <path d="M0 0 L60 30 M60 0 L0 30" stroke="#C8102E" stroke-width="2"/>
  <path d="M30 0 V30 M0 15 H60" stroke="#fff" stroke-width="10"/>
  <path d="M30 0 V30 M0 15 H60" stroke="#C8102E" stroke-width="6"/>
  </g></svg>`;
}

export function lesothoFlagSVG() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 60" width="540" height="360">
  <rect width="90" height="18" fill="#00209F"/><rect y="18" width="90" height="24" fill="#fff"/><rect y="42" width="90" height="18" fill="#009543"/>
  <path d="M33 38 Q45 41 57 38 L46.5 24 Q45 22.5 43.5 24 Z" fill="#000"/>
  <path d="M43.5 24 q1.5 -3 3 0" fill="none" stroke="#000" stroke-width="1.2"/><circle cx="45" cy="21.2" r="1.3" fill="#000"/>
  <path d="M30.5 39.5 Q45 44 59.5 39.5" fill="none" stroke="#000" stroke-width="1.4"/>
  </svg>`;
}

// White cartoon glove (pose: 'open' = stop palm, 'shake' = side hand)
export function gloveSVG(pose = 'open') {
  const body = pose === 'open'
    ? `<path d="M30 92 L30 62 Q14 58 12 44 Q12 36 20 38 L30 46 L28 18 Q28 10 36 10 Q43 10 43 18 L44 40 L46 10 Q46 2 54 2 Q62 2 62 10 L61 40 L64 14 Q65 6 72 7 Q79 8 78 16 L75 44 L80 28 Q82 21 88 23 Q94 25 92 33 L84 64 Q80 82 66 92 Z"/>`
    : `<path d="M8 40 Q10 26 26 26 L74 22 Q84 22 84 30 Q84 37 74 38 L56 39 L84 40 Q93 41 92 49 Q91 56 82 56 L60 56 L80 58 Q88 59 87 66 Q86 72 78 72 L58 72 Q66 74 66 80 Q65 86 57 86 L30 86 Q12 84 8 64 Z"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 110" width="300" height="330">
  <g fill="#fff" stroke="${OUT}" stroke-width="5" stroke-linejoin="round">${body}
  ${pose === 'open' ? '<rect x="24" y="88" width="48" height="18" rx="6"/>' : '<rect x="-6" y="34" width="18" height="44" rx="6"/>'}
  </g>
  ${pose === 'open' ? '<path d="M38 50 q2 14 0 24 M54 48 q2 14 0 26" stroke="#2a2a2a" stroke-width="2.5" fill="none" opacity="0.5"/>' : ''}
  </svg>`;
}

export function bulbSVG() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="360" height="360">
  <circle cx="60" cy="60" r="56" fill="#fff"/><circle cx="60" cy="60" r="56" fill="none" stroke="#e6e6e6" stroke-width="4"/>
  <path d="M60 22 a24 24 0 0 1 14 43 q-4 4 -4 10 h-20 q0 -6 -4 -10 a24 24 0 0 1 14 -43z" fill="#ffd21f" stroke="${OUT}" stroke-width="4"/>
  <rect x="49" y="78" width="22" height="14" rx="3" fill="#9aa3ad" stroke="${OUT}" stroke-width="4"/>
  <path d="M60 34 q-12 2 -14 14" stroke="#fff6c0" stroke-width="5" fill="none" stroke-linecap="round"/>
  ${[[-38, -22], [38, -22], [-44, 8], [44, 8], [0, -44]].map(([x, y]) => `<path d="M${60 + x * 0.78} ${52 + y * 0.78} L${60 + x} ${52 + y}" stroke="#ffb800" stroke-width="5" stroke-linecap="round"/>`).join('')}
  </svg>`;
}

export async function buildKit() {
  const kit = {};
  const jobs = {
    king: kingSVG('neutral'), kingSmug: kingSVG('smug'), kingHappy: kingSVG('happy'), kingWorried: kingSVG('worried'),
    boer: boerSVG('neutral'), boerAngry: boerSVG('angry'),
    wagon: wagonSVG(), mesa: mesaSVG(), uj: unionJackSVG(), lsoFlag: lesothoFlagSVG(),
    gloveOpen: gloveSVG('open'), gloveShake: gloveSVG('shake'), bulb: bulbSVG(),
  };
  await Promise.all(Object.entries(jobs).map(async ([k, s]) => { kit[k] = await svgImage(s); }));
  return kit;
}

// ---------- canvas rigs ----------
// Googly eyes: pair centred at (x,y), w = pair width. look = [-1..1, -1..1]; mood: neutral|angry|worried|happy|surprised
export function googlyEyes(ctx, x, y, w, { look = [0, 0], mood = 'neutral', s = 1, blink = 0 } = {}) {
  if (s <= 0) return;
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  const r = w * 0.25, gap = w * 0.27;
  for (const side of [-1, 1]) {
    const ex = side * gap;
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = r * 0.35; ctx.shadowOffsetY = r * 0.12;
    ctx.fillStyle = '#fff'; ctx.strokeStyle = '#111'; ctx.lineWidth = r * 0.16;
    ctx.beginPath(); ctx.ellipse(ex, 0, r, r * 1.18 * (1 - blink * 0.9), 0, 0, Math.PI * 2); ctx.fill();
    ctx.shadowColor = 'transparent'; ctx.stroke();
    ctx.restore();
    if (mood === 'happy') {
      ctx.strokeStyle = '#111'; ctx.lineWidth = r * 0.22; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(ex, r * 0.25, r * 0.55, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
    } else if (blink < 0.6) {
      const pr = mood === 'surprised' ? r * 0.32 : r * 0.44;
      ctx.fillStyle = '#111';
      ctx.beginPath(); ctx.arc(ex + look[0] * r * 0.45, look[1] * r * 0.5, pr, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(ex + look[0] * r * 0.45 - pr * 0.35, look[1] * r * 0.5 - pr * 0.35, pr * 0.28, 0, Math.PI * 2); ctx.fill();
    }
    // brows
    ctx.strokeStyle = '#111'; ctx.lineCap = 'round'; ctx.lineWidth = r * 0.3;
    ctx.beginPath();
    const by = -r * 1.35;
    if (mood === 'angry') { ctx.moveTo(ex - side * r * 0.9, by - r * 0.25); ctx.lineTo(ex + side * r * 0.7, by + r * 0.35); }
    else if (mood === 'worried') { ctx.moveTo(ex - side * r * 0.8, by + r * 0.3); ctx.lineTo(ex + side * r * 0.7, by - r * 0.15); }
    else if (mood === 'surprised') { ctx.arc(ex, by - r * 0.1, r * 0.7, Math.PI * 1.15, Math.PI * 1.85); }
    else { ctx.moveTo(ex - r * 0.7, by); ctx.quadraticCurveTo(ex, by - r * 0.3, ex + r * 0.7, by); }
    ctx.stroke();
  }
  ctx.restore();
}

// Rubber-hose arm from shoulder (sx,sy) to hand (hx,hy) with a white glove
export function hoseArm(ctx, sx, sy, hx, hy, glove, { width = 7, bend = 0.25, gloveH = 60, rot = 0, flip = false, alpha = 1 } = {}) {
  if (alpha <= 0) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  const mx = (sx + hx) / 2 - (hy - sy) * bend, my = (sy + hy) / 2 + (hx - sx) * bend;
  ctx.strokeStyle = '#111'; ctx.lineWidth = width; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(mx, my, hx, hy); ctx.stroke();
  const ang = Math.atan2(hy - my, hx - mx);
  const w = (gloveH * glove.width) / glove.height;
  ctx.translate(hx, hy); ctx.rotate(ang + rot); if (flip) ctx.scale(1, -1);
  ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 6;
  ctx.drawImage(glove, -w * 0.2, -gloveH / 2, w, gloveH);
  ctx.restore();
}

// White pictogram person (genre-standard data icon)
export function person(ctx, x, y, h, { s = 1, alpha = 1, color = '#fff', arms = false } = {}) {
  if (s <= 0 || alpha <= 0) return;
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.shadowColor = 'rgba(0,0,0,0.4)'; ctx.shadowBlur = h * 0.12; ctx.shadowOffsetY = h * 0.04;
  ctx.beginPath(); ctx.arc(0, -h * 0.82, h * 0.16, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.roundRect(-h * 0.2, -h * 0.62, h * 0.4, h * 0.62, [h * 0.17, h * 0.17, h * 0.04, h * 0.04]); ctx.fill();
  if (arms) { ctx.lineWidth = h * 0.1; ctx.strokeStyle = color; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-h * 0.18, -h * 0.5); ctx.lineTo(-h * 0.36, -h * 0.85); ctx.moveTo(h * 0.18, -h * 0.5); ctx.lineTo(h * 0.36, -h * 0.85); ctx.stroke(); }
  ctx.restore();
}

// Flag "card" sticker: white border + shadow, optional wobble
export function flagCard(ctx, im, x, y, h, { s = 1, rot = 0, alpha = 1 } = {}) {
  if (s <= 0) return;
  const w = (h * im.width) / im.height, b = h * 0.07;
  ctx.save();
  ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.globalAlpha = alpha;
  ctx.shadowColor = 'rgba(0,0,0,0.4)'; ctx.shadowBlur = h * 0.15; ctx.shadowOffsetY = h * 0.05;
  ctx.fillStyle = '#fff';
  ctx.beginPath(); ctx.roundRect(-w / 2 - b, -h / 2 - b, w + 2 * b, h + 2 * b, b); ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.drawImage(im, -w / 2, -h / 2, w, h);
  ctx.restore();
}

// red rubber stamp, slams from 4x
export function stamp(ctx, text, x, y, size, t, t0, { rot = -0.2, color = '#d8262c' } = {}) {
  if (t < t0) return;
  const u = clamp((t - t0) / 0.1);
  const s = lerp(4, 1, ease.in(u));
  ctx.save();
  ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.globalAlpha = clamp(u * 1.5);
  ctx.font = `900 ${size}px Roboto`;
  const w = ctx.measureText(text).width + size * 0.9, h = size * 1.45;
  ctx.strokeStyle = color; ctx.lineWidth = size * 0.12; ctx.fillStyle = color;
  ctx.shadowColor = 'rgba(0,0,0,0.25)'; ctx.shadowBlur = 8;
  ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, size * 0.18); ctx.stroke();
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, 0, size * 0.04);
  ctx.restore();
}

// chunky white pointer arrow pointing at (x,y) from direction ang, bobbing
export function pointer(ctx, x, y, size, t, s = 1, ang = Math.PI / 2) {
  if (s <= 0) return;
  const bob = Math.sin(t * Math.PI * 2 * 1.3) * size * 0.12;
  ctx.save();
  ctx.translate(x, y); ctx.rotate(ang - Math.PI / 2); ctx.translate(0, -size * 0.25 - bob); ctx.scale(s, s);
  ctx.fillStyle = '#fff'; ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3;
  ctx.beginPath();
  ctx.moveTo(0, 0); ctx.lineTo(size * 0.5, -size * 0.55); ctx.lineTo(size * 0.2, -size * 0.55); ctx.lineTo(size * 0.2, -size * 1.15);
  ctx.lineTo(-size * 0.2, -size * 1.15); ctx.lineTo(-size * 0.2, -size * 0.55); ctx.lineTo(-size * 0.5, -size * 0.55); ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function starBurst(ctx, x, y, r, u) {
  if (u <= 0 || u >= 1) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = '#ffe14a'; ctx.lineCap = 'round'; ctx.lineWidth = r * 0.14 * (1 - u);
  ctx.shadowColor = '#ffb800'; ctx.shadowBlur = 10;
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2 + 0.3;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * r * (0.3 + u * 0.6), Math.sin(a) * r * (0.3 + u * 0.6));
    ctx.lineTo(Math.cos(a) * r * (0.6 + u * 0.8), Math.sin(a) * r * (0.6 + u * 0.8));
    ctx.stroke();
  }
  ctx.restore();
}
