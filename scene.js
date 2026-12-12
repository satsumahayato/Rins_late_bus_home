/* ==================================================================================================================
   PAPER SPEC (papercraft skill v0.7.0, popup-3d template, diorama path: no hero, camera on a controller)
   BRIEF    A DGMD E-59 class demo: a user journey map you can walk through as a pop-up paper town. Rin, an evening
            student, rides the bus home after the last class of a summer term, and everything goes right. Five
            stages, each with what Rin does, thinks and feels, the bright spot, and a way to make it even better.
            Each stage's pieces fold up when the class reaches it (upbeat version, v2).
   SUBJECT  The route itself (a curving street from campus to home) and the five stage scenes beside it.
   STOCK    Warm cream card ('#f6efe2'), thick enough to show a cut edge.
   PALETTE  Golden-hour summer town: slate street, sandstone pavement, teal and moss trees, peach and powder-blue walls,
            plum and slate roofs, one vermilion bus as the hot accent, amber lit windows, a pink blossom accent.
   LIGHT    The harness's golden light with this world's own haze (apricot) and a soft violet shadow tint.
   LENS     Macro tilt-shift, pitch 44-52, distance 28-34 at a stage, 78 for the overview. Ground past every edge.
   FORMAT   16:9 first; a phone frame keeps the short side.
   GROUND   Printed: watercolour washes, a torn sidewalk band, the slate street with a dashed centre line, a zebra
            crossing at stage 2, sun patches, pocket lawns, leaf and grit drifts.
   LAYOUT   The street is the leading line, bottom right to top left. Stage scenes stand on the far side of the
            street; only low pieces on the near side so nothing hides a stage.
   MOTION   Hinge folds only (8-15 % overshoot from the harness spring); the bus glides between stops 4 and 5.
   LIFE     Drifting blossom petals, butterflies, a few swifts, confetti at stages 1 and 5, chimney smoke at home, cloud shadows, pigeons that
            peck by the shelter, a cat by the home steps.
   TYPES    Street tree (cross), cypress (cross), hedge (layered), lamp post, bench, bollard, mailbox, bike rack,
            town houses (box folds), campus hall, bus shelter, arrival sign, signal post, the bus (box fold), Rin.
   SOUND    The harness's soft paper flaps, only after a click or key.
   BANNED   No real brands or logos, no copied example hexes, no countryside pieces, no em dashes in copy.
   QA       Not run in this session: no browser here for capture.py or measure.py (see the report).
   ================================================================================================================== */
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { boxFold, layeredCard, makeCard } from 'papercraft/lib/paperkit-3d.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { polarCameraPos } from 'papercraft/lib/paper-motion.js';
import { createHarness, MOODS } from './harness.js';

// ---- 1. palette (this world's own) -------------------------------------------------------------------------------
const C = {
  ground: '#c4b9a7', wash: '#b6ab98', washCool: '#a8a4b2', washWarm: '#cdbf9f', walk: '#e2d5bb', curb: '#8d8494',
  road: '#5f5d72', roadDeep: '#4e4c62', lane: '#f0d48a', zebra: '#efe6d3', puddle: '#ffe2a8', lawn: '#a9bb83', lawnB: '#93ab74',
  leafA: '#3f8a6a', leafB: '#74ad62', leafC: '#3f6f8a', cypress: '#244f4c', blossom: '#f2a7a0', trunk: '#5e3f36',
  wallA: '#ecc7a0', wallB: '#a9bfd0', wallC: '#e3a283', wallD: '#efe1c6', roofA: '#43506f', roofB: '#73405a', roofC: '#5b6b5a',
  bus: '#df5236', busBand: '#f4e4c3', pane: '#ffd27c', paneDark: '#2c2a3c', frame: '#3b3446', metal: '#6c6a78',
  coat: '#3f97a3', coatB: '#e0705a', scarf: '#f4c34e', skin: '#d9a47e', hair: '#2b2028', pants: '#2f2b3a', phone: '#1f1d2a',
  ink: '#2c2233', cream: '#f8f0df', stone: '#b9ad9c', hedge: '#3d6b55', hedgeB: '#58805e',
};
const MOOD = { evening: { ...MOODS.golden, glow: 0.7, lamp: 3, post: { ...MOODS.golden.post, exposure: 0.92, saturation: 1.06, haze: '#f3c79b', hazeStart: 30, hazeEnd: 95, hazeAmount: 0.3, vignette: 0.08, vignetteColor: '#6a4632', shadowTint: '#4b4070' } } };

// ---- 2. the route (the leading line) and the five stages -----------------------------------------------------------
const route = P2.pathLine([[34, 16], [22, 9], [12, 1], [6, -7], [-2, -13], [-11, -17], [-18, -25], [-24, -34], [-36, -44]], { step: 0.4 });
const CUM = [0]; for (let i = 1; i < route.pts.length; i++) CUM.push(CUM[i - 1] + Math.hypot(route.pts[i][0] - route.pts[i - 1][0], route.pts[i][1] - route.pts[i - 1][1]));
const LEN = CUM[CUM.length - 1];
/** the street at fraction t of its length: point, unit tangent, and the far-side normal (away from the camera) */
function along(t) {
  const s = Math.min(LEN, Math.max(0, t * LEN)); let i = 1; while (i < CUM.length - 1 && CUM[i] < s) i++;
  const [ax, az] = route.pts[i - 1], [bx, bz] = route.pts[i], k = (s - CUM[i - 1]) / ((CUM[i] - CUM[i - 1]) || 1);
  let tx = bx - ax, tz = bz - az; const n = Math.hypot(tx, tz) || 1; tx /= n; tz /= n;
  let nx = -tz, nz = tx; if (nz > 0) { nx = -nx; nz = -nz; }     // far side: away from a camera on +z
  return { x: ax + (bx - ax) * k, z: az + (bz - az) * k, tx, tz, nx, nz };
}
const side = (t, off, slide = 0) => { const a = along(t); return [a.x + a.nx * off + a.tx * slide, a.z + a.nz * off + a.tz * slide]; };

export const STAGES = [
  { t: 0.15, name: 'Leave class', time: '8:12 pm', cam: { azim: 0.28, pitch: 46, dist: 33 },
    does: 'Walks out of the last class of the term after a great final presentation. The app shows the 42 in 3 to 5 minutes.', thinks: 'We did it! And the bus is right on time.', feels: 'Proud',
    pain: 'The arrival range in the app matches what really happens, so Rin trusts it.', idea: 'One tap to share an "on my way" time with family.' },
  { t: 0.31, name: 'Stroll to the stop', time: '8:14 pm', cam: { azim: -0.18, pitch: 50, dist: 31 },
    does: 'Crosses at the light with the phone in a pocket. A watch buzz says the bus is still 3 minutes out.', thinks: 'No need to run.', feels: 'Calm and alert',
    pain: 'A gentle buzz keeps eyes on the street, not on a screen.', idea: 'Point out the safest crossing on the walk to the stop.' },
  { t: 0.55, name: 'Wait at the stop', time: '8:16 to 8:19 pm', cam: { azim: 0.22, pitch: 45, dist: 28 },
    does: 'Waits three minutes in the evening sun. The stop sign and the app agree, and a classmate joins to chat.', thinks: 'This is easy.', feels: 'Connected',
    pain: 'The sign at the stop and the app show the same time.', idea: 'Show how full the next bus is, so riders can pick a quieter one.' },
  { t: 0.55, name: 'Board the bus', time: '8:19 pm', cam: { azim: 0.5, pitch: 44, dist: 30 },
    does: 'The bus pulls in on time. Rin pays with a phone tap and gets a window seat facing the sunset.', thinks: 'Window seat. Perfect.', feels: 'Delighted',
    pain: 'Paying by phone works on the first tap.', idea: 'Show the next stops and the time home on the screen inside.' },
  { t: 0.88, name: 'Home', time: '8:38 pm', cam: { azim: -0.22, pitch: 48, dist: 32 },
    does: 'Walks the last block. The cat is waiting on the step, and Rin texts family "home!"', thinks: 'Best evening in a while.', feels: 'Happy',
    pain: 'Home early, with the whole evening still free.', idea: 'Save this trip as a favorite and suggest it again next week.' },
];
const FEEL = [0.74, 0.68, 0.82, 0.91, 0.97];   // the emotion curve, 0 low to 1 high
const OVERVIEW = { target: [-1, 1, -13], azim: 0.12, pitch: 50, dist: 78 };

