// One-off: renders PWA icons with sharp. Run: node scripts/generate-icons.mjs
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512">
  <rect width="512" height="512" rx="96" fill="#0b1020"/>
  <circle cx="256" cy="220" r="96" fill="none" stroke="#7dd3fc" stroke-width="24"/>
  <rect x="228" y="316" width="56" height="24" rx="12" fill="#7dd3fc"/>
  <rect x="236" y="352" width="40" height="18" rx="9" fill="#38bdf8"/>
  <path d="M256 150 v-40 M180 174 l-28-28 M332 174 l28-28" stroke="#facc15" stroke-width="18" stroke-linecap="round"/>
</svg>`;

const maskable = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512">
  <rect width="512" height="512" fill="#0b1020"/>
  <g transform="translate(256,256) scale(0.72) translate(-256,-256)">
    <circle cx="256" cy="220" r="96" fill="none" stroke="#7dd3fc" stroke-width="24"/>
    <rect x="228" y="316" width="56" height="24" rx="12" fill="#7dd3fc"/>
    <rect x="236" y="352" width="40" height="18" rx="9" fill="#38bdf8"/>
    <path d="M256 150 v-40 M180 174 l-28-28 M332 174 l28-28" stroke="#facc15" stroke-width="18" stroke-linecap="round"/>
  </g>
</svg>`;

await mkdir("public/icons", { recursive: true });
await sharp(Buffer.from(svg)).resize(192, 192).png().toFile("public/icons/icon-192.png");
await sharp(Buffer.from(svg)).resize(512, 512).png().toFile("public/icons/icon-512.png");
await sharp(Buffer.from(maskable)).resize(512, 512).png().toFile("public/icons/maskable-512.png");
console.log("icons written");
