/* COOKING: Harsh in a chef coat. Every prop sits in a hand (arm hold), so hands and tools move together. */
const shaker = (tilt = 0) => '<g transform="rotate(' + f(tilt) + ')"><rect x="-15" y="-46" width="30" height="50" rx="9" fill="#EAF6FB" class="o"/><rect x="-11" y="-30" width="22" height="30" rx="5" fill="#fff"/><path d="M-17 -46 h34 v-14 q0 -8 -8 -8 h-18 q-8 0 -8 8Z" fill="#C9CDD4" class="o"/>' +
    '<circle cx="-6" cy="-60" r="2" fill="' + INK + '"/><circle cx="2" cy="-62" r="2" fill="' + INK + '"/><circle cx="8" cy="-58" r="2" fill="' + INK + '"/><text x="0" y="-12" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="16" fill="#9AA3AE">S</text></g>';
const steak = (x, y, sizzle = 0, t = 0) => '<g transform="translate(' + x + ' ' + y + ')"><ellipse cx="0" cy="10" rx="96" ry="22" fill="#fff" class="o"/><ellipse cx="0" cy="8" rx="78" ry="14" fill="#F1EDE4"/>' +
    '<path d="M-58 0 C-62 -26 -20 -34 10 -28 C46 -34 66 -16 58 2 C52 14 -52 16 -58 0Z" fill="#9A4B2E" class="o"/><path d="M-36 -18 l20 18 M-10 -22 l22 20 M16 -24 l20 18" stroke="#5E2A18" stroke-width="5" stroke-linecap="round"/>' +
    '<path d="M40 -22 q10 4 14 16" stroke="#F4E6D0" stroke-width="6" stroke-linecap="round" fill="none"/><circle cx="-70" cy="0" r="9" fill="#7DD181" class="o" style="stroke-width:3"/>' + (sizzle ? steam(t, 0, -40, 3, 1.6) : '') + '</g>';
const bottle = (tilt = 0) => '<g transform="rotate(' + f(tilt) + ')"><rect x="-16" y="-70" width="32" height="74" rx="10" fill="#7A2E3B" class="o"/><rect x="-7" y="-102" width="14" height="36" rx="4" fill="#7A2E3B" class="o"/><rect x="-12" y="-50" width="24" height="26" rx="3" fill="#F4E6D0" class="o" style="stroke-width:2.5"/><path d="M-9 -64 v40" stroke="#fff" stroke-width="4" opacity=".4" stroke-linecap="round"/></g>';
const C = (t, o) => harsh(Object.assign({ fit: 'chef', s: .86, y: 496, t }, o, { hat: Object.assign({ type: 'chef' }, o.hat || {}) }));