const H = createHarness({ ground: C.ground, stock: '#f6efe2', moods: MOOD, mood: 'evening', autoOpen: false, roam: true, crossTurn: 40,
  view: { pitch: OVERVIEW.pitch, dist: OVERVIEW.dist, target: OVERVIEW.target }, bounds: { x0: -76, x1: 76, z0: -74, z1: 38 } });
const D = P2.draw2;
let rnd = P2.rng(11);
const between = (a, b) => a + rnd() * (b - a);

// every hinge belongs to the base town or to one stage, which rises when the class reaches it
const base = [], stageHinges = STAGES.map(() => []);
let BUCKET = base;
const popup = (pts, paint, o = {}) => { const h = H.popup(pts, paint, o); BUCKET.push(h); return h; };

// keep-out: the street and anything already placed
const keep = [];
const mark = (x, z, r) => keep.push([x, z, r]);
const free = (x, z, m = 0) => route.dist(x, z) > 4.4 + m && keep.every(([kx, kz, r]) => Math.hypot(x - kx, z - kz) > r + m);

// ---- 3. the printed ground ----------------------------------------------------------------------------------------
const lawns = [[side(0.06, 12), 7, 4], [side(0.42, 13), 6, 3.6], [side(0.72, -11), 7, 3.8], [side(0.95, 11), 6, 4]];
const zebra = along(STAGES[1].t);
H.printGround(({ g, ppu, X, Z, rnd: r, washes, torn, bandOf, drifts }) => {
  washes([C.wash, C.wash, C.washCool, C.washCool, C.washWarm]);
  for (const [[lx, lz], rx, rz] of lawns) {                         // pocket lawns: torn green paper with mown stripes
    const pts = Array.from({ length: 30 }, (_, i) => { const a = i / 30 * Math.PI * 2, w = 1 + 0.08 * Math.sin(a * 3 + lx); return [lx + Math.cos(a) * rx * w, lz + Math.sin(a) * rz * w]; });
    torn(pts, C.lawn);
    g.strokeStyle = P2.rgba(C.lawnB, 0.5); g.lineWidth = 0.35 * ppu;
    for (let k = -rz + 0.8; k < rz - 0.5; k += 0.9) { g.beginPath(); g.moveTo(X(lx - rx * 0.7), Z(lz + k)); g.lineTo(X(lx + rx * 0.7), Z(lz + k + 0.3)); g.stroke(); }
  }
  torn(bandOf(route.pts, 4.3), C.walk);                             // sidewalks: a pale torn band
  g.strokeStyle = P2.rgba(P2.shade(C.walk, -0.25), 0.5); g.lineWidth = 0.05 * ppu;   // paving joints across the walk
  for (let i = 0; i < route.pts.length - 1; i += 4) {
    const [x, z] = route.pts[i], a = along(CUM[i] / LEN);
    for (const sd of [-1, 1]) { const o = sd * 3.5; g.beginPath(); g.moveTo(X(x + a.nx * (o - 0.7 * sd)), Z(z + a.nz * (o - 0.7 * sd))); g.lineTo(X(x + a.nx * (o + 0.7 * sd)), Z(z + a.nz * (o + 0.7 * sd))); g.stroke(); }
  }
  torn(bandOf(route.pts, 2.95), C.curb, 'rgba(240,228,206,0.5)');   // the curb, then the street on it
  torn(bandOf(route.pts, 2.7), C.road, 'rgba(120,116,140,0.35)');
  torn(bandOf(route.pts, 1.2), P2.rgba(C.roadDeep, 0.45), 'rgba(0,0,0,0)');
  g.strokeStyle = C.lane; g.lineWidth = 0.16 * ppu; g.lineCap = 'round';   // dashed centre line
  for (let s = 1; s < LEN - 1; s += 2.4) { const a = along(s / LEN), b = along((s + 1.2) / LEN); g.beginPath(); g.moveTo(X(a.x), Z(a.z)); g.lineTo(X(b.x), Z(b.z)); g.stroke(); }
  g.save(); g.translate(X(zebra.x), Z(zebra.z)); g.rotate(Math.atan2(zebra.tz, zebra.tx));   // the zebra crossing at stage 2
  g.fillStyle = C.zebra;
  for (let k = -3; k <= 3; k++) { g.beginPath(); g.rect((k * 0.75 - 0.22) * ppu, -2.5 * ppu, 0.44 * ppu, 5 * ppu); g.fill(); }
  g.restore();
  for (let k = 0; k < 26; k++) {                                     // warm patches of evening sun
    const a = along(0.04 + r() * 0.92), o = (r() - 0.5) * 7.6, x = a.x + a.nx * o, z = a.z + a.nz * o, rx = (0.8 + r() * 1.6) * ppu, rz = rx * (0.45 + r() * 0.2);
    g.fillStyle = P2.rgba(C.puddle, 0.22); g.beginPath(); g.ellipse(X(x), Z(z), rx, rz, r() * 0.6, 0, 7); g.fill();
  }
  drifts((x, y) => {                                                 // fallen leaves and grit gathered in drifts
    const k = r();
    if (k < 0.55) { g.fillStyle = P2.rgba(P2.shade(C.wash, -0.35), 0.5); g.beginPath(); g.arc(x, y, 1 + r() * 1.4, 0, 7); g.fill(); }
    else { g.fillStyle = [C.scarf, C.blossom, C.leafB, '#c77b4a'][Math.floor(r() * 4)]; g.beginPath(); g.ellipse(x, y, 3.2, 1.6, r() * 3, 0, 7); g.fill(); }
  });
});

