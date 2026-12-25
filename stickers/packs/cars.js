/* CARS & DRIVING: racer jacket and cap. The wheel/keys/nozzle are held in the hand; in the car scenes Harsh sits behind the door with both hands on the wheel. */
const Cr = (t, o) => harsh(Object.assign({ fit: 'racer', hat: 'cap', s: .86, y: 494, t }, o));
const wheelArt = (rot = 0, r = 62) => '<g transform="rotate(' + f(rot) + ')"><circle r="' + r + '" fill="none" stroke="' + INK + '" stroke-width="22"/><circle r="' + r + '" fill="none" stroke="#3A3A48" stroke-width="14"/>' +
    '<path d="M' + (-r) + ' 0 H' + r + ' M0 0 V' + r + '" stroke="' + INK + '" stroke-width="14"/><path d="M' + (-r) + ' 0 H' + r + ' M0 0 V' + r + '" stroke="#5E6B7A" stroke-width="8"/><circle r="18" fill="#5E6B7A" class="o" style="stroke-width:3.5"/><circle r="8" fill="#E8504A"/>' +
    '<path d="M' + (-r + 2) + ' -16 q-6 16 0 32" stroke="#E8504A" stroke-width="6" fill="none"/><path d="M-8 ' + (-r - 2) + ' h16" stroke="#E8504A" stroke-width="8" stroke-linecap="round"/></g>';
/* hands at 9 and 3 o'clock of a wheel centred at (wx, wy), turned by rot degrees */
const wheelHands = (wx, wy, rot = 0, r = 62) => { const a = rot * PI / 180, lx = wx - Math.cos(a) * r, ly = wy - Math.sin(a) * r, rx = wx + Math.cos(a) * r, ry = wy + Math.sin(a) * r;
    return { armR: reach('R', rx, ry, { hand: 'fist', hold: '<g transform="translate(' + f(-Math.cos(a) * r) + ' ' + f(-Math.sin(a) * r) + ')">' + wheelArt(rot, r) + '</g>', holdRot: 0, holdDy: 0 }), armL: reach('L', lx, ly, { hand: 'fist' }) }; };
const carKeys = (spin = 0) => '<g transform="rotate(' + f(spin) + ')"><circle cx="0" cy="18" r="16" fill="none" stroke="' + INK + '" stroke-width="8"/><circle cx="0" cy="18" r="16" fill="none" stroke="#C9CDD4" stroke-width="4"/>' +
    '<rect x="-15" y="34" width="30" height="40" rx="10" fill="#2B2B33" class="o" style="stroke-width:3"/><circle cx="0" cy="48" r="5" fill="#E8504A"/><path d="M-6 74 h12 v34 l-4 4 l-4 -4 v-6 h-4 v-6 h4Z" fill="#C9CDD4" class="o" style="stroke-width:3"/></g>';
const nozzle = '<path d="M-14 -10 h40 l30 -16 l6 8 l-30 20 h-20 v34 h-26Z" fill="#2B8A4A" class="o"/><path d="M10 26 q40 40 0 90" stroke="' + INK + '" stroke-width="12" fill="none"/><path d="M10 26 q40 40 0 90" stroke="#3A3A48" stroke-width="7" fill="none"/>';
const pump = (x, y, amount) => '<g transform="translate(' + x + ' ' + y + ')"><rect x="-60" y="-200" width="120" height="210" rx="14" fill="#E8504A" class="o"/><rect x="-46" y="-184" width="92" height="56" rx="8" fill="#1E1B2E"/>' +
    '<text x="0" y="-146" text-anchor="middle" font-family="DM Mono" font-weight="700" font-size="26" fill="#7DD181">$' + amount + '</text><rect x="-46" y="-116" width="92" height="22" rx="5" fill="#fff" opacity=".85"/><text x="0" y="-99" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="16" fill="#E8504A">FUEL</text>' +
    '<rect x="-70" y="6" width="140" height="18" rx="5" fill="#9AA3AE" class="o"/></g>';
