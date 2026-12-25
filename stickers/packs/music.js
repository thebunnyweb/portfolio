/* MUSIC: black band tee with a lightning bolt. Instruments sit between the body and the hands (mid layer), so fingers wrap the neck, sticks and mic. */
const Mu = (t, o) => harsh(Object.assign({ fit: 'band', s: .86, y: 494, t }, o));
const guitar = (x, y, rot = -25, k = 1) => '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot) + ') scale(' + k + ')">' +
    '<rect x="-190" y="-9" width="160" height="18" rx="4" fill="#6E452E" class="o"/>' + [-170, -150, -130, -110, -90, -70].map(fx => '<path d="M' + fx + ' -9 v18" stroke="#C9CDD4" stroke-width="2"/>').join('') +
    '<path d="M-222 -16 h34 v32 h-34 q-8 -16 0 -32Z" fill="#2B2B33" class="o"/><circle cx="-214" cy="-20" r="5" fill="#C9CDD4" class="o" style="stroke-width:2"/><circle cx="-200" cy="-20" r="5" fill="#C9CDD4" class="o" style="stroke-width:2"/><circle cx="-214" cy="20" r="5" fill="#C9CDD4" class="o" style="stroke-width:2"/><circle cx="-200" cy="20" r="5" fill="#C9CDD4" class="o" style="stroke-width:2"/>' +
    '<path d="M-40 -40 C-10 -70 30 -30 46 -46 C80 -60 96 -20 80 0 C96 20 80 60 46 46 C30 30 -10 70 -40 40 C-56 20 -56 -20 -40 -40Z" fill="#E8504A" class="o"/><path d="M-30 -24 C-10 -44 20 -20 36 -30" stroke="#fff" stroke-width="5" fill="none" opacity=".35" stroke-linecap="round"/>' +
    '<circle cx="0" cy="0" r="16" fill="#2B2B33"/><rect x="34" y="-24" width="10" height="48" rx="3" fill="#2B2B33"/><path d="M-190 -4 H40 M-190 0 H40 M-190 4 H40" stroke="#E8E8F0" stroke-width="1.2"/>' +
    '<circle cx="58" cy="24" r="6" fill="#FFD23F" class="o" style="stroke-width:2"/><circle cx="66" cy="8" r="6" fill="#FFD23F" class="o" style="stroke-width:2"/></g>';
const stick = (len = 110) => '<rect x="-5" y="' + (-len + 10) + '" width="10" height="' + len + '" rx="5" fill="#E8B878" class="o" style="stroke-width:3.5"/><ellipse cx="0" cy="' + (-len + 10) + '" rx="7" ry="9" fill="#E8B878" class="o" style="stroke-width:3"/>';
const snare = (x, y, hit = 0) => '<g transform="translate(' + x + ' ' + y + ')"><path d="M-80 0 V40 Q0 58 80 40 V0" fill="#E8504A" class="o"/><path d="M-80 10 L-40 44 M-40 6 L0 48 M0 6 L40 48 M40 6 L80 40" stroke="#C9CDD4" stroke-width="3"/><ellipse cx="0" cy="0" rx="80" ry="' + f(18 - hit * 3) + '" fill="#F4F1EC" class="o"/></g>';
const cymbal = (x, y, wob = 0) => '<g transform="translate(' + x + ' ' + y + ') rotate(' + f(wob) + ')"><path d="M0 0 V140" stroke="' + INK + '" stroke-width="6"/><ellipse cx="0" cy="0" rx="60" ry="12" fill="#FFD23F" class="o"/><ellipse cx="0" cy="-2" rx="12" ry="4" fill="#E8B830"/></g>';
const micArt = '<g><rect x="-9" y="-6" width="18" height="70" rx="8" fill="#2B2B33" class="o" style="stroke-width:3.5"/><circle cx="0" cy="-22" r="22" fill="#C9CDD4" class="o"/><path d="M-14 -30 h28 M-16 -20 h32 M-14 -10 h28" stroke="#9AA3AE" stroke-width="3"/></g>';
const note = (x, y, s = 1, col = INK, op = 1, rot = 0) => op <= 0 ? '' : '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot) + ') scale(' + f(s) + ')" opacity="' + f(op) + '"><ellipse cx="-10" cy="10" rx="11" ry="8" fill="' + col + '" transform="rotate(-20 -10 10)"/><path d="M0 8 V-30 q14 4 18 18" stroke="' + col + '" stroke-width="5" fill="none" stroke-linecap="round"/></g>';
const floatNotes = (t, n = 4, cols = ['#9B7BE0', '#F2647A', '#7FB8E8', '#FFB020']) => Array.from({ length: n }, (_, i) => { const p = (t * .7 + i / n) % 1; return note(lerp(i % 2 ? 400 : 110, i % 2 ? 450 : 60, p) + wave(p, 1.5, 14, i), 360 - p * 300, .9 + rnd(i) * .5, cols[i % cols.length], Math.sin(p * PI), wave(p, 1, 16, i)); }).join('');

