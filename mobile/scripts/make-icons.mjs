// Draws the app icon, splash image, favicon and Android icon layers from the website's V logo.
// Run from mobile/: node scripts/make-icons.mjs
// Needs playwright-core and a Chromium. PLAYWRIGHT_CORE points at the package (default: resolve "playwright-core"),
// CHROMIUM at the browser binary (default: Playwright's own download).
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.resolve(here, '../assets/images');
const require = createRequire(import.meta.url);
const corePath = process.env.PLAYWRIGHT_CORE ?? require.resolve('playwright-core');
const { chromium } = await import(pathToFileURL(corePath).href);

// Same markup the app draws in src/components/logo.tsx.
const logoSource = readFileSync(path.resolve(here, '../src/components/logo.tsx'), 'utf8');
const LOGO = /LOGO_SVG =\s*'([^']+)'/.exec(logoSource)[1];
const BG = '#f7f7f5';
const mono = LOGO.replace(/fill="url\(#dvlg\)"/, 'fill="#000"').replace(/stroke="#121212"/, 'stroke="#fff"');

/** size: output px; logo: share of the canvas the 32-unit logo box takes; bg: color or null for transparent. */
const TARGETS = [
  { file: 'icon.png', size: 1024, logo: 0.78, bg: BG, svg: LOGO },
  { file: 'splash-icon.png', size: 512, logo: 1, bg: null, svg: LOGO },
  { file: 'favicon.png', size: 48, logo: 1, bg: null, svg: LOGO },
  { file: 'android-icon-foreground.png', size: 512, logo: 0.6, bg: null, svg: LOGO },
  { file: 'android-icon-background.png', size: 512, logo: 0, bg: BG, svg: LOGO },
  { file: 'android-icon-monochrome.png', size: 512, logo: 0.6, bg: null, svg: mono },
];

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined, args: ['--no-sandbox'] });
try {
  for (const t of TARGETS) {
    const page = await browser.newPage({ viewport: { width: t.size, height: t.size }, deviceScaleFactor: 1 });
    const box = Math.round(t.size * t.logo);
    await page.setContent(
      `<html><body style="margin:0;width:${t.size}px;height:${t.size}px;display:grid;place-items:center;background:${t.bg ?? 'transparent'}">` +
        (box ? `<div style="width:${box}px;height:${box}px">${t.svg.replace('<svg ', '<svg width="100%" height="100%" ')}</div>` : '') +
        '</body></html>',
    );
    await page.screenshot({ path: path.join(out, t.file), omitBackground: t.bg === null });
    await page.close();
    console.log(`${t.file} ${t.size}x${t.size}`);
  }
} finally {
  await browser.close();
}
