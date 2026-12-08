// Original character + prop kit, drawn as SVG (stickers) or directly on canvas (rigs).
// Style rules (see docs/CHARACTER_STYLE.md): peg-doll bodies, huge round heads, dot eyes,
// thin dark outline, soft cel shading, contact shadow; places/flags become characters via
// googly eyes + rubber-hose arms with white cartoon gloves.
import { svgImage, clamp, lerp, ease, rand, sprite, contactShadow } from './core.js';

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
    w1: workerSVG('#f6e2cd'), w2: workerSVG('#c99a72', 'neutral', '#4b5a6a'), w3: workerSVG('#8a5a3c', 'neutral', '#7a3b2e'),
    w4: workerSVG('#e8c4a0', 'smile', '#5a6b45'), w1d: workerSVG('#f6e2cd', 'dead'), w2d: workerSVG('#c99a72', 'dead', '#4b5a6a'), w3d: workerSVG('#8a5a3c', 'dead', '#7a3b2e'),
    fr: frenchEngineerSVG('neutral'), frSmile: frenchEngineerSVG('smile'), frWorried: frenchEngineerSVG('worried'),
    us: usEngineerSVG('neutral'), usSmile: usEngineerSVG('smile'), usHappy: usEngineerSVG('happy'),
    flagFr: flagSVG.fr, flagUs: flagSVG.us, flagPa: flagSVG.pa, flagCo: flagSVG.co, ship: shipSVG,
    soldier: soldierSVG(), soldierStern: soldierSVG('angry'), officer: officerSVG(), officerSmile: officerSVG('smile'),
    sci: scientistSVG(), sciWorried: scientistSVG('worried'), sciSmile: scientistSVG('smile'),
    woman: womanSVG(), womanSmile: womanSVG('smile'), womanSick: womanSVG('worried'),
    doctor: doctorSVG(), doctorWorried: doctorSVG('worried'),
    v0: villagerSVG('neutral', 0), v1: villagerSVG('neutral', 1), v0s: villagerSVG('smile', 0), v1s: villagerSVG('smile', 1), v0w: villagerSVG('worried', 0), v1w: villagerSVG('worried', 1),
    hazmat: hazmatSVG(), official: officialSVG(), officialWorried: officialSVG('worried'), officialGrey: officialSVG('neutral', '#9a958c'),
    kid0: kidSVG('smile', 0), kid1: kidSVG('smile', 1), kid2: kidSVG('neutral', 2),
    loco: propSVG.loco, wagon: propSVG.wagon, canister: propSVG.canister, lab: propSVG.lab, house: propSVG.house, spysat: propSVG.satellite,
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

// =============================================================================================
// PEG-DOLL v2 — matched to the long-form reference at full resolution:
// big round pale head flowing into a bell body, tiny black dot eyes set LOW and WIDE, tiny mouth,
// no nose/cheeks, painterly hair framing the face, painterly costume, thin brown outline, and
// STICK ARMS: thin black curved strokes drawn on canvas (so they can hold props and animate).
// SVG viewBox: 0 -70 200 370  (feet at y=296). Use pegPt() to map viewBox points to screen.
// =============================================================================================
const SIL2 = 'M20 118 C20 52 58 24 100 24 C142 24 180 52 180 118 C180 158 178 184 183 222 C188 258 191 281 179 292 Q100 303 21 292 C9 281 12 258 17 222 C22 184 20 158 20 118 Z';
const OUT2 = '#5b4331';

function face2(expr) {
  const ey = 128, ex = [74, 126];
  let eyes = ex.map((x) => `<ellipse cx="${x}" cy="${ey}" rx="6" ry="6.8" fill="#15100c"/>`).join('');
  let brows = '';
  let mouth = `<path d="M95 147 h10" stroke="#3b2a20" stroke-width="2.6" stroke-linecap="round"/>`;
  if (expr === 'smile') mouth = `<path d="M93 145 q7 6 14 0" fill="none" stroke="#3b2a20" stroke-width="2.6" stroke-linecap="round"/>`;
  if (expr === 'happy') { mouth = `<path d="M91 143 q9 10 18 0 z" fill="#3b2a20"/>`; }
  if (expr === 'worried') { brows = `<path d="M62 112 l14 -4 M138 112 l-14 -4" stroke="#3b2a20" stroke-width="3.2" stroke-linecap="round"/>`; mouth = `<ellipse cx="100" cy="148" rx="3.6" ry="4.4" fill="#3b2a20"/>`; }
  if (expr === 'angry') { brows = `<path d="M61 108 l16 6 M139 108 l-16 6" stroke="#3b2a20" stroke-width="3.6" stroke-linecap="round"/>`; mouth = `<path d="M94 149 q6 -4 12 0" fill="none" stroke="#3b2a20" stroke-width="2.6" stroke-linecap="round"/>`; }
  if (expr === 'dead') { eyes = ex.map((x) => `<path d="M${x - 6} ${ey - 6} l12 12 M${x + 6} ${ey - 6} l-12 12" stroke="#15100c" stroke-width="3" stroke-linecap="round"/>`).join(''); }
  return eyes + brows + mouth;
}

