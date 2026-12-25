/* DESI SLANG (Hinglish): marigold kurta, white pyjama, brown mojaris. Props are gripped; gestures are emoji-style hands. */
FITS.kurta = {
    shirt: '#E9A23B', sh: '#CF8A2A', neck: '#F6D48A', pants: '#F4EFE6', shoe: '#8A5440', long: true, cuff: '#F6D48A',
    over: () => '<path d="M256 330 V392" stroke="#B8741F" stroke-width="4"/>' + [346, 362, 378].map(y => '<circle cx="256" cy="' + y + '" r="4" fill="#F6D48A" class="o" style="stroke-width:2"/>').join('') +
        '<path d="M206 424 q50 10 100 0" stroke="#F6D48A" stroke-width="6" fill="none"/><path d="M210 430 q46 8 92 0" stroke="#B8741F" stroke-width="2" fill="none" stroke-dasharray="4 6"/>'
};
const Hi = (t, o) => harsh(Object.assign({ fit: 'kurta', s: .86, y: 494, t }, o));
const hiWord = (txt, x, y, size, col, o = {}) => '<text class="word" x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + f(size) + '" fill="' + col + '"' + (o.rot ? ' transform="rotate(' + o.rot + ' ' + x + ' ' + y + ')"' : '') + (o.op !== undefined ? ' opacity="' + f(o.op) + '"' : '') + '>' + txt + '</text>';
/* cutting chai in a ridged glass, origin at its middle */
const chaiGlass = (lvl = 1) => '<g><path d="M-20 -30 H20 L15 28 H-15Z" fill="#F4FAFC" fill-opacity=".7" class="o" style="stroke-width:3.5"/><path d="M' + f(-20 + 5 * (1 - lvl)) + ' ' + f(-30 + 58 * (1 - lvl) + 6) + ' H' + f(20 - 5 * (1 - lvl)) + ' L15 26 H-15Z" fill="#C77D3A"/>' +
    '<path d="M-12 -22 L-9 22 M0 -22 V22 M12 -22 L9 22" stroke="#fff" stroke-width="2.5" opacity=".7"/><ellipse cx="0" cy="' + f(-24 + 58 * (1 - lvl)) + '" rx="' + f(18 - 4 * (1 - lvl)) + '" ry="3" fill="#E2A86A"/></g>';
const chappalArt = '<g><ellipse cx="0" cy="0" rx="22" ry="48" fill="#3E7FC1" class="o"/><ellipse cx="0" cy="2" rx="15" ry="40" fill="#5E9BDA"/><path d="M-16 -2 Q0 -34 16 -2" stroke="' + INK + '" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-16 -2 Q0 -34 16 -2" stroke="#F2F2F2" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="0" cy="-26" r="5" fill="#F2F2F2" class="o" style="stroke-width:2.5"/></g>';
const tapeArt = '<g><rect x="-34" y="-10" width="68" height="20" rx="3" fill="#D9C8A0" class="o" style="stroke-width:3"/><path d="M-26 -4 h52" stroke="#fff" stroke-width="3" opacity=".6"/></g>';
const bulb = (x, y, k) => k <= .02 ? '' : '<g transform="translate(' + x + ' ' + y + ') scale(' + f(k) + ')">' + lines(0, -6, 40, 56, 8, .2) + '<path d="M-22 -10 C-22 -44 22 -44 22 -10 C22 4 12 10 12 20 H-12 C-12 10 -22 4 -22 -10Z" fill="#FFE27A" class="o"/><rect x="-12" y="20" width="24" height="14" rx="4" fill="#9AA3AE" class="o" style="stroke-width:3"/></g>';
const wallClock = (x, y, spin) => '<g transform="translate(' + x + ' ' + y + ')"><circle r="44" fill="#fff" class="o"/>' + [0, 1, 2, 3].map(i => '<path d="M0 -36 v8" stroke="' + INK + '" stroke-width="4" stroke-linecap="round" transform="rotate(' + i * 90 + ')"/>').join('') +
    '<path d="M0 0 V-30" stroke="' + INK + '" stroke-width="5" stroke-linecap="round" transform="rotate(' + f(spin) + ')"/><path d="M0 0 V-20" stroke="#F2647A" stroke-width="6" stroke-linecap="round" transform="rotate(' + f(spin / 12) + ')"/><circle r="5" fill="' + INK + '"/></g>';
