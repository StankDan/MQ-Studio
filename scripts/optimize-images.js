/**
 * Converts the raw materials (logos, portraits, project renders) into
 * web-optimised assets inside /public. Run with: npm run images
 * Source folder can be overridden with MATERIALS_DIR env variable.
 */
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const SRC = process.env.MATERIALS_DIR || path.resolve(__dirname, '../../Materials');
const OUT = path.resolve(__dirname, '../public');
const IMG_EXT = /\.(jpe?g|png|tif?f)$/i;

const projects = {
  'breitenacker-wallisellen': 'Architectural Visualization - Breitenacker 5, Wallisellen, Switzerland',
  'excellence-rivera-saint-tropez': 'Excellence Rivera - Saint-Tropez, France',
  'house-type-4-matejovce': 'House TYPE4, Matejovce,Slovakia',
  'villa-koh-samui': 'Koh Samui',
  'residential-building-nis': 'Residential Building  Niš, Serbia',
  'scandinavian-houses-stavanger': 'Scandinavian Cabin, Stavanger Norway',
  'infinity-gym-nis': 'Infinity Gym, Nis, Serbia',
};

const widths = [800, 1600, 2400];

async function variants(input, outBase) {
  for (const w of widths) {
    await sharp(input, { limitInputPixels: false })
      .rotate()
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(`${outBase}-${w}.webp`);
  }
}

function ico(pngs) {
  // Minimal ICO writer that embeds PNG images.
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(pngs.length, 4);
  const entries = []; let offset = 6 + 16 * pngs.length;
  for (const { size, buf } of pngs) {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0); e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6);
    e.writeUInt32LE(buf.length, 8); e.writeUInt32LE(offset, 12);
    offset += buf.length; entries.push(e);
  }
  return Buffer.concat([header, ...entries, ...pngs.map((p) => p.buf)]);
}

async function icons() {
  const svg = fs.readFileSync(path.join(OUT, 'logo-mark.svg'));
  const onBg = (size, bg, pad, fill) =>
    sharp({ create: { width: size, height: size, channels: 4, background: bg } })
      .composite([{
        input: Buffer.from(svg.toString().replace('#1c1c1c', fill)),
        density: 600,
      }].map((c) => c))
      .png();
  const make = async (size, bg, padRatio, fill) => {
    const inner = Math.round(size * (1 - padRatio * 2));
    const mark = await sharp(Buffer.from(svg.toString().replace('#1c1c1c', fill)), { density: 1200 })
      .resize({ height: inner, width: inner, fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png().toBuffer();
    return sharp({ create: { width: size, height: size, channels: 4, background: bg } })
      .composite([{ input: mark, gravity: 'center' }]).png().toBuffer();
  };
  void onBg;
  const light = { r: 247, g: 244, b: 239, alpha: 1 };
  const dark = { r: 28, g: 28, b: 28, alpha: 1 };
  const clear = { r: 0, g: 0, b: 0, alpha: 0 };
  const ico16 = await make(16, clear, 0.04, '#1c1c1c');
  const ico32 = await make(32, clear, 0.04, '#1c1c1c');
  const ico48 = await make(48, clear, 0.04, '#1c1c1c');
  fs.writeFileSync(path.join(OUT, 'favicon.ico'), ico([{ size: 16, buf: ico16 }, { size: 32, buf: ico32 }, { size: 48, buf: ico48 }]));
  fs.writeFileSync(path.join(OUT, 'favicon-32x32.png'), ico32);
  fs.writeFileSync(path.join(OUT, 'favicon-16x16.png'), ico16);
  fs.writeFileSync(path.join(OUT, 'apple-touch-icon.png'), await make(180, dark, 0.2, '#e9e3d9'));
  fs.writeFileSync(path.join(OUT, 'logo192.png'), await make(192, dark, 0.2, '#e9e3d9'));
  fs.writeFileSync(path.join(OUT, 'logo512.png'), await make(512, dark, 0.2, '#e9e3d9'));
  fs.writeFileSync(path.join(OUT, 'maskable-512.png'), await make(512, dark, 0.28, '#e9e3d9'));
  fs.writeFileSync(path.join(OUT, 'mstile-150x150.png'), await make(150, dark, 0.2, '#e9e3d9'));
  void light;
}

async function main() {
  const imgDir = path.join(OUT, 'images');
  fs.mkdirSync(path.join(imgDir, 'team'), { recursive: true });

  // Logo (full, original artwork) - used for social sharing & structured data
  await sharp(path.join(SRC, 'Logoi', 'Logo Full.jpg')).resize(600).jpeg({ quality: 88 }).toFile(path.join(imgDir, 'mq-studio-logo.jpg'));

  // Team portraits
  for (const [file, slug] of [['Milan Iskrenov.jpeg', 'milan-iskrenov'], ['Milan Markovic.jpeg', 'milan-markovic']]) {
    const input = path.join(SRC, 'Profil Slike', file);
    for (const w of [480, 960]) {
      await sharp(input).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 82 }).toFile(path.join(imgDir, 'team', `${slug}-${w}.webp`));
    }
  }

  const manifest = {};
  for (const [slug, folder] of Object.entries(projects)) {
    const dir = path.join(SRC, 'Projekti', folder);
    const out = path.join(imgDir, 'projects', slug);
    fs.mkdirSync(out, { recursive: true });
    const files = fs.readdirSync(dir).filter((f) => IMG_EXT.test(f)).sort();
    manifest[slug] = [];
    for (const f of files) {
      const base = f.replace(IMG_EXT, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      const meta = await sharp(path.join(dir, f), { limitInputPixels: false }).metadata();
      await variants(path.join(dir, f), path.join(out, base));
      manifest[slug].push({ file: base, source: f, width: meta.width, height: meta.height });
      console.log(`  ${slug}/${base}`);
    }
  }
  fs.writeFileSync(path.resolve(__dirname, '../src/data/imageManifest.json'), JSON.stringify(manifest, null, 2));

  // Open Graph image (1200x630) from the Breitenacker exterior
  await sharp(path.join(SRC, 'Projekti', projects['breitenacker-wallisellen'], 'Exterior1.jpg'))
    .resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 82 }).toFile(path.join(imgDir, 'og-image.jpg'));

  await icons();
  console.log('Done.');
}

main().catch((e) => { console.error(e); process.exit(1); });