function peg2({ skin = '#f6e2cd', hair = '', outfit = '', front = '', hat = '', expr = 'neutral' }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -70 200 370" width="400" height="740">
  <defs>
    <clipPath id="sil"><path d="${SIL2}"/></clipPath>
    <radialGradient id="skin" cx="0.42" cy="0.3" r="0.75"><stop offset="0" stop-color="#fffaf3" stop-opacity="0.55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <linearGradient id="side" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0.10"/><stop offset="0.5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#2a1608" stop-opacity="0.22"/></linearGradient>
    <filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="4"/></filter>
    <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 0.35  0 0 0 0 0.25  0 0 0 0 0.15  0 0 0 0.13 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>
  </defs>
  <g clip-path="url(#sil)">
    <rect x="0" y="0" width="200" height="300" fill="${skin}"/>
    <rect x="0" y="0" width="200" height="170" fill="url(#skin)"/>
    ${outfit}
    ${hair}
    <path d="M30 150 Q100 214 170 150" fill="none" stroke="#2a1608" stroke-width="8" opacity="0.14" filter="url(#soft)"/>
    <rect x="0" y="0" width="200" height="300" fill="url(#side)"/>
    <rect x="0" y="160" width="200" height="140" fill="#fff" filter="url(#grain)"/>
  </g>
  ${front}
  ${face2(expr)}
  <path d="${SIL2}" fill="none" stroke="${OUT2}" stroke-width="2.6"/>
  ${hat}
  </svg>`;
}

const COLLAR = 'M0 300 L0 146 L24 146 Q100 214 176 146 L200 146 L200 300 Z';
const fabric = (y0, c, c2) => `<path d="${COLLAR}" fill="${c}"/><path d="M40 ${y0 + 10} Q34 240 46 300 M160 ${y0 + 10} Q166 240 154 300 M100 ${y0 + 40} Q96 250 102 300" stroke="${c2}" stroke-width="3" fill="none" opacity="0.35"/><path d="M24 146 Q100 214 176 146" fill="none" stroke="#2a1608" stroke-width="3" opacity="0.25"/>`;

// Canal worker: flat cap, rolled white shirt, braces, work trousers. skin variants.
export function workerSVG(skin = '#f6e2cd', expr = 'neutral', capC = '#6b5a45') {
  const outfit = `${fabric(166, '#efe9dc', '#b9ad95')}
    <path d="M0 238 L200 238 L200 300 L0 300 Z" fill="#7a5c3e"/>
    <path d="M50 166 L62 300 M150 166 L138 300" stroke="#4a3524" stroke-width="7"/>
    <path d="M90 186 L100 200 L110 186" fill="none" stroke="#b9ad95" stroke-width="2.4"/>`;
  const hair = `<path d="M18 120 Q16 60 60 44 Q100 34 140 44 Q184 60 182 120 Q176 100 162 96 Q160 74 138 70 Q100 64 62 70 Q40 74 38 96 Q24 100 18 120 Z" fill="#3a2a1e"/>`;
  const hat = `<path d="M26 66 Q30 22 100 20 Q170 22 174 66 Q100 52 26 66 Z" fill="${capC}" stroke="${OUT2}" stroke-width="2.4"/>
    <path d="M100 66 Q150 58 186 74 Q186 82 168 82 Q130 74 100 76 Z" fill="${capC}" stroke="${OUT2}" stroke-width="2.4"/>
    <path d="M60 34 Q90 26 120 30" stroke="#fff" stroke-width="3" opacity="0.25" fill="none"/>`;
  return peg2({ skin, outfit, hair, hat, expr });
}

// French engineer: tall top hat, grey mutton-chops + moustache, black frock coat, white cravat.
export function frenchEngineerSVG(expr = 'neutral') {
  const outfit = `${fabric(166, '#2b2b33', '#55556a')}
    <path d="M76 176 L100 224 L124 176 Q100 190 76 176 Z" fill="#f4f1ea"/>
    <path d="M88 182 Q100 196 112 182 Q108 210 100 212 Q92 210 88 182 Z" fill="#fff" stroke="#c8c0b0" stroke-width="1.5"/>
    ${[226, 250, 274].map((y) => `<circle cx="100" cy="${y}" r="3.4" fill="#c9a24a"/>`).join('')}`;
  const hair = `<path d="M20 100 Q16 150 40 168 Q50 150 46 120 Q40 100 32 92 Z M180 100 Q184 150 160 168 Q150 150 154 120 Q160 100 168 92 Z" fill="#cfcac2"/>`;
  const front = `<path d="M76 140 Q88 132 100 138 Q112 132 124 140 Q120 152 106 146 Q100 150 94 146 Q80 152 76 140 Z" fill="#d9d4cc" stroke="#9a9286" stroke-width="1.6"/>`;
  const hat = `<path d="M44 46 Q100 58 156 46 L166 54 Q100 70 34 54 Z" fill="#1d1d22" stroke="${OUT2}" stroke-width="2.4"/>
    <path d="M58 48 L64 -44 Q100 -52 136 -44 L142 48 Q100 56 58 48 Z" fill="#232329" stroke="${OUT2}" stroke-width="2.4"/>
    <path d="M60 30 Q100 38 140 30 L141 40 Q100 48 59 40 Z" fill="#5a2a2a"/>
    <path d="M74 -36 L76 26" stroke="#fff" stroke-width="5" opacity="0.12"/>`;
  return peg2({ outfit, hair, front, hat, expr });
}

// American engineer: brown bowler, moustache, waistcoat over shirt sleeves.
export function usEngineerSVG(expr = 'neutral') {
  const outfit = `${fabric(166, '#f1ece2', '#bcb29c')}
    <path d="M40 160 Q70 186 100 206 Q130 186 160 160 L162 300 L38 300 Z" fill="#6b4a2e"/>
    <path d="M100 206 L100 300" stroke="#4a311d" stroke-width="2"/>
    ${[214, 236, 258].map((y) => `<circle cx="100" cy="${y}" r="3" fill="#d8b860"/>`).join('')}
    <path d="M93 184 L100 198 L107 184 Z" fill="#8b1e22"/>`;
  const hair = `<path d="M18 124 Q16 62 58 48 L60 88 Q38 92 34 112 Q24 114 18 124 Z M182 124 Q184 62 142 48 L140 88 Q162 92 166 112 Q176 114 182 124 Z" fill="#6a4426"/>`;
  const front = `<path d="M80 139 Q92 132 100 137 Q108 132 120 139 Q116 147 104 143 L100 145 L96 143 Q84 147 80 139 Z" fill="#6a4426"/>`;
  const hat = `<path d="M30 58 Q100 72 170 58 Q174 66 160 70 Q100 82 40 70 Q26 66 30 58 Z" fill="#5b3d24" stroke="${OUT2}" stroke-width="2.4"/>
    <path d="M48 60 Q48 4 100 2 Q152 4 152 60 Q100 70 48 60 Z" fill="#6e4a2c" stroke="${OUT2}" stroke-width="2.4"/>
    <path d="M50 50 Q100 60 150 50 L151 58 Q100 68 49 58 Z" fill="#3a2617"/>
    <path d="M66 22 Q80 10 98 8" stroke="#fff" stroke-width="4" opacity="0.2" fill="none"/>`;
  return peg2({ outfit, hair, front, hat, expr });
}

// map viewBox point (0..200, -70..300) of a peg sprite drawn bottom-anchored at (x, yb) with height h
export function pegPt(x, yb, h, px, py) {
  const k = h / 370;
  return [x + (px - 100) * k, yb - (296 - py) * k];
}

// STICK ARMS (reference style): thin black curved strokes. pose: 'rest' | 'up' | 'hold' (to target) | 'wave'
export function stickArms(ctx, x, yb, h, { left = 'rest', right = 'rest', lt = null, rt = null, t = 0, alpha = 1, flip = false, hands = true } = {}) {
  // Arms start ON the body outline at the shoulder, bow outward away from the body and end in a small
  // round hand outside the silhouette, so they always read as attached limbs (user feedback 2026-12).
  if (alpha <= 0) return;
  const w = Math.max(1.6, h * 0.019);
  ctx.save(); ctx.globalAlpha = alpha;
  ctx.strokeStyle = '#17120e'; ctx.fillStyle = '#17120e'; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const side of [-1, 1]) {
    const pose = side < 0 ? left : right;
    const tgt = side < 0 ? lt : rt;
    let S, C, E;
    if (pose === 'up') { S = pegPt(x, yb, h, 100 + side * 79, 176); C = pegPt(x, yb, h, 100 + side * 112, 150); E = pegPt(x, yb, h, 100 + side * 114, 100 + Math.sin(t * 9 + side) * 6); }
    else if (pose === 'wave') { const a = Math.sin(t * 10) * 14; S = pegPt(x, yb, h, 100 + side * 79, 176); C = pegPt(x, yb, h, 100 + side * 112, 160); E = pegPt(x, yb, h, 100 + side * (114 + a * 0.3), 112 + a); }
    else if (pose === 'hold' && tgt) { S = pegPt(x, yb, h, 100 + side * 79, 186); E = tgt; C = [(S[0] + E[0]) / 2 + side * 6 * h / 370, Math.max(S[1], E[1]) + 18 * h / 370]; }
    else if (pose === 'out') { S = pegPt(x, yb, h, 100 + side * 79, 186); C = pegPt(x, yb, h, 100 + side * 112, 208); E = pegPt(x, yb, h, 100 + side * 140, 196); }
    else { S = pegPt(x, yb, h, 100 + side * 79, 186); C = pegPt(x, yb, h, 100 + side * 104, 212); E = pegPt(x, yb, h, 100 + side * 106, 252); }
    ctx.beginPath(); ctx.moveTo(...S); ctx.quadraticCurveTo(...C, ...E); ctx.stroke();
    if (hands) { ctx.beginPath(); ctx.arc(E[0], E[1], w * 0.95, 0, Math.PI * 2); ctx.fill(); }
  }
  ctx.restore();
}

// simple props drawn on canvas at map scale
export function shovel(ctx, hx, hy, len, ang, alpha = 1) {
  ctx.save(); ctx.globalAlpha = alpha; ctx.translate(hx, hy); ctx.rotate(ang);
  ctx.strokeStyle = '#6b4a2a'; ctx.lineWidth = Math.max(1.5, len * 0.06); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -len * 0.35); ctx.lineTo(0, len * 0.65); ctx.stroke();
  ctx.fillStyle = '#9aa1a8'; ctx.strokeStyle = '#3a3a3a'; ctx.lineWidth = Math.max(1, len * 0.03);
  ctx.beginPath(); ctx.moveTo(-len * 0.12, len * 0.62); ctx.lineTo(len * 0.12, len * 0.62); ctx.lineTo(len * 0.09, len * 0.86); ctx.quadraticCurveTo(0, len * 0.95, -len * 0.09, len * 0.86); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore();
}

// ---------- extra flags + ship ----------
export const flagSVG = {
  fr: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 60" width="450" height="300"><rect width="30" height="60" fill="#002395"/><rect x="30" width="30" height="60" fill="#fff"/><rect x="60" width="30" height="60" fill="#ED2939"/></svg>`,
  us: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 95 50" width="475" height="250">${Array.from({ length: 13 }, (_, i) => `<rect y="${i * 50 / 13}" width="95" height="${50 / 13 + 0.2}" fill="${i % 2 ? '#fff' : '#B22234'}"/>`).join('')}<rect width="38" height="27" fill="#3C3B6E"/>${Array.from({ length: 20 }, (_, i) => `<circle cx="${4 + (i % 5) * 7.5 + (Math.floor(i / 5) % 2) * 3.5}" cy="${3.5 + Math.floor(i / 5) * 6.5}" r="1.3" fill="#fff"/>`).join('')}</svg>`,
  pa: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 60" width="450" height="300"><rect width="90" height="60" fill="#fff"/><rect x="45" width="45" height="30" fill="#DA121A"/><rect y="30" width="45" height="30" fill="#072357"/><path d="M22.5 7 l3.2 9.6 h10.1 l-8.2 6 3.1 9.6 -8.2 -6 -8.2 6 3.1 -9.6 -8.2 -6 h10.1z" fill="#072357"/><path d="M67.5 37 l3.2 9.6 h10.1 l-8.2 6 3.1 9.6 -8.2 -6 -8.2 6 3.1 -9.6 -8.2 -6 h10.1z" fill="#DA121A" transform="translate(0 -1)"/></svg>`,
  co: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 60" width="450" height="300"><rect width="90" height="30" fill="#FCD116"/><rect y="30" width="90" height="15" fill="#003893"/><rect y="45" width="90" height="15" fill="#CE1126"/></svg>`,
};
export const shipSVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 110" width="440" height="220">
  <g stroke="#2a1d14" stroke-width="3" stroke-linejoin="round">
  <path d="M6 70 L214 70 L196 100 Q110 108 24 100 Z" fill="#2b2f3a"/>
  <path d="M10 70 L210 70 L206 78 L14 78 Z" fill="#b8332c"/>
  <rect x="60" y="44" width="96" height="26" rx="3" fill="#f1ede4"/>
  <rect x="80" y="30" width="56" height="16" rx="3" fill="#f1ede4"/>
  ${[70, 88, 106, 124, 142].map((x) => `<rect x="${x}" y="52" width="8" height="8" fill="#5c7891" stroke-width="1.5"/>`).join('')}
  <path d="M146 30 L150 6 L168 6 L166 30 Z" fill="#d9a43a"/><path d="M149 12 L167 12" stroke-width="5"/>
  </g></svg>`;

// =============================================================================================
// MAP FACES (reference study): big white eye ovals that TOUCH each other (often one slightly
// bigger), thick black outline, huge pupils with a white catch-light, thick expressive brows, and a
// big mouth sized ~one eye wide: grin (white D), teeth (gritted), frown arc, small "o", smile, wavy.
// =============================================================================================
export function mapFace(ctx, x, y, w, { mood = 'neutral', mouth = null, look = [0, 0], s = 1, rot = 0, blink = 0, sweat = false } = {}) {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  const rx = w * 0.27, ry = rx * 1.22, lw = Math.max(2, w * 0.045);
  const eyes = [[-rx * 0.98, 0, 0.93], [rx * 0.98, -ry * 0.04, 1.0]];
  for (const [ex, ey, k] of eyes) {
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = w * 0.06; ctx.shadowOffsetY = w * 0.02;
    ctx.fillStyle = '#fff'; ctx.strokeStyle = '#0d0d0d'; ctx.lineWidth = lw;
    ctx.beginPath(); ctx.ellipse(ex, ey, rx * k, ry * k * (1 - blink * 0.92), 0, 0, Math.PI * 2); ctx.fill();
    ctx.shadowColor = 'transparent'; ctx.stroke();
    if (mood === 'angry' || mood === 'furious') { // upper lid cut
      ctx.fillStyle = '#0d0d0d'; ctx.globalAlpha = 0.0;
    }
    ctx.restore();
    if (blink < 0.6) {
      const pr = rx * k * (mood === 'shock' ? 0.36 : 0.56);
      const px = ex + look[0] * rx * k * 0.42, py = ey + look[1] * ry * k * 0.42;
      ctx.fillStyle = '#0d0d0d'; ctx.beginPath(); ctx.arc(px, py, pr, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(px - pr * 0.32, py - pr * 0.34, pr * 0.3, 0, Math.PI * 2); ctx.fill();
    }
  }
  // brows
  ctx.strokeStyle = '#0d0d0d'; ctx.lineCap = 'round'; ctx.lineWidth = w * 0.075;
  const by = -ry * 1.18;
  const brow = (x0, y0, x1, y1, cx, cy) => { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(cx, cy, x1, y1); ctx.stroke(); };
  if (mood === 'angry' || mood === 'furious') { brow(-rx * 1.8, by - ry * 0.25, -rx * 0.15, by + ry * 0.35, -rx, by - ry * 0.05); brow(rx * 1.8, by - ry * 0.3, rx * 0.15, by + ry * 0.3, rx, by - ry * 0.1); }
  else if (mood === 'worried' || mood === 'sad') { brow(-rx * 1.7, by + ry * 0.25, -rx * 0.25, by - ry * 0.25, -rx, by - ry * 0.1); brow(rx * 1.7, by + ry * 0.25, rx * 0.25, by - ry * 0.25, rx, by - ry * 0.1); }
  else if (mood === 'sly' || mood === 'skeptic') { brow(-rx * 1.6, by + ry * 0.1, -rx * 0.3, by + ry * 0.15, -rx, by + ry * 0.05); brow(rx * 1.6, by - ry * 0.3, rx * 0.3, by - ry * 0.1, rx, by - ry * 0.55); }
  else if (mood === 'shock') { brow(-rx * 1.5, by - ry * 0.15, -rx * 0.35, by - ry * 0.25, -rx, by - ry * 0.6); brow(rx * 1.5, by - ry * 0.15, rx * 0.35, by - ry * 0.25, rx, by - ry * 0.6); }
  else if (mood === 'happy') { brow(-rx * 1.5, by + ry * 0.05, -rx * 0.35, by + ry * 0.05, -rx, by - ry * 0.3); brow(rx * 1.5, by + ry * 0.05, rx * 0.35, by + ry * 0.05, rx, by - ry * 0.3); }
  // mouth
  const m = mouth || { angry: 'frown', furious: 'teeth', worried: 'wavy', sad: 'frown', shock: 'o', happy: 'grin', sly: 'smirk', neutral: 'none', skeptic: 'flat' }[mood] || 'none';
  const my = ry * 1.75, mw = rx * 1.25;
  ctx.lineWidth = w * 0.05; ctx.strokeStyle = '#0d0d0d'; ctx.fillStyle = '#fff';
  if (m === 'grin') { ctx.beginPath(); ctx.moveTo(-mw, my - ry * 0.25); ctx.quadraticCurveTo(0, my - ry * 0.05, mw, my - ry * 0.25); ctx.quadraticCurveTo(mw * 0.9, my + ry * 0.95, 0, my + ry * 0.95); ctx.quadraticCurveTo(-mw * 0.9, my + ry * 0.95, -mw, my - ry * 0.25); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  else if (m === 'teeth') { ctx.beginPath(); ctx.roundRect(-mw * 0.85, my - ry * 0.2, mw * 1.7, ry * 0.75, ry * 0.2); ctx.fill(); ctx.stroke(); ctx.lineWidth = w * 0.025; ctx.beginPath(); ctx.moveTo(-mw * 0.85, my + ry * 0.17); ctx.lineTo(mw * 0.85, my + ry * 0.17); for (let i = -2; i <= 2; i++) { ctx.moveTo(i * mw * 0.32, my - ry * 0.2); ctx.lineTo(i * mw * 0.32, my + ry * 0.55); } ctx.stroke(); }
  else if (m === 'frown') { ctx.beginPath(); ctx.moveTo(-mw * 0.7, my + ry * 0.35); ctx.quadraticCurveTo(0, my - ry * 0.35, mw * 0.7, my + ry * 0.35); ctx.stroke(); }
  else if (m === 'smile') { ctx.beginPath(); ctx.moveTo(-mw * 0.7, my - ry * 0.05); ctx.quadraticCurveTo(0, my + ry * 0.6, mw * 0.7, my - ry * 0.05); ctx.stroke(); }
  else if (m === 'smirk') { ctx.beginPath(); ctx.moveTo(-mw * 0.5, my + ry * 0.12); ctx.quadraticCurveTo(mw * 0.2, my + ry * 0.3, mw * 0.75, my - ry * 0.15); ctx.stroke(); }
  else if (m === 'o') { ctx.beginPath(); ctx.ellipse(0, my + ry * 0.15, rx * 0.28, ry * 0.36, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
  else if (m === 'wavy') { ctx.beginPath(); ctx.moveTo(-mw * 0.7, my + ry * 0.1); for (let i = 1; i <= 6; i++) ctx.lineTo(-mw * 0.7 + (i * mw * 1.4) / 6, my + ry * 0.1 + (i % 2 ? -1 : 1) * ry * 0.12); ctx.stroke(); }
  else if (m === 'flat') { ctx.beginPath(); ctx.moveTo(-mw * 0.5, my + ry * 0.1); ctx.lineTo(mw * 0.5, my + ry * 0.1); ctx.stroke(); }
  if (sweat) { ctx.fillStyle = '#8fd3ff'; ctx.strokeStyle = '#0d0d0d'; ctx.lineWidth = w * 0.02; ctx.beginPath(); ctx.moveTo(rx * 2.1, -ry * 0.9); ctx.quadraticCurveTo(rx * 2.45, -ry * 0.2, rx * 2.1, -ry * 0.1); ctx.quadraticCurveTo(rx * 1.75, -ry * 0.2, rx * 2.1, -ry * 0.9); ctx.fill(); ctx.stroke(); }
  ctx.restore();
}

// ---------- Soviet-era cast (peg2 construction) ----------
const pilotka = (star = true) => `<path d="M34 56 Q40 18 100 14 Q160 18 166 56 Q100 44 34 56 Z" fill="#6f7350" stroke="#5b4331" stroke-width="2.4"/>
  <path d="M40 50 Q100 40 160 50" stroke="#555a3c" stroke-width="3" fill="none"/>${star ? '<path d="M100 22 l3.6 7.6 8.3 1 -6.1 5.7 1.6 8.2 -7.4 -4 -7.4 4 1.6 -8.2 -6.1 -5.7 8.3 -1z" fill="#d62b2b" stroke="#7a1010" stroke-width="1"/>' : ''}`;
const furazhka = `<path d="M30 52 Q100 66 170 52 Q172 40 150 30 Q100 6 50 30 Q28 40 30 52 Z" fill="#5d6346" stroke="#5b4331" stroke-width="2.4"/>
  <path d="M34 46 Q100 58 166 46 L168 54 Q100 68 32 54 Z" fill="#b32020"/>
  <path d="M60 56 Q100 74 140 56 Q140 66 100 70 Q60 66 60 56 Z" fill="#1d1d1d"/>
  <path d="M100 30 l3.4 7 7.7 1 -5.6 5.3 1.4 7.6 -6.9 -3.7 -6.9 3.7 1.4 -7.6 -5.6 -5.3 7.7 -1z" fill="#e2b93b"/>`;
export function soldierSVG(expr = 'neutral') {
  const outfit = `${fabric(166, '#7c7f55', '#5d603d')}
    <rect x="0" y="236" width="200" height="12" fill="#4a3a26"/><rect x="92" y="234" width="16" height="16" rx="2" fill="#c9a24a"/>
    <path d="M94 178 L100 214 M106 178 L100 214" stroke="#5d603d" stroke-width="2"/>${[196, 214].map((y) => `<circle cx="100" cy="${y}" r="3" fill="#c9a24a"/>`).join('')}`;
  const hair = `<path d="M22 112 Q20 74 46 62 L44 92 Q32 98 26 118 Z M178 112 Q180 74 154 62 L156 92 Q168 98 174 118 Z" fill="#6b4a2e"/>`;
  return peg2({ outfit, hair, hat: pilotka(true), expr });
}
export function officerSVG(expr = 'neutral') {
  const outfit = `${fabric(166, '#6b7050', '#4f5338')}
    <path d="M18 166 L58 158 L60 172 L20 180 Z M182 166 L142 158 L140 172 L180 180 Z" fill="#c9a24a"/>
    ${[200, 222, 244, 266].map((y) => `<circle cx="100" cy="${y}" r="3.2" fill="#d8b860"/>`).join('')}
    <rect x="128" y="200" width="16" height="10" fill="#c22"/><rect x="128" y="212" width="16" height="10" fill="#2a5bb0"/>`;
  const hair = `<path d="M20 118 Q18 80 40 66 L40 96 Q28 102 22 124 Z M180 118 Q182 80 160 66 L160 96 Q172 102 178 124 Z" fill="#bdb8b0"/>`;
  const front = `<path d="M80 140 Q92 133 100 138 Q108 133 120 140 Q115 149 103 144 L100 146 L97 144 Q85 149 80 140 Z" fill="#a8a39a"/>`;
  return peg2({ outfit, hair, front, hat: furazhka, expr });
}
export function scientistSVG(expr = 'neutral') {
  const outfit = `${fabric(166, '#f3f3ef', '#c9cbc4')}
    <path d="M78 172 L100 218 L122 172 Q100 186 78 172 Z" fill="#3d4f6b"/>
    <path d="M100 196 L94 214 L100 236 L106 214 Z" fill="#7a2222"/>
    <rect x="132" y="216" width="22" height="26" rx="3" fill="none" stroke="#c9cbc4" stroke-width="2.4"/>
    <path d="M138 214 L138 228 M146 214 L146 226" stroke="#2a4c8a" stroke-width="3"/>`;
  const hair = `<path d="M18 120 Q16 58 64 42 Q100 34 136 42 Q184 58 182 120 Q176 96 160 92 Q152 64 100 62 Q48 64 40 92 Q24 96 18 120 Z" fill="#4a3a2a"/>`;
  const front = `<g fill="none" stroke="#1b1b1b" stroke-width="2.6"><circle cx="74" cy="128" r="13"/><circle cx="126" cy="128" r="13"/><path d="M87 128 Q100 122 113 128"/></g>`;
  return peg2({ outfit, hair, front, expr });
}
export function womanSVG(expr = 'neutral') {
  const outfit = `${fabric(166, '#2f4a6e', '#22364f')}
    <path d="M80 176 Q100 194 120 176 L114 200 Q100 206 86 200 Z" fill="#f1ece2"/>
    ${[214, 236, 258].map((y) => `<circle cx="100" cy="${y}" r="3" fill="#d6d0c0"/>`).join('')}`;
  const hair = `<path d="M18 128 Q14 52 70 40 Q100 34 130 40 Q186 52 182 128 Q176 104 166 98 Q160 70 130 66 Q100 76 70 66 Q40 70 34 98 Q24 104 18 128 Z" fill="#5a3a22"/>`;
  const hat = `<circle cx="100" cy="26" r="24" fill="#5a3a22" stroke="#5b4331" stroke-width="2.4"/><path d="M84 18 Q100 8 116 18" stroke="#7a5236" stroke-width="3" fill="none"/>`;
  return peg2({ outfit, hair, hat, expr });
}
export function doctorSVG(expr = 'neutral') {
  const outfit = `${fabric(166, '#f5f5f2', '#cfd1cb')}
    <path d="M80 172 L100 206 L120 172 Q100 184 80 172 Z" fill="#dfe6ea"/>`;
  const hair = `<path d="M20 118 Q18 80 42 68 L42 96 Q30 100 24 122 Z M180 118 Q182 80 158 68 L158 96 Q170 100 176 122 Z" fill="#3b2a1e"/>`;
  const front = `<path d="M58 140 Q100 132 142 140 L138 166 Q100 178 62 166 Z" fill="#e8f1f4" stroke="#9fb3bb" stroke-width="2"/><path d="M58 146 L30 136 M142 146 L170 136" stroke="#e8f1f4" stroke-width="3"/>`;
  const hat = `<path d="M40 56 Q42 14 100 12 Q158 14 160 56 Q100 46 40 56 Z" fill="#fff" stroke="#5b4331" stroke-width="2.4"/><path d="M93 22 h14 v8 h8 v14 h-8 v8 h-14 v-8 h-8 v-14 h8 z" fill="#d62b2b"/>`;
  return peg2({ outfit, hair, front, hat, expr });
}
export function villagerSVG(expr = 'neutral', variant = 0) {
  if (variant % 2) {
    const outfit = `${fabric(166, '#8a3b3b', '#6b2b2b')}${[190, 222, 254].map((y) => [40, 100, 160].map((x) => `<circle cx="${x + (y % 3) * 6}" cy="${y}" r="5" fill="#f1d27a" opacity="0.8"/>`).join('')).join('')}`;
    const hat = `<path d="M14 126 Q10 40 100 30 Q190 40 186 126 Q176 92 160 84 Q150 62 100 60 Q50 62 40 84 Q24 92 14 126 Z" fill="#d9a62e" stroke="#5b4331" stroke-width="2.4"/>${[60, 100, 140].map((x) => `<circle cx="${x}" cy="48" r="5" fill="#b8322a"/>`).join('')}`;
    return peg2({ outfit, hat, expr, skin: '#f0d2b4' });
  }
  const outfit = `${fabric(166, '#5d5a52', '#45433d')}<path d="M80 174 Q100 190 120 174 L112 196 Q100 202 88 196 Z" fill="#ece6d8"/>`;
  const hair = `<path d="M22 114 Q20 76 46 64 L46 94 Q32 98 26 120 Z M178 114 Q180 76 154 64 L154 94 Q168 98 174 120 Z" fill="#3a2a1e"/>`;
  const hat = `<path d="M26 66 Q30 22 100 20 Q170 22 174 66 Q100 52 26 66 Z" fill="#45433d" stroke="#5b4331" stroke-width="2.4"/><path d="M100 66 Q150 58 186 74 Q186 82 168 82 Q130 74 100 76 Z" fill="#45433d" stroke="#5b4331" stroke-width="2.4"/>`;
  return peg2({ outfit, hair, hat, expr, skin: '#efd3b6' });
}

// ---------- props ----------
export const propSVG = {
  loco: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 120" width="480" height="240"><g stroke="#1e1a16" stroke-width="3" stroke-linejoin="round">
    <rect x="30" y="40" width="150" height="50" rx="10" fill="#3c4a3a"/><rect x="150" y="18" width="60" height="72" rx="6" fill="#4a5a46"/>
    <rect x="160" y="28" width="38" height="24" rx="3" fill="#b9d4e0"/><rect x="52" y="18" width="18" height="24" fill="#2a2a2a"/>
    <path d="M30 70 L8 92 L30 92 Z" fill="#8b1e1e"/><rect x="36" y="60" width="110" height="8" fill="#b8322a"/>
    ${[60, 100, 140, 190].map((x) => `<circle cx="${x}" cy="96" r="14" fill="#2a2a2a"/><circle cx="${x}" cy="96" r="5" fill="#9a9a9a"/>`).join('')}
    <path d="M86 46 l4 9 10 1 -7 7 2 10 -9 -5 -9 5 2 -10 -7 -7 10 -1z" fill="#d62b2b" stroke-width="1.5"/></g></svg>`,
  wagon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 110" width="400" height="220"><g stroke="#1e1a16" stroke-width="3" stroke-linejoin="round">
    <rect x="10" y="20" width="180" height="66" rx="6" fill="#6b5a3e"/>${[40, 80, 120, 160].map((x) => `<path d="M${x} 24 v58" stroke="#4f412b" stroke-width="2"/>`).join('')}
    <rect x="86" y="36" width="28" height="34" fill="#4f412b"/>${[40, 160].map((x) => `<circle cx="${x}" cy="92" r="12" fill="#2a2a2a"/><circle cx="${x}" cy="92" r="4" fill="#9a9a9a"/>`).join('')}</g></svg>`,
  canister: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 110" width="240" height="330"><defs><linearGradient id="m" x1="0" x2="1"><stop offset="0" stop-color="#8d969c"/><stop offset="0.35" stop-color="#e8edf0"/><stop offset="1" stop-color="#6c757b"/></linearGradient></defs>
    <g stroke="#2a2f33" stroke-width="2.5"><rect x="8" y="10" width="64" height="94" rx="8" fill="url(#m)"/><ellipse cx="40" cy="12" rx="32" ry="7" fill="#c9d0d4"/>
    <path d="M8 38 h64 M8 76 h64" stroke-width="2"/></g><circle cx="40" cy="57" r="15" fill="#f2c230" stroke="#2a2f33" stroke-width="2"/>
    <g fill="#1b1b1b"><circle cx="40" cy="50" r="4.5"/><circle cx="33.5" cy="61" r="4.5"/><circle cx="46.5" cy="61" r="4.5"/></g><circle cx="40" cy="57" r="2.5" fill="#f2c230"/></svg>`,
  lab: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 140" width="440" height="280"><g stroke="#2a2420" stroke-width="3" stroke-linejoin="round">
    <rect x="20" y="50" width="180" height="80" fill="#d9d3c4"/><path d="M14 52 L110 18 L206 52 Z" fill="#8a3b2e"/><rect x="150" y="10" width="18" height="40" fill="#7a7068"/>
    ${[40, 76, 112, 148].map((x) => `<rect x="${x}" y="70" width="22" height="20" fill="#5c7891"/>`).join('')}<rect x="94" y="96" width="30" height="34" fill="#5a4a3a"/></g></svg>`,
  house: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 90" width="240" height="180"><g stroke="#2a2420" stroke-width="3" stroke-linejoin="round">
    <rect x="12" y="38" width="96" height="48" fill="#e6dcc8"/><path d="M6 40 L60 10 L114 40 Z" fill="#6f7d8c"/><rect x="24" y="52" width="18" height="16" fill="#5c7891"/><rect x="78" y="52" width="18" height="16" fill="#5c7891"/><rect x="50" y="58" width="18" height="28" fill="#6b4a2e"/></g></svg>`,
  satellite: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 100" width="400" height="200"><g stroke="#1c1c1c" stroke-width="2.5">
    <rect x="76" y="30" width="48" height="40" rx="4" fill="#d8b860"/><rect x="6" y="38" width="62" height="24" fill="#2a4c8a"/><rect x="132" y="38" width="62" height="24" fill="#2a4c8a"/>
    ${[22, 38, 52].map((x) => `<path d="M${x} 38 v24 M${x + 126} 38 v24" stroke-width="1.5"/>`).join('')}<path d="M68 50 h8 M124 50 h8"/><circle cx="100" cy="76" r="8" fill="#9aa1a8"/></g></svg>`,
};

// ---------- more cast ----------
export function hazmatSVG(expr = 'neutral') {
  const outfit = `${fabric(140, '#f4f2e6', '#cfcab4')}<rect x="0" y="236" width="200" height="14" fill="#f2c230"/>`;
  const front = `<path d="M28 96 Q100 70 172 96 L168 168 Q100 196 32 168 Z" fill="#9fd3e6" opacity="0.55" stroke="#6b7f86" stroke-width="3"/>
    <path d="M44 102 Q70 92 90 92" stroke="#fff" stroke-width="5" opacity="0.6" fill="none"/><circle cx="66" cy="182" r="12" fill="#3a3a3a"/><circle cx="134" cy="182" r="12" fill="#3a3a3a"/>`;
  const hat = `<path d="M22 112 Q20 30 100 24 Q180 30 178 112" fill="none" stroke="#e8e4d4" stroke-width="10"/>`;
  return peg2({ outfit, front, hat, expr, skin: '#f6e2cd' });
}
export function officialSVG(expr = 'neutral', hair = '#3a2a1e') {
  const outfit = `${fabric(166, '#2f3440', '#1f232c')}
    <path d="M78 172 L100 222 L122 172 Q100 188 78 172 Z" fill="#f4f1ea"/><path d="M96 184 L104 184 L106 230 L100 238 L94 230 Z" fill="#8b1e22"/>`;
  const h = `<path d="M18 122 Q16 56 62 42 Q100 34 138 42 Q184 56 182 122 Q176 98 162 94 Q156 66 100 64 Q44 66 38 94 Q24 98 18 122 Z" fill="${hair}"/>`;
  return peg2({ outfit, hair: h, expr });
}
export function kidSVG(expr = 'smile', variant = 0) {
  const outfit = fabric(166, ['#c9473b', '#3b7fc9', '#e2b13a'][variant % 3], '#00000030');
  const hair = `<path d="M18 120 Q16 50 100 36 Q184 50 182 120 Q170 90 150 84 Q120 70 100 74 Q80 70 50 84 Q30 90 18 120 Z" fill="${['#5a3a22', '#2a1d14', '#8a5a2a'][variant % 3]}"/>`;
  return peg2({ outfit, hair, expr });
}

// ---------- hand-held props (canvas) ----------
// where the hand grips each prop, in prop units: draw the prop at hand - GRIP*scale, then the arm + hand on top
export const GRIP = { jar: [-9, -12], syringe: [0, -8], clipboard: [-16, 0], suitcase: [0, -20], magnifier: [20, 20], rifle: [0, 0], pen: [0, 0], bleach: [-12, -8] };
export function propInHand(ctx, kind, hx, hy, s, rot = 0) {
  if (kind === 'magnifier') rot += Math.PI / 2; // lens up-and-out, away from the face
  const g = GRIP[kind] || [0, 0], c = Math.cos(rot), sn = Math.sin(rot);
  prop(ctx, kind, hx - (g[0] * c - g[1] * sn) * s, hy - (g[0] * sn + g[1] * c) * s, s, rot);
}
export function prop(ctx, kind, x, y, s, rot = 0, alpha = 1) {
  ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.strokeStyle = '#1b1b1b'; ctx.lineWidth = 2;
  if (kind === 'jar') { ctx.fillStyle = 'rgba(190,235,245,0.85)'; ctx.beginPath(); ctx.roundRect(-9, -26, 18, 28, 4); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#6b6b6b'; ctx.fillRect(-10, -31, 20, 6); ctx.strokeRect(-10, -31, 20, 6); ctx.fillStyle = 'rgba(120,170,90,0.8)'; ctx.fillRect(-7, -10, 14, 10); }
  else if (kind === 'syringe') { ctx.fillStyle = '#e9f4f7'; ctx.fillRect(-4, -22, 8, 26); ctx.strokeRect(-4, -22, 8, 26); ctx.beginPath(); ctx.moveTo(0, 4); ctx.lineTo(0, 16); ctx.stroke(); ctx.fillStyle = '#7fd0ff'; ctx.fillRect(-3, -8, 6, 11); ctx.beginPath(); ctx.moveTo(-8, -24); ctx.lineTo(8, -24); ctx.stroke(); }
  else if (kind === 'clipboard') { ctx.fillStyle = '#8a5a2e'; ctx.fillRect(-16, -22, 32, 42); ctx.strokeRect(-16, -22, 32, 42); ctx.fillStyle = '#f4f1ea'; ctx.fillRect(-12, -16, 24, 32); ctx.strokeStyle = '#999'; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-9, -10 + i * 6); ctx.lineTo(9, -10 + i * 6); ctx.stroke(); } ctx.fillStyle = '#9aa1a8'; ctx.fillRect(-6, -25, 12, 6); }
  else if (kind === 'suitcase') { ctx.fillStyle = '#5a3a22'; ctx.beginPath(); ctx.roundRect(-22, -14, 44, 30, 4); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-8, -14); ctx.lineTo(-8, -20); ctx.lineTo(8, -20); ctx.lineTo(8, -14); ctx.stroke(); ctx.fillStyle = '#c9a24a'; ctx.fillRect(-14, -2, 6, 4); ctx.fillRect(8, -2, 6, 4); }
  else if (kind === 'magnifier') { ctx.lineWidth = 4; ctx.strokeStyle = '#2a2a2a'; ctx.beginPath(); ctx.moveTo(10, 10); ctx.lineTo(24, 24); ctx.stroke(); ctx.fillStyle = 'rgba(200,235,255,0.6)'; ctx.beginPath(); ctx.arc(0, 0, 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
  else if (kind === 'rifle') { ctx.strokeStyle = '#4a3220'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-6, 26); ctx.lineTo(4, -10); ctx.stroke(); ctx.strokeStyle = '#2a2a2a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(4, -10); ctx.lineTo(10, -40); ctx.stroke(); }
  else if (kind === 'pen') { ctx.strokeStyle = '#2a2a2a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(10, -22); ctx.stroke(); }
  else if (kind === 'bleach') { ctx.fillStyle = '#f2f2ee'; ctx.beginPath(); ctx.roundRect(-12, -26, 24, 34, 5); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#3a7bd5'; ctx.fillRect(-12, -14, 24, 10); ctx.fillStyle = '#2a2a2a'; ctx.fillRect(-4, -32, 8, 7); }
  ctx.restore();
}

// ---------- crowd in depth rows (reference: overlapping rows, back smaller/higher, arms on everyone) ----------
// people: array of sprite images; returns nothing. opts: rows, x0,x1 (screen), yBack,yFront, hBack,hFront, t, t0 (stagger), hold: optional prop kind
export function crowd(ctx, people, { rows = 3, perRow = 6, x0, x1, yBack, yFront, hBack, hFront, t = 0, t0 = 0, stagger = 0.04, hold = null, seed = 1, alpha = 1, wave = false, rod = false } = {}) {
  const list = [];
  for (let r = 0; r < rows; r++) {
    const f = rows === 1 ? 1 : r / (rows - 1), y = lerp(yBack, yFront, f), h = lerp(hBack, hFront, f);
    const n = perRow + (r % 2 ? -1 : 0);
    for (let i = 0; i < n; i++) {
      const x = lerp(x0, x1, (i + 0.5 + (r % 2) * 0.5) / (perRow + 0.5)) + (rand(seed + r * 13 + i) - 0.5) * h * 0.25;
      list.push({ x, y: y + (rand(seed + i * 7 + r) - 0.5) * h * 0.06, h, img: people[(i * 3 + r * 5 + seed) % people.length], k: r * 31 + i });
    }
  }
  list.sort((a, b) => a.y - b.y);
  list.forEach((p, idx) => {
    const s = t < t0 + idx * stagger ? 0 : Math.min(1, (t - t0 - idx * stagger) / 0.2);
    if (s <= 0) return;
    const sc = s < 1 ? 1 + Math.sin(s * Math.PI) * 0.12 : 1;
    ctx.save(); ctx.globalAlpha = alpha;
    contactShadow(ctx, p.x, p.y, p.h * 0.6, 0.4);
    ctx.translate(p.x, p.y); ctx.scale(s * sc, s * sc); ctx.translate(-p.x, -p.y);
    sprite(ctx, p.img, p.x, p.y, p.h, { shadow: false });
    if (rod) { // v3 cast (user's 4K reference): rod arms with white round hands
      const hand = [p.x + 118 * p.h / 360, p.y - 108 * p.h / 360];
      if (hold && p.k % 3 === 0) { propInHand(ctx, hold, hand[0], hand[1], p.h / 200); rodArms(ctx, p.x, p.y, p.h, { right: 'hold', rt: hand, t: t + p.k }); }
      else rodArms(ctx, p.x, p.y, p.h, { right: wave && p.k % 4 === 1 ? 'up' : 'rest', t: t + p.k });
    } else {
      const hand = pegPt(p.x, p.y, p.h, 210, 214);
      if (hold && p.k % 3 === 0) { propInHand(ctx, hold, hand[0], hand[1], p.h / 140); stickArms(ctx, p.x, p.y, p.h, { right: 'hold', rt: hand }); }
      else stickArms(ctx, p.x, p.y, p.h, { right: wave && p.k % 4 === 1 ? 'wave' : 'rest', t: t + p.k });
    }
    ctx.restore();
  });
}

// =============================================================================================
// PEG v3 — matched to the user's 4K reference scenes: separate rounded-square head (flat peach,
// thick black outline) sitting on a boxy textured coat (tweed/wool, lapels, buttons, pockets),
// small dot eyes + tiny line mouth, and thin dark ROD ARMS splayed down/outward ending in small
// WHITE ROUND HANDS (drawn on canvas by rodArms). viewBox 0 0 200 360, feet at y=346.
// =============================================================================================
const OL3 = '#111';
function tweed(id, base, dark, freq = 0.55) {
  return `<pattern id="${id}" width="200" height="360" patternUnits="userSpaceOnUse"><rect width="200" height="360" fill="${base}"/>
    <rect width="200" height="360" fill="${base}" filter="url(#${id}f)"/></pattern>
    <filter id="${id}f"><feTurbulence type="fractalNoise" baseFrequency="${freq}" numOctaves="3" seed="3"/><feColorMatrix values="0 0 0 0 ${parseInt(dark.slice(1, 3), 16) / 255}  0 0 0 0 ${parseInt(dark.slice(3, 5), 16) / 255}  0 0 0 0 ${parseInt(dark.slice(5, 7), 16) / 255}  0 0 0 0.55 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>`;
}
function peg3({ coat = '#4a4f55', coatDark = '#2a2d31', shirt = '#efe9dc', skin = '#f3d2b5', head = '', hat = '', face = '', expr = 'neutral', extra = '', scale = 1, collar = 'lapel' }) {
  const ey = 112, mouth = { neutral: '<path d="M93 136 h14" stroke="#111" stroke-width="3" stroke-linecap="round"/>', smile: '<path d="M91 133 q9 8 18 0" fill="none" stroke="#111" stroke-width="3" stroke-linecap="round"/>', worried: '<ellipse cx="100" cy="137" rx="4" ry="5" fill="#111"/>', sad: '<path d="M91 139 q9 -7 18 0" fill="none" stroke="#111" stroke-width="3" stroke-linecap="round"/>' }[expr] || '';
  const brows = expr === 'worried' || expr === 'sad' ? '<path d="M62 94 l16 -5 M138 94 l-16 -5" stroke="#111" stroke-width="3.5" stroke-linecap="round"/>' : expr === 'angry' ? '<path d="M62 90 l17 6 M138 90 l-17 6" stroke="#111" stroke-width="4" stroke-linecap="round"/>' : '';
  const collarSvg = collar === 'lapel'
    ? `<path d="M76 166 L100 214 L124 166 Z" fill="${shirt}" stroke="${OL3}" stroke-width="2.5"/><path d="M60 162 L100 230 L76 166 Z M140 162 L100 230 L124 166 Z" fill="url(#cw)" stroke="${OL3}" stroke-width="2.5" stroke-linejoin="round"/>`
    : collar === 'fur' ? `<path d="M56 160 Q100 190 144 160 L146 182 Q100 206 54 182 Z" fill="#7a5a3e" stroke="${OL3}" stroke-width="2.5"/>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 360" width="400" height="720">
  <defs>${tweed('cw', coat, coatDark)}</defs>
  <path d="M40 158 Q100 150 160 158 L172 330 Q173 346 158 346 L42 346 Q27 346 28 330 Z" fill="url(#cw)" stroke="${OL3}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M100 214 L100 344" stroke="${coatDark}" stroke-width="2.5"/>
  ${[236, 268, 300].map((y) => `<circle cx="108" cy="${y}" r="4.5" fill="#3a3a3a" stroke="#111" stroke-width="1.5"/>`).join('')}
  <path d="M44 290 h30 M126 290 h30" stroke="${coatDark}" stroke-width="3"/>
  ${collarSvg}
  ${extra}
  <path d="M28 98 Q26 42 100 38 Q174 42 172 98 Q174 150 140 166 Q100 178 60 166 Q26 150 28 98 Z" fill="${skin}" stroke="${OL3}" stroke-width="4.5" stroke-linejoin="round"/>
  ${head}
  <circle cx="74" cy="${ey}" r="5.8" fill="#111"/><circle cx="126" cy="${ey}" r="5.8" fill="#111"/>
  ${brows}${face}${mouth}
  ${hat}
  </svg>`;
}
const curls = (c = '#3b2b20') => `<g fill="${c}" stroke="#111" stroke-width="2.5">
  <path d="M26 92 Q20 40 70 30 Q100 18 132 30 Q180 40 174 92 Q168 70 150 62 Q120 56 100 66 Q80 56 52 62 Q34 70 26 92 Z"/></g>
  <g fill="none" stroke="#1d140e" stroke-width="2" opacity="0.7">${Array.from({ length: 14 }, (_, i) => `<path d="M${36 + i * 9.5} ${52 - Math.sin(i) * 10} q4 -6 8 0"/>`).join('')}</g>`;
