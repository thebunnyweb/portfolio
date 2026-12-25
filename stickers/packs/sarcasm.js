/* BRUTAL SARCASM: plain blue tee, the flattest face in the room. Props (violin, binoculars, notebook, phone) are all held. */
const Sx = (t, o) => harsh(Object.assign({ s: .86, y: 494, t, brows: 'flat', mouth: 'flat', eyes: 'smug' }, o));
const violin = (bow = 0) => '<g transform="rotate(-30) scale(.8)"><path d="M-20 -50 C-46 -50 -46 -16 -26 -10 C-46 -4 -46 40 -20 44 C-6 48 6 48 20 44 C46 40 46 -4 26 -10 C46 -16 46 -50 20 -50 C8 -54 -8 -54 -20 -50Z" fill="#B5763F" class="o"/><path d="M-8 -6 q-4 10 0 20 M8 -6 q4 10 0 20" stroke="' + INK + '" stroke-width="3" fill="none"/><rect x="-5" y="-110" width="10" height="62" fill="#5A3828" class="o" style="stroke-width:3"/><path d="M-3 -100 V30 M3 -100 V30" stroke="#E8E8F0" stroke-width="1.5"/></g>';
const bowArt = '<g transform="rotate(70)"><path d="M0 -70 V40" stroke="' + INK + '" stroke-width="7"/><path d="M0 -70 V40" stroke="#8A5A3C" stroke-width="4"/><path d="M5 -66 V36" stroke="#F4F1EC" stroke-width="2"/></g>';
const binocs = '<g><rect x="-44" y="-22" width="38" height="44" rx="12" fill="#3A3A48" class="o"/><rect x="6" y="-22" width="38" height="44" rx="12" fill="#3A3A48" class="o"/><rect x="-8" y="-10" width="16" height="16" fill="#2B2B33" class="o" style="stroke-width:3"/><circle cx="-25" cy="-22" r="14" fill="#7FB8E8" class="o" style="stroke-width:3"/><circle cx="25" cy="-22" r="14" fill="#7FB8E8" class="o" style="stroke-width:3"/></g>';
const notebook = (open = 1) => '<g><rect x="-44" y="-30" width="88" height="62" rx="4" fill="#fff" class="o"/><path d="M0 -30 V32" stroke="' + INK + '" stroke-width="3"/><path d="M-36 -16 h28 M-36 -4 h22 M8 -16 h28 M8 -4 h20" stroke="#B9C4D4" stroke-width="3"/></g>';
const bin = (x, y, lid = 0) => '<g transform="translate(' + x + ' ' + y + ')"><path d="M-40 -60 H40 L32 20 H-32Z" fill="#9AA3AE" class="o"/><path d="M-20 -50 V10 M0 -50 V10 M20 -50 V10" stroke="#7E8792" stroke-width="4"/><g transform="rotate(' + f(lid) + ' 44 -62)"><rect x="-46" y="-72" width="92" height="12" rx="5" fill="#7E8792" class="o" style="stroke-width:3"/></g></g>';
const phoneS = (txt, sent = 0) => '<g><rect x="-26" y="-50" width="52" height="96" rx="10" fill="#2B2B33" class="o"/><rect x="-20" y="-42" width="40" height="78" rx="5" fill="#EAF6FB"/>' + (txt ? '<rect x="' + (sent ? -2 : -16) + '" y="0" width="20" height="16" rx="6" fill="' + (sent ? '#7DD181' : '#C9CDD4') + '"/><text x="' + (sent ? 8 : -6) + '" y="12" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="11" fill="#1E1B2E">' + txt + '</text>' : '') + '</g>';
const tumble = (x, y, r) => '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(r) + ')"><circle r="26" fill="none" stroke="#B5763F" stroke-width="5"/><path d="M-20 -10 Q0 10 20 -12 M-16 14 Q2 -6 18 16 M-6 -24 Q6 0 -4 24" stroke="#B5763F" stroke-width="4" fill="none"/></g>';

