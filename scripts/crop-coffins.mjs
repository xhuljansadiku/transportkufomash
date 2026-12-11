// One-off: cuts individual coffin photos out of the supplier catalogue pages
// that the old Wix site showed as images. Source pages live in .src-images/.
import sharp from "sharp";

const P = (id) => `.src-images/df98ce_${id}~mv2.png`;
const pages = {
  1: P("e2f912ec75d74ad79bfe6fa112444744"),
  2: P("4765f95494de49f3914aea1fda307050"),
  3: P("e4460ea5acc744798823bc3f2264fec9"),
  4: P("95a2085795f54364becffca39debf2ad"),
  5: P("348f8499e9764ca3aa9efcf03102e059"),
  6: P("d29e2b080b0645ac9c3755869917048a"),
  7: P("5d0ff81a55984b55b40630f460fd549e"),
  8: P("2de538c9c02b48aab2190f43337b2d39"),
  9: P("ea1c6622e9b544dc8c52b25f6c782d18"),
  10: P("569b3df7a3cd4085a22a50f0824e1c2e"),
};

// [page, top, bottom, slug]
const items = [
  [1, 194, 434, "modell-740"],
  [1, 434, 716, "modell-760"],
  [1, 716, 959, "angsro"],
  [2, 175, 400, "videdal-brun"],
  [2, 558, 782, "sandholm-natur"],
  [2, 782, 1007, "sandholm-antikbrun"],
  [3, 28, 255, "sandholm-vit-lasyr"],
  [3, 428, 653, "kullamark-allmogegra"],
  [3, 653, 877, "kullamark-lindblomsgron"],
  [4, 28, 255, "kullamark-duvbla"],
  [4, 255, 486, "kullamark-puderrosa"],
  [4, 486, 711, "kullamark-kritvit"],
  [5, 196, 412, "alvo-ekbets"],
  [5, 412, 627, "alvo-hasselbrun"],
  [5, 627, 842, "alvo-solidvit"],
  [6, 194, 408, "hovdala-midnattsbla"],
  [6, 408, 624, "hovdala-svart"],
  [7, 175, 389, "hogtorn-ekbets"],
  [7, 389, 602, "hogtorn-valnot"],
  [7, 602, 812, "hogtorn-vitmalad"],
  [7, 812, 1023, "hogtorn-mahogny"],
  [8, 212, 443, "ekenas-sidenmatt-lack"],
  [8, 443, 667, "ekenas-mork-bets"],
  [8, 771, 994, "leonardo"],
  [9, 140, 364, "angsro-xbl"],
  [9, 364, 589, "sandholm-antikbrun-xbl"],
  [9, 589, 815, "sandholm-vit-lasyr-xbl"],
  [9, 815, 1028, "sandholm-natur-xxbl"],
  [10, 138, 293, "ellinge-45"],
  [10, 293, 445, "ellinge-68"],
  [10, 445, 595, "ellinge-95"],
  [10, 595, 816, "ellinge-160"],
];

const X0 = 335;
// Output at 2× the 480×270 card slot so phones and retina screens get enough pixels.
// The catalogue crops are only ~440 px wide, so we upscale with Lanczos, sharpen
// lightly and flatten the off-white JPEG noise around the coffin to pure white.
const SCALE = 2;
const W = 480 * SCALE,
  H = 270 * SCALE;

/**
 * Turns the near-white background pure white so the photo melts into the white card.
 * Flood-fills from the image border only, so white coffins keep their own highlights.
 */
async function cleanWhite(buf) {
  const { data, info } = await sharp(buf).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const light = (p) => Math.min(data[p * 3], data[p * 3 + 1], data[p * 3 + 2]) >= 244;
  const seen = new Uint8Array(w * h);
  const stack = [];
  for (let x = 0; x < w; x++) stack.push(x, (h - 1) * w + x);
  for (let y = 0; y < h; y++) stack.push(y * w, y * w + w - 1);
  while (stack.length) {
    const p = stack.pop();
    if (seen[p] || !light(p)) continue;
    seen[p] = 1;
    data[p * 3] = data[p * 3 + 1] = data[p * 3 + 2] = 255;
    const x = p % w;
    if (x > 0) stack.push(p - 1);
    if (x < w - 1) stack.push(p + 1);
    if (p >= w) stack.push(p - w);
    if (p < w * (h - 1)) stack.push(p + w);
  }
  return sharp(data, { raw: info }).png().toBuffer();
}

for (const [page, top, bottom, slug] of items) {
  const region = { left: X0, top: top + 4, width: 774 - X0, height: bottom - top - 7 };
  // Blank out the "Pris: … kr ink. moms" line that sits left of the photo.
  const mask = Buffer.from(
    `<svg width="${region.width}" height="${region.height}"><rect x="0" y="0" width="80" height="30" fill="#fff"/></svg>`,
  );
  const cut = await sharp(pages[page])
    .flatten({ background: "#ffffff" })
    .extract(region)
    .composite([{ input: mask }])
    .png()
    .toBuffer();
  const trimmed = await sharp(cut).trim({ background: "#ffffff", threshold: 18 }).toBuffer();
  const small = slug.startsWith("ellinge") && slug !== "ellinge-160";
  const scaled = await sharp(trimmed)
    .resize(small ? 300 * SCALE : W - 32 * SCALE, H - 24 * SCALE, { fit: "inside", kernel: "lanczos3" })
    .sharpen({ sigma: 0.8, m1: 0.6, m2: 1.4 })
    .png()
    .toBuffer();
  await sharp({ create: { width: W, height: H, channels: 3, background: "#ffffff" } })
    .composite([{ input: await cleanWhite(scaled), gravity: "center" }])
    .webp({ quality: 88, smartSubsample: true })
    .toFile(`public/images/kistor/${slug}.webp`);
}
console.log(`cropped ${items.length} coffins`);