const glasses = '<g fill="none" stroke="#111" stroke-width="3"><circle cx="74" cy="112" r="16"/><circle cx="126" cy="112" r="16"/><path d="M90 110 q10 -5 20 0 M58 108 l-28 -6 M142 108 l28 -6"/></g>';
const moustache = (c = '#4a3426') => `<path d="M76 126 Q88 116 100 124 Q112 116 124 126 Q122 136 108 131 L100 128 L92 131 Q78 136 76 126 Z" fill="${c}" stroke="#111" stroke-width="2"/>`;
const ushanka = (c = '#6e5038') => {
  const bumps = Array.from({ length: 22 }, (_, i) => { const a = Math.PI * (1.02 + i * 0.96 / 21); return `<circle cx="${100 + Math.cos(a) * 82}" cy="${88 + Math.sin(a) * 74}" r="${11 + (i % 3) * 2}"/>`; }).join('');
  return `<defs><filter id="fur"><feTurbulence type="fractalNoise" baseFrequency="0.35" numOctaves="3" seed="9"/><feColorMatrix values="0 0 0 0 0.16 0 0 0 0 0.11 0 0 0 0 0.07 0 0 0 0.85 0"/><feComposite in2="SourceGraphic" operator="in"/></filter></defs>
  <g fill="${c}" stroke="#111" stroke-width="4">${bumps}<path d="M20 98 Q16 20 100 14 Q184 20 180 98 Q160 76 100 74 Q40 76 20 98 Z" stroke="none"/></g>
  <g fill="${c}" filter="url(#fur)">${bumps}<path d="M20 98 Q16 20 100 14 Q184 20 180 98 Q160 76 100 74 Q40 76 20 98 Z"/></g>
  <path d="M22 96 Q60 70 100 72 Q140 70 178 96" fill="none" stroke="#2a1c12" stroke-width="3.5"/>
  ${Array.from({ length: 16 }, (_, i) => `<path d="M${30 + i * 9} ${50 - Math.sin(i * 1.3) * 12} q4 -7 9 0" fill="none" stroke="#3a2a1c" stroke-width="2.2"/>`).join('')}`;
};
const peaked = (red = true) => `<path d="M30 74 Q34 26 100 22 Q166 26 170 74 Z" fill="#5c6247" stroke="#111" stroke-width="4"/>
  <path d="M30 70 Q100 82 170 70 L170 80 Q100 94 30 80 Z" fill="${red ? '#a52424' : '#3a3d2c'}" stroke="#111" stroke-width="3"/>
  <path d="M44 80 Q100 96 156 80 Q154 96 100 100 Q46 96 44 80 Z" fill="#1d1d1d" stroke="#111" stroke-width="3"/>
  <path d="M100 38 l4 8 9 1 -6.5 6 1.7 8.8 -8.2 -4.4 -8.2 4.4 1.7 -8.8 -6.5 -6 9 -1z" fill="#d62b2b" stroke="#111" stroke-width="1.5"/>`;