const exitSign = (x, y, glow) => '<g transform="translate(' + x + ' ' + y + ')"><rect x="-60" y="-26" width="120" height="52" rx="8" fill="#2F8F4E" class="o"/><text x="-8" y="11" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="28" fill="#fff" opacity="' + f(.7 + glow * .3) + '">EXIT</text><path d="M34 0 h14 m-6 -7 l6 7 l-6 7" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/></g>';

const HINDI = [
    {
        /* eyes turn to stars, two delighted claps, sparkles: arre waah! */
        key: 'waah', label: 'arre waah!', dur: 3.2, draw(t) {
            const claps = [.9, 1.4];
            const c = claps.find(ct => t >= ct - .2 && t < ct + .15);
            const k = c !== undefined ? (t < c ? P(t, c - .2, c, 'in') : 1 - P(t, c, c + .15)) : 0;
            const wow = t >= .5;
            return frame(Hi(t, {
                eyes: wow ? 'star' : 'open', mouth: wow ? 'grin' : 'o', brows: 'up', blush: 1,
                armL: reach('L', lerp(176, 238, k), lerp(392, 366, k), { hand: 'flat' }), armR: reach('R', lerp(336, 274, k), lerp(392, 366, k), { hand: 'flat' })
            }) + claps.map(ct => t >= ct && t < ct + .3 ? lines(256, 372, 34, 54, 6, 0, 1 - P(t, ct, ct + .3)) : '').join('') +
                [[100, 220], [412, 200], [430, 360]].map(([x, y], i) => twinkle(x, y, 18, wow ? Math.abs(Math.sin((t + i * .4) * 3)) : 0)).join('') +
                typeText(t, .1, 'arre', 256, 70, '#fff', 44, { cps: 10 }) + stamp(t, .6, 'waah!', 256, 140, '#FFD23F', 80, -5));
        }
    },
    {
        /* both palms up like a wall, head shaking, eyes shut: bas kar bhai. */
        key: 'baskar', label: 'bas kar bhai', dur: 3.2, draw(t) {
            const up = P(t, .2, .5, 'back'), sh = t > .5 ? wave(t, 2.5, 1) : 0;
            return frame(Hi(t, {
                eyes: 'closed', brows: 'worried', mouth: 'frown', headRot: sh * 10, x: 256 + sh * 4,
                armL: reach('L', lerp(198, 168, up) + sh * 8, lerp(430, 318, up), { hand: 'flat' }), armR: reach('R', lerp(314, 344, up) + sh * 8, lerp(430, 318, up), { hand: 'flat' })
            }) + stamp(t, .5, 'bas kar', 256, 78, '#F2647A', 70, -3) + typeText(t, 1.2, 'bhai.', 256, 146, '#fff', 50, { cps: 8 }));
        }
    },
    {
        /* arms folded, unimpressed; then the hand shoos you towards the glowing EXIT: chal nikal. */
        key: 'nikal', label: 'chal nikal', dur: 3.4, draw(t) {
            const shoo = t >= 1.2, k = shoo ? Math.abs(Math.sin((t - 1.2) * 2.4 * PI)) : 0;
            return frame(exitSign(420, 230, Math.abs(Math.sin(t * 4))) + Hi(t, {
                x: 220, eyes: 'smug', brows: 'flat', mouth: shoo ? 'side' : 'flat', headRot: shoo ? 6 : 0, lx: shoo ? 8 : 0,
                armL: shoo ? [8, {}] : FOLD, armR: shoo ? reach('R', lerp(330, 400, k), lerp(400, 340, k), { hand: 'flat' }) : FOLD, mid: shoo ? '' : crossArms('kurta')
            }) + (shoo ? stamp(t, 1.25, 'chal nikal.', 256, 96, '#7DD181', 64, -4) + sfx(t, 1.5, 3.2, 'shoo', 400, 330, '#C9CDD4', 30, 8) : ''));
        }
    },
    {
        /* leans in sideways, rubs his beard, one brow climbs; question marks pop: kya scene hai? */
        key: 'scene', label: 'kya scene hai?', dur: 3.2, draw(t) {
            const lean = P(t, .1, .6, 'out'), rub = t > .6 ? wave(t, 2, 6) : 0;
            const qs = [[96, 210, .8], [420, 180, 1.1], [410, 330, 1.4]].map(([x, y, t0], i) => t > t0 ? hiWord('?', x, y - P(t, t0, t0 + 1.4) * 20, 48 * E.back(P(t, t0, t0 + .25)), ['#FFD23F', '#7FB8E8', '#F2647A'][i], { rot: (i - 1) * 14 }) : '').join('');
            return frame(qs + Hi(t, {
                rot: -lean * 6, x: 256 + lean * 12, eyes: 'smug', brows: 'raise', mouth: 'smirk', headRot: -lean * 6,
                armR: reach('R', 292 + rub, 338, { hand: 'fist' }), armL: [8, {}]
            }) + typeText(t, .8, 'kya scene hai?', 256, 96, '#FFD23F', 54, { cps: 14 }));
        }
    },
    {
        /* a cracked pipe sprays water at him; he slaps a strip of tape on it; it holds; lightbulb, thumbs up: jugaad. */
        key: 'jugaad', label: 'jugaad', dur: 3.6, draw(t) {
            const fixed = t >= 1.45, sw = P(t, 1.0, 1.45, 'in'), px = 408, py = 320;
            const pipe = '<rect x="' + (px - 20) + '" y="-200" width="40" height="900" fill="#9AA3AE" class="o"/><path d="M' + (px - 10) + ' -200 V700" stroke="#C3CAD4" stroke-width="6"/>' + [100, 520].map(y => '<rect x="' + (px - 26) + '" y="' + y + '" width="52" height="22" rx="4" fill="#7E8792" class="o" style="stroke-width:3.5"/>').join('') +
                (fixed ? '<g transform="translate(' + px + ' ' + py + ') rotate(-8)">' + tapeArt + '</g><g transform="translate(' + px + ' ' + (py + 12) + ') rotate(10)">' + tapeArt + '</g>' : '<path d="M' + (px - 18) + ' ' + (py - 6) + ' l10 6 l-6 8 l12 4" stroke="' + INK + '" stroke-width="3.5" fill="none"/>');
            const spray = fixed ? '' : [0, 1, 2, 3, 4].map(i => { const p = (t * 2.2 + i / 5) % 1; return drop(400 - 30 - p * 150, 360 + (rnd(i) - .5) * 40 + p * p * 120, .9, 1 - p * .5); }).join('');
            return frame(Hi(t, {
                x: 210, eyes: fixed ? 'smug' : 'shock', mouth: fixed ? 'grin' : 'wobble', brows: fixed ? 'raise' : 'worried', sweat: !fixed, lx: fixed ? 0 : 10,
                armR: t >= 1.0 && t < 1.9 ? reach('R', lerp(330, px - 4, sw), lerp(400, py, sw), { hand: 'flat', hold: sw < 1 ? '<g transform="translate(0 -14) rotate(90)">' + tapeArt + '</g>' : '' }) : [8, {}],
                armL: fixed && t > 1.9 ? reach('L', 160, 330, { hand: 'thumb' }) : [8, {}], mid: pipe
            }) + spray + (fixed ? sfx(t, 1.45, 1.8, 'thap!', 380, 230, '#fff', 34, 8) + bulb(96, 190, E.back(P(t, 1.9, 2.2))) + stamp(t, 2.1, 'jugaad.', 290, 96, '#FFD23F', 72, -4) : ''));
        }
    },
    {
        /* sips his cutting chai, holds the other glass out to you, eyebrows wiggling: chai pe chalein? */
        key: 'chai', label: 'chai pe chalein?', dur: 3.4, draw(t) {
            const sip = t > .3 && t < 1.1, offer = P(t, 1.2, 1.6, 'back'), wig = t > 1.6 ? Math.max(0, wave(t, 3, 8)) : 0;
            return frame(Hi(t, {
                eyes: sip ? 'closed' : 'happy', mouth: sip ? 'o' : 'smile', brows: 'up', browDy: -wig, blush: 1,
                armR: reach('R', sip ? 290 : 330, sip ? 306 : 392, Object.assign(grip('R', chaiGlass(sip ? .8 : .7), { dx: -20 }), { holdRot: sip ? -14 : 0 })),
                armL: reach('L', lerp(200, 150, offer), lerp(420, 352, offer), grip('L', chaiGlass(1), { dx: -20 }))
            }) + (offer > .5 ? steam(t, 165, 336, 2, .8) : '') + typeText(t, 1.4, 'chai pe', 256, 78, '#E2A86A', 52, { cps: 12 }) + typeText(t, 1.9, 'chalein?', 256, 140, '#fff', 56, { cps: 12 }));
        }
    },
    {
        /* arms flung wide for a hug, swaying; then a big squeeze of himself, hearts rise: bhai bhai. */
        key: 'bhai', label: 'bhai bhai', dur: 3.4, draw(t) {
            const hug = t >= 1.6, sway = wave(t, .8, 1);
            return frame(Hi(t, {
                eyes: 'happy', mouth: hug ? 'smile' : 'grin', brows: 'up', blush: 1, headRot: hug ? sway * 6 : sway * 3, rot: hug ? sway * 3 : 0,
                armL: hug ? FOLD : [74 + sway * 6, { open: true, bend: -10 }], armR: hug ? FOLD : [74 - sway * 6, { open: true, bend: -10 }], mid: hug ? crossArms('kurta') : ''
            }) + (hug ? [0, 1, 2].map(i => { const p = ((t - 1.6) * .7 + i / 3) % 1; return heart(256 + (i - 1) * 140 + wave(p, 1, 10), 330 - p * 170, 15, Math.sin(p * PI)); }).join('') : '') +
                typeText(t, .3, 'bhai bhai', 256, 96, '#F2647A', 70, { cps: 10, wave: true }));
        }
    },
    {
        /* hand on heart, one solemn nod, then a thumbs up and a big green tick: pakka! */
        key: 'pakka', label: 'pakka!', dur: 3.0, draw(t) {
            const nod = Math.sin(P(t, .3, .8) * PI), thumb = t >= 1.0, tick = P(t, 1.1, 1.4);
            return frame(Hi(t, {
                eyes: thumb ? 'happy' : 'closed', mouth: thumb ? 'grin' : 'flat', brows: thumb ? 'up' : 'focus', headDy: nod * 18,
                armR: reach('R', 280, 392, { hand: 'flat' }), armL: thumb ? reach('L', 156, 326, { hand: 'thumb' }) : [8, {}]
            }) + (tick > 0 ? '<path d="M372 200 l26 28 l52 -66" fill="none" stroke="' + INK + '" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="130" stroke-dashoffset="' + f(130 * (1 - tick)) + '"/><path d="M372 200 l26 28 l52 -66" fill="none" stroke="#7DD181" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="130" stroke-dashoffset="' + f(130 * (1 - tick)) + '"/>' : '') +
                (thumb ? stamp(t, 1.05, 'pakka!', 256, 96, '#7DD181', 84, -5) : ''));
        }
    },
    {
        /* papers rain down, the clock races, but he just pats the air, shades on, totally calm: ho jayega. */
        key: 'hojayega', label: 'ho jayega', dur: 3.0, draw(t) {
            const pat = Math.abs(Math.sin(t / 3.0 * 3 * PI)) * 16;
            const papers = [0, 1, 2].map(i => { const p = ((t / 3.0) + i / 3) % 1; const x = 70 + i * 186 + wave(p, 1.5, 20); return '<g transform="translate(' + f(x) + ' ' + f(-40 + p * 600) + ') rotate(' + f(wave(p, 1, 30) + i * 20) + ')"><rect x="-22" y="-28" width="44" height="56" rx="3" fill="#fff" class="o" style="stroke-width:3.5"/><path d="M-14 -14 h28 M-14 -2 h20 M-14 10 h24" stroke="#C9CDD4" stroke-width="3"/></g>'; }).join('');
            return frame(papers + Hi(t, {
                glasses: 'shades', mouth: 'smirk', brows: 'up', headRot: wave(t, 1 / 1.5, 4),
                armL: reach('L', 192, 404 + pat * .6, { hand: 'flat' }), armR: reach('R', 320, 404 + (16 - pat) * .6, { hand: 'flat' })
            }) + typeText(t, .4, 'ho jayega.', 256, 96, '#7FB8E8', 66, { cps: 8 }) + (t > 2.0 ? hiWord('chill.', 256, 480, 40, '#fff', { op: P(t, 2.0, 2.3) }) : ''));
        }
    },
    {
        /* eyes roll up, palms up, shoulders shrug: kuch bhi. */
        key: 'kuchbhi', label: 'kuch bhi', dur: 3.2, draw(t) {
            const roll = P(t, .2, 1.0, 'io'), a = roll * PI * 2 - PI / 2, rolling = roll > 0 && roll < 1;
            const shrug = Math.sin(P(t, 1.1, 2.4) * PI);
            return frame(Hi(t, {
                eyes: rolling ? 'shock' : 'smug', lx: rolling ? Math.cos(a) * 18 : 0, ly: rolling ? Math.sin(a) * 20 : 4, brows: rolling ? 'up' : 'raise', mouth: 'side', headRot: -shrug * 6, headDy: -shrug * 6,
                armL: [12 + shrug * 18, { open: true, bend: 30 + shrug * 70 }], armR: [12 + shrug * 18, { open: true, bend: 30 + shrug * 70 }]
            }) + (t > 1.2 ? typeText(t, 1.2, 'kuch bhi.', 256, 96, '#C9CDD4', 70, { cps: 9 }) : ''));
        }
    },
    {
        /* a chappal comes spinning in from nowhere; he ducks, it whooshes over his head; he peeks up: bach gaya! */
        key: 'chappal', label: 'bach gaya!', dur: 3.2, draw(t) {
            const fly = P(t, .3, 1.2, 'lin'), duck = Math.sin(P(t, .35, 1.5) * PI), safe = t >= 1.5;
            const ch = fly > 0 && fly < 1 ? '<g transform="translate(' + f(lerp(-60, 580, fly)) + ' ' + f(180 - Math.sin(fly * PI) * 40) + ') rotate(' + f(fly * 900) + ')">' + chappalArt + '</g>' + '<path d="M' + f(lerp(-60, 580, fly) - 40) + ' 180 h-80" stroke="#C9CDD4" stroke-width="6" stroke-linecap="round" opacity=".7"/>' : '';
            return frame(Hi(t, {
                sq: 1 - duck * .22, headDy: duck * 40, eyes: duck > .2 ? 'closed' : safe ? 'shock' : 'open', mouth: safe ? 'wobble' : duck > .2 ? 'frown' : 'flat', brows: 'worried', sweat: duck > .2 || safe,
                armL: duck > .2 ? [150, { hand: 'mitt' }] : [8, {}], armR: duck > .2 ? [150, { hand: 'mitt' }] : [8, {}]
            }) + ch + sfx(t, .5, 1.1, 'swoosh', 256, 110, '#C9CDD4', 36, -4) + (safe ? stamp(t, 1.6, 'bach gaya!', 256, 96, '#FFD23F', 66, -5) + typeText(t, 2.2, '(mummy ki chappal)', 256, 140, '#fff', 26, { cps: 20 }) : ''));
        }
    },
    {
        /* arms folded, foot tapping fast, the clock hand racing round: jaldi bol! */
        key: 'jaldi', label: 'jaldi bol!', dur: 3.0, draw(t) {
            const tap = Math.max(0, wave(t, 3, 1));
            return frame(wallClock(420, 170, t * 720) + Hi(t, {
                x: 240, eyes: 'smug', brows: 'angry', mouth: 'frown', legR: [-10, tap * 14], red: .2 + .1 * Math.sin(t * 3),
                armL: FOLD, armR: FOLD, mid: crossArms('kurta')
            }) + (tap > .9 ? sfx(t, 0, 3, 'tap', 330, 470, '#C9CDD4', 24, 0) : '') + typeText(t, .3, 'jaldi bol!', 220, 96, '#F2647A', 70, { cps: 10 }));
        }
    },
    {
        /* bhangra: arms up, shoulders bouncing, alternate feet kicking, notes flying: balle balle! */
        key: 'balle', label: 'balle balle!', dur: 2.5, draw(t) {
            const c = t / 2.5 * 4 * 2 * PI, s = Math.sin(c), b = Math.abs(Math.sin(c));
            return frame([0, 1, 2].map(i => { const p = (t * .8 + i / 3) % 1; return note(i === 1 ? 430 - p * 30 : 80 + p * 30 + i * 300 * 0, 300 - p * 150, 1, '#9B7BE0', Math.sin(p * PI)); }).join('') + Hi(t, {
                air: b * 18, eyes: 'happy', mouth: 'laugh', brows: 'up', headRot: s * 6,
                armL: [150 + s * 12, { open: true }], armR: [150 - s * 12, { open: true }], legL: [s > 0 ? 24 : 0, s > 0 ? s * 22 : 0], legR: [s < 0 ? -24 : 0, s < 0 ? -s * 22 : 0]
            }) + stamp(t, .1, 'balle balle!', 256, 96, '#FFD23F', 64, -4));
        }
    },
    {
        /* a wink, hands under his chin, cheeks going pink, little hearts: oye hoye! */
        key: 'oyehoye', label: 'oye hoye!', dur: 3.0, draw(t) {
            const wink = t > .6 && t < 2.4, sway = wave(t, .67, 1);
            return frame(Hi(t, {
                eyes: wink ? ['open', 'closed'] : 'happy', mouth: wink ? 'smirk' : 'smile', brows: wink ? 'raise' : 'up', blush: 1, red: wink ? .12 : 0, headRot: sway * 8,
                armL: reach('L', 230, 352, { hand: 'fist' }), armR: reach('R', 282, 352, { hand: 'fist' })
            }) + [0, 1, 2].map(i => { const p = ((t + i / 3 * 3) / 3) % 1; return heart(i === 1 ? 420 : 92 + i * 0, 330 - p * 180 - i * 20, 12 + i * 2, Math.sin(p * PI)); }).join('') +
                stamp(t, .7, 'oye hoye!', 256, 96, '#F2647A', 74, -6));
        }
    },
    {
        /* palms pressed together at his chest, a slow respectful bow: namaste. */
        key: 'namaste', label: 'namaste', dur: 3.0, draw(t) {
            const bow = Math.sin(P(t, .5, 1.7, 'io') * PI);
            return frame(Hi(t, {
                eyes: bow > .2 ? 'closed' : 'happy', mouth: 'smile', brows: 'normal', headDy: bow * 28, sq: 1 - bow * .05,
                armL: reach('L', 240, 388, { hand: 'none' }), armR: reach('R', 272, 388, { hand: 'none' }),
                held: '<g transform="translate(256 372)"><path d="M-18 22 C-20 -8 -10 -40 0 -48 C10 -40 20 -8 18 22 Q0 30 -18 22Z" fill="' + SKIN + '" class="o"/><path d="M0 -42 V22" stroke="' + INK + '" stroke-width="3"/><path d="M-12 10 q4 -10 10 -12 M12 10 q-4 -10 -10 -12" stroke="' + INK + '" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>'
            }) + twinkle(130, 260, 16, Math.sin(P(t, 1.4, 2.2) * PI)) + twinkle(384, 240, 16, Math.sin(P(t, 1.6, 2.4) * PI)) + typeText(t, 1.0, 'namaste', 256, 96, '#E9A23B', 74, { cps: 10 }));
        }
    }
];
REG.hindi = { title: 'Desi slang', star: 'Hinglish Harsh', list: HINDI };
