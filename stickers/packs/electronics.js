/* ELECTRONICS: teal tee with a chip print, goggles. Soldering iron, multimeter probes, a tiny robot: all held in the hand. */
const El = (t, o) => harsh(Object.assign({ fit: 'tech', hat: 'goggles', s: .86, y: 494, t }, o));
const iron = (hot = 1) => '<g transform="translate(0 30) rotate(180)"><rect x="-11" y="-6" width="22" height="64" rx="10" fill="#2F6E6A" class="o"/><path d="M-6 12 h12 M-6 24 h12 M-6 36 h12" stroke="#BFE3DE" stroke-width="3"/><rect x="-5" y="-40" width="10" height="36" fill="#C9CDD4" class="o" style="stroke-width:3"/><path d="M-4 -40 L0 -60 L4 -40Z" fill="' + (hot ? '#FF8A3C' : '#9AA3AE') + '" class="o" style="stroke-width:2.5"/></g>';
const board = (x, y, lit = 0, t = 0) => '<g transform="translate(' + x + ' ' + y + ')"><rect x="-110" y="-20" width="220" height="40" rx="6" fill="#2E8A57" class="o"/>' +
    [[-80, '#1E1B2E', 30], [-30, '#C9A227', 16], [20, '#1E1B2E', 26], [70, '#9AA3AE', 18]].map(([cx, c, w]) => '<rect x="' + (cx - w / 2) + '" y="-34" width="' + w + '" height="18" rx="3" fill="' + c + '" class="o" style="stroke-width:3"/>').join('') +
    '<path d="M-100 8 H-40 V0 H40 M50 8 H100" stroke="#7DD181" stroke-width="3" fill="none"/>' + [-90, -60, 0, 60, 90].map(cx => '<circle cx="' + cx + '" cy="8" r="3.5" fill="#E8D7A0"/>').join('') +
    '<circle cx="96" cy="-6" r="9" fill="' + (lit ? '#FF4D4D' : '#7A2E2E') + '" class="o" style="stroke-width:3"/>' + (lit ? '<circle cx="96" cy="-6" r="' + f(20 + wave(t, 6, 4)) + '" fill="#FF4D4D" opacity=".25"/>' : '') + '</g>';
const meter = (x, y, val, col = '#7DD181') => '<g transform="translate(' + x + ' ' + y + ')"><rect x="-44" y="-64" width="88" height="128" rx="14" fill="#FFD23F" class="o"/><rect x="-32" y="-52" width="64" height="38" rx="6" fill="#1E1B2E"/><text x="0" y="-25" text-anchor="middle" font-family="DM Mono" font-weight="700" font-size="20" fill="' + col + '">' + val + '</text>' +
    '<circle cx="0" cy="18" r="20" fill="#3A3A48" class="o" style="stroke-width:3"/><path d="M0 18 L10 6" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="-22" cy="50" r="6" fill="#F2545B"/><circle cx="22" cy="50" r="6" fill="#2B2B33"/></g>';