/* a round little car seen from the side; the window is open so Harsh shows through */
const carBody = (x, y, tilt = 0, wheelSpin = 0, col = '#E8504A') => '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(tilt) + ')"><path d="M136 -54 L118 -104 L132 -108 L156 -54Z" fill="#BDE6FB" fill-opacity=".7" class="o" style="stroke-width:4"/><path d="M128 -96 l6 18" stroke="#fff" stroke-width="5" stroke-linecap="round"/>' +
    '<path d="M-170 20 C-176 -30 -150 -50 -100 -54 L130 -56 C170 -50 186 -30 180 20 C180 44 160 52 140 52 H-150 C-166 52 -172 40 -170 20Z" fill="' + col + '" class="o"/><path d="M-150 -50 Q-40 -60 120 -54" stroke="#fff" stroke-width="5" fill="none" opacity=".45" stroke-linecap="round"/><path d="M-150 -6 H170" stroke="#fff" stroke-width="10" opacity=".9"/><path d="M-150 8 H170" stroke="#fff" stroke-width="4" opacity=".6"/><circle cx="160" cy="-30" r="12" fill="#FFF1A8" class="o" style="stroke-width:3"/><rect x="-176" y="-34" width="14" height="20" rx="4" fill="#F2545B" class="o" style="stroke-width:3"/>' +
    '<text x="30" y="34" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="30" fill="#fff">07</text>' +
    [-108, 110].map(wx => '<g transform="translate(' + wx + ' 52) rotate(' + f(wheelSpin) + ')"><circle r="36" fill="#2B2B33" class="o"/><circle r="17" fill="#C9CDD4" class="o" style="stroke-width:3"/><path d="M0 -17 V17 M-17 0 H17" stroke="' + INK + '" stroke-width="3"/></g>').join('') + '</g>';
const smokeTrail = (t, x, y, k = 1, dir = -1) => [0, 1, 2, 3, 4].map(i => { const p = (t * 2 + i / 5) % 1; return '<circle cx="' + f(x + dir * p * 160) + '" cy="' + f(y - p * 40 + wave(p, 2, 6, i)) + '" r="' + f((16 + p * 40) * k) + '" fill="#E4E1DD" stroke="' + INK + '" stroke-width="3" opacity="' + f((1 - p) * .9) + '"/>'; }).join('');
/* Harsh sitting in the car: small, both hands on a small wheel */
const driver = (t, o) => Cr(t, Object.assign({ s: .56, shadow: false, legL: [0, 0], legR: [0, 0] }, o, { y: 432 }));

