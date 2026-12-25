/* Shared props and effects for every Harsh pack. Uses the engine helpers defined in packs.html. */

/* ---------- kitchen props (drawn around their own origin) ---------- */
/* frying pan held by the handle end at the origin; the pan sits to the left */
const panArt = () => '<rect x="-40" y="-7" width="58" height="14" rx="7" fill="#8A5440" class="o"/><circle cx="8" cy="0" r="3" fill="#5E3527"/>' +
    '<path d="M-164 -6 Q-160 24 -100 26 Q-40 24 -36 -6Z" fill="#4A4A56" class="o"/><ellipse cx="-100" cy="-6" rx="64" ry="15" fill="#5E5E6B" class="o"/><path d="M-146 -10 q22 -7 46 -7" stroke="#A3A3B3" stroke-width="4" stroke-linecap="round" fill="none"/>';
/* pancake: flip is the flip angle (radians), so it shows its pale side mid-flip; butter melts 0..1 */
function pancake(x, y, flip = 0, o = {}) {
    const c = Math.cos(flip), up = c >= 0, sy = Math.max(.14, Math.abs(c)) * (o.sq || 1);
    let a = '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(o.rot || 0) + ') scale(' + f(o.sx || 1) + ' ' + f(sy) + ')"><ellipse rx="52" ry="18" fill="' + (up ? '#E3A04E' : '#F4D38C') + '" class="o"/>' +
        (up ? '<ellipse cy="-3" rx="40" ry="11" fill="#EFB866"/><circle cx="-18" cy="-4" r="2.6" fill="#C9853C"/><circle cx="6" cy="-7" r="2.2" fill="#C9853C"/><circle cx="22" cy="-2" r="2.6" fill="#C9853C"/><path d="M-30 -8 q14 -6 30 -6" stroke="#FFE2A8" stroke-width="4" stroke-linecap="round" fill="none"/>'
            : '<ellipse cy="-2" rx="34" ry="9" fill="#FBE6B0"/>') + '</g>';
    if (o.butter !== undefined) {
        const m = o.butter, bw = 26 - m * 6, bh = 16 * (1 - m * .7);
        a += '<g transform="translate(' + f(x) + ' ' + f(y - 6 - bh / 2) + ')">' + (m > .05 ? '<ellipse cx="0" cy="' + f(bh / 2 + 2) + '" rx="' + f(14 + m * 26) + '" ry="' + f(4 + m * 5) + '" fill="#FFE98A" opacity=".9"/>' : '') +
            '<rect x="' + f(-bw / 2) + '" y="' + f(-bh / 2) + '" width="' + f(bw) + '" height="' + f(bh) + '" rx="4" fill="#FFE27A" class="o" style="stroke-width:3"/><rect x="' + f(-bw / 2 + 4) + '" y="' + f(-bh / 2 + 3) + '" width="6" height="' + f(Math.max(2, bh - 8)) + '" rx="2" fill="#fff" opacity=".8"/>' +
            (m > .35 ? '<path d="M' + f(18 + m * 10) + ' ' + f(bh / 2 + 4) + ' q3 ' + f(m * 22) + ' 0 ' + f(m * 26) + '" stroke="#FFD54A" stroke-width="6" stroke-linecap="round" fill="none"/>' : '') + '</g>';
    }
    return a;
}
const spoonArt = (full = 1) => '<rect x="-7" y="-44" width="14" height="96" rx="7" fill="#D8AE80" class="o"/><path d="M-7 20 h14" stroke="#B98A5C" stroke-width="3"/><ellipse cx="0" cy="-60" rx="27" ry="19" fill="#D8AE80" class="o"/>' +
    (full ? '<ellipse cx="0" cy="-62" rx="19" ry="10" fill="#F08A3C"/><circle cx="-6" cy="-64" r="3" fill="#FFD23F"/><circle cx="6" cy="-60" r="2.5" fill="#7DD181"/>' : '');