const probe = (col) => '<g transform="translate(0 24) rotate(180)"><rect x="-7" y="0" width="14" height="50" rx="6" fill="' + col + '" class="o" style="stroke-width:3"/><path d="M0 0 V-26" stroke="' + INK + '" stroke-width="5"/><path d="M0 0 V-26" stroke="#C9CDD4" stroke-width="2.5"/></g>';
const robot = (wave1 = 0, eyes = 'on', t = 0) => '<g><rect x="-36" y="-70" width="72" height="56" rx="14" fill="#C9CDD4" class="o"/><path d="M0 -70 V-90" stroke="' + INK + '" stroke-width="4"/><circle cx="0" cy="-94" r="7" fill="#F2545B" class="o" style="stroke-width:3"/>' +
    (eyes === 'on' ? '<circle cx="-14" cy="-44" r="8" fill="#7FE0F0" class="o" style="stroke-width:3"/><circle cx="14" cy="-44" r="8" fill="#7FE0F0" class="o" style="stroke-width:3"/><path d="M-8 -26 q8 6 16 0" stroke="' + INK + '" stroke-width="3" fill="none"/>' : eyes === 'heart' ? '<path d="' + heartPath(-14, -46, 7) + '" fill="#F2647A"/><path d="' + heartPath(14, -46, 7) + '" fill="#F2647A"/>' : '<path d="M-20 -44 h12 M8 -44 h12" stroke="' + INK + '" stroke-width="4"/>') +
    '<rect x="-30" y="-14" width="60" height="44" rx="10" fill="#9AA3AE" class="o"/><circle cx="0" cy="6" r="7" fill="#FFD23F" class="o" style="stroke-width:2.5"/><path d="M30 -6 l' + f(18 + wave1 * 6) + ' ' + f(-20 - wave1 * 14) + '" stroke="' + INK + '" stroke-width="9" stroke-linecap="round"/><path d="M30 -6 l' + f(18 + wave1 * 6) + ' ' + f(-20 - wave1 * 14) + '" stroke="#C9CDD4" stroke-width="5" stroke-linecap="round"/><path d="M-30 -6 l-14 22" stroke="' + INK + '" stroke-width="9" stroke-linecap="round"/><path d="M-30 -6 l-14 22" stroke="#C9CDD4" stroke-width="5" stroke-linecap="round"/></g>';
const zap = (x1, y1, x2, y2, t, col = '#7FE0F0') => { let d = 'M' + x1 + ' ' + y1; const n = 6; for (let i = 1; i < n; i++) { const k = i / n; d += ' L' + f(x1 + (x2 - x1) * k + (rnd(i + Math.floor(t * 20)) - .5) * 30) + ' ' + f(y1 + (y2 - y1) * k + (rnd(i * 3 + Math.floor(t * 20)) - .5) * 30); } d += ' L' + x2 + ' ' + y2; return '<path d="' + d + '" stroke="#fff" stroke-width="9" fill="none" stroke-linejoin="round"/><path d="' + d + '" stroke="' + col + '" stroke-width="5" fill="none" stroke-linejoin="round"/>'; };