const CARS = [
    {
        /* drives in from the left, yanks the wheel, the car swings sideways into a drift with tire smoke and skid marks, stops; he pops the cap brim up */
        key: 'drift', label: 'drift king', dur: 3.4, draw(t) {
            const x = t < 1 ? lerp(-200, 220, P(t, 0, 1, 'out')) : t < 2 ? 220 + Math.sin(P(t, 1, 2) * PI) * 50 : 220;
            const tilt = t >= .8 && t < 2 ? Math.sin(P(t, .8, 2) * PI) * -12 : 0;
            const turn = t >= .8 && t < 2 ? Math.sin(P(t, .8, 2) * PI) * 70 : 0;
            const drifting = t >= .9 && t < 2.1;
            const done = t >= 2.1;
            const skid = t >= 1 ? '<path d="M' + f(x - 360) + ' 478 Q' + f(x - 160) + ' 470 ' + f(x - 60) + ' 482" stroke="#3A3A48" stroke-width="10" fill="none" opacity=".3" stroke-linecap="round"/>' : '';
            const wh = wheelHands(256, 330, turn, 38);
            return frame(skid + (drifting ? smokeTrail(t, x - 140, 440, 1, -1) : '') + '<g transform="translate(' + f(x - 220) + ' 0)">' +
                '<g transform="translate(' + f(20) + ' 0) rotate(' + f(tilt) + ' 220 430)">' + driver(t, Object.assign({ x: 236, y: 400, eyes: drifting ? 'big' : done ? 'smug' : 'open', mouth: drifting ? 'grin' : done ? 'smirk' : 'smile', brows: drifting ? 'focus' : 'up', headRot: -turn * .1, hat: { type: 'cap', txt: 'H' }, glasses: done ? { type: 'shades', dy: (1 - P(t, 2.1, 2.4, 'out')) * -40 } : null }, wh)) + '</g>' +
                carBody(220, 420, tilt, t * 900) + '</g>' + (drifting ? lines(x + 100, 460, 30, 60, 6, PI, .7) : '') + stamp(t, 1.3, 'DRIFT KING', 256, 90, '#E8504A', 62, -5), drifting ? 2 : 0, t);
        }
    },
    {
        /* spins the car keys on one finger (whirl blur), tosses, catches, thumbs at the keys: let's ride */
        key: 'keys', label: "let's ride", dur: 3, draw(t) {
            const spin = t < 1.3, toss = t >= 1.3 && t < 1.9, caught = t >= 1.9;
            const tp = P(t, 1.3, 1.9);
            const keyOnHand = spin ? carKeys(t * 1600) : caught ? '<g transform="rotate(-150)">' + carKeys(0) + '</g>' : '';
            const keysAir = toss ? '<g transform="translate(' + f(360) + ' ' + f(200 - Math.sin(tp * PI) * 150) + ') rotate(' + f(tp * 720) + ')">' + carKeys(0) + '</g>' : '';
            return frame(Cr(t, {
                eyes: spin ? 'smug' : toss ? 'open' : 'happy', ly: toss ? -14 : 0, lx: toss ? 8 : 6, mouth: spin ? 'smirk' : toss ? 'o' : 'grin', brows: 'up',
                armR: spin ? reach('R', 360, 240, { hand: 'point', hold: '<g transform="translate(0 -40)">' + keyOnHand + '</g>' }) : toss ? reach('R', 370, 270, { hand: 'open' }) : reach('R', 360, 260, { hand: 'fist', hold: keyOnHand }),
                armL: caught ? [K(t, [[1.9, 20], [2.1, 150, 'back']]), { hand: 'thumb', front: true }] : [10, { hand: 'fist' }]
            }) + keysAir + (spin ? '<circle cx="' + f(256 + (360 - 256) * .86) + '" cy="' + f(494 + (200 - 482) * .86) + '" r="40" fill="none" stroke="#C9CDD4" stroke-width="4" stroke-dasharray="10 12" opacity=".7" transform="rotate(' + f(t * 900) + ' ' + f(256 + 104 * .86) + ' ' + f(494 - 282 * .86) + ')"/>' : '') +
                (caught ? stamp(t, 2.0, "let's ride", 256, 84, '#E8504A', 58, -5) : sfx(t, .1, 1.2, 'jingle', 140, 150, '#9AA3AE', 30, -8)));
        }
    },
    {
        /* stuck in traffic: drums fingers on the wheel, sighs, then smashes his head on the horn: HOOONK, the car shakes */
        key: 'honk', label: 'HONK', dur: 3.4, draw(t) {
            const wait = t < 1.6, slam = t >= 1.6 && t < 1.75, honk = t >= 1.75 && t < 2.8, up = t >= 2.8;
            const drum = wait ? Math.floor(t * 8) % 2 : 0;
            const headDy = slam ? P(t, 1.6, 1.75, 'in') * 100 : honk ? 100 : up ? 100 * (1 - P(t, 2.8, 3.0)) : 0;
            const wh = wheelHands(256, 330, 0, 38);
            const brake = '<rect x="380" y="20" width="110" height="60" rx="16" fill="#2B2B33" class="o"/><circle cx="410" cy="50" r="14" fill="#F2545B"/><circle cx="460" cy="50" r="14" fill="#F2545B"/>';
            return frame(brake + '<g transform="translate(' + f(honk ? wave(t, 20, 4) : 0) + ' 0)"><g transform="translate(20 0)">' + driver(t, Object.assign({ x: 236, y: 400, eyes: wait ? 'sleepy' : honk ? 'xd' : 'sleepy', mouth: wait ? (t > 1 ? 'o' : 'flat') : 'flat', brows: 'flat', headDy, headRot: wait ? wave(t, 1, 3) : 0 }, wh, wait ? { armL: reach('L', 218, 330 - drum * 10, { hand: 'point' }) } : {})) + '</g>' + carBody(220, 420, honk ? wave(t, 18, 1.5) : 0, 0) + '</g>' +
                (wait && t > 1.0 ? sfx(t, 1.0, 1.6, 'sigh...', 380, 220, '#9AA3AE', 30, 6) : '') + (honk ? lines(256, 320, 90, 140, 10, t * 3, 1) + stamp(t, 1.8, 'HOOONK', 256, 140, '#FFB020', 76, -6) : '') + (wait ? typeText(t, .05, 'tap tap tap', 140, 200, '#9AA3AE', 26, { cps: 10 }) : ''), honk ? 4 : 0, t);
        }
    },
    {
        /* fills up: nozzle in hand, the pump's $ counter spins faster and faster, his face drains, wallet flies off with tiny wings */
        key: 'fuel', label: 'my wallet', dur: 3.4, draw(t) {
            const amt = Math.floor(Math.pow(P(t, .2, 2.2), 2.2) * 999);
            const shock = t >= 1.6;
            const wallet = t >= 2.2 ? (() => { const p = P(t, 2.2, 3.4); const wx = 350 + p * 120, wy = 420 - p * 360; return '<g transform="translate(' + f(wx) + ' ' + f(wy) + ') rotate(' + f(wave(t, 3, 10)) + ')"><path d="M-14 -6 q-26 ' + f(-20 + wave(t, 12, 16)) + ' -40 ' + f(-4 + wave(t, 12, 10)) + ' q16 12 40 10Z M14 -6 q26 ' + f(-20 + wave(t, 12, 16)) + ' 40 ' + f(-4 + wave(t, 12, 10)) + ' q-16 12 -40 10Z" fill="#fff" class="o" style="stroke-width:3"/><rect x="-26" y="-14" width="52" height="34" rx="6" fill="#8A5A3C" class="o" style="stroke-width:3.5"/><path d="M8 0 h18 v12 h-18Z" fill="#6E452E" class="o" style="stroke-width:2.5"/></g>'; })() : '';
            return frame(pump(100, 470, String(amt).padStart(3, '0')) + Cr(t, {
                x: 300, eyes: shock ? 'shock' : 'open', lx: -10, ly: -6, mouth: shock ? 'wobble' : 'smile', brows: shock ? 'worried' : undefined, blush: shock ? 0 : 1, sweat: shock, sweatDy: P(t, 1.6, 3) * 40,
                armL: reach('L', 160, 360, { hand: 'fist', hold: '<g transform="scale(-1 1)">' + nozzle + '</g>' }), armR: shock ? [30, { hand: 'open' }] : [10, { hand: 'fist' }],
                body: shock ? '<rect x="100" y="140" width="320" height="200" fill="#B8D8F0" opacity="0" />' : ''
            }) + wallet + (t >= 2.2 ? typeText(t, 2.3, 'bye wallet', 220, 84, '#8A5A3C', 40, { cps: 14 }) : '') + (amt > 500 ? sfx(t, 1.6, 3.4, '$$$', 140, 150, '#2B8A4A', 40, -8) : ''), shock && t < 2 ? 1.5 : 0, t);
        }
    },
    {
        /* steering wheel in hand, mimes racing: leans into the turns, speed lines rush past, the cap blows off backwards; VROOM */
        key: 'vroom', label: 'vroom', dur: 3, draw(t) {
            const turn = wave(t, .7, 50);
            const lean = turn * .18;
            const cap = P(t, 1.6, 2.4), capOff = t >= 1.6;
            const wh = wheelHands(256, 390, turn);
            const speed = [0, 1, 2, 3, 4, 5, 6].map(i => { const p = (t * 3 + i / 7) % 1; const y = 60 + i * 64; return '<path d="M' + f(560 - p * 700) + ' ' + y + ' h' + f(60 + rnd(i) * 80) + '" stroke="#C9CDD4" stroke-width="6" stroke-linecap="round" opacity="' + f(Math.sin(p * PI) * .9) + '"/>'; }).join('');
            const capFly = capOff && cap < 1 ? '<g transform="translate(' + f(256 - cap * 330) + ' ' + f(150 - Math.sin(cap * PI) * 110) + ') rotate(' + f(-cap * 540) + ') scale(.7) translate(-256 -130)">' + hatArt({ type: 'cap' }) + '</g>' : '';
            return frame(speed + Cr(t, Object.assign({ rot: lean, eyes: 'big', mouth: capOff ? 'laugh' : 'grin', brows: 'focus', hat: capOff ? null : 'cap', headRot: -lean }, wh)) + capFly + stamp(t, .3, 'VROOM', 256, 84, '#E8504A', 80, -4), 2, t);
        }
    },
    {
        /* a speed camera flashes: he freezes mid-grin in the flash, then winks and pulls the shades down: worth it */
        key: 'flash', label: 'worth it', dur: 3.2, draw(t) {
            const flash = t >= .8 && t < 1.0;
            const after = t >= 1.2;
            const wh = wheelHands(256, 330, 0, 38);
            const cam = '<g transform="translate(430 120)"><rect x="-6" y="0" width="12" height="160" fill="#9AA3AE" class="o" style="stroke-width:3"/><rect x="-44" y="-40" width="88" height="56" rx="10" fill="#FFD23F" class="o"/><circle cx="-12" cy="-12" r="14" fill="#1E1B2E" class="o" style="stroke-width:3"/><circle cx="-12" cy="-12" r="6" fill="' + (flash ? '#fff' : '#7FB8E8') + '"/><circle cx="22" cy="-24" r="5" fill="#F2545B"/></g>';
            const x = t < 1.0 ? lerp(-120, 220, P(t, 0, 1.0)) : 220;
            return frame(cam + '<g transform="translate(' + f(x - 220) + ' 0)"><g transform="translate(20 0)">' + driver(t, Object.assign({ x: 236, y: 400, eyes: flash ? 'shock' : after ? ['closed', 'open'] : 'happy', mouth: flash ? 'grin' : after ? 'smirk' : 'grin', brows: after ? 'raise' : 'up', glasses: after ? { type: 'shades', dy: lerp(-40, 0, P(t, 1.4, 1.7, 'out')) } : null }, wh)) + '</g>' + carBody(220, 420, 0, t * 900) + '</g>' +
                (flash ? '<rect width="512" height="512" fill="#fff" opacity="' + f(.9 * (1 - P(t, .8, 1.0))) + '"/>' : '') + (t < .8 ? lines(40, 420, 20, 40, 5, PI, .6) : '') + (after ? stamp(t, 1.8, 'worth it', 256, 90, '#E8504A', 60, -5) + sfx(t, 1.2, 1.6, '*wink*', 380, 230, INK, 28, 8) : sfx(t, .8, 1.2, 'FLASH', 400, 230, '#FFB020', 34, 8)));
        }
    }
];
REG.cars = { title: 'Cars & driving pack', star: 'Racer Harsh', list: CARS };
