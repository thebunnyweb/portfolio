/* GAMING: hoodie + headset with mic. The pad is held in both hands: the right hand carries it, the left hand reaches its left grip. */
const G = (t, o) => harsh(Object.assign({ fit: 'hoodie', headphones: '#3A3A48', mic: true, s: .9, y: 494, t }, o));
/* both hands on a pad centred at (px, py) in Harsh's space; press = which face button is down */
const padHands = (px, py, rot = 0, press = -1, sc = .78) => ({ armR: reach('R', px + 50 * sc, py + 14, { hold: '<g transform="translate(' + f(-50 * sc) + ' -14)">' + pad(0, 0, rot, sc, press) + '</g>', holdRot: 0 }), armL: reach('L', px - 50 * sc, py + 14, { hand: 'fist' }) });
/* the screen's light flickering on his face: a soft cool tint over the front of the character */
const monitorGlow = (t, col = '#7FE0F0', k = 1) => k > 1 ? '<rect width="512" height="512" fill="' + col + '" opacity=".12"/>' : '';
const pixelHeart = (x, y, s, full = 1) => { const m = ['.XX.XX.', 'XXXXXXX', 'XXXXXXX', '.XXXXX.', '..XXX..', '...X...']; let o = ''; m.forEach((r, ry) => [...r].forEach((c, rx) => { if (c === 'X') o += '<rect x="' + f(x + rx * s) + '" y="' + f(y + ry * s) + '" width="' + f(s + .5) + '" height="' + f(s + .5) + '" fill="' + (full ? '#F2545B' : '#3A3A48') + '"/>'; })); return o; };

