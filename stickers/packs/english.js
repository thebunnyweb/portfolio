/* EVERYDAY ENGLISH SLANG: olive street tee with a little lightning patch. Props are gripped, gestures are emoji-style hands. */
FITS.street = {
    shirt: '#5E9E6B', sh: '#4B8457', neck: '#DDEFE0', over: () => '<circle cx="280" cy="384" r="15" fill="#FFE27A" class="o" style="stroke-width:3"/><path d="M283 373 l-8 12 h7 l-4 11 l10 -14 h-7 l4 -9Z" fill="#E8893C"/>'
};
const En = (t, o) => harsh(Object.assign({ fit: 'street', s: .86, y: 494, t }, o));
/* a point in Harsh's own coordinates -> the sticker's, for props drawn outside the rig */
const enW = (x, y, hx = 256, s = .86, hy = 494) => [hx + (x - 256) * s, hy + (y - 482) * s];
const enWord = (txt, x, y, size, col, o = {}) => '<text class="word" x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + f(size) + '" fill="' + col + '"' + (o.rot ? ' transform="rotate(' + o.rot + ' ' + x + ' ' + y + ')"' : '') + (o.op !== undefined ? ' opacity="' + f(o.op) + '"' : '') + '>' + txt + '</text>';
const enLens = '<g><rect x="-7" y="-18" width="14" height="34" rx="6" fill="#6E452E" class="o" style="stroke-width:3"/><circle cx="0" cy="-52" r="34" fill="#DFF3FB" fill-opacity=".55" stroke="' + INK + '" stroke-width="10"/><circle cx="0" cy="-52" r="34" fill="none" stroke="#C9CDD4" stroke-width="5"/><path d="M-16 -66 q8 -10 20 -10" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/></g>';
const enPhone = '<g><rect x="-20" y="-42" width="40" height="78" rx="9" fill="#2B2B33" class="o"/><rect x="-15" y="-34" width="30" height="60" rx="4" fill="#7FB8E8"/></g>';
const enPillow = (x, y) => '<g transform="translate(' + x + ' ' + y + ')"><path d="M-78 -40 Q0 -56 78 -40 Q90 0 78 40 Q0 56 -78 40 Q-90 0 -78 -40Z" fill="#E8ECF8" class="o"/><path d="M-60 -24 q20 -6 40 -4" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M-30 14 q30 10 60 0" stroke="#C9D0E6" stroke-width="4" fill="none" stroke-linecap="round"/></g>';
const enSkull = (x, y, k = 1, r = 0) => k <= .02 ? '' : '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(r) + ') scale(' + f(k) + ')"><path d="M-26 6 C-30 -30 30 -30 26 6 C26 16 18 18 16 22 H-16 C-18 18 -26 16 -26 6Z" fill="#fff" class="o"/><rect x="-14" y="18" width="28" height="12" rx="4" fill="#fff" class="o" style="stroke-width:3.5"/><path d="M-5 20 v10 M5 20 v10" stroke="' + INK + '" stroke-width="2.5"/><ellipse cx="-11" cy="0" rx="7" ry="8" fill="' + INK + '"/><ellipse cx="11" cy="0" rx="7" ry="8" fill="' + INK + '"/><path d="M0 9 l-3 6 h6Z" fill="' + INK + '"/></g>';
const enPost = x => '<rect x="' + (x - 7) + '" y="392" width="14" height="86" rx="6" fill="#C9A227" class="o" style="stroke-width:3.5"/><circle cx="' + x + '" cy="390" r="11" fill="#E8C24A" class="o" style="stroke-width:3.5"/><ellipse cx="' + x + '" cy="480" rx="28" ry="8" fill="#C9A227" class="o" style="stroke-width:3.5"/>';