/* chili with a smug little face; bite 0..1 takes the tip off */
const chiliArt = (bite = 0, face = 'smug') => '<path d="M-2 -46 q-4 -16 12 -22" stroke="#3E8E3E" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M-20 -44 Q0 -56 20 -44 Q8 -36 -20 -44Z" fill="#4FA04F" class="o" style="stroke-width:3.5"/>' +
    '<path d="M-18 -42 C10 -50 22 -32 16 0 C12 28 0 ' + f(52 - bite * 30) + ' 2 ' + f(70 - bite * 34) + (bite ? ' l-6 -6 l-6 6 l-4 -8' : '') + ' C-24 ' + f(48 - bite * 20) + ' -32 0 -18 -42Z" fill="#E8403F" class="o"/>' +
    '<path d="M-10 -30 q4 20 -2 38" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".55"/>' +
    (face === 'smug' ? '<path class="ln" style="stroke-width:3.5" d="M-8 -12 h8 M6 -14 h8"/><path class="ln" style="stroke-width:3.5" d="M-4 0 q8 6 14 -4"/>' : '<path class="ln" style="stroke-width:3.5" d="M-9 -16 l7 4 l-7 4 M14 -16 l-7 4 l7 4"/><ellipse cx="2" cy="4" rx="5" ry="6" fill="#8A2F2B"/>');
const knifeArt = '<rect x="-9" y="-50" width="18" height="46" rx="7" fill="#7A4A3A" class="o"/><circle cx="0" cy="-36" r="2.6" fill="#E0C29A"/><circle cx="0" cy="-20" r="2.6" fill="#E0C29A"/><path d="M-12 -6 H14 V70 Q14 84 0 84 Q-12 70 -12 46Z" fill="#E8ECF2" class="o"/><path d="M8 4 V66" stroke="#fff" stroke-width="4" stroke-linecap="round"/>';
const carrotArt = len => '<path d="M' + f(-len) + ' 0 Q' + f(-len - 10) + ' -16 0 -18 L22 -14 Q30 0 22 14 L0 18 Q' + f(-len - 10) + ' 16 ' + f(-len) + ' 0Z" fill="#FF9A3C" class="o"/>' +
    '<path d="M' + f(-len * .5) + ' -12 v8 M' + f(-len * .2) + ' 6 v8 M' + f(-len * .75) + ' 2 v6" stroke="#E07A22" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M22 -10 q20 -22 34 -18 M24 0 q24 -6 36 2 M22 10 q18 14 30 18" stroke="#4FA04F" stroke-width="7" stroke-linecap="round" fill="none"/>';
const slice = (x, y, r = 0, k = 1) => '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(r) + ') scale(' + f(k) + ')"><ellipse rx="13" ry="10" fill="#FF9A3C" class="o" style="stroke-width:3.5"/><circle r="4" fill="#FFC27A"/></g>';
const boardArt = '<rect x="-150" y="-16" width="300" height="34" rx="12" fill="#DDA56B" class="o"/><circle cx="128" cy="0" r="6" fill="#B97F48" class="o" style="stroke-width:3"/><path d="M-130 -2 h200" stroke="#C48A52" stroke-width="3" stroke-linecap="round"/>';
const bowlArt = (food = 0) => (food ? '<ellipse cx="0" cy="-16" rx="54" ry="14" fill="#B5763F" class="o"/>' : '') +
    '<path d="M-70 -18 H70 Q66 42 0 42 Q-66 42 -70 -18Z" fill="#E9604E" class="o"/><ellipse cx="0" cy="-18" rx="70" ry="12" fill="#C94B3B" class="o"/><ellipse cx="0" cy="-17" rx="56" ry="7" fill="#7A3A30"/>' +
    '<text x="0" y="22" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="22" fill="#fff">HARSH</text><path d="M-50 4 q6 18 18 24" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none" opacity=".5"/>';
const trayArt = (burnt = 0) => '<rect x="-104" y="-8" width="208" height="20" rx="8" fill="#C3CAD4" class="o"/><path d="M-90 -2 h180" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>' +
    [-60, 0, 60].map((cx, i) => { const col = burnt > .5 ? '#3A2C28' : '#D99B58'; return '<ellipse cx="' + cx + '" cy="-18" rx="26" ry="13" fill="' + col + '" class="o"/>' + (burnt > .5 ? '<path d="M' + (cx - 10) + ' -22 l6 4 l6 -5" stroke="#5E4A44" stroke-width="2.5" fill="none"/>' : '<circle cx="' + (cx - 8) + '" cy="-21" r="3.4" fill="#6B3F33"/><circle cx="' + (cx + 8) + '" cy="-16" r="3" fill="#6B3F33"/><circle cx="' + (cx + 2) + '" cy="-24" r="2.4" fill="#6B3F33"/>'); }).join('');
