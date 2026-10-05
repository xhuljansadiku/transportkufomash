// Builds the optimised images used by the site from the originals in .src-images/
// (downloaded from the old Wix site). Run with: npm run images
import sharp from "sharp";

const src = (id) => `.src-images/${id}`;
const NAVY = { r: 41, g: 39, b: 97, alpha: 1 };

const photos = [
  ["df98ce_1abf45bc2f7f497b8be2a58612518574~mv2.jpg", "doves.jpg", 2000],
  ["df98ce_244d7fc10a0d4612b08c29c7e3cbfec9~mv2.jpg", "plane-sunset.jpg", 1800],
  ["nsplsh_c4cf5ab01a5d420482d62b45038fdc6d~mv2.jpg", "plane-takeoff.jpg", 1800],
  ["nsplsh_474a616f335a5458396755~mv2_d_6016_4016_s_4_2.jpg", "documents.jpg", 1600],
  ["df98ce_e411765c9f684c8aa63cc81341cd8ecc~mv2.jpeg", "imam.jpg", 900],
];

for (const [from, to, width] of photos) {
  await sharp(src(from))
    .rotate()
    .resize({ width, withoutEnlargement: true })
    .jpeg({ quality: 78, mozjpeg: true })
    .toFile(`src/assets/${to}`);
}

await sharp(src("df98ce_159c59599e1043c88dc27120523dc140~mv2.png")).png().toFile("src/assets/partner-atdheu.png");

// Logo mark: the silver dove cut out of the original banner, centred on the brand navy.
const mark = await sharp(src("df98ce_868bd5c3d2b245b8a3ba158e67821bcc~mv2.png"))
  .extract({ left: 36, top: 22, width: 282, height: 272 })
  .toBuffer();
const tile = await sharp({ create: { width: 340, height: 340, channels: 4, background: NAVY } })
  .composite([{ input: mark, gravity: "center" }])
  .png()
  .toBuffer();

await sharp(tile).resize(192).png().toFile("src/assets/logo-mark.png");
await sharp(tile).resize(512).png().toFile("src/app/icon.png");
await sharp(tile).resize(180).png().toFile("src/app/apple-icon.png");
await sharp(tile).resize(512).png().toFile("public/logo.png");

console.log("images ready");

// favicon.ico with an embedded 32×32 PNG (valid ICO, supported by all browsers).
const png32 = await sharp(tile).resize(32).png().toBuffer();
const ico = Buffer.alloc(22);
ico.writeUInt16LE(0, 0); // reserved
ico.writeUInt16LE(1, 2); // type: icon
ico.writeUInt16LE(1, 4); // one image
ico.writeUInt8(32, 6); // width
ico.writeUInt8(32, 7); // height
ico.writeUInt16LE(1, 10); // colour planes
ico.writeUInt16LE(32, 12); // bits per pixel
ico.writeUInt32LE(png32.length, 14);
ico.writeUInt32LE(22, 18); // image data offset
await (await import("node:fs/promises")).writeFile("src/app/favicon.ico", Buffer.concat([ico, png32]));
