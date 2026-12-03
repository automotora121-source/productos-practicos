// Genera fotos placeholder (gradiente carbón + cobre) con los nombres que espera la config.
// Uso: node scripts/make-placeholders.mjs practicos   (no pisa archivos existentes)
import { deflateSync } from "node:zlib";
import { existsSync, mkdirSync, writeFileSync, unlinkSync } from "node:fs";
import { execFileSync } from "node:child_process";

const client = process.argv[2] ?? "practicos";
const dir = `public/${client}`;
mkdirSync(dir, { recursive: true });

const crcTable = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
const crc = (buf) => {
  let c = 0xffffffff;
  for (const b of buf) c = crcTable[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
};
const chunk = (type, data) => {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type), data]);
  const c = Buffer.alloc(4); c.writeUInt32BE(crc(td));
  return Buffer.concat([len, td, c]);
};
function png(w, h, seed) {
  const raw = Buffer.alloc((w * 3 + 1) * h);
  for (let y = 0; y < h; y++) {
    raw[y * (w * 3 + 1)] = 0;
    for (let x = 0; x < w; x++) {
      const t = (x / w + y / h) / 2;
      const glow = Math.max(0, 1 - Math.hypot(x / w - (0.25 + seed * 0.5), y / h - 0.8) * 1.6);
      const o = y * (w * 3 + 1) + 1 + x * 3;
      raw[o] = Math.min(255, 22 + t * 20 + glow * 70);
      raw[o + 1] = Math.min(255, 22 + t * 18 + glow * 38);
      raw[o + 2] = Math.min(255, 24 + t * 16 + glow * 18);
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 2;
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", ihdr), chunk("IDAT", deflateSync(raw)), chunk("IEND", Buffer.alloc(0)),
  ]);
}

const jpgs = [
  ["hero.jpg", 1600, 1000],
  ...["articulos-fuego","parrilleros","frentes-parrillero","puertas-guillotina","estufas","campanas","asadores-criollos","estructuras-muebles"]
    .map((n) => [`cat-${n}.jpg`, 800, 1000]),
  ...[1,2,3,4,5,6,7,8].map((n) => [`trabajo-0${n}.jpg`, 1000, 1000]),
];
jpgs.forEach(([name, w, h], i) => {
  const out = `${dir}/${name}`;
  if (existsSync(out)) return;
  const tmp = `${dir}/.tmp.png`;
  writeFileSync(tmp, png(w, h, (i % 7) / 7));
  execFileSync("sips", ["-s", "format", "jpeg", tmp, "--out", out], { stdio: "ignore" });
  unlinkSync(tmp);
  console.log("creado", out);
});
if (!existsSync(`${dir}/favicon.png`)) {
  writeFileSync(`${dir}/favicon.png`, png(64, 64, 0.5));
  console.log("creado", `${dir}/favicon.png`);
}
if (!existsSync(`${dir}/logo.png`)) {
  writeFileSync(`${dir}/logo.png`, png(320, 96, 0.5));
  console.log("creado", `${dir}/logo.png`);
}
