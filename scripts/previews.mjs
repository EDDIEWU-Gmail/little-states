// Typeset the covers and contact sheets using the catalog's existing artwork.
import sharp from 'sharp';
import {mkdir, readFile} from 'node:fs/promises';

const {states} = JSON.parse(await readFile('dist/catalog.json', 'utf8'));
const paper = '#faf9f5';
const ink = '#141413';
const previews = '.release/previews';
await mkdir(previews, {recursive: true});

function page(width, height, body) {
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" font-family="sans-serif">${body}</svg>`);
}
const logo = await sharp('dist/favicon.svg').resize(76).png().toBuffer();
const layout = page(1200, 630, `
  <rect width="1200" height="630" fill="${paper}"/>
  <g fill="${ink}">
    <text x="142" y="114" font-family="serif" font-size="86" letter-spacing="-4">Little States</text>
    <text x="1144" y="81" text-anchor="end" font-size="28">${states.length} UI illustrations</text>
    <text x="1144" y="119" text-anchor="end" font-size="24" fill="#5e5d59">Still and animated</text>
  </g>
  <rect x="48" y="175" width="550" height="350" fill="#dda890" rx="5"/>
  <rect x="606" y="175" width="269" height="350" fill="#e8d5a9" rx="5"/>
  <rect x="883" y="175" width="269" height="350" fill="#bccfc6" rx="5"/>
  <g fill="none" stroke="${ink}" opacity=".26">
    <circle cx="323" cy="350" r="151"/><circle cx="323" cy="350" r="124"/>
    <ellipse cx="740" cy="350" rx="103" ry="133" transform="rotate(19 740 350)"/>
    <ellipse cx="1018" cy="350" rx="103" ry="133" transform="rotate(-19 1018 350)"/>
  </g>
  <g font-size="22" fill="#30302e">
    <text x="48" y="583">Empty states and product feedback</text>
    <text x="1152" y="583" text-anchor="end">SVG  ·  PNG  ·  WebP  ·  GIF</text>
  </g>`);
const plates = [
  ['no-documents', 500, 323],
  ['no-search-results', 350, 740],
  ['timer-paused', 350, 1018],
];
const base = await sharp(layout).composite([{input:logo, top:48, left:48}]).png().toBuffer();
const overlays = await Promise.all(plates.map(async ([id,width,x]) => {
  const image = sharp(`dist/assets/light/animated-webp/${id}.webp`, {animated:true});
  const {pages, delay} = await image.metadata();
  const {data, info} = await image.resize(width).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  const height = info.height / pages;
  const bytes = width * height * 4;
  return {
    pages, delay,
    at: i => ({
      input: data.subarray(bytes * i, bytes * (i + 1)), raw:{width, height, channels:4},
      left: x - width / 2, top: 350 - Math.floor(height / 2),
    }),
  };
}));
const frames = [];
const {pages, delay} = overlays[0];
for (let i=0; i<pages; i++) {
  const frame = sharp(base).composite(overlays.map(layer => layer.at(i)));
  if (!i) await frame.clone().png().toFile('dist/social.png');
  frames.push(await frame.removeAlpha().raw().toBuffer());
}
const cover = sharp(Buffer.concat(frames), {raw:{width:1200, height:630*pages, channels:3, pageHeight:630}});
await cover.clone().gif({delay, loop:0, dither:0, effort:4}).toFile('docs/cover.gif');
await cover.webp({delay, loop:0, quality:92}).toFile(`${previews}/cover.webp`);

for (const theme of ['light','dark']) {
  const width = 1600;
  const height = 80 + 166 * Math.ceil(states.length/6);
  const labels = [];
  const images = [];
  for (const [i, item] of states.entries()) {
    const left = 20 + (i%6)*260;
    const top = 64 + Math.floor(i/6)*166;
    const input = await sharp(`dist/assets/${theme}/png/${item.id}.png`).resize(226).png().toBuffer();
    images.push({input, left:left+17, top});
    labels.push(`<text text-anchor="middle" x="${left+130}" y="${top+141}">${item.number} · ${item.id}</text>`);
  }
  const sheet = page(width, height, `
    <rect width="100%" height="100%" fill="${theme==='light'?paper:ink}"/>
    <g font-size="14" fill="${theme==='light'?ink:paper}">
      <text x="48" y="48" font-size="28">Little States   /   ${theme}   /   ${states.length}</text>
      ${labels.join('')}
    </g>`);
  await sharp(sheet).composite(images).png().toFile(`${previews}/${theme}.png`);
}