const ELECTRONICS = [
    {
        /* goggles down, solders a joint (smoke curls up, the tip glows), the LED on the board lights up; he lifts the goggles: it works! */
        key: 'solder', label: 'it works', dur: 3.4, draw(t) {
            const work = t < 1.8, lit = t >= 1.9, up = t >= 2.2;
            const dab = work ? Math.abs(Math.sin(t * 6)) * 6 : 0;
            return frame(El(t, {
                hat: { type: 'goggles', down: !up }, eyes: work ? 'open' : lit && !up ? 'big' : 'star', lx: work ? 8 : 0, ly: work ? 16 : 0, brows: work ? 'focus' : 'up', mouth: work ? 'flat' : 'grin',
                armR: work ? reach('R', 326, 372 + dab, { hold: iron(1) }) : [24, { hand: 'fist', bend: 20 }], armL: work ? reach('L', 200, 420, { hand: 'pinch' }) : up ? [160, { hand: 'thumb', front: true }] : [20, {}],
                held: board(260, 452, lit, t) + (work ? steam(t, 300, 400, 2, 1.4) + '<circle cx="300" cy="438" r="' + f(6 + wave(t, 10, 3)) + '" fill="#FFB020" opacity=".7"/>' : '')
            }) + (lit ? sparks(256, 280, P(t, 2.3, 3), 6, 140, 190, '#FFD23F') + stamp(t, 2.3, 'IT WORKS!', 256, 84, '#2E8A57', 64, -5) : typeText(t, .1, 'tss...', 380, 200, '#9AA3AE', 30, { cps: 8 })));
        }
    },
    {
        /* touches two wires together: ZAP, a lightning arc, he's frozen with his skeleton flashing, hair frizzed and smoking afterwards */
        key: 'zap', label: 'bzzt', dur: 3.2, draw(t) {
            const reachT = P(t, 0, .7, 'io'), zapOn = t >= .7 && t < 1.5, after = t >= 1.5;
            const flick = zapOn && Math.floor(t * 16) % 2;
            const lx = lerp(150, 236, reachT), rx = lerp(362, 276, reachT);
            const wire = (col) => '<path d="M0 0 V60" stroke="' + INK + '" stroke-width="10"/><path d="M0 0 V60" stroke="' + col + '" stroke-width="6"/><path d="M0 0 V-14" stroke="#C99558" stroke-width="5"/>';
            const smoke = after ? [0, 1, 2].map(i => { const p = (t + i / 3) % 1; return '<path d="M' + f(200 + i * 56 + wave(p, 1.5, 10)) + ' ' + f(110 - p * 90) + ' q10 -10 0 -20 q-10 -10 0 -20" stroke="#8C8480" stroke-width="6" fill="none" stroke-linecap="round" opacity="' + f(Math.sin(p * PI) * .8) + '"/>'; }).join('') : '';
            const body = El(t, {
                eyes: zapOn ? 'xd' : after ? (blinkAt(t, [2.0, 2.4]) ? 'closed' : 'open') : 'open', mouth: zapOn ? 'teeth' : after ? 'o' : 'smile', brows: after ? 'none' : zapOn ? 'up' : 'focus', frizz: after || zapOn ? 1 : 0, soot: after ? .8 : 0, hat: after ? { type: 'goggles', down: true } : 'goggles',
                lx: 0, ly: 10, armL: reach('L', lx, 360, { hand: 'pinch', hold: wire('#F2545B') }), armR: reach('R', rx, 360, { hand: 'pinch', hold: wire('#2B2B33') }), sq: zapOn ? 1 + wave(t, 16, .03) : 1
            });
            return frame((zapOn ? '<rect width="512" height="512" fill="' + (flick ? '#1E1B2E' : '#7FE0F0') + '" opacity="' + (flick ? .85 : .25) + '"/>' : '') + (zapOn && flick ? '<g filter="url(#inv' + uid + ')">' + body + '</g><defs><filter id="inv' + uid + '"><feColorMatrix type="matrix" values="-1 0 0 0 1  0 -1 0 0 1  0 0 -1 0 1  0 0 0 1 0"/></filter></defs>' : body) +
                (zapOn ? zap(256, 160, 200, 40, t) + zap(256, 170, 330, 30, t + .3) + zap(250, 180, 120, 120, t + .6) : '') + smoke + (zapOn ? stamp(t, .75, 'BZZZT', 256, 470, '#7FE0F0', 80, -6) : '') + (after ? typeText(t, 1.9, 'i meant to do that', 256, 470, INK, 32, { cps: 16 }) : ''), zapOn ? 5 : 0, t);
        }
    },
    {
        /* probes in both hands on a multimeter: the needle swings, reading climbs ... 0.00V, he stares... then flips the probes: 5.00V */
        key: 'meter', label: '5 volts', dur: 3.4, draw(t) {
            const first = t < 1.5, flip = t >= 1.5 && t < 2.0, good = t >= 2.0;
            const val = first ? '0.00V' : flip ? '-.--V' : (Math.min(5, P(t, 2.0, 2.4) * 5)).toFixed(2) + 'V';
            return frame(El(t, {
                x: 256, y: 494, eyes: first ? 'open' : flip ? 'closed' : 'happy', ly: 14, mouth: first ? (t > .8 ? 'flat' : 'smile') : good ? 'grin' : 'o', brows: first && t > .8 ? 'flat' : good ? 'up' : undefined,
                armL: reach('L', flip ? 236 : 200, 368, { hand: 'fist', hold: '<g transform="rotate(' + (flip ? 0 : -20) + ')">' + probe(flip || good ? '#2B2B33' : '#F2545B') + '</g>' }), armR: reach('R', flip ? 276 : 312, 368, { hand: 'fist', hold: '<g transform="rotate(' + (flip ? 0 : 20) + ')">' + probe(flip || good ? '#F2545B' : '#2B2B33') + '</g>' }),
                held: '<g transform="translate(256 432) scale(.78)">' + meter(0, 0, val, good ? '#7DD181' : '#F2545B') + '</g>'
            }) + (first && t > .8 ? bubble(390, 120, 110, 62, '...', 40, INK, 'bl', P(t, .8, 1)) : '') + (flip ? sfx(t, 1.5, 2, 'swap', 256, 150, '#9AA3AE', 30, 0) : '') + (good ? stamp(t, 2.3, '5 volts!', 256, 84, '#2E8A57', 60, -5) : ''));
        }
    },
    {
        /* holds up a tiny robot he built; it blinks awake and waves; it beeps hearts; Harsh tears up proudly */
        key: 'robot', label: 'my child', dur: 3.6, draw(t) {
            const wake = t >= .7, waving = t >= 1.2, love = t >= 2.2;
            const eyes = !wake ? 'off' : love ? 'heart' : 'on';
            return frame(El(t, {
                eyes: love ? 'cry' : 'big', mouth: love ? 'wobble' : waving ? 'grin' : 'o', brows: love ? 'worried' : 'up', blush: love ? 1.4 : 1,
                armR: reach('R', 330, 330, { hand: 'flat', over: '<g transform="translate(0 -10)">' + robot(waving ? Math.sin(t * 12) : 0, eyes, t) + '</g>' }), armL: love ? reach('L', 214, 280, { hand: 'fist' }) : [14, {}]
            }) + (wake && t < 1.1 ? sfx(t, .7, 1.1, 'beep!', 400, 180, '#7FE0F0', 34, 8) : '') + (love ? [0, 1, 2].map(i => heart(lerp(380, 440, i / 2) + wave(t, 1, 8, i), 220 - ((t * 60 + i * 30) % 100), 12, .9)).join('') + typeText(t, 2.3, 'my child', 256, 84, '#2F6E6A', 52, { cps: 10 }) : ''));
        }
    },
    {
        /* blows on a cartridge, pushes it into a console... doesn't work; blows harder (cheeks puff); it works */
        key: 'blow', label: 'old school fix', dur: 3.4, draw(t) {
            const blow1 = t < .8, try1 = t >= .8 && t < 1.5, blow2 = t >= 1.5 && t < 2.3, win = t >= 2.4;
            const cart = '<g transform="rotate(90)"><rect x="-30" y="-36" width="60" height="64" rx="6" fill="#9AA3AE" class="o"/><rect x="-20" y="-26" width="40" height="30" rx="4" fill="#F2647A" class="o" style="stroke-width:3"/><path d="M-24 22 h48" stroke="' + INK + '" stroke-width="3"/><path d="M-20 28 v8 M-10 28 v8 M0 28 v8 M10 28 v8 M20 28 v8" stroke="#C9A227" stroke-width="3"/></g>';
            const consoleArt = (on) => '<g transform="translate(400 440)"><rect x="-70" y="-30" width="140" height="56" rx="10" fill="#E4E1DD" class="o"/><rect x="-40" y="-36" width="80" height="12" rx="3" fill="#3A3A48" class="o" style="stroke-width:3"/><circle cx="-46" cy="0" r="6" fill="' + (on ? '#F2545B' : '#7A2E2E') + '" class="o" style="stroke-width:2"/><rect x="-10" y="-6" width="50" height="10" rx="4" fill="#9AA3AE"/></g>';
            const tv = (on) => '<g transform="translate(410 300)"><rect x="-80" y="-70" width="160" height="120" rx="18" fill="#6E452E" class="o"/><rect x="-62" y="-54" width="108" height="88" rx="14" fill="' + (on ? '#7FE0F0' : '#3A3A48') + '" class="o" style="stroke-width:3"/>' + (on ? '<text x="-8" y="0" text-anchor="middle" font-family="DM Mono" font-weight="700" font-size="22" fill="#1E1B2E">START</text>' : '<path d="M-40 -10 h50 M-30 4 h30" stroke="#5E6B7A" stroke-width="4" opacity=".7"/>') + '<circle cx="62" cy="-20" r="6" fill="#C9A227"/><circle cx="62" cy="4" r="6" fill="#C9A227"/></g>';
            const inSlot = try1 || win;
            return frame(tv(win) + consoleArt(win) + (inSlot ? '<g transform="translate(400 396) rotate(-90) scale(.8)">' + cart + '</g>' : '') + El(t, {
                x: 200, hat: 'goggles', eyes: blow1 || blow2 ? 'closed' : try1 ? 'open' : 'star', mouth: blow1 ? 'o' : blow2 ? 'o' : try1 ? 'flat' : 'grin', brows: try1 ? 'flat' : blow2 ? 'focus' : 'up',
                red: blow2 ? .45 : 0, sq: blow2 ? 1 + wave(t, 6, .02) : 1,
                armR: inSlot ? (win ? [150, { hand: 'thumb', front: true }] : [20, {}]) : reach('R', 300, 330, { hand: 'fist', hold: cart }), armL: inSlot ? [10, {}] : reach('L', 212, 340, { hand: 'fist' })
            }) + (blow1 || blow2 ? [0, 1, 2, 3].map(i => { const p = (t * 3 + i / 4) % 1; return '<path d="M' + f(296 + p * 80) + ' ' + (280 + i * 8 - 16) + ' h' + f(20 + p * 20) + '" stroke="#C9CDD4" stroke-width="5" stroke-linecap="round" opacity="' + f(1 - p) + '"/>'; }).join('') + sfx(t, blow2 ? 1.5 : 0, blow2 ? 2.3 : .8, blow2 ? 'FOOOOH' : 'fooh', 150, 150, '#9AA3AE', blow2 ? 46 : 30, -8) : '') +
                (try1 ? bubble(130, 120, 90, 58, '...', 36, INK, 'br', P(t, .9, 1.1)) : '') + (win ? stamp(t, 2.45, 'still works', 256, 84, '#2F6E6A', 56, -5) : ''), blow2 ? 1.5 : 0, t);
        }
    },
    {
        /* stares at a nest of tangled wires in his hands; pulls one, the whole knot gets bigger; gives up: 'it's a feature' */
        key: 'tangle', label: "it's a feature", dur: 3.4, draw(t) {
            const pull = P(t, .6, 1.6), grow = 1 + pull * .5;
            const knot = (k) => { let d = ''; for (let i = 0; i < 9; i++) { const a = i * 1.7 + t * .3; d += '<ellipse cx="' + f(Math.cos(a) * 14 * k) + '" cy="' + f(Math.sin(a * 1.3) * 10 * k) + '" rx="' + f(36 * k) + '" ry="' + f(18 * k) + '" transform="rotate(' + (i * 40) + ')" fill="none" stroke="' + ['#F2545B', '#7FE0F0', '#FFD23F', '#7DD181'][i % 4] + '" stroke-width="5"/>'; } return d; };
            const give = t >= 2.0;
            return frame(El(t, {
                eyes: give ? 'smug' : pull > 0 ? 'shock' : 'open', ly: give ? 0 : 14, mouth: give ? 'smirk' : pull > 0 ? 'wobble' : 'flat', brows: give ? 'up' : 'worried', sweat: !give && pull > .3,
                armL: give ? [150, { hand: 'open', front: true }] : reach('L', 210, 400, { hand: 'pinch' }), armR: give ? [-10, { hand: 'fist' }] : reach('R', lerp(310, 380, pull), lerp(400, 360, pull), { hand: 'pinch', hold: '<path d="M0 0 Q-30 20 ' + f(-60 - pull * 30) + ' 30" stroke="#F2545B" stroke-width="5" fill="none"/>' }),
                held: give ? '<g transform="translate(330 470)">' + knot(1.8) + '</g>' : '<g transform="translate(256 400)">' + knot(grow * 1.5) + '</g>'
            }) + (give ? stamp(t, 2.1, "it's a feature", 256, 84, '#2F6E6A', 50, -4) : sfx(t, .6, 1.6, 'boing', 420, 220, '#9AA3AE', 30, 8)));
        }
    }
];
REG.electronics = { title: 'Electronics pack', star: 'Maker Harsh', list: ELECTRONICS };