// ---- 4. the pieces (this town's own) ------------------------------------------------------------------------------
const txt = (g, s, x, y, size, color, weight = 700) => {           // upright text in shape units (prints are y-up)
  g.save(); g.translate(x, y); g.scale(size / 100, -size / 100); g.fillStyle = color;
  g.font = `${weight} 100px "Avenir Next", "Segoe UI", system-ui, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 0, 0); g.restore();
};
const canopyPts = (w, h, trunkH) => P2.roughen(P2.fromDrawing((g) => {
  D.rect(g, -0.09 * w, 0, 0.18 * w, trunkH + 0.3);
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; D.ell(g, Math.cos(a) * w * 0.27, trunkH + (h - trunkH) * 0.5 + Math.sin(a) * (h - trunkH) * 0.28, w * 0.24, (h - trunkH) * 0.24); }
  D.ell(g, 0, trunkH + (h - trunkH) * 0.5, w * 0.34, (h - trunkH) * 0.36);
}, { w: w * 1.1, h: h * 1.05, name: 'tree' }), rnd);
const paintTree = (leaf, { blossom = false, trunkH = 1.6 } = {}) => (P) => {
  const { box } = P;
  P.gradient(P2.shade(leaf, 0.16), P2.shade(leaf, -0.14), 0.7); P.felt(0.45);
  P.layer((g) => { g.beginPath(); g.ellipse(box.x0 + box.w * 0.42, box.y0 + box.h * 0.66, box.w * 0.26, box.h * 0.18, 0.3, 0, 7); g.fill(); }, P2.mix(leaf, '#f3ecd2', 0.28), { lip: 0.8 });
  P.marks('leaf', { color: P2.shade(leaf, -0.32), alpha: 0.5, size: 0.06 });
  P.marks('dab', { color: P2.mix(leaf, '#f6efd8', 0.5), alpha: 0.45, size: 0.045, density: 0.5 });
  if (blossom) P.marks('dot', { color: C.blossom, alpha: 0.85, size: 0.035, density: 0.35 });
  P.layer((g) => { g.fillRect(box.x0, box.y0, box.w, trunkH); }, C.trunk, { shadow: 0.5, lip: 0.4 });
  P.innerShade(P2.shade(leaf, -0.6), { alpha: 0.4, blurPx: 8 });
};
const cypressPts = (h) => P2.roughen(P2.fromDrawing((g) => { D.rect(g, -0.12, 0, 0.24, 0.8); D.ell(g, 0, h * 0.55, h * 0.16, h * 0.46); }, { w: h * 0.4, h: h * 1.03, name: 'cypress' }), rnd);
const paintCypress = (P) => { P.gradient(P2.shade(C.cypress, 0.2), P2.shade(C.cypress, -0.1), 0.6); P.marks('scale', { color: P2.shade(C.cypress, -0.35), alpha: 0.45, size: 0.06 }); P.marks('tick', { color: P2.mix(C.cypress, '#e8f0d8', 0.45), alpha: 0.4, size: 0.05, angle: 1.2 }); P.innerShade('#0e1c1a', { alpha: 0.4, blurPx: 8 }); };
const mound = (w, h, lobes = 6, depth = 0.2) => P2.roughen(P2.shape.mound(rnd, { w, h, lobes, depth }), rnd);
const paintHedge = (col, flowers = false) => (P) => { P.gradient(P2.shade(col, 0.12), P2.shade(col, -0.15), 0.5); P.marks('leaf', { color: P2.shade(col, -0.35), alpha: 0.5, size: 0.08 }); P.marks('dab', { color: P2.mix(col, '#f0ead0', 0.45), alpha: 0.4, size: 0.06, density: 0.6 }); if (flowers) P.marks('dot', { color: C.scarf, alpha: 0.9, size: 0.05, density: 0.3 }); P.innerShade('#13221a', { alpha: 0.35, blurPx: 8 }); };
function hedge(x, z, w = 5, flowers = false) {
  const col = rnd() < 0.5 ? C.hedge : C.hedgeB;
  const node = layeredCard([{ pts: mound(w, w * 0.36, 6, 0.18), paint: paintHedge(P2.shade(col, -0.1)) }, { pts: mound(w * 0.78, w * 0.26, 5, 0.15), paint: paintHedge(P2.mix(col, '#d8e0b0', 0.25), flowers), z: 0.35 }], H.cardOpts(x, z));
  return popup(null, null, { node, height: w * 0.36, x, z, yaw: (rnd() - 0.5) * 0.4, sway: 0.3 });
}
const metal = (col = C.metal) => (P) => { P.gradient(P2.shade(col, 0.2), P2.shade(col, -0.2), 0.2); P.marks('tick', { color: P2.shade(col, 0.45), alpha: 0.25, size: 0.04, angle: 1.57 }); P.innerShade('#141220', { alpha: 0.4, blurPx: 4 }); };
const lampPts = P2.fromDrawing((g) => { D.rect(g, -0.08, 0, 0.16, 4.3); D.rect(g, -0.3, 0, 0.6, 0.25, 0.05); D.rect(g, -0.08, 4.1, 0.75, 0.14); D.rect(g, 0.45, 3.75, 0.36, 0.42, 0.06); D.poly(g, [[0.35, 4.15], [0.91, 4.15], [0.63, 4.38]]); }, { w: 1.9, h: 4.5, name: 'lamp' });
const paintLamp = (P) => { const { box } = P; metal('#4a4558')(P); P.draw((g) => { g.fillStyle = C.pane; g.fillRect(box.x0 + box.w * 0.62, 3.8, box.w * 0.24, 0.3); }); P.glow((g) => g.fillRect(box.x0 + box.w * 0.62, 3.8, box.w * 0.24, 0.3)); };
const benchPts = P2.fromDrawing((g) => { D.rect(g, -1.2, 0.55, 2.4, 0.16, 0.04); D.rect(g, -1.2, 0.95, 2.4, 0.42, 0.05); D.rect(g, -1.05, 0, 0.14, 1.3); D.rect(g, 0.91, 0, 0.14, 1.3); }, { w: 2.6, h: 1.45, name: 'bench' });
const paintBench = (P) => { P.fill('#9b5d3c'); P.marks('stripe', { color: '#6f3c24', alpha: 0.45, size: 0.12 }); P.innerShade('#2c140a', { alpha: 0.35, blurPx: 5 }); };
const bollardPts = P2.fromDrawing((g) => { D.rect(g, -0.18, 0, 0.36, 0.95, 0.08); D.ell(g, 0, 0.95, 0.2, 0.12); }, { w: 0.5, h: 1.1, name: 'bollard' });
const paintBollard = (P) => { const { box } = P; metal('#5d5a6c')(P); P.draw((g) => { g.fillStyle = C.lane; g.fillRect(box.x0, box.y0 + box.h * 0.62, box.w, box.h * 0.1); }); };
const mailboxPts = P2.fromDrawing((g) => { D.rect(g, -0.1, 0, 0.2, 0.9); D.rect(g, -0.45, 0.85, 0.9, 0.6, 0.1); D.ell(g, 0, 1.45, 0.45, 0.22); }, { w: 1.0, h: 1.7, name: 'mailbox' });
const paintMailbox = (P) => { const { box } = P; P.fill(C.leafC); P.draw((g) => { g.fillStyle = C.ink; g.fillRect(-0.3, 1.2, 0.6, 0.06); g.fillStyle = C.blossom; g.fillRect(0.3, 1.05, 0.08, 0.4); }); P.innerShade('#0f1a24', { alpha: 0.4, blurPx: 5 }); };
const rackPts = P2.fromDrawing((g) => { g.lineWidth = 0.14; g.strokeStyle = '#000'; for (const x of [-0.8, 0, 0.8]) { g.beginPath(); g.moveTo(x - 0.3, 0); g.lineTo(x - 0.3, 0.6); g.arc(x, 0.6, 0.3, Math.PI, 0, true); g.lineTo(x + 0.3, 0); g.stroke(); } D.rect(g, -1.2, 0, 2.4, 0.1); }, { w: 2.6, h: 1.05, name: 'rack' });

// Rin: one drawn figure, posed per stage (phone up, umbrella, waiting, at the door)
function rin({ pose = 'phone', coat = C.coat, hair = C.hair, scarf = C.scarf, bag = true, name = 'rin' } = {}) {
  const [pts, paint] = P2.drawnPiece((g, ink) => {
    g.fillStyle = ink(C.pants); D.rect(g, -0.27, 0, 0.22, 1.35, 0.06); D.rect(g, 0.05, 0, 0.22, 1.35, 0.06);
    g.fillStyle = ink(C.phone); D.ell(g, -0.17, 0.06, 0.17, 0.08); D.ell(g, 0.16, 0.06, 0.17, 0.08);
    g.fillStyle = ink(coat); D.poly(g, [[-0.48, 1.1], [0.48, 1.1], [0.38, 2.5], [-0.38, 2.5]]);
    if (bag) { g.fillStyle = ink('#7c5a3e'); D.rect(g, -0.62, 1.25, 0.26, 0.5, 0.05); }        // book bag
    g.fillStyle = ink(coat);
    if (pose === 'phone' || pose === 'wait') { D.rect(g, 0.25, 1.75, 0.55, 0.2, 0.08); g.fillStyle = ink(C.phone); D.rect(g, 0.66, 1.7, 0.18, 0.32, 0.03); }
    if (pose === 'umbrella') { D.rect(g, 0.25, 1.85, 0.2, 0.5, 0.08); g.fillStyle = ink(C.ink); D.rect(g, 0.32, 2.2, 0.06, 1.35); g.fillStyle = ink(C.coatB); g.beginPath(); g.ellipse(0.25, 3.45, 1.15, 0.6, 0, 0, Math.PI); g.fill(); }
    if (pose === 'home') { D.rect(g, -0.75, 2.0, 0.45, 0.18, 0.08); }
    if (pose === 'cheer') { D.rect(g, 0.3, 2.2, 0.2, 0.85, 0.08); D.rect(g, -0.5, 2.2, 0.2, 0.85, 0.08); g.fillStyle = ink(C.skin); D.ell(g, 0.4, 3.1, 0.13, 0.13); D.ell(g, -0.4, 3.1, 0.13, 0.13); }
    if (pose === 'wave') { D.rect(g, 0.3, 2.2, 0.2, 0.85, 0.08); g.fillStyle = ink(C.skin); D.ell(g, 0.4, 3.1, 0.13, 0.13); }
    if (pose === 'stroll') { D.rect(g, 0.28, 1.45, 0.2, 0.9, 0.08); g.fillStyle = ink(C.skin); D.ell(g, 0.38, 1.42, 0.12, 0.12); }
    g.fillStyle = ink(scarf); D.rect(g, -0.34, 2.3, 0.68, 0.26, 0.1);
    g.fillStyle = ink(C.skin); D.ell(g, 0, 2.85, 0.3, 0.34);
    g.fillStyle = ink(hair); D.ell(g, 0, 3.02, 0.33, 0.22); D.rect(g, -0.33, 2.7, 0.14, 0.34, 0.05);
    g.fillStyle = ink(C.ink, 'print'); D.ell(g, 0.1, 2.85, 0.035, 0.04); D.ell(g, -0.08, 2.85, 0.035, 0.04);
    g.strokeStyle = ink(C.ink, 'print'); g.lineWidth = 0.035; g.beginPath(); g.arc(0.01, 2.78, 0.1, Math.PI * 1.15, Math.PI * 1.85); g.stroke();   // a smile
  }, { w: pose === 'umbrella' ? 3.0 : 1.9, h: pose === 'umbrella' ? 4.2 : 3.4, name: name + '-' + pose });
  const lit = pose === 'phone' || pose === 'wait';
  return [pts, (P) => { paint(P); if (lit) P.glow((g) => g.fillRect(0.69, 1.74, 0.12, 0.24)); }];
}
// a thought bubble on a thin paper stem, with a few words printed in it
function bubble(words, { w = 3.2, y = 4.2 } = {}) {
  const pts = P2.fromDrawing((g) => { D.rect(g, -0.04, 0, 0.08, y); D.ell(g, 0, y + 0.85, w / 2, 0.85); D.ell(g, -w * 0.25, y + 1.45, w * 0.22, 0.4); D.ell(g, w * 0.22, y + 1.5, w * 0.2, 0.36); }, { w: w + 0.3, h: y + 2.1, name: 'bubble' });
  return [pts, (P) => { P.fill(C.cream); P.draw((g) => { g.fillStyle = P2.shade(C.cream, -0.5); g.fillRect(-0.04, 0, 0.08, y); txt(g, words, 0, y + 0.85, Math.min(0.62, w * 1.6 / words.length), C.ink); }); P.innerShade('#5a4a3a', { alpha: 0.25, blurPx: 6 }); }];
}
const glowOn = (h) => { H.glowing(h.group); return h; };

// a facade with a grid of lit windows (box-fold front or gable)
const facade = (wall, { rows = 2, cols = 3, door = true, sign = null, brick = true, lit = 0.8, seed = 1 } = {}) => (P) => {
  const { box } = P, r = P2.rng(seed);
  P.gradient(P2.shade(wall, 0.1), P2.shade(wall, -0.1), 0.3); P.felt(0.35);
  if (brick) P.marks('brick', { color: P2.shade(wall, -0.3), alpha: 0.3, size: 0.045 });
  const top = sign ? box.y1 - 1.2 : box.y1 - 0.4, bot = box.y0 + (door ? 2.4 : 0.8);
  const cw = box.w / cols, rh = (top - bot) / rows, wins = [];
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) wins.push([box.x0 + cw * (i + 0.24), bot + rh * (j + 0.2), cw * 0.52, rh * 0.58, r() < lit]);
  P.parts((g, ink) => {
    for (const [x, y, w, h, on] of wins) { g.fillStyle = ink(C.frame); D.rect(g, x - 0.08, y - 0.08, w + 0.16, h + 0.16, 0.04); g.fillStyle = ink(on ? C.pane : C.paneDark); D.rect(g, x, y, w, h); g.fillStyle = ink(C.frame, 'print'); g.fillRect(x + w / 2 - 0.03, y, 0.06, h); }
    if (door) { g.fillStyle = ink(C.frame); D.rect(g, -0.65, box.y0, 1.3, 2.1, 0.1); g.fillStyle = ink(C.leafA); D.rect(g, -0.5, box.y0, 1.0, 1.95, 0.08); g.fillStyle = ink(C.lane, 'print'); D.ell(g, 0.3, box.y0 + 1.0, 0.06, 0.06); }
    if (sign) { g.fillStyle = ink(C.frame); D.rect(g, box.x0 + box.w * 0.15, top + 0.15, box.w * 0.7, 0.8, 0.08); }
  });
  if (sign) P.draw((g) => txt(g, sign, (box.x0 + box.x1) / 2, top + 0.55, 0.5, C.cream));
  P.glow((g) => { for (const [x, y, w, h, on] of wins) if (on) g.fillRect(x, y, w, h); });
  P.innerShade(P2.shade(wall, -0.6), { alpha: 0.35, blurPx: 10 });
};
const roofPaint = (col) => (P) => { P.gradient(P2.shade(col, 0.12), P2.shade(col, -0.12), 1.2); P.marks('scallop', { color: P2.shade(col, -0.35), alpha: 0.5, size: 0.08 }); P.innerShade('#100c18', { alpha: 0.3, blurPx: 8 }); };
function building(x, z, { w = 5, d = 4, wallH = 4, roofH = 2, wall = C.wallA, roof = C.roofA, yaw = 0, rows = 2, cols = 3, door = true, sign = null, seed = 1 } = {}) {
  const node = boxFold({ w, d, wallH, roofH, paper: H.paper, seed, print: H.cardOpts(x, z),
    paints: { front: facade(wall, { rows, cols, door, sign, seed }), gable: facade(P2.shade(wall, -0.06), { rows: 1, cols: 1, door: false, brick: true, seed: seed + 5, lit: 0.6 }), roof: roofPaint(roof) } });
  const h = glowOn(popup(null, null, { node, height: wallH + roofH, x, z, yaw }));
  mark(x, z, Math.max(w, d) * 0.6);
  return h;
}

// ---- 5. the stage scenes (each one rises when the class reaches it) -------------------------------------------------
const LIFE = { lamps: [], chimney: null, pigeons: [], cat: null, party: [] };
// stage 1: the campus hall, Rin on the steps with the app
BUCKET = stageHinges[0];
{
  const [x, z] = side(STAGES[0].t, 9.5);
  building(x, z, { w: 9, d: 5, wallH: 6.5, roofH: 0.9, wall: C.wallD, roof: C.roofA, rows: 3, cols: 4, sign: 'EVENING CLASSES', seed: 21, yaw: -0.15 });
  const [rx, rz] = side(STAGES[0].t, 5.6, 1.2);
  popup(...rin({ pose: 'cheer' }), { x: rx, z: rz, yaw: 0.1 });
  popup(...bubble('We did it!', { w: 3.4 }), { x: rx + 1.7, z: rz - 0.4, yaw: 0.05 });
  { const [cx, cz] = side(STAGES[0].t, 6.6, -0.8); popup(...rin({ pose: 'wave', coat: C.coatB, hair: '#6b4a2e', scarf: C.cream, bag: false, name: 'friend' }), { x: cx, z: cz, yaw: 0.25 }); }
  LIFE.party.push(side(STAGES[0].t, 5.6, 1.2));
  for (const s of [-3.4, 3.6]) { const [bx, bz] = side(STAGES[0].t, 5.8, s); hedge(bx, bz, 3.6, true); }
  const [kx, kz] = side(STAGES[0].t, 6.2, -5.8); popup(rackPts, metal(), { x: kx, z: kz, yaw: 0.2 });
}
// stage 2: the crossing in the rain
BUCKET = stageHinges[1];
{
  const [x, z] = side(STAGES[1].t, 0.4, -0.5);
  popup(...rin({ pose: 'stroll' }), { x, z, yaw: 0.15 });
  const [px, pz] = side(STAGES[1].t, 3.7, 2.4);
  const signalPts = P2.fromDrawing((g) => { D.rect(g, -0.09, 0, 0.18, 4.2); D.rect(g, -0.45, 3.0, 0.9, 1.3, 0.1); D.rect(g, -0.32, 0, 0.64, 0.2); }, { w: 1.1, h: 4.4, name: 'signal' });
  glowOn(popup(signalPts, (P) => { metal('#3e3a4c')(P); P.draw((g) => { g.fillStyle = '#5a5568'; g.fillRect(-0.25, 3.75, 0.5, 0.4); g.fillStyle = '#6fd38a'; g.fillRect(-0.25, 3.15, 0.5, 0.45); txt(g, 'WALK', 0, 3.37, 0.16, '#123a20', 800); }); P.glow((g) => { g.fillRect(-0.25, 3.15, 0.5, 0.45); }); }, { x: px, z: pz, yaw: 0.2 }));
  popup(...bubble('No rush', { w: 2.8, y: 4.6 }), { x: x - 1.8, z: z - 0.6, yaw: -0.05 });
  for (const s of [-2.2, 2.4]) { const [bx, bz] = side(STAGES[1].t, -3.6, s); popup(bollardPts, paintBollard, { x: bx, z: bz }); }
}
// stage 3: the shelter, the blank sign, Rin waiting
BUCKET = stageHinges[2];
{
  const t = STAGES[2].t, [sx, sz] = side(t, 5.6);
  const shelterPts = P2.fromDrawing((g) => { D.rect(g, -3.0, 3.2, 6.0, 0.3, 0.05); D.rect(g, -2.85, 0, 0.18, 3.3); D.rect(g, 2.67, 0, 0.18, 3.3); D.rect(g, -2.7, 0.35, 5.4, 2.7); }, { w: 6.2, h: 3.6, name: 'shelter' });
  popup(shelterPts, (P) => {
    const { box } = P; P.fill('#2f6f73');
    P.parts((g, ink) => { g.fillStyle = ink('#bcd3dc'); D.rect(g, -2.6, 0.45, 3.4, 2.5); g.fillStyle = ink(C.blossom); D.rect(g, 1.0, 0.45, 1.6, 2.5, 0.05); g.fillStyle = ink(C.cream); D.ell(g, 1.8, 1.9, 0.45, 0.45); });
    P.marks('hatch', { color: '#ffffff', alpha: 0.25, size: 0.05, angle: 1.1, region: { ...box, x1: box.x0 + box.w * 0.55 } });
    P.draw((g) => { txt(g, 'HELLO NEIGHBOR', 1.8, 1.05, 0.2, C.ink); });
    P.innerShade('#0c1c1e', { alpha: 0.35, blurPx: 8 });
  }, { x: sx, z: sz, yaw: -0.25 });
  const [bx, bz] = side(t, 4.3, -0.6); popup(benchPts, paintBench, { x: bx, z: bz, yaw: -0.25 });
  const [rx, rz] = side(t, 3.9, 1.1); popup(...rin({ pose: 'wait' }), { x: rx, z: rz, yaw: -0.15 });
  { const [cx, cz] = side(t, 4.1, 2.6); popup(...rin({ pose: 'wave', coat: '#8a6bb0', hair: '#3a2a20', scarf: C.cream, name: 'classmate' }), { x: cx, z: cz, yaw: -0.3 }); }
  popup(...bubble('3 min!', { w: 2.8, y: 4.4 }), { x: rx - 1.2, z: rz - 0.3, yaw: -0.15 });
  const [gx, gz] = side(t, 3.6, -3.9);
  const signPts = P2.fromDrawing((g) => { D.rect(g, -0.1, 0, 0.2, 3.6); D.rect(g, -0.9, 3.4, 1.8, 1.1, 0.1); }, { w: 2.0, h: 4.6, name: 'arrivals' });
  glowOn(popup(signPts, (P) => { metal('#3a3648')(P); P.draw((g) => { g.fillStyle = '#1a1622'; g.fillRect(-0.75, 3.55, 1.5, 0.8); txt(g, '42  3 min', 0, 3.95, 0.3, '#ffd36a'); }); P.glow((g) => { g.globalAlpha = 0.5; txt(g, '42  3 min', 0, 3.95, 0.3, '#ffffff'); }); }, { x: gx, z: gz, yaw: -0.2 }));
  mark(sx, sz, 4.2);
}
// stage 4: the bus pulls in (it later glides on toward home)
BUCKET = stageHinges[3];
const BUS = { w: 9, d: 2.8 };
const busSide = (P) => {
  const { box } = P;
  P.gradient(P2.shade(C.bus, 0.12), P2.shade(C.bus, -0.1), 0.1); P.felt(0.3);
  const wins = []; for (let i = 0; i < 5; i++) wins.push([box.x0 + 0.6 + i * 1.4, 1.35, 1.05, 1.05]);
  P.parts((g, ink) => {
    g.fillStyle = ink(C.busBand); g.fillRect(box.x0, 0.95, box.w, 0.25);
    for (const [x, y, w, h] of wins) { g.fillStyle = ink(C.frame); D.rect(g, x - 0.07, y - 0.07, w + 0.14, h + 0.14, 0.08); g.fillStyle = ink(C.pane); D.rect(g, x, y, w, h, 0.06); }
    g.fillStyle = ink(C.hair, 'print'); D.ell(g, wins[3][0] + 0.52, 1.75, 0.22, 0.26); g.fillStyle = ink(C.coat, 'print'); D.rect(g, wins[3][0] + 0.24, 1.35, 0.56, 0.3, 0.1);   // Rin in the 4th window
    g.fillStyle = ink(C.frame); D.rect(g, box.x1 - 1.6, 0.15, 1.1, 2.35, 0.08); g.fillStyle = ink('#bcd3dc'); D.rect(g, box.x1 - 1.5, 0.25, 0.42, 2.1); D.rect(g, box.x1 - 1.02, 0.25, 0.42, 2.1);
    for (const wx of [box.x0 + 1.6, box.x1 - 2.6]) { g.fillStyle = ink('#1c1a24'); D.ell(g, wx, 0.25, 0.55, 0.55); g.fillStyle = ink('#a9a6b4'); D.ell(g, wx, 0.25, 0.22, 0.22); }
  });
  P.draw((g) => { txt(g, '42  RIVERSIDE', box.x0 + 2.6, 2.85, 0.34, C.cream); });
  P.glow((g) => { for (const [x, y, w, h] of wins) g.fillRect(x, y, w, h); });
  P.innerShade('#3a0f08', { alpha: 0.35, blurPx: 10 });
};
const busEnd = (P) => { const { box } = P; P.fill(C.bus); P.parts((g, ink) => { g.fillStyle = ink(C.frame); D.rect(g, box.x0 + 0.25, 1.35, box.w - 0.5, 1.3, 0.1); g.fillStyle = ink(C.pane); D.rect(g, box.x0 + 0.35, 1.45, box.w - 0.7, 1.1, 0.08); g.fillStyle = ink(C.cream); D.ell(g, box.x0 + 0.45, 0.55, 0.2, 0.15); D.ell(g, box.x1 - 0.45, 0.55, 0.2, 0.15); }); P.glow((g) => { g.fillRect(box.x0 + 0.35, 1.45, box.w - 0.7, 1.1); }); P.innerShade('#3a0f08', { alpha: 0.3, blurPx: 6 }); };
const busNode = boxFold({ w: BUS.w, d: BUS.d, wallH: 3.2, roofH: 0.3, overhang: 0.05, paper: H.paper, seed: 404, print: H.cardOpts(0, 0), paints: { front: busSide, gable: busEnd, roof: metal('#d9d2c4') } });
const busPose = (t) => {                                              // on the far lane, its long side to the camera
  const a = along(t); let yaw = Math.atan2(-a.tz, a.tx); if (Math.cos(yaw) < 0) yaw += Math.PI;
  return { x: a.x + a.nx * 0.2, z: a.z + a.nz * 0.2, yaw };
};
const bus0 = busPose(STAGES[3].t + 0.02);
const bus = glowOn(popup(null, null, { node: busNode, height: 3.5, x: bus0.x, z: bus0.z, yaw: bus0.yaw }));
{ const [fx, fz] = side(STAGES[3].t, -3.8, 2.5); popup(...bubble('Window seat!', { w: 3.6, y: 4.4 }), { x: fx, z: fz, yaw: 0.1 }); }
// stage 5: home, the lit window, Rin at the door
BUCKET = stageHinges[4];
{
  const t = STAGES[4].t, [x, z] = side(t, 8.5);
  const node = boxFold({ w: 5.6, d: 4.2, wallH: 3.6, roofH: 2.5, paper: H.paper, seed: 505, print: H.cardOpts(x, z),
    paints: { front: facade(C.wallC, { rows: 1, cols: 2, seed: 505, lit: 1 }), gable: facade(P2.shade(C.wallC, -0.08), { rows: 1, cols: 1, door: false, seed: 506, lit: 1 }), roof: roofPaint(C.roofB) } });
  const chim = makeCard(P2.shape.rect(0.7, 1.4), { paper: H.paper, seed: 507, paint: (P) => { P.fill('#8a4b3c'); P.marks('brick', { color: '#5a2c22', alpha: 0.5, size: 0.1 }); }, pxPerUnit: 40 });
  chim.position.set(1.4, -0.2, 0); node.userData.ridge.add(chim); LIFE.chimney = { object: chim, offset: [0, 1.5, 0] };
  glowOn(popup(null, null, { node, height: 6.1, x, z, yaw: -0.1 })); mark(x, z, 4);
  H.lamp(x, 2.4, z + 2.6, 1, 9);
  const [rx, rz] = side(t, 5.4, 0.4); popup(...rin({ pose: 'home' }), { x: rx, z: rz, yaw: -0.1 });
  popup(...bubble('Home!', { w: 2.4, y: 4.3 }), { x: rx + 1.5, z: rz - 0.4, yaw: -0.1 });
  LIFE.party.push(side(t, 5.4, 0.4));
  const [mx, mz] = side(t, 5.2, -3.4); popup(mailboxPts, paintMailbox, { x: mx, z: mz, yaw: 0.1 });
  for (const s of [-4.8, 4.4]) { const [hx, hz] = side(t, 6.6, s); hedge(hx, hz, 3.8, s < 0); }
}

// the stage scenes keep their ground clear of the town's fill
STAGES.forEach((S) => { const [x, z] = side(S.t, 4.6); mark(x, z, 4.6); const [nx, nz] = side(S.t, -3.8); mark(nx, nz, 3.2); });

// ---- 6. the town around the route (always up) ----------------------------------------------------------------------
BUCKET = base;
rnd = P2.rng(202);
// numbered stop markers on the near curb: the journey reads in the overview before anything rises
STAGES.forEach((S, i) => {
  if (i === 3) return;                                                 // stages 3 and 4 share the stop
  const [x, z] = side(S.t, -4.9, i === 2 ? -1 : 0), label = i === 2 ? '3 + 4' : String(i + 1);
  const pts = P2.fromDrawing((g) => { D.rect(g, -0.08, 0, 0.16, 1.6); D.ell(g, 0, 2.2, 0.7, 0.7); }, { w: 1.5, h: 3, name: 'marker' });
  popup(pts, (P) => { P.fill(C.scarf); P.draw((g) => { g.fillStyle = C.ink; g.fillRect(-0.08, 0, 0.16, 1.5); g.fillStyle = C.cream; g.beginPath(); g.arc(0, 2.2, 0.55, 0, 7); g.fill(); txt(g, label, 0, 2.2, i === 2 ? 0.42 : 0.7, C.ink, 800); }); P.innerShade('#5a3a08', { alpha: 0.3, blurPx: 5 }); }, { x, z, yaw: 0.05, scale: 1.2 });
  mark(x, z, 1.2);
});
// lamp posts along the far curb, street trees in between, every few units of the street
const treeArt = [0, 1, 2, 3].map((k) => { const w = between(4.2, 5.2), h = between(6.2, 7.6), pts = canopyPts(w, h, 1.6); const paint = paintTree([C.leafA, C.leafB, C.leafC, C.leafA][k], { blossom: k === 3 }); return { pts, mat: H.printed(pts, paint, { cross: true, res: 0.8 }) }; });
const cypArt = [0, 1].map(() => { const pts = cypressPts(between(6, 7.5)); return { pts, mat: H.printed(pts, paintCypress, { cross: true, res: 0.8 }) }; });
const lampMat = H.printed(lampPts, paintLamp, { res: 0.8 });
let ti = 0;
for (let s = 4; s < LEN - 2; s += 6.5) {
  const t = s / LEN;
  for (const sd of [1, -1]) {
    const [x, z] = side(t, sd * 3.9, sd * 1.6);
    if (!keep.every(([kx, kz, r]) => Math.hypot(x - kx, z - kz) > r + 0.6)) continue;
    if ((Math.round(s / 6.5) + (sd > 0 ? 0 : 1)) % 2 === 0) {
      glowOn(popup(lampPts, null, { materials: lampMat, x, z, yaw: (rnd() - 0.5) * 0.3 }));
      H.lamp(x, 4.2, z + 0.4, 0.8, 9); LIFE.lamps.push([x, z]); mark(x, z, 0.8);
    } else if (sd > 0 || route.dist(x, z) > 3.5) {
      const A = treeArt[ti++ % treeArt.length];
      popup(A.pts, null, { materials: A.mat, cross: true, x, z, sway: 0.6, scale: sd > 0 ? 1 : 0.8 }); mark(x, z, 1.8);
    }
  }
}
// town houses behind the far sidewalk, set back from the stages
const wallCols = [C.wallA, C.wallB, C.wallD, C.wallC, C.wallB], roofCols = [C.roofA, C.roofC, C.roofB];
let hk = 0;
for (let s = 2; s < LEN; s += 7.2) {
  const t = s / LEN, off = 11 + (hk % 2) * 2.5, [x, z] = side(t, off);
  if (!free(x, z, 2.2) || x < -70 || x > 70 || z < -66) continue;
  const w = between(4.4, 6), wallH = between(3.6, 5.5);
  building(x, z, { w, d: between(3.4, 4.4), wallH, roofH: between(1.6, 2.6), wall: wallCols[hk % 5], roof: roofCols[hk % 3], yaw: (rnd() - 0.5) * 0.5, rows: wallH > 4.6 ? 2 : 1, cols: w > 5.2 ? 3 : 2, seed: 600 + hk * 7 });
  hk++;
}
// a second row further back, and low houses far out on the near side (beyond every stage)
for (let s = 6; s < LEN; s += 9) {
  const t = s / LEN, [x, z] = side(t, 21 + (rnd() - 0.5) * 3);
  if (!free(x, z, 2.5) || z < -66 || x > 70) continue;
  building(x, z, { w: between(5, 7), d: 4, wallH: between(5, 7.5), roofH: between(1, 2.2), wall: wallCols[(hk + 2) % 5], roof: roofCols[hk % 3], yaw: (rnd() - 0.5) * 0.4, rows: 2, cols: 3, door: false, seed: 700 + hk * 7 });
  hk++;
}
for (let s = 8; s < LEN; s += 12) {
  const t = s / LEN, [x, z] = side(t, -20 - rnd() * 4);
  if (!free(x, z, 2.5) || z > 32 || x < -70) continue;
  building(x, z, { w: between(4, 5.5), d: 3.6, wallH: between(2.8, 3.4), roofH: between(1.4, 2), wall: wallCols[hk % 5], roof: roofCols[(hk + 1) % 3], yaw: (rnd() - 0.5) * 0.4, rows: 1, cols: 2, seed: 800 + hk * 7 });
  hk++;
}
// groups of different small pieces in the open ground: hedges, cypresses, trees, benches, bollards, bike racks
const cell = (gx, gz) => P2.rng((Math.imul(Math.round(gx * 10), 73856093) ^ Math.imul(Math.round(gz * 10), 19349663)) >>> 0);
for (let gz = -60; gz <= 30; gz += 5.5) for (let gx = -64; gx <= 64; gx += 5.5) {
  rnd = cell(gx, gz);
  const x = gx + (rnd() - 0.5) * 3, z = gz + (rnd() - 0.5) * 3;
  if (!free(x, z, 1.4) || rnd() < 0.3) continue;
  const near = route.dist(x, z) < 14 && isNearSide(x, z);
  const k = rnd();
  if (near) { if (k < 0.5) hedge(x, z, between(3, 4.5), k < 0.2); else if (k < 0.7) popup(benchPts, paintBench, { x, z, yaw: (rnd() - 0.5) * 0.6 }); else popup(bollardPts, paintBollard, { x, z }); mark(x, z, 1.6); continue; }
  if (k < 0.32) { const A = treeArt[Math.floor(rnd() * 4)]; popup(A.pts, null, { materials: A.mat, cross: true, x, z, sway: 0.6, scale: between(0.85, 1.1) }); mark(x, z, 2.2); }
  else if (k < 0.5) { const A = cypArt[Math.floor(rnd() * 2)]; popup(A.pts, null, { materials: A.mat, cross: true, x, z, sway: 0.3, scale: between(0.8, 1.05) }); mark(x, z, 1.4); }
  else if (k < 0.8) { hedge(x, z, between(3.5, 5.5), k < 0.62); mark(x, z, 2); }
  else if (k < 0.9) { popup(rackPts, metal(), { x, z, yaw: (rnd() - 0.5) * 0.6 }); mark(x, z, 1.4); }
  else { popup(mailboxPts, paintMailbox, { x, z, yaw: (rnd() - 0.5) * 0.4 }); mark(x, z, 1); }
}
function isNearSide(x, z) {                                          // between the street and the camera
  let best = 0, bd = 1e9; for (let i = 0; i < route.pts.length; i += 3) { const d = Math.hypot(x - route.pts[i][0], z - route.pts[i][1]); if (d < bd) { bd = d; best = i; } }
  const a = along(CUM[best] / LEN); return (x - a.x) * a.nx + (z - a.z) * a.nz < 0;
}
// pigeons by the shelter and a cat by the home steps (paper creatures: life gives them their habits)
rnd = P2.rng(77);
const pigeon = () => P2.drawnPiece((g, ink) => { g.fillStyle = ink('#8f8aa0'); D.ell(g, 0, 0.32, 0.36, 0.2); g.fillStyle = ink('#6f6a82'); D.ell(g, 0.3, 0.5, 0.14, 0.14); D.poly(g, [[-0.3, 0.3], [-0.6, 0.45], [-0.5, 0.22]]); g.fillStyle = ink('#e08a4a'); D.rect(g, -0.05, 0, 0.05, 0.16); D.rect(g, 0.08, 0, 0.05, 0.16); g.fillStyle = ink(C.ink, 'print'); D.ell(g, 0.34, 0.53, 0.03, 0.03); }, { w: 1.3, h: 0.75, name: 'pigeon' });
for (const s of [-2.2, 0.4, 2.6]) { const [x, z] = side(STAGES[2].t, -3.4, s); LIFE.pigeons.push(popup(...pigeon(), { x, z, yaw: (rnd() - 0.5) * 0.6, scale: 1.1 })); }
{ const [x, z] = side(STAGES[4].t, -3.2, 2); LIFE.cat = popup(...P2.drawnPiece((g, ink) => { g.fillStyle = ink('#3b3340'); D.ell(g, 0, 0.45, 0.55, 0.32); D.ell(g, 0.5, 0.75, 0.24, 0.22); D.poly(g, [[0.36, 0.9], [0.42, 1.12], [0.5, 0.94]]); D.poly(g, [[0.56, 0.94], [0.66, 1.12], [0.7, 0.9]]); D.rect(g, -0.62, 0.35, 0.12, 0.6, 0.06); D.rect(g, -0.35, 0, 0.12, 0.4); D.rect(g, 0.25, 0, 0.12, 0.4); g.fillStyle = ink(C.lane, 'print'); D.ell(g, 0.58, 0.78, 0.04, 0.03); }, { w: 1.6, h: 1.25, name: 'cat' }), { x, z, yaw: 0.2, scale: 1.2 }); }

// ---- 7. a living world -----------------------------------------------------------------------------------------------
const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: H.heroHeight, seed: 41, wind: [0.9, 0.42] });
life.fallers({ count: 70, cut: 'petal', colors: ['#f6c1c0', '#f2a7a0', '#fbe0d8'], size: [0.18, 0.26], fall: [0.5, 0.9], land: 8 });
life.flyers({ count: 12, colors: ['#f4c34e', '#f6eedb', '#e0705a', '#8fc7e8'], size: 0.22, roam: 1.6, height: [0.4, 1.1] });
life.flock({ size: 6, height: 3.8, colors: ['#4a4058', '#5a506a'] });
if (LIFE.chimney) life.puffs({ at: [LIFE.chimney], perEmitter: 3, colors: ['#e8e2ea', '#d9d2de'] });
life.cloudShadows({ count: 3, alpha: 0.1 });
for (const p of LIFE.pigeons) life.critter(p.group, { behaviour: 'peck', walk: H.walk, roam: 0.8 });
if (LIFE.cat) life.critter(LIFE.cat.group, { behaviour: 'pet', walk: H.walk, roam: 1 });
life.setNight(0.1);
const confetti = life.bursts({ capacity: 120, cut: 'confetti', colors: ['#f4c34e', '#e0705a', '#3f97a3', '#f6efe3', '#f2a7a0'] });
life.reset(H.target);
H.onStep((t, dt) => life.update(dt, H.target));
H.onRestart(() => life.reset(H.target));

// ---- 8. the walkthrough: camera, folds, the bus, and the panel ------------------------------------------------------
const views = STAGES.map((S, i) => { const [x, z] = i === 3 ? [bus0.x, bus0.z] : side(S.t, 4); return { target: [x, 1.4, z], ...S.cam }; });
let cur = -1, goal = { ...OVERVIEW }, cam = { ...OVERVIEW, target: OVERVIEW.target.slice() }, dragAzim = 0, dragPitch = 0, lastFit = null;
const raised = new Set();
function raise(list, base0 = 0.1) {
  const todo = list.filter((h) => !raised.has(h)).sort((a, b) => b.order - a.order);
  todo.forEach((h, k) => { raised.add(h); H.fold(h, true, base0 + Math.min(2.4, k * 0.12)); });
}
let busT = STAGES[3].t + 0.02, busGoal = busT;
H.cue(0.25, () => raise(base, 0.1));
H.onRestart(() => { raised.clear(); busT = busGoal = STAGES[3].t + 0.02; });
H.onStep((t, dt) => {
  if (Math.abs(busGoal - busT) > 1e-4) {                               // the bus glides at street speed, easing at the stop
    const left = busGoal - busT, v = Math.sign(left) * Math.min(Math.abs(left), dt * (0.018 + Math.min(0.03, Math.abs(left) * 0.4)));
    busT += v; const p = busPose(busT); bus.group.position.x = p.x; bus.group.position.z = p.z; bus.group.rotation.y = p.yaw;
  }
});
H.setCameraController((time, dt, ctx) => {
  const k = dt ? 1 - Math.exp(-dt * 2.4) : 1;
  for (let i = 0; i < 3; i++) cam.target[i] += (goal.target[i] - cam.target[i]) * k;
  for (const key of ['azim', 'pitch', 'dist']) cam[key] += (goal[key] - cam[key]) * k;
  ctx.target.set(...cam.target);
  const pos = polarCameraPos({ target: cam.target, azim: cam.azim + dragAzim, pitchDeg: Math.min(55, Math.max(40, cam.pitch + dragPitch)), dist: cam.dist, time, drift: 0.12 });
  ctx.camera.position.set(...pos); ctx.camera.lookAt(ctx.target);
  if (!lastFit || ctx.target.distanceTo(lastFit) > 2) { lastFit = ctx.target.clone(); ctx.fitShadow(ctx.lights, ctx.target); }
});
// drag to look around a little (the harness leaves the pointer to the controller)
{
  let drag = null;
  H.renderer.domElement.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, y: e.clientY, a: dragAzim, p: dragPitch }; });
  addEventListener('pointermove', (e) => { if (!drag) return; dragAzim = Math.max(-0.6, Math.min(0.6, drag.a - (e.clientX - drag.x) * 0.004)); dragPitch = Math.max(-6, Math.min(5, drag.p + (e.clientY - drag.y) * 0.05)); });
  addEventListener('pointerup', () => { drag = null; });
}

const $ = (id) => document.getElementById(id);
function curve(i) {                                                   // the emotion curve, the current stage marked
  const W = 260, Hh = 64, px = (j) => 14 + j * (W - 28) / (FEEL.length - 1), py = (v) => 8 + (1 - v) * (Hh - 16);
  const path = FEEL.map((v, j) => `${j ? 'L' : 'M'}${px(j).toFixed(1)},${py(v).toFixed(1)}`).join(' ');
  const dots = FEEL.map((v, j) => `<circle cx="${px(j)}" cy="${py(v)}" r="${j === i ? 6 : 3.5}" class="${j === i ? 'dot on' : 'dot'}"/>`).join('');
  return `<svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="How Rin feels across the five stages"><line x1="8" x2="${W - 8}" y1="${Hh / 2}" y2="${Hh / 2}" class="mid"/><path d="${path}" class="line"/>${dots}</svg>`;
}
function render() {
  const over = cur < 0, S = STAGES[cur];
  $('stage-no').textContent = over ? 'Journey map' : `Stage ${cur + 1} of ${STAGES.length}  ·  ${S.time}`;
  $('stage-name').textContent = over ? 'Rin\'s late bus home' : S.name;
  $('stage-body').innerHTML = over
    ? `<p>Rin just gave a great final presentation and rides the 42 bus home on a summer evening, and every part of the trip goes smoothly. Walk through the trip one stage at a time. Each stage folds up as you reach it.</p><p class="ask"><b>For discussion:</b> which bright spot matters most to Rin, and how would you make sure it keeps working for every rider?</p>`
    : `<dl><dt>Does</dt><dd>${S.does}</dd><dt>Thinks</dt><dd>&ldquo;${S.thinks}&rdquo;</dd><dt>Feels</dt><dd>${S.feels}</dd></dl>
       <div class="pain"><b>Bright spot</b>${S.pain}</div><div class="idea"><b>Make it even better</b>${S.idea}</div>`;
  $('curve').innerHTML = curve(cur);
  $('prev').disabled = cur <= -1; $('next').textContent = over ? 'Start the journey' : cur === STAGES.length - 1 ? 'See the whole map' : 'Next stage';
  document.querySelectorAll('#dots button').forEach((b, j) => b.setAttribute('aria-current', j === cur ? 'step' : 'false'));
}
function go(i, all = false) {
  cur = Math.max(-1, Math.min(STAGES.length, i));
  if (cur === STAGES.length) { cur = -1; all = true; }
  if (cur < 0) { goal = { ...OVERVIEW }; if (all) STAGES.forEach((_, j) => raise(stageHinges[j], 0.2 + j * 0.25)); }
  else { goal = { ...views[cur] }; raise(stageHinges[cur], 0.6); if (cur === 3) raise(stageHinges[2], 0.2); if (cur === 4) raise([bus], 0.2); }
  busGoal = cur === 4 || (cur < 0 && raised.has(bus)) ? 0.85 : STAGES[3].t + 0.02;
  const party = cur === 0 ? LIFE.party[0] : cur === 4 ? LIFE.party[1] : null;
  if (party) setTimeout(() => confetti.spawn([party[0], 3.2, party[1]], { count: 46, speed: [1.4, 2.4], upBoost: 1.3 }), 1100);
  dragAzim = 0; dragPitch = 0; render();
}
$('dots').innerHTML = STAGES.map((S, j) => `<button type="button" title="${S.name}" aria-label="Stage ${j + 1}: ${S.name}">${j + 1}</button>`).join('');
document.querySelectorAll('#dots button').forEach((b, j) => b.addEventListener('click', () => go(j)));
$('next').addEventListener('click', () => go(cur + 1));
$('prev').addEventListener('click', () => go(cur - 1));
$('overview').addEventListener('click', () => go(-1, true));
addEventListener('keydown', (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); go(cur + 1); }
  else if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1); }
  else if (e.key === 'o' || e.key === 'O') go(-1, true);
});
render();
H.start();
document.body.classList.add('ready');
window.__journey = { H, stageHinges, base, route };   // for checking the layout from the console
