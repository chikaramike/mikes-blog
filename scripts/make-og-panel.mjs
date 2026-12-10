// Build the social card for the status-sidebar article: the Chat status panel
// on the brand ground, sized for the Open Graph slot (1200x626 at 2x).
// Run from the repo root: node scripts/make-og-panel.mjs
import sharp from 'sharp';

const SRC = 'src/assets/images/session-status-sidebar/chat-status.png';
const OUT = 'src/assets/images/session-status-sidebar/og-panel.png';

const W = 2400;
const H = 1252;
const MARGIN = 50;
const PANEL_H = H - MARGIN * 2;

const meta = await sharp(SRC).metadata();
const panelW = Math.round((PANEL_H * meta.width) / meta.height);
const x = Math.round((W - panelW) / 2);

const panel = await sharp(SRC)
  .resize(PANEL_H === meta.height ? meta.width : { height: PANEL_H })
  .png()
  .toBuffer();

const ground = Buffer.from(`<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <filter id="s" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="10" stdDeviation="18" flood-color="#093558" flood-opacity="0.18"/>
    </filter>
  </defs>
  <rect width="${W}" height="${H}" fill="#F5F6F7"/>
  <rect x="${x}" y="${MARGIN}" width="${panelW}" height="${PANEL_H}" fill="#0F0F17" filter="url(#s)"/>
  <rect x="${x}" y="${MARGIN}" width="${panelW}" height="${PANEL_H}" fill="none" stroke="#C6CBD1" stroke-width="2"/>
</svg>`);

await sharp(ground)
  .composite([{ input: panel, left: x, top: MARGIN }])
  .png({ compressionLevel: 9 })
  .toFile(OUT);

const out = await sharp(OUT).metadata();
console.log(`${OUT} ${out.width}x${out.height} (panel ${panelW}x${PANEL_H} at x=${x})`);