const scarf = (c = '#b08060') => `<path d="M52 158 Q100 186 148 158 L150 182 Q100 206 50 182 Z" fill="${c}" stroke="#111" stroke-width="2.5"/><path d="M118 180 L132 250 L114 250 Z" fill="${c}" stroke="#111" stroke-width="2.5"/>
  <path d="M58 166 l84 0 M60 174 l80 0" stroke="#7a5236" stroke-width="2" opacity="0.6"/>`;
const bunHair = (c = '#5a3a24') => `<path d="M26 98 Q22 34 100 30 Q178 34 174 98 Q168 66 140 58 Q100 50 60 58 Q32 66 26 98 Z" fill="${c}" stroke="#111" stroke-width="3"/><circle cx="100" cy="26" r="18" fill="${c}" stroke="#111" stroke-width="3"/>`;
export const v3 = {
  soldier: (e) => peg3({ coat: '#5f6448', coatDark: '#3c402c', head: curls('#3b2b20'), face: moustache(), hat: peaked(true), expr: e, extra: '<rect x="30" y="250" width="140" height="12" fill="#3a2a1c" stroke="#111" stroke-width="2"/>' }),
  general: (e) => peg3({ coat: '#4c5a46', coatDark: '#2f3a2a', head: curls('#aaa49a'), face: moustache('#bdb8ae'), hat: peaked(true), expr: e, extra: '<path d="M34 170 L64 164 L66 176 L36 182 Z M166 170 L136 164 L134 176 L164 182 Z" fill="#d6b25a" stroke="#111" stroke-width="1.5"/><rect x="124" y="196" width="18" height="10" fill="#c22"/><rect x="124" y="208" width="18" height="10" fill="#2a5bb0"/>' }),
  scientist: (e) => peg3({ coat: '#3e4248', coatDark: '#22252a', head: curls('#3a2a20'), face: glasses, expr: e }),
  official: (e) => peg3({ coat: '#2e3340', coatDark: '#1a1d26', head: curls('#2a1f18'), expr: e, extra: '<path d="M96 180 L104 180 L106 226 L100 234 L94 226 Z" fill="#7a1f22" stroke="#111" stroke-width="1.5"/>' }),
  worker: (e) => peg3({ coat: '#7a5a40', coatDark: '#4a3424', head: curls('#2a1d14'), hat: ushanka('#6e5038'), expr: e, collar: 'lapel' }),
  woman: (e) => peg3({ coat: '#6a4a52', coatDark: '#3e2a30', head: bunHair(), extra: scarf('#b9906a'), expr: e, collar: 'none' }),
  doctor: (e) => peg3({ coat: '#eef0ec', coatDark: '#b9bcb6', head: curls('#3a2a20'), face: glasses, expr: e, hat: '<path d="M40 64 Q44 22 100 20 Q156 22 160 64 Q100 54 40 64 Z" fill="#fff" stroke="#111" stroke-width="3.5"/><path d="M93 30 h14 v8 h8 v14 h-8 v8 h-14 v-8 h-8 v-14 h8 z" fill="#d62b2b"/>' }),
  villager: (e) => peg3({ coat: '#5d5a52', coatDark: '#383630', head: curls('#2a1d14'), hat: ushanka('#4a4038'), expr: e }),
  villagerW: (e) => peg3({ coat: '#8a3b3b', coatDark: '#5a2424', head: bunHair('#3a2a1c'), extra: scarf('#d9a62e'), expr: e, collar: 'none' }),
  hazmat: (e) => peg3({ coat: '#efeee4', coatDark: '#c9c6b4', skin: '#f3d2b5', expr: e, collar: 'none', hat: '<path d="M18 104 Q14 24 100 18 Q186 24 182 104 Q182 168 100 176 Q18 168 18 104 Z" fill="none" stroke="#e8e4d4" stroke-width="12"/><path d="M40 82 Q100 70 160 82 L156 148 Q100 162 44 148 Z" fill="#9fd3e6" opacity="0.5" stroke="#6b7f86" stroke-width="3"/>', extra: '<rect x="30" y="262" width="140" height="14" fill="#f2c230" stroke="#111" stroke-width="2"/>' }),
};
export async function buildKitV3() {
  const k = {};
  const jobs = [];
  for (const [name, fn] of Object.entries(v3)) for (const e of ['neutral', 'smile', 'worried', 'angry', 'sad']) jobs.push([`${name}_${e}`, fn(e)]);
  await Promise.all(jobs.map(async ([n, s]) => { k[n] = await svgImage(s); }));
  return k;
}
// thin rod arms with white round hands (reference). pose: 'rest' (splayed down/out), 'point' (one arm out to target), 'hold'
export function rodArms(ctx, x, yb, h, { left = 'rest', right = 'rest', lt = null, rt = null, t = 0 } = {}) {
  const k = h / 360, w = Math.max(1.5, h * 0.014);
  for (const side of [-1, 1]) {
    const pose = side < 0 ? left : right, tgt = side < 0 ? lt : rt;
    const S = [x + side * 66 * k, yb - (346 - 226) * k];
    let E, C;
    if (pose === 'rest') { E = [x + side * 108 * k, yb - (346 - 300) * k + Math.sin(t * 2 + side) * 2 * k]; C = [x + side * 92 * k, yb - (346 - 258) * k]; }
    else if (pose === 'out') { E = [x + side * 128 * k, yb - (346 - 230) * k + Math.sin(t * 3) * 4 * k]; C = [x + side * 100 * k, yb - (346 - 240) * k]; }
    else if (pose === 'up') { E = [x + side * 112 * k, yb - (346 - 150) * k + Math.sin(t * 6 + side) * 6 * k]; C = [x + side * 104 * k, yb - (346 - 210) * k]; }
    else { E = tgt; C = [(S[0] + E[0]) / 2 + side * 8 * k, (S[1] + E[1]) / 2 + 12 * k]; }
    ctx.save(); ctx.lineCap = 'round';
    ctx.strokeStyle = '#0d0d0d'; ctx.lineWidth = w * 1.9; ctx.beginPath(); ctx.moveTo(...S); ctx.quadraticCurveTo(...C, ...E); ctx.stroke();
    ctx.strokeStyle = '#4a4d52'; ctx.lineWidth = w * 0.9; ctx.beginPath(); ctx.moveTo(...S); ctx.quadraticCurveTo(...C, ...E); ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.strokeStyle = '#0d0d0d'; ctx.lineWidth = w * 0.7;
    ctx.beginPath(); ctx.arc(E[0], E[1], h * 0.013, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
  }
}