const smokeCloud = (t, x, y, k, col = '#8C8480') => { let o = ''; for (let i = 0; i < 7; i++) { const p = (t * .8 + i / 7) % 1; o += '<circle cx="' + f(x + Math.sin(i * 2.4) * 40 * k + wave(p, 1, 10)) + '" cy="' + f(y - p * 160 * k) + '" r="' + f((16 + p * 34) * k) + '" fill="' + col + '" opacity="' + f(Math.sin(p * PI) * .7) + '"/>'; } return o; };
const flour = (cx, cy, p, n = 10) => { if (p <= 0 || p >= 1) return ''; let o = ''; for (let i = 0; i < n; i++) { const a = (i / n) * 2 * PI + rnd(i) * .5, d = 30 + E.out(p) * (50 + rnd(i + 4) * 50); o += '<circle cx="' + f(cx + Math.cos(a) * d) + '" cy="' + f(cy + Math.sin(a) * d * .55 + p * 30) + '" r="' + f((10 + rnd(i) * 12) * (1 - p * .6)) + '" fill="#fff" stroke="#E9DFD6" stroke-width="3" opacity="' + f(1 - p) + '"/>'; } return o; };
const sparks = (cx, cy, p, n = 6, r0 = 40, r1 = 90, col = '#FFD23F') => p <= 0 || p >= 1 ? '' : Array.from({ length: n }, (_, i) => { const a = i / n * 2 * PI + .3, d = r0 + (r1 - r0) * E.out(p); return twinkle(cx + Math.cos(a) * d, cy + Math.sin(a) * d, 15, Math.sin(p * PI)); }).join('');
const flower = (x, y, k, col = '#F9A8C9') => k <= .02 ? '' : '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ') rotate(' + f(k * 90) + ')">' + [0, 1, 2, 3, 4].map(i => '<ellipse cx="0" cy="-13" rx="8" ry="12" fill="' + col + '" class="o" style="stroke-width:3" transform="rotate(' + i * 72 + ')"/>').join('') + '<circle r="7" fill="#FFD23F" class="o" style="stroke-width:3"/></g>';
const sfx = (t, t0, t1, txt, x, y, col, size, rot = 0) => t < t0 || t > t1 ? '' : '<text class="word" x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + f(size * K(t, [[t0, .3], [t0 + .12, 1.15, 'out'], [t0 + .22, 1]])) + '" fill="' + col + '" transform="rotate(' + rot + ' ' + x + ' ' + y + ')" opacity="' + f(1 - P(t, t1 - .15, t1)) + '">' + txt + '</text>';


/* ---------- game props (drawn around their own origin unless noted) ---------- */
const padArt = (press = -1) => '<path d="M-84 -20 C-84 -42 84 -42 84 -20 C100 12 104 46 80 50 C60 52 52 28 34 24 H-34 C-52 28 -60 52 -80 50 C-104 46 -100 12 -84 -20Z" fill="#6A64A0" class="o"/>' +
    '<path d="M-70 -26 C-40 -34 40 -34 70 -26" stroke="#8E89C4" stroke-width="5" stroke-linecap="round" fill="none"/><rect x="-14" y="-24" width="28" height="7" rx="3.5" fill="#7FE0F0"/>' +
    '<path d="M-56 -4 h24 M-44 -16 v24" stroke="#2D2A40" stroke-width="9" stroke-linecap="round"/>' +
    [[40, -14, '#F2647A'], [56, 0, '#7DD181'], [24, 0, '#7FB8E8'], [40, 14, '#FFD23F']].map(([x, y, c], i) => '<circle cx="' + x + '" cy="' + (y + (press === i ? 2 : 0)) + '" r="' + (press === i ? 6 : 7.5) + '" fill="' + c + '" stroke="#2D2A40" stroke-width="2.5"/>').join('') +
    '<circle cx="-22" cy="22" r="9" fill="#3F3A66" stroke="#2D2A40" stroke-width="2.5"/><circle cx="22" cy="22" r="9" fill="#3F3A66" stroke="#2D2A40" stroke-width="2.5"/>';
const pad = (x, y, rot = 0, s = 1, press = -1) => '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot) + ') scale(' + f(s) + ')">' + padArt(press) + '</g>';
const trophy = (x, y, sc, t = 0) => sc <= .01 ? '' : '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(sc) + ')"><clipPath id="tc' + (++uid) + '"><path d="M-42 -64 h84 v22 C42 12 -42 12 -42 -42Z"/></clipPath>' +
    '<path d="M-42 -54 C-76 -54 -72 -8 -34 -14 M42 -54 C76 -54 72 -8 34 -14" fill="none" stroke="#3A1A18" stroke-width="13" stroke-linecap="round"/><path d="M-42 -54 C-76 -54 -72 -8 -34 -14 M42 -54 C76 -54 72 -8 34 -14" fill="none" stroke="#FFD23F" stroke-width="6" stroke-linecap="round"/>' +
    '<path d="M-42 -64 h84 v22 C42 12 -42 12 -42 -42Z" fill="#FFD23F" class="o"/><g clip-path="url(#tc' + uid + ')"><rect x="' + f(-90 + ((t * 160) % 220)) + '" y="-80" width="22" height="120" fill="#fff" opacity=".7" transform="rotate(20)"/></g>' +
    '<path d="' + starPath(0, -34, 14, .5) + '" fill="#FFF3B0" stroke="#3A1A18" stroke-width="3"/><rect x="-11" y="-2" width="22" height="26" fill="#F2B632" class="o"/><rect x="-36" y="22" width="72" height="20" rx="5" fill="#B5763F" class="o"/><rect x="-18" y="27" width="36" height="9" rx="2" fill="#FFD23F"/></g>';
