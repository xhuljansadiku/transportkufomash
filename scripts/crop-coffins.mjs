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
const W = 480,
  H = 270;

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
  await sharp(trimmed)
    .resize(slug.startsWith("ellinge") && slug !== "ellinge-160" ? 300 : W - 32, H - 24, { fit: "inside" })
    .extend({ top: 0, bottom: 0, left: 0, right: 0, background: "#ffffff" })
    .toBuffer()
    .then((b) =>
      sharp({ create: { width: W, height: H, channels: 3, background: "#ffffff" } })
        .composite([{ input: b, gravity: "center" }])
        .webp({ quality: 86 })
        .toFile(`public/images/kistor/${slug}.webp`),
    );
}
console.log(`cropped ${items.length} coffins`);