const MUSIC = [
    {
        /* shreds a guitar: fretting hand slides up the neck, strumming hand blurs, then a knee slide forward with sparks: SOLO */
        key: 'solo', label: 'guitar solo', dur: 3.4, draw(t) {
            const shred = t < 1.8, slide = t >= 1.8 && t < 2.4, pose = t >= 2.4;
            const gx = 300, gy = 418, rot = shred ? 28 + wave(t, 2, 4) : 40;
            const a = rot * PI / 180, fret = shred ? 150 - 60 * ((t * 1.4) % 1) : 120;
            const fx = gx - Math.cos(a) * fret, fy = gy - Math.sin(a) * fret;
            const strum = shred ? wave(t, 12, 12) : slide ? 0 : -20;
            const x = slide ? lerp(256, 236, P(t, 1.8, 2.4, 'out')) : 256 + (pose ? -20 : 0);
            return frame((slide ? '<path d="M' + f(x + 160) + ' 490 H' + f(x - 40) + '" stroke="#C9CDD4" stroke-width="8" stroke-linecap="round" opacity=".6"/>' + sparks(x + 80, 486, ((t - 1.8) * 3) % 1, 5, 10, 50, '#FFB020') : '') + Mu(t, {
                x, eyes: shred ? 'closed' : 'big', mouth: shred ? 'grin' : 'laugh', brows: shred ? 'focus' : 'up', headRot: shred ? wave(t, 4, 6) : -6, rot: slide || pose ? -8 : 0,
                legL: slide || pose ? [-70, 40] : [0, 0], legR: slide || pose ? [10, 0] : [0, 0], y: slide || pose ? 510 : 494,
                mid: guitar(gx, gy, rot), armL: reach('L', fx, fy, { hand: 'fist' }), armR: reach('R', gx + 10, gy - 10 + strum, { hand: 'pinch' })
            }) + (shred ? floatNotes(t, 4) + lines(gx * .86 + 36, 420, 30, 46, 5, t * 9, .7) : '') + stamp(t, 1.9, 'SOLO!', 256, 86, '#FFD23F', 84, -6), slide ? 3 : shred ? .8 : 0, t);
        }
    },
    {
        /* drum fill on a snare and cymbal: sticks blur, then the classic ba-dum-TSS with a cymbal wobble and a wink */
        key: 'tss', label: 'ba dum tss', dur: 3.2, draw(t) {
            const beats = [[.3, 'L'], [.5, 'R'], [.7, 'L'], [.85, 'R'], [1.0, 'L'], [1.15, 'R'], [1.7, 'L'], [2.0, 'R'], [2.35, 'C']];
            const hitAt = (side) => { let best = 1; beats.forEach(([bt, s]) => { if ((s === side || (s === 'C' && side === 'R')) && t >= bt - .12 && t < bt + .12) best = Math.min(best, Math.abs(t - bt) / .12); }); return 1 - best; };
            const hL = hitAt('L'), hR = hitAt('R'), cym = t >= 2.35;
            const armL = reach('L', 200, 384 - (1 - hL) * 46, { hand: 'fist', hold: '<g transform="rotate(' + f(-70 + hL * 20) + ')">' + stick() + '</g>' });
            const armR = cym ? reach('R', 360, 300 - (t < 2.45 ? 0 : 30), { hand: 'fist', hold: '<g transform="rotate(' + f(60 + (t < 2.45 ? 20 : 0)) + ')">' + stick() + '</g>' }) : reach('R', 312, 384 - (1 - hR) * 46, { hand: 'fist', hold: '<g transform="rotate(' + f(70 - hR * 20) + ')">' + stick() + '</g>' });
            const wob = cym ? Math.exp(-(t - 2.35) * 3) * Math.sin((t - 2.35) * 30) * 12 : 0;
            const words = [[1.7, 'ba'], [2.0, 'dum'], [2.35, 'TSS!']];
            return frame('<g transform="translate(64 0)">' + cymbal(380, 260, wob) + '</g>' + Mu(t, {
                eyes: cym ? ['closed', 'open'] : 'happy', mouth: cym ? 'smirk' : 'grin', brows: cym ? 'raise' : 'up', headRot: !cym ? wave(t, 3, 4) : 6,
                mid: snare(256, 440, Math.max(hL, hR)), armL, armR
            }) + words.map(([wt, w], i) => t >= wt ? '<text class="word" x="' + (120 + i * 130) + '" y="' + (i === 2 ? 110 : 140) + '" text-anchor="middle" font-size="' + f((i === 2 ? 64 : 40) * K(t, [[wt, .3], [wt + .12, 1.15, 'out'], [wt + .25, 1]])) + '" fill="' + (i === 2 ? '#FFB020' : INK) + '" transform="rotate(' + (i * 4 - 6) + ' ' + (120 + i * 130) + ' 120)">' + w + '</text>' : '').join('') +
                (Math.max(hL, hR) > .7 ? lines(256, 380, 70, 96, 8, 0, .8) : ''), cym && t < 2.5 ? 3 : 0, t);
        }
    },
    {
        /* big headphones, eyes closed, head bobs and shoulders sway with the beat; notes stream out; a little side-step groove: vibing */
        key: 'vibe', label: 'vibing', dur: 3, draw(t) {
            const beat = Math.abs(Math.sin(t * PI * 2));
            return frame(floatNotes(t, 5) + Mu(t, {
                headphones: '#9B7BE0', eyes: 'closed', mouth: 'smile', headRot: wave(t, 1, 8), headDy: beat * 8, x: 256 + wave(t, .5, 16), sq: 1 - beat * .03, rot: wave(t, .5, 3),
                armL: [lerp(8, 20, beat), { bend: lerp(-30, -14, beat) }], armR: [lerp(20, 8, beat), { bend: lerp(-14, -30, beat) }], legL: [wave(t, .5, 8), Math.max(0, wave(t, .5, 10))], legR: [wave(t, .5, 8), Math.max(0, -wave(t, .5, 10))]
            }) + typeText(t, .2, 'vibing', 256, 86, '#9B7BE0', 60, { cps: 10, wave: true }));
        }
    },
    {
        /* holds the mic close, says his last line, extends the arm... lets go: the mic falls, BOOM, dust; he walks out of frame */
        key: 'micdrop', label: 'mic drop', dur: 3.6, draw(t) {
            const talk = t < 1.2, hold = t >= 1.2 && t < 1.7, fall = t >= 1.7 && t < 2.05, boom = t >= 2.05, walk = t >= 2.6;
            const mp = P(t, 1.7, 2.05, 'in');
            const handX = talk ? 300 : 372, handY = talk ? 300 : 330;
            const micWorld = [256 + (handX - 256) * .86, 494 + (handY + 40 - 482) * .86];
            const micFall = fall ? '<g transform="translate(' + f(micWorld[0]) + ' ' + f(lerp(micWorld[1], 470, mp)) + ') rotate(' + f(mp * 80) + ') scale(.86)">' + micArt + '</g>' : boom ? '<g transform="translate(' + f(micWorld[0] + 10) + ' 478) rotate(90) scale(.86)">' + micArt + '</g>' : '';
            const wx = walk ? lerp(256, -200, P(t, 2.6, 3.4, 'in')) : 256;
            return frame(Mu(t, {
                x: wx, eyes: talk ? 'smug' : hold ? 'smug' : 'closed', mouth: talk ? (Math.floor(t * 8) % 2 ? 'o' : 'smirk') : 'smirk', brows: 'up', glasses: boom ? 'shades' : null, view: 'front',
                armR: talk || hold ? reach('R', handX, handY, { hand: 'fist', hold: '<g transform="translate(0 -14)">' + micArt + '</g>' }) : [60, { hand: 'open' }], armL: [10, {}],
                legL: walk ? [wave(t, 3, 20), 0] : [0, 0], legR: walk ? [-wave(t, 3, 20), 0] : [0, 0]
            }) + micFall + (boom ? puff(micWorld[0] - 40, 470, 26 * (1 - P(t, 2.05, 2.8)), 1) + puff(micWorld[0] + 50, 474, 22 * (1 - P(t, 2.05, 2.8)), 1) + stamp(t, 2.1, 'BOOM.', 256, 110, INK, 84, -5) : '') +
                (talk ? bubble(150, 120, 230, 66, "and that's it.", 30, INK, 'br', P(t, .1, .3)) : ''), boom && t < 2.3 ? 6 : 0, t);
        }
    },
    {
        /* karaoke: takes a deep breath, goes for the high note, his voice cracks (the notes come out jagged and broken), a glass shatters */
        key: 'highnote', label: 'high note', dur: 3.4, draw(t) {
            const breath = t < .7, sing = t >= .7 && t < 1.7, crack = t >= 1.7 && t < 2.3, after = t >= 2.3;
            const glass = (x, y, br) => br ? [0, 1, 2, 3].map(i => '<path d="M' + f(x - 14 + i * 9 + (i - 1.5) * br * 40) + ' ' + f(y - 30 + br * 60 + i * 4) + ' l10 -16 l6 18Z" fill="#DDF2FB" stroke="' + INK + '" stroke-width="2.5" transform="rotate(' + f(br * 200 * (i - 1.5)) + ' ' + f(x) + ' ' + f(y) + ')"/>').join('') : '<path d="M' + (x - 20) + ' ' + (y - 40) + ' h40 l-8 40 h-24Z M' + (x - 2) + ' ' + y + ' v22 M' + (x - 14) + ' ' + (y + 22) + ' h28" fill="#DDF2FB" stroke="' + INK + '" stroke-width="3.5"/><path d="M' + (x - 14) + ' ' + (y - 34) + ' v20" stroke="#fff" stroke-width="4"/>';
            const notes = sing ? [0, 1, 2].map(i => { const p = ((t - .7) * 1.4 + i / 3) % 1; return note(256 + p * 170, 280 - p * 200, 1 + p * .4, '#9B7BE0', 1 - p); }).join('') : crack ? [0, 1, 2].map(i => { const p = ((t - 1.7) * 1.6 + i / 3) % 1; return '<g transform="translate(' + f(256 + p * 170) + ' ' + f(280 - p * 120 + (i % 2) * 40) + ') rotate(' + f(i * 40 + p * 90) + ')">' + note(0, 0, 1, '#F2545B', 1 - p) + '<path d="M-6 -20 l8 6 l-6 6 l8 6" stroke="#fff" stroke-width="4" fill="none"/></g>'; }).join('') : '';
            return frame(glass(430, 420, crack || after ? P(t, 1.9, 2.4) : 0) + '<rect x="380" y="442" width="110" height="10" rx="4" fill="#B5763F" class="o" style="stroke-width:3"/>' + Mu(t, {
                eyes: breath ? 'closed' : sing ? 'closed' : crack ? 'shock' : 'open', mouth: breath ? 'o' : sing ? 'scream' : crack ? 'wail' : 'flat', brows: sing ? 'up' : crack ? 'worried' : after ? 'flat' : undefined, sq: breath ? 1 + P(t, 0, .7) * .06 : 1, red: sing ? P(t, .7, 1.7) * .4 : 0,
                armR: reach('R', 300, 296, { hand: 'fist', hold: '<g transform="translate(0 -14)">' + micArt + '</g>' }), armL: sing ? [150, { hand: 'open', front: true }] : [14, {}], headRot: sing ? -6 : 0
            }) + notes + (sing ? typeText(t, .75, 'LAAAAA', 256, 90, '#9B7BE0', 52, { cps: 8 }) : '') + (crack ? sfx(t, 1.7, 2.3, '*CRACK*', 256, 100, '#F2545B', 50, -6) : '') + (after ? typeText(t, 2.4, 'nailed it', 256, 90, INK, 44, { cps: 12 }) + sfx(t, 2.0, 2.6, 'shatter', 430, 340, '#7FB8E8', 28, 10) : ''), crack ? 3 : 0, t);
        }
    },
    {
        /* DJ: one hand holds a headphone cup to his ear, the other scratches a record back and forth (wiki-wiki), lights flash */
        key: 'dj', label: 'wiki wiki', dur: 3, draw(t) {
            const scr = Math.sin(t * PI * 3);
            const deck = '<g transform="translate(256 450)"><rect x="-150" y="-20" width="300" height="60" rx="12" fill="#2B2B33" class="o"/><ellipse cx="40" cy="-20" rx="90" ry="22" fill="#1E1B2E" class="o"/><ellipse cx="40" cy="-20" rx="28" ry="7" fill="#F2647A"/><path d="M' + f(40 + Math.cos(t * 9 + scr) * 70) + ' ' + f(-20 + Math.sin(t * 9 + scr) * 17) + ' l8 0" stroke="#fff" stroke-width="3"/>' +
                '<rect x="-130" y="-6" width="60" height="10" rx="4" fill="#9AA3AE"/><circle cx="-100" cy="20" r="8" fill="#7FE0F0"/><circle cx="-76" cy="20" r="8" fill="#FFD23F"/></g>';
            const lights = [0, 1, 2].map(i => '<path d="M' + (90 + i * 165) + ' 0 L' + (40 + i * 165) + ' 260 L' + (140 + i * 165) + ' 260Z" fill="' + ['#9B7BE0', '#7FE0F0', '#F2647A'][(i + Math.floor(t * 4)) % 3] + '" opacity=".14"/>').join('');
            return frame(lights + Mu(t, {
                headphones: '#2B2B33', eyes: 'smug', mouth: 'smirk', brows: 'up', headRot: -8 + wave(t, 2, 3),
                armL: reach('L', 140, 232, { hand: 'flat' }), armR: reach('R', 300 + scr * 26, 428, { hand: 'flat' }), mid: deck
            }) + sfx(t, .1, 1.4, 'wiki', 410, 220, '#9B7BE0', 40, 10) + sfx(t, 1.5, 2.9, 'wiki!', 410, 200, '#F2647A', 46, -8));
        }
    }
];
REG.music = { title: 'Music pack', star: 'Rockstar Harsh', list: MUSIC };