const GAMING = [
    {
        /* tongue out, button mashing (thumbs pop, pad shakes), a combo counter climbs with screen shake per hit, K.O. flash, then he leans back with a smug "ez" */
        key: 'mash', label: 'combo', dur: 3.2, draw(t) {
            const mashing = t < 2.0, ko = t >= 2.0 && t < 2.3, chill = t >= 2.3;
            const press = mashing ? Math.floor(t * 16) % 4 : -1, jit = mashing ? wave(t, 16, 4) : 0;
            const hits = Math.min(99, Math.floor(Math.pow(Math.min(t, 2) / 2, 1.6) * 99));
            const hitPop = mashing ? 1 + .25 * (1 - ((t * 8) % 1)) : 1;
            const ph = chill ? padHands(256, 410, -10, -1) : padHands(256 + jit, 392 + Math.abs(jit), jit * .8, press);
            return frame(monitorGlow(t, ko ? '#FFE27A' : '#7FE0F0', ko ? 3 : 1) + G(t, Object.assign({
                eyes: mashing ? 'big' : ko ? 'star' : 'smug', ly: mashing ? 10 : 0, brows: mashing ? 'focus' : 'up', mouth: mashing ? 'open' : chill ? 'smirk' : 'grin',
                rot: chill ? -6 : 0, x: chill ? 266 : 256, sweat: mashing && t > .8, headRot: mashing ? wave(t, 8, 2) : chill ? -4 : 0, micLed: mashing ? '#F2545B' : '#7DD181'
            }, ph)) + (mashing && t > .15 ? '<g transform="translate(400 120) scale(' + f(hitPop) + ') rotate(8)"><text class="word" x="0" y="0" text-anchor="middle" font-size="64" fill="#FFD23F">' + hits + '</text><text class="word" x="0" y="34" text-anchor="middle" font-size="26" fill="#F2647A">HITS!</text></g>' : '') +
                (mashing ? lines(256, 380, 130, 160, 10, t * 7, .5) : '') + (ko ? '<rect width="512" height="512" fill="#fff" opacity="' + f(.7 * (1 - P(t, 2.0, 2.3))) + '"/>' : '') +
                stamp(t, 2.0, 'K.O.!', 256, 92, '#F2545B', 92, -6) + (chill ? typeText(t, 2.5, 'ez.', 410, 230, '#9B7BE0', 46, { cps: 8 }) : ''), mashing ? 2.5 : ko ? 6 : 0, t);
        }
    },
    {
        /* losing: a red YOU DIED screen, his eye twitches, face goes red, he yanks the headset off and hurls the pad (it spins away, a button pops off); then sulks, arms crossed */
        key: 'rage', label: 'rage quit', dur: 3.4, draw(t) {
            const stare = t < 1.1, boil = t >= 1.1 && t < 1.6, throwIt = t >= 1.6 && t < 2.0, sulk = t >= 2.0;
            const red = P(t, .6, 1.5, 'in');
            const twitch = stare && t > .5 && Math.floor(t * 14) % 3 === 0;
            const wind = P(t, 1.6, 1.75, 'in'), rel = P(t, 1.75, 2.0, 'out');
            const fly = P(t, 1.75, 2.6), padFly = t >= 1.75 && t < 2.6 ? pad(lerp(330, 600, fly), 300 - Math.sin(fly * PI) * 220, fly * 900, .7) + '<circle cx="' + f(lerp(330, 470, fly)) + '" cy="' + f(310 - Math.sin(fly * PI) * 120 + fly * 160) + '" r="6" fill="#F2647A" stroke="' + INK + '" stroke-width="2.5"/>' : '';
            const ph = t < 1.6 ? padHands(256 + (boil ? wave(t, 20, 3) : 0), 404, boil ? wave(t, 20, 4) : 0) : {};
            const armR = throwIt ? [lerp(40, 190, wind) - rel * 160, { hand: rel > .1 ? 'open' : 'fist', hold: rel < .1 ? pad(0, 6, 0, .7) : '', front: true }] : sulk ? FOLD : ph.armR;
            const armL = sulk ? FOLD : throwIt ? [20, { hand: 'fist' }] : ph.armL;
            return frame((stare || boil ? screen(256, 70, 'YOU DIED', '#F2545B', .9) : '') + G(t, {
                eyes: stare ? (twitch ? ['open', 'closed'] : 'open') : boil ? 'shock' : throwIt ? 'xd' : 'closed', mouth: stare ? 'flat' : boil ? 'teeth' : throwIt ? 'scream' : 'frown', brows: stare ? 'flat' : sulk ? 'angry' : 'angry',
                red: sulk ? .5 * (1 - P(t, 2.4, 3.4)) : red, sq: boil ? 1 + wave(t, 14, .02) : 1, headRot: sulk ? -14 : 0, x: sulk ? 246 : 256, rot: throwIt ? -rel * 8 : 0,
                headphones: sulk ? false : '#3A3A48', mic: !sulk, armR, armL,
                mid: boil ? steam(t, 136, 210, 2, 2) + steam(t, 376, 210, 2, 2) : sulk ? crossArms('hoodie') : ''
            }) + padFly + (sulk ? '<g transform="translate(410 440) rotate(-20)"><path d="M-40 0 C-50 -60 50 -60 40 0" fill="none" stroke="' + INK + '" stroke-width="16"/><path d="M-40 0 C-50 -60 50 -60 40 0" fill="none" stroke="#3A3A48" stroke-width="9"/><rect x="-52" y="-12" width="24" height="34" rx="10" fill="#3A3A48" class="o"/><rect x="28" y="-12" width="24" height="34" rx="10" fill="#3A3A48" class="o"/></g>' + bubble(400, 130, 150, 66, 'hmph.', 34, INK, 'bl', P(t, 2.3, 2.5)) : '') +
                (throwIt ? stamp(t, 1.75, 'RAGE QUIT', 256, 90, '#F2545B', 64, -6) : ''), boil ? 3 : throwIt ? 6 : 0, t);
        }
    },
    {
        /* 3 AM: moon outside, pad in hand, eyes droop, head nods... the alarm screams 7:00, he jolts, "one more game" */
        key: '3am', label: 'one more game', dur: 3.6, draw(t) {
            const nod = t < 2.3, ring = t >= 2.3 && t < 2.8, after = t >= 2.8;
            const sink = nod ? Math.max(0, Math.sin(P(t, 0, 2.3) * PI * 3) ) * P(t, 0, 2.3) : 0;
            const ph = padHands(256, 418 + sink * 10, sink * 10);
            const zs = nod ? [0, 1, 2].map(i => { const p = (t * .8 + i / 3) % 1; return '<text class="word" x="' + f(330 + p * 70) + '" y="' + f(200 - p * 100) + '" font-size="' + f(24 + p * 18) + '" fill="#9B7BE0" opacity="' + f(Math.sin(p * PI) * P(t, .6, 1)) + '">z</text>'; }).join('') : '';
            return frame('<g transform="translate(-20 -20) scale(.8)">' + moonArt(t) + '</g>' + monitorGlow(t, '#7FB8E8', .8) + G(t, Object.assign({
                eyes: nod ? (sink > .5 ? 'closed' : 'sleepy') : ring ? 'shock' : 'open', mouth: nod ? (sink > .5 ? 'o' : 'flat') : ring ? 'scream' : 'smile', brows: ring ? 'up' : nod ? 'worried' : undefined,
                headDy: sink * 26, headRot: sink * 10, air: ring ? Math.sin(P(t, 2.3, 2.6) * PI) * 60 : 0, hairUp: ring, blush: .6, sq: ring && t < 2.4 ? 1.1 : 1,
                body: '<path d="M196 276 q12 8 24 0 M292 276 q12 8 24 0" stroke="#9B8AC4" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>'
            }, ph)) + zs + alarmClock(420, 430, ring || after ? '7:00' : '3:0' + Math.floor(t * 2) % 10, ring ? t : 0) +
                (ring ? lines(420, 410, 60, 84, 8, 0, 1) + sfx(t, 2.3, 2.8, 'RIIING', 410, 330, '#F2545B', 40, 8) : '') +
                (after ? bubble(256, 92, 330, 74, 'one more game.', 34, INK, 'bl', P(t, 2.8, 3.0)) : ''), ring ? 4 : 0, t);
        }
    },
    {
        /* LAG: he freezes mid-move, the image tears into horizontal slices with RGB ghosts, a spinner, then snaps back somewhere else */
        key: 'lag', label: 'lag', dur: 3, draw(t) {
            const glitch = (t > .6 && t < 1.5) || (t > 1.9 && t < 2.2);
            const frozenT = glitch ? .6 : t;
            const pose = G(frozenT, Object.assign({ eyes: glitch ? 'xd' : 'open', mouth: glitch ? 'o' : 'smile', brows: glitch ? 'up' : undefined, x: t > 2.2 ? 300 : 256 }, padHands(256, 410, 0, Math.floor(frozenT * 8) % 4)));
            if (!glitch) return frame(pose + (t > 2.2 ? stamp(t, 2.25, 'lag.', 256, 92, '#9B7BE0', 74, -5) + '<g opacity="' + f(1 - P(t, 2.2, 2.6)) + '">' + spinner(120, 420, t) + '</g>' : '') + (t < .6 ? typeText(t, .05, 'i was winning...', 256, 92, INK, 34, { cps: 22 }) : ''), 0, t);
            const id = ++uid, bands = [];
            for (let i = 0; i < 8; i++) { const y0 = i * 64, dx = (rnd(i + Math.floor(t * 10) * 7) - .5) * 70; bands.push('<clipPath id="gb' + id + '_' + i + '"><rect x="0" y="' + y0 + '" width="512" height="64"/></clipPath><g clip-path="url(#gb' + id + '_' + i + ')" transform="translate(' + f(dx) + ' 0)">' + pose + '</g>'); }
            return frame('<g opacity=".55" transform="translate(-8 0)" style="mix-blend-mode:multiply"><g filter="url(#rgbR' + id + ')">' + pose + '</g></g>' + bands.join('') +
                '<defs><filter id="rgbR' + id + '"><feColorMatrix type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"/></filter></defs>' + spinner(256, 250, t) +
                '<text x="256" y="470" text-anchor="middle" font-family="DM Mono" font-weight="700" font-size="30" fill="#F2545B">' + (999 + Math.floor(rnd(Math.floor(t * 8)) * 8000)) + ' ms</text>', 2, t);
        }
    },
    {
        /* lifts a trophy overhead (it shines), pixel shades drop down from the sky onto his face, confetti: GG EZ */
        key: 'gg', label: 'gg ez', dur: 3.2, draw(t) {
            const lift = P(t, .1, .55, 'back'), drop = P(t, 1.0, 1.45, 'out');
            const hx = lerp(320, 404, lift), hy = lerp(420, 296, lift);
            const glassesY = drop < 1 ? -220 + drop * 220 : 0;
            const tro = '<g transform="translate(26 -46) rotate(' + f(wave(t, 2, 4)) + ')">' + trophy(0, 0, 1.05, t) + '</g>';
            return frame(confetti(t, .6, 256, 140, 22) + G(t, {
                eyes: drop >= 1 ? 'open' : 'happy', mouth: drop >= 1 ? 'smirk' : 'grin', brows: 'up', glasses: { type: 'pixel', dy: glassesY },
                air: Math.sin(P(t, .1, .5) * PI) * 26, armR: reach('R', hx, hy, { hold: tro, holdDy: -4 }), armL: drop >= 1 ? [K(t, [[1.45, 20], [1.6, 160, 'back']]), { hand: 'peace', front: true }] : [14, { hand: 'fist' }], sq: K(t, [[0, 1], [.1, .92], [.3, 1.06], [.5, 1]]),
                headphones: '#3A3A48', mic: true
            }) + (drop >= 1 ? stamp(t, 1.5, 'GG EZ', 256, 470, '#FFD23F', 84, -4) + sparks(256, 160, P(t, 1.5, 2.2), 8, 80, 140, '#FFD23F') : ''));
        }
    },
    {
        /* hearts in the corner drain one by one with each hit (he winces), last one: GAME OVER, and a ghost-white Harsh floats up out of him; respawn countdown 3-2-1 with a scanline reveal */
        key: 'respawn', label: 'respawning', dur: 3.6, draw(t) {
            const hits = [.35, .75, 1.15], dead = t >= 1.15 && t < 2.3, back = t >= 2.3;
            const hp = 3 - hits.filter(h => t >= h).length + (back ? 3 : 0);
            const hit = hits.find(h => t >= h && t < h + .18);
            const hearts = [0, 1, 2].map(i => pixelHeart(30 + i * 56, 30, 7, i < Math.min(3, hp))).join('');
            const ghostY = dead ? -P(t, 1.3, 2.3, 'out') * 160 : 0;
            const count = back ? 3 - Math.min(2, Math.floor((t - 2.3) / .35)) : 0;
            const reveal = back ? P(t, 2.3, 3.3) : 1;
            const id = ++uid;
            const body = G(t, Object.assign({ eyes: dead ? 'xd' : hit ? 'closed' : 'open', mouth: dead ? 'wail' : hit ? 'teeth' : 'smile', brows: hit ? 'worried' : undefined, x: dead ? lerp(256, 460, P(t, 1.15, 1.35, 'in')) : 256 + (hit ? wave(t, 30, 6) : 0), rot: dead ? -90 * P(t, 1.15, 1.35, 'in') : 0, y: dead ? lerp(494, 372, P(t, 1.15, 1.35, 'in')) : 494, shadow: !dead },
                dead ? { armL: [30, {}], armR: [30, {}] } : padHands(256, 410, hit ? 10 : 0)));
            const ghost = dead ? '<g opacity=".55" transform="translate(0 ' + f(ghostY) + ')" filter="url(#gw' + id + ')">' + G(t, { eyes: 'closed', mouth: 'smile', shadow: false, armL: [60, { hand: 'open' }], armR: [60, { hand: 'open' }], air: 20 + wave(t, 2, 8) }) + '</g><defs><filter id="gw' + id + '"><feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1 0"/></filter></defs>' : '';
            const scan = back && reveal < 1 ? '<clipPath id="sc' + id + '"><rect x="0" y="' + f(512 - reveal * 512) + '" width="512" height="512"/></clipPath><g clip-path="url(#sc' + id + ')">' + body + '</g><rect x="0" y="' + f(512 - reveal * 512 - 4) + '" width="512" height="6" fill="#7FE0F0"/>' : '';
            return frame(hearts + (back ? scan || body : body) + ghost + (hit ? '<rect width="512" height="512" fill="#F2545B" opacity=".18"/>' + sfx(t, hit, hit + .3, 'OOF', 380, 200, '#F2545B', 46, 10) : '') +
                (dead ? stamp(t, 1.3, 'GAME OVER', 256, 120, '#F2545B', 66, -4) : '') + (back && reveal < 1 ? '<text class="word" x="256" y="140" text-anchor="middle" font-size="110" fill="#7FE0F0">' + count + '</text>' : '') +
                (back && reveal >= 1 ? stamp(t, 3.3, 'respawned', 256, 120, '#7DD181', 44, -4) : ''), hit ? 4 : 0, t);
        }
    }
];
REG.gaming = { title: 'Gaming pack', star: 'Gamer Harsh', list: GAMING };
