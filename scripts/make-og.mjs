// Builds public/og.png (1200x630), the image shown when a page is shared.
// Interim card in the brand colours; replace the wordmark when the designer's logo arrives.
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const require = createRequire(import.meta.url);
const sharp = require('sharp');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#222226"/>
  <g stroke="#ffffff" stroke-opacity="0.06" stroke-width="1">
    ${Array.from({ length: 21 }, (_, i) => `<path d="M${i * 60} 0V630"/>`).join('')}
    ${Array.from({ length: 11 }, (_, i) => `<path d="M0 ${i * 60}H1200"/>`).join('')}
  </g>
  <rect x="80" y="96" width="72" height="8" fill="#D96A7A"/>
  <text x="80" y="250" font-family="Arial, Helvetica, sans-serif" font-size="104" font-weight="700" fill="#F2F1EE" letter-spacing="-3">Tavnit</text>
  <text x="84" y="300" font-family="Courier New, monospace" font-size="26" fill="#F2F1EE" fill-opacity="0.7" letter-spacing="10">TECHNOLOGIES</text>
  <text x="80" y="440" font-family="Arial, Helvetica, sans-serif" font-size="44" font-weight="600" fill="#F2F1EE">Systems architecture and</text>
  <text x="80" y="498" font-family="Arial, Helvetica, sans-serif" font-size="44" font-weight="600" fill="#F2F1EE">software engineering.</text>
</svg>`;

await sharp(Buffer.from(svg))
  .png({ compressionLevel: 9 })
  .toFile(path.join(root, 'public', 'og.png'));
console.log('wrote public/og.png');