const screen = (x, y, txt, col, k = 1) => '<g transform="translate(' + x + ' ' + y + ') scale(' + f(k) + ')"><rect x="-152" y="-46" width="304" height="92" rx="16" fill="#2D2A40" class="o"/><rect x="-138" y="-34" width="276" height="68" rx="9" fill="#1E1B2E"/>' +
    [-22, -10, 2, 14, 26].map(yy => '<path d="M-136 ' + yy + ' h272" stroke="#fff" stroke-width="2" opacity=".05"/>').join('') +
    '<text x="0" y="14" text-anchor="middle" font-family="DM Mono" font-weight="700" font-size="38" fill="' + col + '">' + txt + '</text><circle cx="130" cy="36" r="3" fill="' + col + '"/></g>';
const spinner = (x, y, t) => '<g transform="translate(' + x + ' ' + y + ') rotate(' + f(Math.floor(t * 12) * 45) + ')">' + [0, 1, 2, 3, 4, 5, 6, 7].map(i => '<circle cx="' + f(Math.cos(i * PI / 4) * 22) + '" cy="' + f(Math.sin(i * PI / 4) * 22) + '" r="6" fill="' + INK + '" opacity="' + f(.15 + i / 8 * .85) + '"/>').join('') + '</g>';
const moonArt = (t) => '<path d="M86 52 a44 44 0 1 0 44 60 a34 34 0 1 1 -44 -60Z" fill="#FFE27A" class="o"/><circle cx="76" cy="100" r="5" fill="#F2CF5A"/><circle cx="92" cy="122" r="3.5" fill="#F2CF5A"/>' +
    [[170, 46, 0], [40, 170, .4], [200, 120, .8]].map(([x, y, ph]) => twinkle(x, y, 12, .6 + .4 * Math.sin((t + ph) * 2 * PI))).join('');
const alarmClock = (x, y, txt, ring = 0) => '<g transform="translate(' + f(x + (ring ? wave(ring, 18, 3) : 0)) + ' ' + y + ') rotate(' + f(ring ? wave(ring, 18, 6) : 0) + ')"><circle cx="-34" cy="-46" r="12" fill="#F2647A" class="o"/><circle cx="34" cy="-46" r="12" fill="#F2647A" class="o"/>' +
    '<rect x="-52" y="-42" width="104" height="70" rx="20" fill="#F2647A" class="o"/><rect x="-38" y="-28" width="76" height="40" rx="8" fill="#1E1B2E"/><text x="0" y="2" text-anchor="middle" font-family="DM Mono" font-weight="700" font-size="24" fill="#7FE0F0">' + txt + '</text>' +
    '<path d="M-40 28 l-8 12 M40 28 l8 12" class="ln"/></g>';
const ball = (x, y, r = 0) => '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(r) + ')"><circle r="34" fill="#F2545B" class="o"/><path d="M-34 0 Q0 -14 34 0 M-34 0 Q0 14 34 0" fill="none" stroke="#fff" stroke-width="4"/><ellipse cx="-12" cy="-16" rx="9" ry="5" fill="#fff" opacity=".6"/></g>';
const foamFinger = '<g transform="translate(0 -6)"><path d="M-26 0 V-44 Q-26 -54 -16 -54 Q-6 -54 -6 -44 V-86 Q-6 -100 8 -100 Q22 -100 22 -86 V-30 Q30 -40 36 -30 V6 Q36 34 6 34 Q-26 34 -26 6Z" fill="#7FB8E8" class="o"/><text x="6" y="10" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="22" fill="#fff">#1</text></g>';
const afkSign = (x, y, sw) => '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(sw) + ')"><path d="M0 -40 L-50 0 M0 -40 L50 0" class="ln" style="stroke-width:3.5"/><circle cx="0" cy="-42" r="5" fill="' + INK + '"/>' +
    '<rect x="-74" y="-4" width="148" height="66" rx="12" fill="#FFF3B0" class="o"/><text x="0" y="44" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="40" fill="#9B7BE0">AFK</text></g>';