const SARCASM = [
    {
        /* three slow claps, each one slower; face doesn't move a muscle: wow. groundbreaking. */
        key: 'clap', label: 'wow. groundbreaking.', dur: 3.6, draw(t) {
            const claps = [.5, 1.3, 2.3];
            const c = claps.find(ct => t >= ct - .25 && t < ct + .15);
            const k = c !== undefined ? (t < c ? P(t, c - .25, c, 'in') : 1 - P(t, c, c + .15)) : 0;
            return frame(Sx(t, {
                armL: reach('L', lerp(168, 234, k), lerp(392, 370, k), { hand: 'flat' }), armR: reach('R', lerp(344, 278, k), lerp(392, 370, k), { hand: 'flat' })
            }) + claps.map(ct => t >= ct && t < ct + .3 ? lines(256, 372, 34, 52, 6, 0, 1 - P(t, ct, ct + .3)) + sfx(t, ct, ct + .4, 'clap', 380, 260, '#9AA3AE', 28, 6) : '').join('') +
                typeText(t, .6, 'wow.', 256, 84, INK, 52, { cps: 6 }) + typeText(t, 2.4, 'groundbreaking.', 256, 470, '#9AA3AE', 40, { cps: 16 }));
        }
    },
    {
        /* reads your long message on his phone, types one letter, sends it with a whoosh: k. */
        key: 'k', label: 'k.', dur: 3.2, draw(t) {
            const read = t < 1.4, type = t >= 1.4 && t < 1.9, sent = t >= 1.9;
            const scrollY = read ? (t * 40) % 30 : 0;
            const longMsg = read ? '<g transform="translate(400 160)"><rect x="-70" y="-90" width="140" height="180" rx="14" fill="#fff" class="o"/>' + [0, 1, 2, 3, 4, 5, 6, 7].map(i => '<path d="M-54 ' + f(-70 + i * 22 - scrollY) + ' h' + (60 + rnd(i) * 48) + '" stroke="#C9CDD4" stroke-width="6" stroke-linecap="round"/>').join('') + '<text x="0" y="78" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="14" fill="#9AA3AE">(400 words)</text></g>' : '';
            return frame(longMsg + Sx(t, {
                eyes: 'smug', ly: 8, lx: 6,
                armR: reach('R', 320, 316, { hand: 'fist', hold: '<g transform="translate(0 -30) scale(1.35)">' + phoneS(type || sent ? 'k' : '', sent) + '</g>' }), armL: type ? reach('L', 300, 300 - (Math.floor(t * 10) % 2) * 6, { hand: 'point' }) : [10, {}]
            }) + (sent && t < 2.3 ? '<path d="M290 300 q60 -40 140 -80" stroke="#7DD181" stroke-width="5" fill="none" stroke-dasharray="10 10" opacity="' + f(1 - P(t, 1.9, 2.3)) + '"/>' + sfx(t, 1.9, 2.3, 'whoosh', 420, 220, '#9AA3AE', 28, -8) : '') + (sent ? stamp(t, 2.1, 'k.', 256, 92, INK, 110, 0) : ''));
        }
    },
    {
        /* tucks a tiny violin under his chin and plays the world's smallest sad song: bow saws back and forth, one tiny note drifts */
        key: 'violin', label: 'tiny violin', dur: 3.4, draw(t) {
            const play = t >= .5;
            const bow = play ? wave(t, 1.2, 24) : 0;
            return frame(Sx(t, {
                eyes: play ? 'closed' : 'sleepy', mouth: play ? 'sniff' : 'flat', brows: play ? 'worried' : 'flat', headRot: play ? -10 : 0,
                armL: reach('L', 196, 300, { hand: 'fist', hold: violin() }), armR: reach('R', 300 + bow, 296 - bow * .3, { hand: 'pinch', hold: bowArt })
            }) + (play ? [0, 1].map(i => { const p = (t * .5 + i / 2) % 1; return note(160 - p * 60, 240 - p * 140, .6, '#9AA3AE', Math.sin(p * PI)); }).join('') : '') +
                typeText(t, .9, "world's smallest violin", 256, 470, '#9AA3AE', 34, { cps: 16 }) + (t > 2.2 ? typeText(t, 2.2, 'for you.', 256, 84, INK, 44, { cps: 10 }) : ''));
        }
    },
    {
        /* looks left and right through binoculars, scanning the horizon; a tumbleweed rolls past; lowers them: who asked? */
        key: 'whoasked', label: 'who asked', dur: 3.6, draw(t) {
            const scan = t < 2.2;
            const look = scan ? Math.sin(P(t, .2, 2.2) * PI * 2) : 0;
            const tw = P(t, .6, 2.4);
            return frame('<path d="M0 478 H512" stroke="#E4D9CC" stroke-width="4"/>' + (tw > 0 && tw < 1 ? tumble(lerp(560, -60, tw), 456 - Math.abs(Math.sin(tw * PI * 4)) * 30, -tw * 900) : '') + Sx(t, {
                headRot: look * 12, x: 256 + look * 10, eyes: scan ? 'open' : 'smug', mouth: 'flat', brows: scan ? 'focus' : 'raise',
                armL: scan ? reach('L', 226, 250, { hand: 'fist', over: '<g transform="translate(30 -10)">' + binocs + '</g>' }) : [14, { hand: 'fist', hold: '<g transform="rotate(90)">' + binocs + '</g>' }], armR: scan ? reach('R', 286, 252, { hand: 'fist' }) : [14, {}]
            }) + (scan ? '' : stamp(t, 2.3, 'who asked?', 256, 84, INK, 60, -3)) + sfx(t, .8, 2.0, '*crickets*', 256, 120, '#9AA3AE', 26, 0));
        }
    },
    {
        /* writes your idea down in a notebook ("noted."), closes it, and drops it in the bin without looking */
        key: 'noted', label: 'noted.', dur: 3.6, draw(t) {
            const write = t < 1.4, close = t >= 1.4 && t < 1.8, toss = t >= 1.8 && t < 2.4, after = t >= 2.4;
            const tp = P(t, 1.8, 2.3, 'in');
            const nb = (write ? notebook(1) : '<g transform="scale(.5 1)">' + notebook(1) + '</g>');
            const air = toss ? '<g transform="translate(' + f(lerp(380, 430, tp)) + ' ' + f(lerp(360, 410, tp) - Math.sin(tp * PI) * 60) + ') rotate(' + f(tp * 200) + ') scale(.43 .86)">' + notebook(1) + '</g>' : '';
            return frame(bin(430, 470, toss || (after && t < 2.6) ? -40 : 0) + Sx(t, {
                ly: write ? 14 : 0, lx: toss ? -6 : 0, mouth: write ? 'flat' : 'smirk',
                armL: write || close ? reach('L', 220, 380, { hand: 'flat', over: '<g transform="translate(34 -10)">' + nb + '</g>' }) : [14, {}],
                armR: write ? reach('R', 286 + wave(t, 4, 10), 372, { hand: 'fist', hold: penArt }) : toss && tp < .2 ? reach('R', 380, 370, { hand: 'open' }) : [14, { hand: 'fist' }]
            }) + air + (write ? typeText(t, .1, 'noted.', 256, 84, INK, 54, { cps: 8 }) : '') + (after ? stamp(t, 2.4, 'noted.', 256, 84, INK, 60, -4) + sfx(t, 2.3, 2.7, 'thunk', 430, 360, '#9AA3AE', 28, 8) : ''));
        }
    },
    {
        /* eyes roll all the way up, around, and back; a long sigh deflates him; "anyway." */
        key: 'eyeroll', label: 'anyway.', dur: 3.4, draw(t) {
            const roll = P(t, .3, 1.4, 'io');
            const a = roll * PI * 2 - PI / 2;
            const sigh = P(t, 1.6, 2.4);
            return frame(Sx(t, {
                eyes: roll > 0 && roll < 1 ? 'shock' : 'smug', lx: roll > 0 && roll < 1 ? Math.cos(a) * 20 : 0, ly: roll > 0 && roll < 1 ? Math.sin(a) * 22 : 4, brows: roll > 0 && roll < 1 ? 'up' : 'flat', headRot: roll > 0 && roll < 1 ? Math.sin(roll * PI) * -8 : 0,
                sq: 1 - Math.sin(sigh * PI) * .06, headDy: Math.sin(sigh * PI) * 10, mouth: sigh > 0 && sigh < 1 ? 'o' : 'flat',
                armL: [lerp(10, 2, sigh), {}], armR: [lerp(10, 2, sigh), {}]
            }) + (sigh > 0 && sigh < 1 ? '<path d="M' + f(270 + sigh * 80) + ' ' + f(300 - sigh * 20) + ' q20 -10 40 0" stroke="#C9CDD4" stroke-width="5" fill="none" stroke-linecap="round" opacity="' + f(1 - sigh) + '"/>' + sfx(t, 1.6, 2.4, 'haaah', 410, 230, '#9AA3AE', 28, 8) : '') + (t > 2.4 ? typeText(t, 2.45, 'anyway.', 256, 84, INK, 56, { cps: 9 }) : ''));
        }
    }
];
REG.sarcasm = { title: 'Sarcasm pack', star: 'Deadpan Harsh', list: SARCASM };