const ENGLISH = [
    {
        /* a slow, approving nod; two thumbs rise with a ting each: nice. */
        key: 'nice', label: 'nice.', dur: 2.8, draw(t) {
            const k = P(t, .45, .85, 'back'), nod = t > .9 && t < 2.1 ? Math.max(0, wave(t - .9, 1.6, 12)) : 0;
            return frame(En(t, {
                eyes: t > .4 ? 'smug' : 'open', mouth: t > .4 ? 'smirk' : 'smile', brows: t > .4 ? 'raise' : 'normal', headDy: nod, headRot: nod * .3,
                armL: reach('L', lerp(198, 150, k), lerp(430, 318, k), { hand: k > .3 ? 'thumb' : 'mitt' }), armR: reach('R', lerp(314, 362, k), lerp(430, 318, k), { hand: k > .3 ? 'thumb' : 'mitt' })
            }) + twinkle(120, 270, 18, Math.sin(P(t, .8, 1.3) * PI)) + twinkle(392, 270, 18, Math.sin(P(t, .95, 1.45) * PI)) + stamp(t, 1.0, 'nice.', 256, 96, '#7DD181', 84, -5));
        }
    },
    {
        /* reads something, jolts back off the ground, hair standing up; the T's keep piling on: WHATTTT!? */
        key: 'what', label: 'whatttt!', dur: 3.0, draw(t) {
            const hit = t >= .55, jump = K(t, [[.55, 0], [.75, 46, 'out'], [1.0, 0, 'in'], [1.08, 0]]);
            const ts = hit ? Math.min(5, 1 + Math.floor((t - .6) * 6)) : 0, word = 'WHA' + 'T'.repeat(ts) + (t > 1.5 ? '!?' : '');
            const size = Math.min(88, 400 / (word.length * .66));
            return frame(En(t, {
                air: jump, sq: hit && t < .62 ? .86 : 1, eyes: hit ? 'shock' : 'open', mouth: hit ? 'scream' : 'flat', brows: hit ? 'up' : 'normal', hairUp: hit && t < 2.4, sweat: hit, ly: hit ? 0 : 10,
                armL: hit ? [140, { open: true }] : reach('L', 236, 384, { hand: 'fist', hold: '<g transform="translate(18 -30)">' + enPhone + '</g>' }), armR: hit ? [140, { open: true }] : [8, {}]
            }) + (hit && t < 1.0 ? lines(256, 250, 170, 220, 12, .1, 1 - P(t, .55, 1.0)) : '') + (hit ? enWord(word, 256, 104, size * K(t, [[.55, 1.4], [.7, 1, 'out']]), '#FFD23F', { rot: -4 }) : ''), hit && t < 1.2 ? 5 : 0, t);
        }
    },
    {
        /* phone to his ear, palm up to stop you; looks up, thinking; the dots keep loading: hold on... */
        key: 'holdon', label: 'hold on', dur: 3.2, draw(t) {
            const up = P(t, .2, .55, 'back'), dots = t > 1.1 ? '.'.repeat(1 + Math.floor(t * 3) % 3) : '';
            return frame(En(t, {
                eyes: 'open', lx: -8, ly: -8, brows: 'up', mouth: Math.floor(t * 5) % 3 === 0 && t < 2 ? 'o' : 'flat', headRot: -6,
                armL: reach('L', 150, 268, Object.assign({ hand: 'fist', hold: '<g transform="translate(8 -20) rotate(14)">' + enPhone + '</g>' })),
                armR: reach('R', lerp(320, 388, up), lerp(430, 300, up), { hand: 'flat' })
            }) + typeText(t, .5, 'hold on', 226, 96, '#7FB8E8', 66, { cps: 12 }) + enWord(dots, 372, 96, 66, '#7FB8E8'));
        }
    },
    {
        /* bouncer by a velvet rope, arms folded; the ticket board clicks to 247; then the hand points down the line: get in line. */
        key: 'line', label: 'get in line', dur: 3.4, draw(t) {
            const point = t >= 1.5, num = 244 + Math.min(3, Math.floor(t / .4));
            const rope = '<path d="M30 396 Q120 436 210 400" stroke="' + INK + '" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M30 396 Q120 436 210 400" stroke="#C93F3A" stroke-width="8" fill="none" stroke-linecap="round"/>' + enPost(30) + enPost(210);
            const board = '<g transform="translate(110 250)"><rect x="-66" y="-40" width="132" height="80" rx="12" fill="#2D2A40" class="o"/><text x="0" y="-12" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="16" fill="#9AA3AE">NOW SERVING</text><text x="0" y="28" text-anchor="middle" font-family="DM Mono" font-weight="700" font-size="34" fill="#FFD23F">#' + num + '</text></g>';
            return frame(rope + board + En(t, {
                x: 300, eyes: 'smug', brows: 'flat', mouth: 'flat', glasses: 'shades',
                armL: point ? [10, {}] : FOLD, armR: point ? reach('R', 404, 352, { hand: 'point' }) : FOLD, mid: point ? '' : crossArms('street')
            }) + (point ? stamp(t, 1.55, 'get in line.', 256, 96, '#F2647A', 58, -3) + '<path d="M' + f(440 + wave(t, 3, 6)) + ' 470 l24 0 m-10 -10 l10 10 l-10 10" class="ln" style="stroke-width:5"/>' : ''));
        }
    },
    {
        /* stares at you; the hand comes up and drags slowly down his face: bruh. */
        key: 'bruh', label: 'bruh.', dur: 3.2, draw(t) {
            const rise = P(t, .7, 1.1, 'out'), drag = P(t, 1.2, 2.6, 'io'), on = t >= .7;
            return frame(En(t, {
                eyes: drag > .05 ? 'closed' : 'open', mouth: drag > .05 ? 'frown' : 'flat', brows: 'flat', headRot: -drag * 6,
                armR: on ? reach('R', lerp(320, 284, rise), lerp(420, 222 + drag * 70, rise), { hand: 'flat' }) : [8, {}], armL: [8, {}]
            }) + typeText(t, 1.3, 'bruh.', 256, 100, '#C9CDD4', 80, { cps: 4 }));
        }
    },
    {
        /* swears on his heart; nods so hard the cap pops off and spins away: no cap. */
        key: 'nocap', label: 'no cap', dur: 3.4, draw(t) {
            const pop = t >= 1.2, fly = P(t, 1.2, 2.2, 'lin');
            const nod = t > .7 && t < 1.25 ? Math.max(0, wave(t - .7, 3.6, 16)) : 0;
            const [cx, cy] = enW(256, 0), capFly = pop && fly < 1 ? '<g transform="translate(' + f(fly * 230) + ' ' + f(-Math.sin(fly * PI) * 120 + fly * fly * 220) + ') rotate(' + f(fly * 380) + ' ' + f(cx) + ' ' + f(enW(256, 130)[1]) + ')"><g transform="translate(' + f(cx) + ' ' + f(cy) + ') scale(.86) translate(-256 0)">' + hatArt({ type: 'cap', col: '#5E9E6B', txt: 'NO' }) + '</g></g>' : '';
            return frame(En(t, {
                hat: pop ? null : { type: 'cap', col: '#5E9E6B', txt: 'NO' }, eyes: pop ? 'shock' : 'closed', mouth: pop ? 'o' : 'flat', brows: pop ? 'up' : 'flat', headDy: nod, hairUp: pop && t < 1.6,
                armR: reach('R', 286, 396, { hand: 'flat' }), armL: [8, {}]
            }) + capFly + (t > 2.0 ? stamp(t, 2.0, 'no cap.', 256, 96, '#5E9E6B', 76, -4) : ''));
        }
    },
    {
        /* shades drop out of the sky onto his face, a hair flick, sparkles everywhere: slay. */
        key: 'slay', label: 'slay.', dur: 3.2, draw(t) {
            const d = K(t, [[0, -260], [.5, 0, 'in'], [.6, -14, 'out'], [.7, 0, 'in']]), flick = Math.sin(P(t, 1.0, 1.6) * PI);
            return frame(En(t, {
                glasses: { type: 'shades', dy: d }, eyes: 'smug', mouth: t > .7 ? 'smirk' : 'o', brows: 'raise', headRot: flick * -12,
                armR: reach('R', lerp(330, 362, flick), lerp(420, 290, flick), { hand: flick > .2 ? 'open' : 'mitt' }), armL: [8, {}]
            }) + [[96, 180, 0], [420, 150, .3], [440, 330, .6], [80, 360, .9]].map(([x, y, ph]) => twinkle(x, y, 20, t > .6 ? .4 + .6 * Math.abs(Math.sin((t + ph) * 3)) : 0)).join('') +
                (t > 1.1 ? stamp(t, 1.1, 'slay.', 256, 96, '#9B7BE0', 92, -6) : ''));
        }
    },
    {
        /* pinches an invisible zip across his lips, zzzip, and gives a thumbs up: say less. */
        key: 'sayless', label: 'say less', dur: 3.2, draw(t) {
            const z = P(t, .6, 1.3, 'io'), zx = lerp(232, 282, z), zipped = t >= .6;
            const zip = zipped ? '<path d="M230 300 H' + f(zx) + '" stroke="#9AA3AE" stroke-width="7" stroke-linecap="round"/>' + Array.from({ length: Math.floor((zx - 230) / 7) }, (_, i) => '<path d="M' + (233 + i * 7) + ' 295 v10" stroke="' + INK + '" stroke-width="2"/>').join('') +
                '<rect x="' + f(zx - 5) + '" y="296" width="10" height="20" rx="3" fill="#C9CDD4" class="o" style="stroke-width:2.5"/>' : '';
            return frame(En(t, {
                eyes: z >= 1 ? 'happy' : 'open', brows: 'up', mouth: zipped ? 'none' : 'flat', mid: zip,
                armR: zipped && z < 1 ? reach('R', zx + 6, 316, { hand: 'pinch' }) : [8, {}], armL: t > 1.5 ? reach('L', 156, 330, { hand: 'thumb' }) : [8, {}]
            }) + sfx(t, .6, 1.3, 'zzzip', 430, 330, '#9AA3AE', 30, 8) + (t > 1.5 ? stamp(t, 1.5, 'say less.', 256, 96, '#7FB8E8', 70, -3) : ''));
        }
    },
    {
        /* laughs so hard he tips over flat; X eyes; a tiny skull pops up: i'm dead. */
        key: 'dead', label: "i'm dead", dur: 3.6, draw(t) {
            const fall = P(t, 1.2, 1.7, 'in'), down = t >= 1.7, shake = t < 1.2 ? wave(t, 8, 4) : 0;
            const bounce = down ? K(t, [[1.7, 0], [1.8, 14, 'out'], [1.9, 0, 'in']]) : 0;
            return frame(En(t, {
                x: lerp(256, 410, fall), y: lerp(494, 400, fall) - bounce, s: lerp(.86, .68, fall), shadow: fall > .3 ? false : undefined, rot: -fall * 84 + shake, eyes: 'xd', mouth: 'laugh', brows: 'up',
                armL: t < 1.2 ? reach('L', 220, 404, { hand: 'fist' }) : [40, { open: true }], armR: t < 1.2 ? [24 + wave(t, 4, 10), { hand: 'fist', bend: 40 }] : [40, { open: true }]
            }) + (t < 1.2 ? sfx(t, .1, 1.2, 'HAHAHA', 410, 140, '#FFD23F', 34, 10) : '') + (down ? enSkull(300, 230 - P(t, 1.9, 2.5, 'out') * 30, K(t, [[1.9, 0], [2.2, 1.4, 'back']]), wave(t, 1, 10)) + typeText(t, 2.2, "i'm dead.", 256, 96, '#F4F1EC', 70, { cps: 10 }) : ''));
        }
    },
    {
        /* sprints on the spot, leaning in, dust kicking up behind him, phone in hand: omw! */
        key: 'omw', label: 'omw!', dur: 2.5, draw(t) {
            const c = t / 2.5 * 5 * 2 * PI, s = Math.sin(c);
            const dust = [0, 1, 2].map(i => { const p = (t * 2 + i / 3) % 1; return puff(lerp(150, 30, p), 470 - p * 30, 10 + p * 18, 1 - p, '#EFE7DE'); }).join('');
            const speed = [0, 1, 2, 3].map(i => '<path d="M' + f(40 + rnd(i) * 30 - ((t * 400 + i * 90) % 120)) + ' ' + (220 + i * 50) + ' h' + (50 + rnd(i + 2) * 40) + '" stroke="#C9CDD4" stroke-width="7" stroke-linecap="round"/>').join('');
            return frame(speed + dust + En(t, {
                x: 280, rot: 8, air: Math.abs(s) * 16, brows: 'focus', mouth: 'grin', sweat: true, sweatDy: -Math.abs(s) * 10,
                legL: [s * 34, Math.max(0, s) * 18], legR: [-s * 34, Math.max(0, -s) * 18],
                armL: [24 - s * 30, { hand: 'fist', bend: -50 }], armR: [24 + s * 30, { hand: 'fist', bend: -50, hold: '<g transform="translate(0 -26) scale(.8)">' + enPhone + '</g>' }]
            }) + stamp(t, .1, 'omw!', 256, 100, '#FF8A3C', 96, -8));
        }
    },
    {
        /* leans in close with a magnifying glass, sweeping it across you, one eye huge behind the lens: sus. */
        key: 'sus', label: 'sus.', dur: 3.4, draw(t) {
            const lean = P(t, .2, .7, 'out'), sweep = t > .7 && t < 2.3 ? wave(t - .7, .62, 1) : 0;
            return frame(En(t, {
                s: lerp(.86, .98, lean), y: lerp(494, 560, lean), eyes: ['smug', 'big'], brows: 'focus', mouth: 'side', lx: sweep * 8, headRot: sweep * 6,
                armR: reach('R', 304 + sweep * 30, 290, { hand: 'fist', hold: '<g transform="translate(0 0)">' + enLens + '</g>' }), armL: [8, {}]
            }) + (t > 2.1 ? stamp(t, 2.1, 'sus.', 256, 96, '#F2647A', 92, -6) : sfx(t, .8, 2.1, 'hmmm', 400, 110, '#9AA3AE', 34, 6)));
        }
    },
    {
        /* crouches, then launches with both fists up as confetti bursts; the O's keep coming: LET'S GOOO */
        key: 'letsgo', label: "let's gooo", dur: 3.0, draw(t) {
            const air = K(t, [[.3, 0], [.6, 110, 'out'], [.95, 0, 'in'], [1.6, 0], [1.85, 70, 'out'], [2.15, 0, 'in']]);
            const crouch = (t > .15 && t < .3) || (t > 1.45 && t < 1.6), up = t >= .3;
            const os = up ? Math.min(4, 1 + Math.floor((t - .3) * 4)) : 0, word = "LET'S G" + 'O'.repeat(os);
            return frame(confetti(t, .45, 256, 220, 18) + En(t, {
                s: .74, y: 500, air: air * .62, sq: crouch ? .84 : air > 10 ? 1.06 : 1, eyes: up ? 'happy' : 'focus', mouth: up ? 'laugh' : 'grin', brows: 'up', hairUp: air > 40,
                armL: up ? [150, { hand: 'fist' }] : [20, { hand: 'fist', bend: -40 }], armR: up ? [150, { hand: 'fist' }] : [20, { hand: 'fist', bend: -40 }], legL: [air > 10 ? 14 : 0, air > 10 ? 10 : 0], legR: [air > 10 ? -14 : 0, air > 10 ? 10 : 0]
            }) + (up ? enWord(word, 256, 96, Math.min(84, 470 / (word.length * .6)), '#FFD23F', { rot: -5 }) : ''));
        }
    },
    {
        /* hands to his heart, a little bow, and a heart pops out: thank u! */
        key: 'thanks', label: 'thank u!', dur: 3.0, draw(t) {
            const bow = Math.sin(P(t, .5, 1.5, 'io') * PI);
            return frame(En(t, {
                eyes: 'happy', mouth: 'smile', brows: 'worried', headDy: bow * 26, headRot: bow * 4, sq: 1 - bow * .05, blush: 1,
                armL: [8, {}], armR: reach('R', 282, 394, { hand: 'flat' })
            }) + [0, 1, 2].map(i => { const p = P(t, 1.2 + i * .35, 2.4 + i * .35); return p > 0 && p < 1 ? heart(256 + (i - 1) * 110 + wave(p, 1, 10), 300 - p * 160, 14 * E.back(Math.min(1, p * 3)), 1 - p * p) : ''; }).join('') + typeText(t, 1.2, 'thank u!', 256, 96, '#F2647A', 72, { cps: 10, wave: true }));
        }
    },
    {
        /* night falls; a huge yawn and stretch, then he hugs his pillow and nods off: gn. */
        key: 'gn', label: 'gn.', dur: 3.8, draw(t) {
            const yawn = t > .3 && t < 1.4, hug = t >= 1.5, nod = hug ? wave(t, .5, 6) : 0;
            const zz = hug ? [0, 1, 2].map(i => { const p = ((t - 1.5) * .7 + i / 3) % 1; return enWord('z', 360 + p * 70, 220 - p * 110, 26 + p * 22, '#9B7BE0', { op: Math.sin(p * PI) }); }).join('') : '';
            return frame('<rect width="512" height="512" fill="#2D2A40" opacity="' + f(P(t, 0, .8) * .12) + '"/>' + moonArt(t) + En(t, {
                eyes: yawn ? 'closed' : hug ? 'sleepy' : 'open', mouth: yawn ? 'scream' : hug ? 'smile' : 'flat', brows: yawn ? 'worried' : 'normal', headRot: hug ? 8 + nod : 0, sq: yawn ? 1.05 : 1,
                armL: yawn ? [165, { open: true }] : hug ? reach('L', 196, 396, { hand: 'mitt' }) : [8, {}], armR: yawn ? [165, { open: true }] : hug ? reach('R', 316, 396, { hand: 'mitt' }) : [8, {}],
                mid: hug ? enPillow(256, 404) : ''
            }) + zz + (hug ? typeText(t, 1.8, 'gn.', 300, 100, '#9B7BE0', 80, { cps: 6 }) : ''));
        }
    }
];
REG.english = { title: 'Everyday slang', star: 'Fluent-in-memes Harsh', list: ENGLISH };