const glowCol = t => ['#7FE0F0', '#F9A8C9', '#FFE27A'][Math.floor(t * 4) % 3];


/* where a hand ends up, in Harsh's own (unscaled) coordinates */
/* hand position for a straight arm */
const handAt = (side, a, len = 84) => { const [x, y] = SH[side], r = a * PI / 180, s = side === 'L' ? -1 : 1; return [x + s * (len - 4) * Math.sin(r), y + (len - 4) * Math.cos(r)]; };
/* a speech/thought bubble */
const bubble = (x, y, w, h, txt, size = 34, col = INK, tail = 'bl', op = 1) => op <= .01 ? '' : '<g opacity="' + f(op) + '"><rect x="' + f(x - w / 2) + '" y="' + f(y - h / 2) + '" width="' + w + '" height="' + h + '" rx="' + f(h / 2) + '" fill="#fff" class="o"/>' +
    (tail === 'bl' ? '<path d="M' + f(x - w / 4) + ' ' + f(y + h / 2 - 2) + ' l-16 22 l30 -20" fill="#fff" class="o"/><path d="M' + f(x - w / 4 + 2) + ' ' + f(y + h / 2 - 5) + ' h24" stroke="#fff" stroke-width="8"/>' : tail === 'br' ? '<path d="M' + f(x + w / 4) + ' ' + f(y + h / 2 - 2) + ' l16 22 l-30 -20" fill="#fff" class="o"/><path d="M' + f(x + w / 4 - 26) + ' ' + f(y + h / 2 - 5) + ' h24" stroke="#fff" stroke-width="8"/>' : '') +
    '<text x="' + x + '" y="' + f(y + size * .35) + '" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="' + size + '" fill="' + col + '">' + txt + '</text></g>';
const fade = (t, t0, t1, g) => t < t0 || t > t1 ? '' : '<g opacity="' + f(Math.min(P(t, t0, t0 + .12), 1 - P(t, t1 - .15, t1))) + '">' + g + '</g>';
/* aim an arm so its hand lands on (tx, ty): returns [angle, {len}] options to spread into armL/armR */
const reach = (side, tx, ty, o = {}) => {
    /* two-bone IK: straight (and slightly longer) if the point is far, otherwise bend at the elbow, elbow kept out and down */
    const [x, y] = SH[side], dx = tx - x, dy = ty - y, d = Math.hypot(dx, dy) + 4;
    const th = (side === 'R' ? Math.atan2(dx, dy) : Math.atan2(-dx, dy)) * 180 / PI;
    if (d >= 84) return [th, Object.assign({ len: Math.min(d, 112), bend: 0, front: true }, o)];
    const phi = Math.acos(Math.max(.05, d / 84)) * 180 / PI;
    return th > 90 ? [th - phi, Object.assign({ len: 84, bend: 2 * phi, front: true }, o)] : [th + phi, Object.assign({ len: 84, bend: -2 * phi, front: true }, o)];
};
const lerp = (a, b, k) => a + (b - a) * k;
/* a hand wrapped round a cup, mug or bottle seen from the front: palm behind it, three fingers and a thumb across its side.
   Spread into an arm's options: armR: reach('R', x, y, grip('R', coffee(1, t))) */
const grip = (side, art, o = {}) => {
    const m = side === 'R' ? 1 : -1, dx = o.dx ?? -24, dy = o.dy ?? -4;
    const sk = 'fill="' + SKIN + '" class="o" style="stroke-width:3"';
    const finger = (y, w) => '<rect x="' + (-8 - w) + '" y="' + (y - 5.5) + '" width="' + (w + 16) + '" height="11" rx="5.5" ' + sk + '/>';
    return Object.assign({
        hand: 'none',
        hold: '<g transform="scale(' + m + ' 1)"><ellipse cx="6" cy="0" rx="17" ry="20" ' + sk + '/></g><g transform="translate(' + (dx * m) + ' ' + dy + ')">' + art + '</g>',
        over: '<g transform="scale(' + m + ' 1)">' + finger(-9, 14) + finger(2, 16) + finger(13, 13) + '<rect x="-4" y="-27" width="12" height="20" rx="6" ' + sk + ' transform="rotate(-25 2 -10)"/></g>'
    }, o.extra || {});
};
