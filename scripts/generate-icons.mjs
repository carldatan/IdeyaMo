// One-off: renders PWA icons with sharp. Run: npm run icons
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const glyph = `
  <path d="M96 370 C165 330 150 250 230 220 S315 260 410 120" fill="none" stroke="#1c2b24" stroke-width="20" stroke-linecap="round"/>
  <circle cx="230" cy="220" r="26" fill="#f3ecdc" stroke="#c14b2c" stroke-width="14"/>
  <circle cx="410" cy="120" r="26" fill="#c14b2c"/>
  <path d="M40 150 C130 110 200 180 300 140 S430 80 472 120" fill="none" stroke="#84977f" stroke-width="8"/>
  <path d="M40 190 C130 150 200 220 300 180 S430 120 472 160" fill="none" stroke="#84977f" stroke-width="8"/>
`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512">
  <rect width="512" height="512" rx="88" fill="#f3ecdc"/>
  ${glyph}
</svg>`;

const maskable = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512">
  <rect width="512" height="512" fill="#f3ecdc"/>
  <g transform="translate(256,256) scale(0.74) translate(-256,-256)">${glyph}</g>
</svg>`;

await mkdir("public/icons", { recursive: true });
await sharp(Buffer.from(svg)).resize(192, 192).png().toFile("public/icons/icon-192.png");
await sharp(Buffer.from(svg)).resize(512, 512).png().toFile("public/icons/icon-512.png");
await sharp(Buffer.from(maskable)).resize(512, 512).png().toFile("public/icons/maskable-512.png");
console.log("icons written");