const COOKING = [
    {
        /* blows on the spoon, sips, freezes, eyes go huge (hat jumps), pinches his fingers to his lips and flings a chef's kiss: hearts and flowers */
        key: 'kiss', label: "chef's kiss", dur: 3.2, draw(t) {
            const blow = t < .7, sip = t >= .7 && t < 1.1, hold = t >= 1.1 && t < 1.35, wow = t >= 1.35 && t < 1.8, kiss = t >= 1.8;
            const sp = blow ? [330, 360] : sip ? [lerp(330, 306, P(t, .7, .85, 'out')), lerp(360, 330, P(t, .7, .85, 'out'))] : [334, 392];
            const fling = P(t, 2.0, 2.25, 'out');
            const armL = !kiss ? [10, { hand: 'mitt' }] : t < 2.0 ? reach('L', lerp(180, 242, P(t, 1.8, 1.95, 'out')), lerp(380, 300, P(t, 1.8, 1.95, 'out')), { hand: 'pinch' }) : reach('L', lerp(242, 130, fling), lerp(300, 240, fling), { hand: 'open' });
            const flowers = [[60, 330, 0], [452, 320, .1], [90, 210, .2], [430, 200, .15], [50, 450, .25], [462, 440, .05]].map(([x, y, d], i) => flower(x, y, P(t, 1.4 + d, 1.7 + d, 'back') * (1 - P(t, 2.9, 3.2)) * (.8 + rnd(i) * .5), i % 2 ? '#F9A8C9' : '#FFF1A8')).join('');
            return frame(flowers + C(t, {
                eyes: blow ? 'happy' : sip || hold ? 'closed' : wow ? 'big' : fling > 0 ? 'happy' : 'closed', mouth: blow || sip ? 'o' : hold ? 'flat' : wow ? 'open' : t < 2.0 ? 'o' : 'grin', brows: wow ? 'up' : undefined,
                air: wow ? Math.sin(P(t, 1.35, 1.8) * PI) * 30 : 0, sq: wow ? K(t, [[1.35, 1.08], [1.5, 1]]) : 1, hat: { dy: wow ? -Math.sin(P(t, 1.35, 1.7) * PI) * 40 : 0, rot: wow ? wave(t, 4, 6) : 0 },
                armR: reach('R', sp[0], sp[1], { hold: spoonArt(sip ? 1 - P(t, .75, 1.05) : t >= 1.1 ? 0 : 1), holdRot: blow ? -34 : sip ? -48 : -20 }), armL, blush: kiss ? 1.2 : 1
            }) + (blow ? steam(t, 300, 300, 3, 1.5) + '<path class="ln" style="stroke:#B9A9A0" d="M' + f(268 + (t * 260 % 24)) + ' 330 h22 M' + f(262 + (t * 260 % 24)) + ' 344 h16"/>' : '') +
                (wow ? lines(256, 260, 170, 214, 12, 0, 1 - P(t, 1.35, 1.8)) : '') + (fling > 0 ? [0, 1, 2].map(i => heart(170 - fling * (40 + i * 36), 290 - fling * (40 + i * 40), 11 + i * 3, 1 - P(t, 2.8, 3.2))).join('') : '') +
                stamp(t, 2.05, "chef's kiss", 256, 74, '#F2647A', 54, -4));
        }
    },
    {
        /* pan in hand: dips, flips the pancake on an arc past his face (eyes track it), catches with a jiggle, a butter pat drops on and melts; thumbs up */
        key: 'flip', label: 'nailed it', dur: 3.2, draw(t) {
            const dip = K(t, [[.1, 0], [.4, 1, 'io'], [.5, -1, 'out'], [.75, 0]]);
            const hx = 340, hy = 404 + dip * 16, cx = hx - 100, cy = hy - 18;
            const fl = P(t, .5, 1.35), up = t >= .5 && t < 1.35;
            const px = up ? cx + Math.sin(fl * PI) * 190 : cx, py = up ? cy - Math.sin(fl * PI) * 330 : cy, flip = up ? E.io(fl) * PI * 4 : 0;
            const jig = t >= 1.35 ? Math.exp(-(t - 1.35) * 6) * Math.sin((t - 1.35) * 40) : 0;
            const bt = P(t, 1.7, 1.95, 'in'), butter = t < 1.7 ? undefined : t < 1.95 ? -1 : P(t, 2.05, 2.9);
            const win = t >= 1.4, thumb = t >= 2.1;
            const pk = pancake(px, py, flip, { sq: 1 + jig * .25, sx: 1 - jig * .1, butter: butter >= 0 ? butter : undefined }) + (butter === -1 ? '<g transform="translate(' + f(cx) + ' ' + f(cy - 360 + bt * 340) + ')"><rect x="-13" y="-8" width="26" height="16" rx="4" fill="#FFE27A" class="o" style="stroke-width:3"/></g>' : '');
            return frame(C(t, {
                eyes: win ? (thumb ? 'star' : 'happy') : 'open', lx: up ? 16 * Math.sin(fl * PI) : -6, ly: up ? -22 * Math.sin(fl * PI) : 8, mouth: up ? 'o' : win ? 'grin' : 'smile', brows: up ? 'up' : undefined,
                headRot: up ? 6 * Math.sin(fl * PI) : 0, sq: t >= 1.35 && t < 1.5 ? .95 : 1, hat: { rot: up ? -4 * Math.sin(fl * PI) : 0 },
                armR: reach('R', hx, hy, { hold: panArt() }), armL: thumb ? [K(t, [[2.1, 20], [2.3, 150, 'back']]), { hand: 'thumb', front: true }] : [12, {}],
                held: pk + (t >= 1.35 && t < 1.55 ? lines(cx, cy - 10, 60, 92, 8, 0, 1 - P(t, 1.35, 1.55)) : '')
            }) + (win ? stamp(t, 1.45, 'nailed it!', 256, 74, '#E8893C', 60, -5) : '') + sparks(110, 260, P(t, 2.2, 2.8), 4, 10, 50) + sparks(420, 260, P(t, 2.3, 2.9), 4, 10, 50));
        }
    },
    {
        /* elbow up, a wrist flick, salt rains down onto a steak; the shades slide down his nose: let him cook */
        key: 'letcook', label: 'let him cook', dur: 3.2, draw(t) {
            const raise = P(t, 0, .45, 'back'), salting = t >= .5 && t < 2.1, after = t >= 2.1;
            const flick = salting ? wave(t, 3, 22) : 0;
            const [hx, hy] = [lerp(330, 424, raise), lerp(400, 150, raise)];
            const [sx, sy] = [hx - 4, hy + 84];
            const grains = salting || (t >= 2.1 && t < 2.6) ? Array.from({ length: 22 }, (_, i) => { const p = ((t - .5) * 1.6 + i / 22) % 1; if (t - .5 < i / 22 / 1.6 || (t > 2.1 && p < (t - 2.1) * 1.6)) return ''; const gx = lerp(sx, 300, p) + Math.sin(i * 7) * 10 * p, gy = lerp(sy, 456, p * p); return '<rect x="' + f(gx) + '" y="' + f(gy) + '" width="9" height="9" rx="2" fill="#fff" stroke="#9C918C" stroke-width="2" transform="rotate(' + (i * 37) + ' ' + f(gx + 3) + ' ' + f(gy + 3) + ')"/>'; }).join('') : '';
            const slide = P(t, 2.15, 2.5, 'out');
            return frame(C(t, {
                eyes: after ? 'smug' : 'smug', ly: after ? -6 : 10, lx: after ? 0 : 8, mouth: 'smirk', brows: after ? 'up' : 'focus', glasses: { type: 'shades', dy: slide * 26 },
                headRot: salting ? -4 : after ? 3 : 0, armR: reach('R', hx, hy, grip('R', '<g transform="translate(0 -26) scale(1.25)">' + shaker(180 + flick) + '</g>', { dx: -20 })), armL: reach('L', 194, 424, { hand: 'fist', front: false }),
                held: steak(286, 456, t > .9, t) + grains
            }) + (salting ? sparks(286, 430, ((t - .5) * 2) % 1, 4, 40, 90) : '') + (after ? stamp(t, 2.2, 'let him cook', 256, 74, '#E8893C', 52, -4) + sparks(256, 280, P(t, 2.3, 3), 6, 170, 220) : ''));
        }
    },
    {
        /* splashes wine in the pan: FWOOSH, a flame column; it clears to soot, frizzed hair, a burnt hat, no eyebrows; blinks, coughs a smoke ring */
        key: 'flambe', label: 'oops', dur: 3.4, draw(t) {
            const pour = t >= .25 && t < .85, boom = t >= .85 && t < 1.55, after = t >= 1.55;
            const hx = 350, hy = 408, cx = hx - 100, cy = hy - 18;
            const fk = boom ? K(t, [[.85, 0], [1.0, 1.25, 'out'], [1.3, 1], [1.55, .2]]) : after ? 0 : 0;
            const fire = fk > .05 ? '<g transform="translate(' + cx + ' ' + cy + ')">' + [[-40, .9, 0], [40, .85, .3], [0, 1.4, .15], [-70, .6, .5], [70, .6, .7]].map(([dx, k, ph]) => flame(dx, 0, k * fk * 2.4, t, ph)).join('') + '</g>' : '';
            const flash = t >= .85 && t < 1.05 ? '<rect width="512" height="512" fill="#FFB020" opacity="' + f(.45 * (1 - P(t, .85, 1.05))) + '"/>' : '';
            const cough = t >= 2.4 && t < 2.9, ring = cough ? '<ellipse cx="' + f(256 + P(t, 2.4, 2.9) * 150) + '" cy="' + f(330 - P(t, 2.4, 2.9) * 100) + '" rx="' + f(12 + P(t, 2.4, 2.9) * 26) + '" ry="' + f(8 + P(t, 2.4, 2.9) * 14) + '" fill="none" stroke="#8C8480" stroke-width="9" opacity="' + f(1 - P(t, 2.7, 2.9)) + '"/>' : '';
            const smoke = after ? [0, 1, 2].map(i => { const p = (t * .9 + i / 3) % 1; return '<path d="M' + f(200 + i * 56 + wave(p, 1.5, 10)) + ' ' + f(110 - p * 90) + ' q10 -10 0 -20 q-10 -10 0 -20" stroke="#8C8480" stroke-width="6" fill="none" stroke-linecap="round" opacity="' + f(Math.sin(p * PI) * .8) + '"/>'; }).join('') : '';
            return frame(C(t, {
                eyes: pour ? 'happy' : boom ? 'shock' : blinkAt(t, [1.9, 2.15]) ? 'closed' : cough ? 'xd' : 'open', mouth: pour ? 'grin' : boom ? 'scream' : cough ? 'o' : 'flat', brows: after ? 'none' : boom ? 'up' : undefined,
                frizz: after ? 1 : 0, soot: after ? 1 : 0, blush: after ? .3 : 1, hat: after ? { burnt: true, rot: -10, dx: 6, dy: -6 } : { rot: boom ? -8 : 0 }, air: boom && t < 1.1 ? 18 : 0, sq: cough ? 1 + wave(t, 8, .03) : 1,
                armR: reach('R', hx, hy, { hold: panArt() }), armL: pour ? reach('L', 140, 296, { hold: bottle(118 + Math.sin(P(t, .25, .85) * PI) * 12) }) : [14, {}],
                held: (pour ? '<path d="M240 340 q6 20 8 ' + f(40 + wave(t, 9, 3)) + '" stroke="#9E3346" stroke-width="7" fill="none" stroke-linecap="round"/>' + drop(244, 360 + (t * 400 % 30), .6) : '') + fire
            }) + flash + smoke + ring + (after ? stamp(t, 2.0, 'oops', 256, 76, '#E8893C', 72) : sfx(t, .9, 1.5, 'FWOOSH', 256, 90, '#FF8A3C', 56, -6)) + sfx(t, 2.4, 2.9, '*cough*', 420, 250, '#9C918C', 30, 8), boom ? 5 : cough ? 2 : 0, t);
        }
    },
    {
        /* bites a smug chili, chews happily, freezes, flushes red, his hat rattles like a kettle lid, steam from the ears, fire breath, tears */
        key: 'spicy', label: 'SPICY!', dur: 3.2, draw(t) {
            const bite = t < .5, chew = t >= .5 && t < 1.0, freeze = t >= 1.0 && t < 1.4, fire = t >= 1.4;
            const red = P(t, 1.0, 1.4, 'out');
            const kettle = fire ? [0, 1].map(i => '<g transform="translate(' + (i ? 430 : 82) + ' 300) rotate(' + (i ? 40 : -40) + ')">' + smokeCloud(t * 1.8, 0, 0, .5, '#F2F2F2') + '</g>').join('') : '';
            const breath = fire ? '<g transform="translate(276 300) rotate(100)">' + [0, 1, 2, 3].map(i => { const d = 34 + i * 44 + ((t * 320) % 44); return flame(wave(t, 9, 8, i * .3), -d, .55 + i * .2 + wave(t, 8, .06, i * .2), t, i * .2); }).join('') + '</g>' : '';
            return frame(kettle + C(t, {
                eyes: bite || chew ? 'happy' : freeze ? 'shock' : 'cry', mouth: bite ? 'open' : chew ? (Math.floor(t * 12) % 2 ? 'smile' : 'o') : freeze ? 'wobble' : 'scream', red,
                brows: freeze ? 'up' : fire ? 'worried' : undefined, hat: fire ? { dy: -Math.abs(wave(t, 6, 22)), rot: wave(t, 6, 8) } : {}, sq: freeze ? K(t, [[1.0, 1], [1.15, 1.08], [1.4, 1.03]]) : fire ? 1 + wave(t, 8, .02) : 1,
                x: fire ? 236 : 256, rot: fire ? -5 : 0, sweat: freeze || fire, sweatDy: P(t, 1, 3) * 40,
                armR: t < 1.4 ? reach('R', bite ? 300 : 340, bite ? 320 : 400, { hold: '<g transform="scale(1.2)">' + chiliArt(t < .32 ? 0 : 1, 'smug') + '</g>', holdRot: bite ? -120 : -40 }) : [40 + wave(t, 7, 20), { hand: 'open' }],
                armL: fire ? [40 - wave(t, 7, 20), { hand: 'open' }] : [12, {}]
            }) + breath + sfx(t, 1.5, 3.2, 'TOOT TOOT', 400, 140, '#7FB8E8', 30, 10) + stamp(t, 1.5, 'SPICY!', 256, 80, '#E63B3B', 80, -6), fire ? 5 : freeze ? 1.5 : 0, t);
        }
    },
    {
        /* claw grip on a carrot, rapid knife chops (blur), slices hop into a bowl, then the knife twirls up and he catches it */
        key: 'chop', label: 'chop chop', dur: 3, draw(t) {
            const chopping = t < 1.8, fr = Math.floor(t * 12), up = fr % 2 === 0;
            const len = 110 - Math.min(64, Math.floor(Math.min(t, 1.8) * 12) * 3);
            const kx = 200 + len + 6;
            const twirl = P(t, 1.9, 2.5);
            const armR = chopping ? reach('R', kx + 10, up ? 304 : 356, { hold: '<g transform="scale(.82)">' + knifeArt + '</g>', holdRot: up ? -10 : 0 }) : t < 1.9 ? reach('R', 340, 340, { hold: '<g transform="scale(.82)">' + knifeArt + '</g>' }) : reach('R', 370, 250, { hand: twirl < 1 ? 'open' : 'fist', hold: twirl >= 1 ? '<g transform="scale(.82)">' + knifeArt + '</g>' : '', holdRot: 180 });
            const flying = [0, 1, 2, 3, 4, 5].map(i => { const t0 = .1 + i * .28, a = (t - t0) / .4; if (a < 0 || a > 1) return ''; return slice(lerp(kx + 14, 440, a), 430 - Math.sin(a * PI) * 140 + a * 30, a * 600, 1); }).join('');
            const inBowl = Math.min(6, Math.max(0, Math.floor((t - .5) / .28) + 1));
            const knifeAir = twirl > 0 && twirl < 1 ? '<g transform="translate(' + f(370) + ' ' + f(160 - Math.sin(twirl * PI) * 150) + ') rotate(' + f(twirl * 1080) + ') scale(.82)">' + knifeArt + '</g>' : '';
            return frame(C(t, {
                eyes: chopping ? 'open' : twirl > 0 && twirl < 1 ? 'open' : 'smug', lx: chopping ? 8 : 10, ly: chopping ? 16 : twirl > 0 && twirl < 1 ? -18 : 0, brows: chopping ? 'focus' : 'up',
                mouth: chopping ? 'smirk' : twirl >= 1 ? 'grin' : 'o', armR, armL: reach('L', 196, 414, { hand: 'flat' }),
                held: '<g transform="translate(256 448)">' + boardArt + '</g><g transform="translate(200 428) scale(-1 1)">' + carrotArt(len) + '</g>' + '<g transform="translate(434 466) scale(.8)">' + bowlArt(0) + Array.from({ length: inBowl }, (_, i) => slice(-36 + i * 14, -24 - (i % 2) * 7, i * 40, 1)).join('') + '</g>' + flying,
                top: knifeAir
            }) + (chopping ? '<path d="M' + (kx + 50) + ' ' + (up ? 300 : 330) + ' q14 30 10 64" stroke="#B9A9A0" stroke-width="5" stroke-linecap="round" fill="none" opacity=".7"/>' + (!up ? lines(kx, 432, 22, 36, 5, PI * 1.1, .9) : '') : '') +
                typeText(t, .1, 'chop chop!', 256, 74, '#FF9A3C', 56, { cps: 12, wave: true }) + (twirl >= 1 ? sparks(370, 260, P(t, 2.5, 3), 5, 30, 80) : ''));
        }
    }
];
REG.cooking = { title: 'Cooking pack', star: 'Chef Harsh', list: COOKING };
