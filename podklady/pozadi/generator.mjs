/*
 * Generátor pozadí „vápenná omítka“ (2026-12-26).
 * Zeď natřená vápnem ručně štětkou: křížem vedené široké tahy, stopa štětin a měkké mraky,
 * jak vápno nestejně zaschlo. Čistý výpočet s pevným semínkem, žádná fotka ani AI obrázek.
 * Dlaždice navazuje na všech stranách (vše se počítá na toru).
 *
 * Spuštění z kořene projektu:  node podklady/pozadi/generator.mjs
 * Barva musí odpovídat tokenu --bg v src/styles/tokens.css.
 */
import sharp from 'sharp';

const N = 1280;
const VYSTUPY = [
  { soubor: 'public/textura/omitka.webp', barva: '#f8f1e5', sila: 1.25 }, // --bg
];

let s = 20261226;
const rnd = () => {
  s = (s + 0x6d2b79f5) | 0;
  let t = Math.imul(s ^ (s >>> 15), 1 | s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const hladce = (t) => t * t * (3 - 2 * t);
const mod = (a, n) => ((a % n) + n) % n;

const pole = new Float32Array(N * N);

// Měkké mraky: hodnotový šum s periodou N
for (const [bunky, vaha] of [[3, 0.2], [7, 0.12]]) {
  const m = Float32Array.from({ length: bunky * bunky }, () => rnd() * 2 - 1);
  for (let y = 0; y < N; y++) {
    const fy = (y / N) * bunky, y0 = Math.floor(fy), ty = hladce(fy - y0), y1 = (y0 + 1) % bunky;
    for (let x = 0; x < N; x++) {
      const fx = (x / N) * bunky, x0 = Math.floor(fx), tx = hladce(fx - x0), x1 = (x0 + 1) % bunky;
      const a = m[y0 * bunky + x0] * (1 - tx) + m[y0 * bunky + x1] * tx;
      const b = m[y1 * bunky + x0] * (1 - tx) + m[y1 * bunky + x1] * tx;
      pole[y * N + x] += vaha * (a * (1 - ty) + b * ty);
    }
  }
}

// Tahy štětkou: dva převládající směry křížem, lehce prohnuté, se stopou štětin
for (let i = 0; i < 900; i++) {
  const cx = rnd() * N, cy = rnd() * N;
  const uhel = (rnd() < 0.5 ? 0.5 : -0.62) + (rnd() - 0.5) * 0.9;
  const pulD = 110 + rnd() * 170, pulS = 26 + rnd() * 34;
  const ohyb = (rnd() - 0.5) * 0.0016, sila = (rnd() * 2 - 1) * 0.15;
  const stetiny = Float32Array.from({ length: 40 }, () => rnd() * 2 - 1);
  const c = Math.cos(uhel), sn = Math.sin(uhel), r = Math.ceil(pulD + pulS);
  for (let dy = -r; dy <= r; dy++) {
    for (let dx = -r; dx <= r; dx++) {
      const u = dx * c + dy * sn;
      const v = -dx * sn + dy * c + ohyb * u * u;
      const au = Math.abs(u) / pulD, av = Math.abs(v) / pulS;
      if (au >= 1 || av >= 1) continue;
      const okraj = hladce(1 - au) * hladce(Math.min(1, (1 - av) * 2.2));
      const p = ((v / pulS + 1) / 2) * 38, p0 = Math.floor(p), tp = hladce(p - p0);
      const st = stetiny[p0] * (1 - tp) + stetiny[p0 + 1] * tp;
      pole[mod(Math.round(cy + dy), N) * N + mod(Math.round(cx + dx), N)] += okraj * (sila + st * 0.2);
    }
  }
}

// Normalizace na střed 0 a odchylku 1
let prumer = 0;
for (const v of pole) prumer += v;
prumer /= pole.length;
let rozptyl = 0;
for (const v of pole) rozptyl += (v - prumer) ** 2;
const odchylka = Math.sqrt(rozptyl / pole.length);

for (const { soubor, barva, sila } of VYSTUPY) {
  const zaklad = [1, 3, 5].map((k) => parseInt(barva.slice(k, k + 2), 16));
  const px = Buffer.alloc(N * N * 3);
  for (let i = 0; i < pole.length; i++) {
    const h = Math.max(-2.4, Math.min(2.4, (pole[i] - prumer) / odchylka)) * sila;
    const zrno = (rnd() - 0.5) * 1.6; // rozbije pruhy v 8 bitech
    // Stín je o chlup teplejší než světlo: modrá klesá rychleji
    px[i * 3] = Math.max(0, Math.min(255, Math.round(zaklad[0] + h * 0.8 + zrno)));
    px[i * 3 + 1] = Math.max(0, Math.min(255, Math.round(zaklad[1] + h + zrno)));
    px[i * 3 + 2] = Math.max(0, Math.min(255, Math.round(zaklad[2] + h * 1.25 + zrno)));
  }
  const info = await sharp(px, { raw: { width: N, height: N, channels: 3 } }).webp({ quality: 97, effort: 6 }).toFile(soubor);
  console.log(soubor, Math.round(info.size / 1024) + ' kB');
}
