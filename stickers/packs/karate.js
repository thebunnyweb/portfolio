/* KARATE: white gi, black belt, red headband that flutters. Hands switch between fist, knife-hand (flat) and open as the moves need. */
const Kt = (t, o) => harsh(Object.assign({ fit: 'gi', hat: 'headband', s: .86, y: 494, t }, o));
const plank = (x, y, rot = 0, broken = 0, k = 0) => {
    const half = (sx, ang) => '<g transform="translate(' + f(sx * k * 40) + ' ' + f(k * 30) + ') rotate(' + f(ang * k) + ')"><path d="M' + (sx < 0 ? -90 : 0) + ' -14 H' + (sx < 0 ? 0 : 90) + ' V14 H' + (sx < 0 ? -90 : 0) + 'Z" fill="#E8B878" class="o" style="stroke-width:4"/>' +
        '<path d="M' + (sx < 0 ? -80 : 8) + ' -4 h' + (sx < 0 ? 60 : 60) + ' M' + (sx < 0 ? -70 : 18) + ' 6 h40" stroke="#C99558" stroke-width="3" stroke-linecap="round"/></g>';
    return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot) + ')">' + (broken ? half(-1, -28) + half(1, 28) + '<path d="M-4 -14 l6 8 l-6 6 l6 8 l-4 6" stroke="' + INK + '" stroke-width="3" fill="none"/>' : '<rect x="-90" y="-14" width="180" height="28" rx="3" fill="#E8B878" class="o" style="stroke-width:4"/><path d="M-80 -4 h120 M-60 6 h100" stroke="#C99558" stroke-width="3" stroke-linecap="round"/>') + '</g>';
};
const blocks = (x, y) => '<rect x="' + (x - 112) + '" y="' + y + '" width="44" height="60" rx="4" fill="#9AA3AE" class="o"/><rect x="' + (x + 68) + '" y="' + y + '" width="44" height="60" rx="4" fill="#9AA3AE" class="o"/>';
const fly = (x, y, t, wing = 0) => '<g transform="translate(' + f(x) + ' ' + f(y) + ')"><ellipse cx="0" cy="0" rx="9" ry="7" fill="#3A3A48"/><ellipse cx="-5" cy="-7" rx="7" ry="4" fill="#fff" opacity=".8" transform="rotate(' + f(-30 + wave(t, 30, 30) * (1 - wing)) + ')"/><ellipse cx="5" cy="-7" rx="7" ry="4" fill="#fff" opacity=".8" transform="rotate(' + f(30 - wave(t, 30, 30) * (1 - wing)) + ')"/></g>';
const chopsticks = (gap) => '<path d="M-5 10 L' + f(-5 - gap) + ' -96 M5 10 L' + f(5 + gap) + ' -96" stroke="' + INK + '" stroke-width="11" stroke-linecap="round"/><path d="M-5 10 L' + f(-5 - gap) + ' -96 M5 10 L' + f(5 + gap) + ' -96" stroke="#B5763F" stroke-width="6" stroke-linecap="round"/>';
const whoosh = (x, y, r, a0, a1, op = 1) => op <= 0 ? '' : '<path d="M' + f(x + r * Math.cos(a0)) + ' ' + f(y + r * Math.sin(a0)) + ' A' + r + ' ' + r + ' 0 0 1 ' + f(x + r * Math.cos(a1)) + ' ' + f(y + r * Math.sin(a1)) + '" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity="' + f(op) + '"/><path d="M' + f(x + (r - 14) * Math.cos(a0 + .3)) + ' ' + f(y + (r - 14) * Math.sin(a0 + .3)) + ' A' + (r - 14) + ' ' + (r - 14) + ' 0 0 1 ' + f(x + (r - 14) * Math.cos(a1)) + ' ' + f(y + (r - 14) * Math.sin(a1)) + '" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity="' + f(op * .6) + '"/>';

