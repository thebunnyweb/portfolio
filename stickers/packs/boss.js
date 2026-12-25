/* BOSS HARSH: navy suit, red tie, white shirt. Props (coffee, phone, pen, cash, chair) are gripped in the hand. */
const B = (t, o) => harsh(Object.assign({ fit: 'suit', s: .86, y: 494, t }, o));
const coffee = (steamOn = 1, t = 0) => '<g><path d="M-26 -40 H26 L20 26 Q0 34 -20 26Z" fill="#fff" class="o"/><rect x="-28" y="-50" width="56" height="12" rx="5" fill="#2B2B33" class="o" style="stroke-width:3"/><path d="M-22 -10 H22 L18 10 H-18Z" fill="#B5763F"/><text x="0" y="6" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="13" fill="#fff">BOSS</text>' + (steamOn ? steam(t, 0, -60, 2, 1.2) : '') + '</g>';
const phoneArt = (lit = 1, txt = '') => '<g><rect x="-22" y="-46" width="44" height="86" rx="10" fill="#2B2B33" class="o"/><rect x="-17" y="-38" width="34" height="68" rx="5" fill="' + (lit ? '#7FB8E8' : '#3A3A48') + '"/>' + (txt ? '<text x="0" y="0" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="12" fill="#fff">' + txt + '</text>' : '') + '</g>';
const penArt = '<g transform="rotate(200)"><rect x="-6" y="-46" width="12" height="70" rx="5" fill="#2B2B33" class="o" style="stroke-width:3"/><path d="M-6 24 L0 40 L6 24Z" fill="#C9A227" class="o" style="stroke-width:2.5"/><rect x="-7" y="-46" width="14" height="10" rx="3" fill="#C9A227"/></g>';
const bill = (x, y, r = 0, s = 1) => '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(r) + ') scale(' + f(s) + ')"><rect x="-34" y="-17" width="68" height="34" rx="4" fill="#9ED89A" class="o" style="stroke-width:3"/><circle cx="0" cy="0" r="10" fill="#6FBF6A"/><text x="0" y="5" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="14" fill="#fff">$</text></g>';
const desk = (y = 420) => '<rect x="20" y="' + y + '" width="472" height="26" rx="6" fill="#6E452E" class="o"/><rect x="40" y="' + (y + 26) + '" width="432" height="70" fill="#5A3828" class="o"/><path d="M60 ' + (y + 10) + ' h120" stroke="#8A5A3C" stroke-width="5" stroke-linecap="round"/>';
const chair = (rot = 0) => '<g transform="translate(256 470) rotate(' + f(rot) + ')"><rect x="-120" y="-330" width="240" height="300" rx="60" fill="#2B2B33" class="o"/><path d="M-90 -300 Q0 -320 90 -300" stroke="#4A4A58" stroke-width="10" fill="none" stroke-linecap="round"/></g>';

