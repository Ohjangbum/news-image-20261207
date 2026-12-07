// Render the front page to a 1024x1024 PNG with Playwright + system Chromium.
import { chromium } from 'playwright-core';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { existsSync } from 'node:fs';
import { homedir } from 'node:os';

const here = dirname(fileURLToPath(import.meta.url));
const pagePath = join(here, 'page.html');
const outPath = join(here, '..', 'entry.png');

const candidates = [
  join(homedir(), '.cache', 'ms-playwright', 'chromium-1187', 'chrome-linux', 'chrome'),
  join(homedir(), '.cache', 'ms-playwright', 'chromium_headless_shell-1187', 'chrome-linux', 'headless_shell'),
  join(homedir(), '.cache', 'ms-playwright', 'chromium_headless_shell-1243', 'chrome-linux', 'headless_shell'),
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  '/usr/bin/google-chrome',
];
const executablePath = candidates.find((p) => existsSync(p));
if (!executablePath) throw new Error('No Chromium binary found in known locations');

const browser = await chromium.launch({ executablePath, args: ['--no-sandbox', '--force-device-scale-factor=1'] });
try {
  const page = await browser.newPage({ viewport: { width: 1024, height: 1024 }, deviceScaleFactor: 1 });
  await page.goto('file://' + pagePath, { waitUntil: 'load' });
  await page.waitForTimeout(250);
  const dims = await page.evaluate(() => ({
    scrollH: document.documentElement.scrollHeight,
    clientH: document.documentElement.clientHeight,
    scrollW: document.documentElement.scrollWidth,
    clientW: document.documentElement.clientWidth,
  }));
  if (dims.scrollH !== 1024 || dims.clientH !== 1024 || dims.scrollW !== 1024 || dims.clientW !== 1024) {
    throw new Error('Sheet is not exactly 1024x1024: ' + JSON.stringify(dims));
  }
  await page.screenshot({ path: outPath });
  console.log('wrote', outPath);
} finally {
  await browser.close();
}