const KARATE = [
    {
        /* breathes in (chest puffs), raises a knife-hand high, HI-YAH chop: the plank snaps in two with splinters; he bows calmly */
        key: 'chop', label: 'hi-yah', dur: 3.2, draw(t) {
            const breathe = t < .8, raise = t >= .8 && t < 1.2, hit = t >= 1.2 && t < 1.35, after = t >= 1.35;
            const sqz = breathe ? 1 + Math.sin(P(t, 0, .8) * PI) * .04 : 1;
            const handA = breathe ? 20 : raise ? lerp(20, 175, P(t, .8, 1.1, 'out')) : hit ? lerp(175, 60, P(t, 1.2, 1.3, 'in')) : 60;
            const brk = after ? P(t, 1.35, 1.6, 'out') : 0;
            const bow = P(t, 2.2, 2.5, 'io') * (1 - P(t, 2.9, 3.2));
            const chips = after && t < 2 ? [0, 1, 2, 3, 4, 5].map(i => { const p = P(t, 1.35, 2); const a = -PI / 2 + (i - 2.5) * .5; return '<rect x="' + f(336 + Math.cos(a) * p * 140) + '" y="' + f(426 + Math.sin(a) * p * 120 + p * p * 100) + '" width="10" height="5" fill="#E8B878" stroke="' + INK + '" stroke-width="2" transform="rotate(' + (i * 50 + p * 400) + ' ' + f(336 + Math.cos(a) * p * 140) + ' ' + f(426 + Math.sin(a) * p * 120) + ')" opacity="' + f(1 - p) + '"/>'; }).join('') : '';
            return frame(blocks(336, 440) + plank(336, 426, 0, after, brk) + Kt(t, {
                x: 220, eyes: breathe ? 'closed' : raise ? 'open' : hit ? 'xd' : bow > .3 ? 'closed' : 'happy', brows: raise || hit ? 'angry' : undefined, mouth: breathe ? 'o' : raise ? 'flat' : hit ? 'scream' : 'smile',
                sq: sqz, headRot: bow * 20, headDy: bow * 20, rot: bow * 10,
                armR: [handA, { hand: 'flat', front: true }], armL: bow > .1 ? [150, { hand: 'flat', front: true, len: 74 }] : [-20, { hand: 'fist' }],
                legL: [-10, 0], legR: [14, 0]
            }) + (hit ? whoosh(260, 340, 150, -PI * .8, -PI * .15, 1) + lines(336, 420, 40, 80, 9, 0, 1) : '') + chips +
                (raise ? typeText(t, .85, 'hi...', 256, 80, INK, 40, { cps: 10 }) : '') + stamp(t, 1.25, 'HI-YAH!', 256, 84, '#E63B3B', 76, -6), hit ? 6 : 0, t);
        }
    },
    {
        /* a fly buzzes around his head; his eyes follow it; with chopsticks, snap, he catches it mid-air; it's dizzy; he lets it go */
        key: 'fly', label: 'too easy', dur: 3.4, draw(t) {
            const buzz = t < 1.6, caught = t >= 1.6;
            const fx = 256 + Math.sin(t * 5.3) * 150, fy = 200 + Math.sin(t * 8.1) * 70;
            const [cx, cy] = [430, 340];
            const snap = P(t, 1.45, 1.6, 'in');
            const handPos = buzz ? [lerp(330, cx, snap), lerp(400, cy + 20, snap)] : [cx, cy + 20];
            const flyPos = caught ? [handPos[0] - 0, handPos[1] - 70 + 70] : [fx, fy];
            const release = P(t, 2.7, 3.4);
            const caughtFly = '<g transform="translate(' + f(25 * Math.sin(.44)) + ' -100) rotate(-40) scale(1.9)">' + fly(0, 0, t, 1) + [0, 1, 2].map(i => '<circle cx="' + f(Math.cos(t * 10 + i * 2.1) * 16) + '" cy="' + f(-18 + Math.sin(t * 10 + i * 2.1) * 5) + '" r="3" fill="#FFD23F"/>').join('') + '</g>';
            const flyNow = release > 0 ? '<g transform="translate(' + f(436 + release * 120) + ' ' + f(250 - release * 200 + wave(t, 6, 8)) + ') scale(1.6)">' + fly(0, 0, t) + '</g>' : caught ? '' : '<g transform="translate(' + f(fx) + ' ' + f(fy) + ') scale(1.6)">' + fly(0, 0, t) + '</g>';
            const lx = buzz ? clamp((fx - 256) / 12, -10, 10) : 10, ly = buzz ? clamp((fy - 240) / 10, -10, 6) : 6;
            return frame(Kt(t, {
                eyes: buzz ? 'open' : release > 0 ? 'happy' : 'smug', lx, ly, brows: buzz ? 'focus' : 'up', mouth: buzz ? 'flat' : 'smirk', headRot: buzz ? clamp((fx - 256) / 30, -6, 6) : 4,
                armR: reach('R', handPos[0], handPos[1], { hold: '<g transform="rotate(40)">' + chopsticks(caught && release <= 0 ? 0 : 6) + (caught && release <= 0 ? caughtFly : '') + '</g>', holdRot: 0 }), armL: [-6, { hand: 'fist' }]
            }) + flyNow + (buzz ? '<path d="M' + f(fx - 30) + ' ' + f(fy + 6) + ' q8 -8 16 0" stroke="#9AA3AE" stroke-width="3" fill="none"/>' : '') + (caught && t < 1.8 ? lines(440, 250, 30, 56, 8, 0, 1) + sfx(t, 1.6, 2, 'SNAP', 400, 170, INK, 40, 8) : '') +
                (caught ? stamp(t, 1.9, 'too easy', 220, 80, '#E63B3B', 54, -5) : ''), 0, t);
        }
    },
    {
        /* KIAI: deep stance, fists chambered, a punch with a shockwave ring and wind lines; his hair blows back */
        key: 'punch', label: 'kiai', dur: 2.8, draw(t) {
            const charge = t < .9, strike = t >= .9 && t < 1.5, hold = t >= 1.5;
            const pull = charge ? P(t, 0, .9) : 0, ext = strike ? P(t, .9, 1.0, 'out') : hold ? 1 : 0;
            const ring = P(t, 1.0, 1.6);
            return frame((ring > 0 && ring < 1 ? '<ellipse cx="460" cy="350" rx="' + f(20 + ring * 140) + '" ry="' + f(30 + ring * 220) + '" fill="none" stroke="#fff" stroke-width="' + f(14 * (1 - ring)) + '" opacity="' + f(1 - ring) + '"/>' : '') +
                (strike || hold ? [0, 1, 2, 3, 4].map(i => { const p = (t * 3 + i / 5) % 1; return '<path d="M' + f(80 - p * 80) + ' ' + (180 + i * 60) + ' h' + f(60 + rnd(i) * 40) + '" stroke="#C9CDD4" stroke-width="5" stroke-linecap="round" opacity="' + f(Math.sin(p * PI) * .8) + '"/>'; }).join('') : '') +
                Kt(t, {
                    x: 200, eyes: charge ? 'closed' : 'open', brows: 'angry', mouth: charge ? 'teeth' : strike ? 'scream' : 'flat', sq: charge ? 1 - pull * .05 : 1, y: 494, red: charge ? pull * .3 : 0,
                    armR: [lerp(lerp(40, 10, pull), 96, ext), { hand: 'fist', len: lerp(84, 116, ext), front: ext > .5 }], armL: [lerp(30, 60, ext), { hand: 'fist', len: 70 }],
                    legL: [-22, 0], legR: [22, 0], headRot: strike ? -4 : 0, sweat: charge && pull > .5
                }) + (strike && t < 1.2 ? lines(380, 340, 30, 70, 8, 0, 1) : '') + stamp(t, .95, 'KIAI!', 256, 84, '#E63B3B', 84, -6), strike && t < 1.2 ? 6 : charge ? pull * 2 : 0, t);
        }
    },
    {
        /* tightens his black belt with a sharp tug (it whips), adjusts the headband, a sparkle on the belt: sensei mode */
        key: 'belt', label: 'sensei mode', dur: 3, draw(t) {
            const tug = t < 1.2, band = t >= 1.2 && t < 2.0, pose = t >= 2.0;
            const pullK = tug ? Math.abs(Math.sin(P(t, .2, 1.2) * PI * 2)) : 0;
            return frame(Kt(t, {
                eyes: tug ? 'closed' : band ? 'open' : 'smug', mouth: tug ? 'teeth' : pose ? 'smirk' : 'flat', brows: pose ? 'up' : 'focus', sq: tug ? 1 - pullK * .03 : 1,
                armR: tug ? reach('R', 300 + pullK * 40, 400, { hand: 'fist' }) : band ? reach('R', 360, 190, { hand: 'pinch' }) : [-10, { hand: 'fist' }],
                armL: tug ? reach('L', 212 - pullK * 40, 400, { hand: 'fist' }) : band ? reach('L', 150, 190, { hand: 'pinch' }) : [160, { hand: 'thumb', front: true }]
            }) + (tug ? lines(256, 410, 70, 90, 6, 0, pullK) : '') + (pose ? twinkle(276, 420, 16, Math.sin(P(t, 2.0, 2.5) * PI)) + stamp(t, 2.05, 'sensei mode', 256, 84, '#2B2B33', 50, -4) : '') + sfx(t, .3, .7, 'TUG', 400, 300, INK, 34, 10) + sfx(t, .8, 1.2, 'TUG', 110, 300, INK, 34, -10), 0, t);
        }
    },
    {
        /* jumps up, spinning kick (scaled rotation + a whoosh arc), lands in a pose; the headband ribbon catches up a beat later */
        key: 'kick', label: 'spin kick', dur: 3, draw(t) {
            const jump = P(t, .3, 1.3), air = t >= .3 && t < 1.3 ? Math.sin(jump * PI) * 140 : 0;
            const spin = t >= .3 && t < 1.3 ? E.io(jump) * 360 : 0;
            const land = t >= 1.3 && t < 1.5;
            const back = spin > 120 && spin < 240;
            return frame((t >= .5 && t < 1.2 ? whoosh(256, 330 - air, 190, -PI * .1, PI * .9, 1 - P(t, .9, 1.2)) : '') + Kt(t, {
                view: back ? 'back' : 'front', air, sq: land ? .9 : t < .3 ? 1 - P(t, .1, .3) * .08 : 1,
                eyes: t < .3 ? 'open' : air > 0 ? 'closed' : 'smug', brows: 'angry', mouth: air > 0 ? 'scream' : 'smirk',
                legR: air > 0 ? [lerp(0, 90, Math.sin(jump * PI)), 40] : t >= 1.5 ? [20, 0] : [0, 0], legL: air > 0 ? [-20, 20] : t >= 1.5 ? [-20, 0] : [0, 0],
                armL: air > 0 ? [70, { hand: 'fist' }] : t >= 1.5 ? [120, { hand: 'flat', front: true }] : [-10, { hand: 'fist' }], armR: air > 0 ? [100, { hand: 'fist' }] : t >= 1.5 ? [40, { hand: 'fist' }] : [-10, { hand: 'fist' }],
                x: 256 + (spin ? Math.sin(spin * PI / 180) * 20 : 0)
            }) + (land ? lines(256, 486, 60, 100, 8, PI, 1) + puff(170, 480, 20, .8) + puff(342, 480, 20, .8) : '') + (t >= 1.5 ? stamp(t, 1.55, 'WATAA!', 256, 84, '#E63B3B', 76, -6) : ''), land ? 4 : 0, t);
        }
    },
    {
        /* meditates on a cushion, floating; zen hum; a pillow fight... no: a tiny bird lands on his head, he stays still, one eye opens */
        key: 'zen', label: 'inner peace', dur: 3.6, draw(t) {
            const hover = 30 + wave(t, .6, 8);
            const bird = P(t, .6, 1.6, 'out');
            const bx = lerp(520, 256, bird), by = lerp(40, 92 - hover + 30, bird) + (bird < 1 ? Math.sin(bird * PI * 3) * 20 : 0);
            const peek = t >= 2.2 && t < 3.0;
            const birdArt = '<g transform="translate(' + f(bx) + ' ' + f(by) + ')"><ellipse cx="0" cy="0" rx="22" ry="18" fill="#7FB8E8" class="o" style="stroke-width:3.5"/><circle cx="8" cy="-6" r="3" fill="' + INK + '"/><path d="M18 -2 l10 3 l-10 3Z" fill="#FFB020" class="o" style="stroke-width:2"/><path d="M-6 ' + (bird < 1 ? -4 : 0) + ' q-14 ' + (bird < 1 ? f(-14 + wave(t, 12, 14)) : 6) + ' -24 2" fill="#5E9AD0" class="o" style="stroke-width:3"/><path d="M-4 18 v8 M4 18 v8" stroke="#FFB020" stroke-width="3"/></g>';
            return frame('<ellipse cx="256" cy="480" rx="' + f(90 - hover) + '" ry="9" fill="rgba(58,26,24,.12)"/>' + Kt(t, {
                air: hover, shadow: false, eyes: peek ? ['closed', 'open'] : 'closed', lx: peek ? -6 : 0, ly: peek ? -10 : 0, mouth: 'smile', brows: peek ? 'raise' : undefined,
                legL: [-80, 30], legR: [80, 30], armL: [40, { hand: 'pinch' }], armR: [40, { hand: 'pinch' }],
                behind: '<ellipse cx="256" cy="478" rx="110" ry="26" fill="#9B7BE0" class="o"/>'
            }) + birdArt + [0, 1, 2].map(i => { const p = (t * .5 + i / 3) % 1; return '<text class="word" x="' + f(90 + i * 160) + '" y="' + f(300 - p * 140) + '" font-size="34" fill="#9B7BE0" opacity="' + f(Math.sin(p * PI) * .7) + '">♪</text>'; }).join('') +
                (t >= 1.7 ? typeText(t, 1.7, 'inner peace', 256, 76, '#9B7BE0', 44, { cps: 14 }) : typeText(t, .05, 'ommm', 256, 76, '#9B7BE0', 40, { cps: 6 })));
        }
    }
];
REG.karate = { title: 'Karate pack', star: 'Sensei Harsh', list: KARATE };
