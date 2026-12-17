import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const paper = "#eef1ea";
const surface = "#dfe7de";
const ink = "#131a26";
const muted = "#536070";
const accent = "#2148e8";
const accentInk = "#f7f8f4";
const warm = "#ffb45c";

const markPaths = `
  <path d="M13 84 L33 16 L53 84" fill="none" stroke="${accentInk}" stroke-width="7" stroke-linecap="square" stroke-linejoin="miter"/>
  <path d="M50 16 L70 84 L90 16" fill="none" stroke="${accentInk}" stroke-width="7" stroke-linecap="square" stroke-linejoin="miter"/>
  <path d="M22 62 H44" fill="none" stroke="${accentInk}" stroke-width="7" stroke-linecap="square"/>
`;

const ogSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${paper}"/>

  <rect x="760" y="110" width="380" height="380" rx="76" fill="${surface}"/>
  <rect x="792" y="132" width="364" height="364" rx="76" fill="${warm}"/>
  <rect x="764" y="104" width="364" height="364" rx="76" fill="${accent}"/>
  <g transform="translate(764 104) scale(3.64)">
    ${markPaths}
  </g>

  <text x="80" y="242" fill="${ink}" font-family="Helvetica, Arial, sans-serif" font-size="78" font-weight="700" letter-spacing="-3">
    Alex Villecco
  </text>
  <text x="80" y="310" fill="${ink}" font-family="Helvetica, Arial, sans-serif" font-size="30" font-weight="500">
    Senior Software Engineer
  </text>
  <text x="80" y="350" fill="${muted}" font-family="Helvetica, Arial, sans-serif" font-size="30">
    Web &amp; Mobile
  </text>

  <rect x="80" y="396" width="112" height="8" rx="4" fill="${accent}"/>
  <text x="80" y="462" fill="${muted}" font-family="Helvetica, Arial, sans-serif" font-size="21">
    React, React Native, TypeScript, Next.js
  </text>
  <text x="80" y="514" fill="${accent}" font-family="Helvetica, Arial, sans-serif" font-size="22" font-weight="700">
    alexvillecco.dev
  </text>
</svg>
`;

const appleIconSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 100 100">
  <rect width="100" height="100" fill="${accent}"/>
  ${markPaths}
</svg>
`;

await mkdir("public", { recursive: true });
await mkdir("src/app", { recursive: true });

await sharp(Buffer.from(ogSvg)).png().toFile("public/og.png");
await sharp(Buffer.from(appleIconSvg)).png().toFile("src/app/apple-icon.png");

console.log("Generated public/og.png and src/app/apple-icon.png");