const BOSS = [
    {
        /* spins round in a big leather chair to face us (back of chair first), fingers steepled, an eyebrow raises: we need to talk */
        key: 'chair', label: 'we need to talk', dur: 3.4, draw(t) {
            const spin = P(t, .2, 1.2, 'io');
            const facing = spin > .5;
            const sx = Math.abs(Math.cos(spin * PI));
            return frame('<g transform="translate(256 0) scale(' + f(Math.max(.15, sx)) + ' 1) translate(-256 0)">' + chair(0) + (facing ? B(t, {
                y: 500, eyes: t > 1.6 ? 'smug' : 'open', brows: t > 1.6 ? 'raise' : 'flat', mouth: 'flat', armL: reach('L', 244, 380, { hand: 'point' }), armR: reach('R', 268, 380, { hand: 'point' }), shadow: false
            }) : '') + '</g>' + desk(430) + (t > 1.8 ? typeText(t, 1.8, 'we need to talk.', 256, 84, '#2E3A5C', 42, { cps: 14 }) : ''));
        }
    },
    {
        /* sips coffee with the pinky up while a fire alarm glows behind him; he takes another sip: this is fine (it's handled) */
        key: 'handled', label: 'handled', dur: 3.4, draw(t) {
            const sip = (t > .4 && t < 1.1) || (t > 2.2 && t < 2.9);
            const fl = [[70, 470, 1.4, 0], [440, 470, 1.6, .3], [120, 470, 1.0, .5], [400, 470, 1.1, .7]].map(([x, y, sc, ph]) => flame(x, y, sc * (1 + wave(t, 3, .08, ph)), t, ph)).join('');
            return frame('<rect width="512" height="512" fill="#FF8A3C" opacity=".08"/>' + fl + B(t, {
                eyes: sip ? 'closed' : 'smug', mouth: sip ? 'o' : 'smirk', brows: 'up', glasses: 'shades',
                armR: reach('R', sip ? 300 : 340, sip ? 300 : 384, Object.assign(grip('R', coffee(0, t)), { holdRot: sip ? -16 : 0 })), armL: [14, { hand: 'fist' }]
            }) + stamp(t, 1.3, 'handled.', 256, 84, '#2E3A5C', 64, -4), 0, t);
        }
    },
    {
        /* signs a document with a huge flourish; the pen squeaks, the paper gets a giant APPROVED stamp; he blows on it */
        key: 'approved', label: 'approved', dur: 3.2, draw(t) {
            const sign = t < 1.3, stampIt = t >= 1.4 && t < 1.7, after = t >= 1.7;
            const sx = sign ? lerp(200, 330, P(t, .1, 1.2)) : 330, sy = 404 + (sign ? wave(t, 6, 8) : 0);
            const sig = '<path d="M180 470 ' + Array.from({ length: Math.floor(P(t, .1, 1.2) * 8) }, (_, i) => 'q8 -' + (14 + (i % 3) * 6) + ' 16 0').join(' ') + '" stroke="#2E3A5C" stroke-width="4" fill="none" stroke-linecap="round"/>';
            const sp = P(t, 1.4, 1.55, 'in');
            const stamperArt = '<g transform="translate(0 30)"><rect x="-14" y="-46" width="28" height="40" rx="10" fill="#6E452E" class="o"/><rect x="-34" y="-8" width="68" height="20" rx="4" fill="#D8433F" class="o"/></g>';
            const stamping = t >= 1.2 && t < 1.9, sy2 = stampIt ? lerp(360, 432, sp) : t < 1.4 ? lerp(420, 360, P(t, 1.2, 1.4, 'out')) : 400;
            return frame(desk(440) + '<rect x="150" y="432" width="210" height="60" rx="4" fill="#fff" class="o" transform="rotate(-3 256 460)"/>' + sig + (after ? '<g transform="rotate(-12 300 462)"><rect x="220" y="440" width="160" height="40" rx="6" fill="none" stroke="#D8433F" stroke-width="5"/><text x="300" y="472" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="28" fill="#D8433F">APPROVED</text></g>' : '') + B(t, {
                y: 470, eyes: sign ? 'smug' : after ? 'closed' : 'open', ly: 14, brows: 'up', mouth: after ? 'o' : 'smirk',
                armR: sign ? reach('R', sx, sy, { hand: 'fist', hold: penArt }) : stamping ? reach('R', 330, sy2, { hand: 'fist', hold: stamperArt }) : [14, { hand: 'fist' }], armL: reach('L', 200, 420, { hand: 'flat' }), shadow: false
            }) + (stampIt && sp >= 1 ? lines(300, 460, 40, 80, 8, 0, 1) : '') + (sign ? sfx(t, .2, 1.2, 'squeak', 420, 300, '#9AA3AE', 28, 8) : '') + (after ? stamp(t, 1.8, 'APPROVED', 256, 84, '#D8433F', 60, -4) : ''), stampIt && sp >= 1 ? 4 : 0, t);
        }
    },
    {
        /* talking on the phone while pacing; snaps fingers at the camera; "make it happen", hangs up with a flick */
        key: 'happen', label: 'make it happen', dur: 3.4, draw(t) {
            const pace = t < 1.6, snap = t >= 1.7 && t < 2.0, after = t >= 2.0;
            const px = pace ? 256 + Math.sin(t * PI * 1.25) * 80 : 256;
            return frame(B(t, {
                x: px, eyes: pace ? 'open' : 'smug', lx: pace ? (Math.cos(t * PI * 1.25) > 0 ? 8 : -8) : 0, mouth: pace ? (Math.floor(t * 7) % 2 ? 'o' : 'flat') : 'smirk', brows: snap ? 'raise' : 'focus',
                armL: after ? [K(t, [[2.0, 120], [2.3, 10, 'out']]), { hand: 'fist', hold: phoneArt(0) }] : reach('L', 150, 236, { hand: 'fist', hold: phoneArt(1) }),
                armR: snap ? reach('R', 380, 300, { hand: snap && t > 1.85 ? 'point' : 'pinch' }) : [14, { hand: 'fist' }],
                legL: pace ? [wave(t, 2.5, 16), 0] : [0, 0], legR: pace ? [-wave(t, 2.5, 16), 0] : [0, 0]
            }) + (pace ? sfx(t, .1, 1.5, 'yes. yes. no.', 256, 84, '#9AA3AE', 34, -4) : '') + (snap ? lines(400, 270, 20, 44, 6, 0, 1) + sfx(t, 1.7, 2.1, 'SNAP', 420, 200, INK, 40, 8) : '') + (after ? stamp(t, 2.1, 'make it happen', 256, 84, '#2E3A5C', 48, -4) : ''));
        }
    },
    {
        /* a briefcase pops open, money bills flutter out; he lifts the shades: payday */
        key: 'payday', label: 'payday', dur: 3.4, draw(t) {
            const open = P(t, .5, .8, 'back');
            const bills = t >= .8 ? Array.from({ length: 10 }, (_, i) => { const p = P(t, .8 + i * .08, 2.6 + i * .08); if (p <= 0) return ''; return bill(256 + (rnd(i) - .5) * 400 * p + wave(t, 1.2, 20, i), 380 - Math.sin(p * PI) * 300 + p * 80, wave(t, 2, 40, i), .9); }).join('') : '';
            const brief = '<g transform="translate(256 440)"><rect x="-90" y="-10" width="180" height="70" rx="10" fill="#6E452E" class="o"/><g transform="translate(0 ' + f(-10 - open * 26) + ') scale(1 ' + f(1 - open * .8) + ')"><rect x="-90" y="-50" width="180" height="50" rx="10" fill="#8A5A3C" class="o"/><rect x="-24" y="-64" width="48" height="18" rx="6" fill="none" stroke="' + INK + '" stroke-width="6"/></g>' + (open > .1 ? '<rect x="-80" y="-6" width="160" height="20" fill="#9ED89A" class="o" style="stroke-width:3"/>' : '') + '<rect x="-10" y="4" width="20" height="12" rx="3" fill="#C9A227" class="o" style="stroke-width:2.5"/></g>';
            const shades = P(t, 1.6, 2.0, 'out');
            return frame(B(t, {
                eyes: shades > .5 ? 'star' : 'smug', mouth: open > .5 ? 'grin' : 'smirk', brows: 'up', glasses: { type: 'shades', dy: -shades * 70 },
                armR: shades > 0 && shades < 1 ? reach('R', 330, 220, { hand: 'pinch' }) : [20, { hand: 'fist' }], armL: [20, { hand: 'fist' }], held: brief
            }) + bills + (shades >= 1 ? stamp(t, 2.0, 'PAYDAY', 256, 84, '#2E8A57', 70, -5) : ''));
        }
    },
    {
        /* points at you through the screen, the finger zooms toward the camera huge: YOU'RE PROMOTED. sparkles; a thumbs up */
        key: 'promoted', label: "you're promoted", dur: 3.2, draw(t) {
            const point = P(t, .3, .6, 'back'), zoom = P(t, .8, 1.2, 'out') * (1 - P(t, 1.9, 2.2, 'in'));
            const sc = 1 + zoom * .55;
            return frame('<g transform="translate(256 300) scale(' + f(sc) + ') translate(-256 -300)">' + B(t, {
                eyes: zoom > .5 ? 'big' : 'smug', mouth: zoom > .5 ? 'grin' : 'smirk', brows: 'up',
                armR: t >= 2.2 ? [K(t, [[2.2, 30], [2.4, 150, 'back']]), { hand: 'thumb', front: true }] : [lerp(14, 100, point), { hand: 'point', front: true, len: lerp(84, 100, point) }], armL: [14, { hand: 'fist' }]
            }) + '</g>' + (zoom > .3 ? lines(256, 300, 200, 260, 14, t * 2, zoom) : '') + stamp(t, 1.0, "YOU'RE PROMOTED", 256, 470, '#C9A227', 44, -4) + (t > 2.2 ? sparks(256, 280, P(t, 2.3, 3), 8, 150, 200, '#FFD23F') : ''), zoom > .9 ? 1.5 : 0, t);
        }
    }
];
REG.boss = { title: 'Boss pack', star: 'Boss Harsh', list: BOSS };
