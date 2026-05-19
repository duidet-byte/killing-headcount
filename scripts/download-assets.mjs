import { writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const publicDir = join(__dirname, '..', 'public');

const assets = [
  // Logo
  'https://ollivere.co/images/ollivere-dark-logo.svg',
  'https://ollivere.co/images/ollivere-light-logo.svg',
  // Client logos
  'https://ollivere.co/images/paypal-logo.svg',
  'https://ollivere.co/images/sky-logo.svg',
  'https://ollivere.co/images/bentley-logo.svg',
  'https://ollivere.co/images/jigsaw-logo.svg',
  'https://ollivere.co/images/game-refinery-logo.svg',
  'https://ollivere.co/images/rodocodo-logo.svg',
  'https://ollivere.co/images/louis-grenier-logo.svg',
  'https://ollivere.co/images/invicta-logo.svg',
  'https://ollivere.co/images/therahive-logo.svg',
  'https://ollivere.co/images/victor-logo.svg',
  'https://ollivere.co/images/lawsociety-logo.svg',
  'https://ollivere.co/images/omega-point-logo.svg',
  'https://ollivere.co/images/itn-logo.svg',
  'https://ollivere.co/images/run-the-numbers-logo.svg',
  'https://ollivere.co/images/reflection-logo.svg',
  'https://ollivere.co/images/product-school-logo2.svg',
  'https://ollivere.co/images/casio-logo.svg',
  'https://ollivere.co/images/Atlassian-logo.svg',
  'https://ollivere.co/images/tht-logo.svg',
  // Train SVGs
  'https://ollivere.co/images/train-cab-tldr.svg',
  'https://ollivere.co/images/creative-direction.svg',
  'https://ollivere.co/images/branding.svg',
  'https://ollivere.co/images/ux-ui.svg',
  'https://ollivere.co/images/workshops.svg',
  'https://ollivere.co/images/illustration.svg',
  'https://ollivere.co/images/prototypes.svg',
  'https://ollivere.co/images/user-research.svg',
  'https://ollivere.co/images/webflow-sites.svg',
  'https://ollivere.co/images/sketching.svg',
  'https://ollivere.co/images/copy-writing.svg',
  // Services icons
  'https://ollivere.co/images/yourganize.svg',
  'https://ollivere.co/images/jigsaw-2.svg',
  'https://ollivere.co/images/run-the-numbers.svg',
];

mkdirSync(join(publicDir, 'images'), { recursive: true });

async function downloadBatch(urls) {
  const results = await Promise.allSettled(
    urls.map(async (url) => {
      const filename = url.split('/').pop();
      const dest = join(publicDir, 'images', filename);
      const res = await fetch(url);
      if (!res.ok) throw new Error(`${res.status} ${url}`);
      const buf = await res.arrayBuffer();
      writeFileSync(dest, Buffer.from(buf));
      console.log(`✓ ${filename}`);
    })
  );
  results.forEach((r, i) => {
    if (r.status === 'rejected') console.error(`✗ ${assets[i]?.split('/').pop()}: ${r.reason.message}`);
  });
}

// Also fetch the full page HTML to extract inline SVGs
async function extractInlineSVGs() {
  const res = await fetch('https://ollivere.co/');
  const html = await res.text();

  // Extract T-Rex SVG from t-rex-animation div
  const trexMatch = html.match(/class="t-rex-animation-large-screens[^"]*"[^>]*>([\s\S]*?)<\/div>\s*<div class="hero/);
  if (trexMatch) {
    const svgMatch = trexMatch[1].match(/<svg[\s\S]*?<\/svg>/);
    if (svgMatch) {
      writeFileSync(join(publicDir, 'images', 'trex.svg'), svgMatch[0]);
      console.log('✓ trex.svg (inline extracted)');
    }
  }

  // Extract blood splatter
  const bloodMatch = html.match(/class="[^"]*blood[^"]*"[^>]*>([\s\S]*?)<\/div>/);
  if (bloodMatch) {
    const svgMatch = bloodMatch[1].match(/<svg[\s\S]*?<\/svg>/);
    if (svgMatch) {
      writeFileSync(join(publicDir, 'images', 'blood-splatter.svg'), svgMatch[0]);
      console.log('✓ blood-splatter.svg (inline extracted)');
    }
  }

  // Extract muscle arm icon (used for "Things I do")
  const armMatch = html.match(/class="[^"]*things-i-do[^"]*"[\s\S]*?(<svg[\s\S]*?<\/svg>)/);
  if (armMatch) {
    writeFileSync(join(publicDir, 'images', 'muscle-arm.svg'), armMatch[1]);
    console.log('✓ muscle-arm.svg (inline extracted)');
  }

  return html;
}

const BATCH = 4;
for (let i = 0; i < assets.length; i += BATCH) {
  await downloadBatch(assets.slice(i, i + BATCH));
}
await extractInlineSVGs();
console.log('\nDone!');
