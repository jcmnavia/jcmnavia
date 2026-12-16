// Refreshes src/app/content/github-contributions.json from the public
// GitHub contribution calendar. Runs before every build (see "prebuild").
//
// The calendar page is unofficial HTML, so this never fails the build: if
// the request or the parse goes wrong, the previously saved file is kept.

import {readFile, writeFile} from 'node:fs/promises';

const USER = 'jcmnavia';
const OUT = new URL('../src/app/content/github-contributions.json', import.meta.url);

function parse(html) {
  const cells = new Map();
  for (const tag of html.match(/<td[^>]*data-date="[^"]+"[^>]*>/g) ?? []) {
    const date = tag.match(/data-date="([^"]+)"/)?.[1];
    const id = tag.match(/\sid="([^"]+)"/)?.[1];
    const level = Number(tag.match(/data-level="(\d)"/)?.[1] ?? 0);
    if (date && id) cells.set(id, {date, level, count: 0});
  }
  for (const [, id, text] of html.matchAll(
    /<tool-tip[^>]*\sfor="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g,
  )) {
    const cell = cells.get(id);
    if (cell) cell.count = Number(text.trim().match(/^(\d+)/)?.[1] ?? 0);
  }
  return [...cells.values()].sort((a, b) => a.date.localeCompare(b.date));
}

async function main() {
  const response = await fetch(`https://github.com/users/${USER}/contributions`, {
    headers: {'User-Agent': 'portfolio-build'},
    signal: AbortSignal.timeout(20_000),
  });
  if (!response.ok) throw new Error(`GitHub answered ${response.status}`);

  const days = parse(await response.text());
  const total = days.reduce((sum, day) => sum + day.count, 0);
  // A year has at least 364 cells; anything much smaller means the page
  // changed shape and the parse can no longer be trusted.
  if (days.length < 300 || total === 0) {
    throw new Error(`unexpected calendar (${days.length} days, ${total} total)`);
  }

  const data = {
    user: USER,
    fetchedAt: new Date().toISOString().slice(0, 10),
    total,
    activeDays: days.filter((day) => day.count > 0).length,
    days,
  };
  await writeFile(OUT, JSON.stringify(data) + '\n');
  console.log(`contributions: ${total} on ${data.activeDays} days (${days.length} cells)`);
}

main().catch(async (error) => {
  const saved = await readFile(OUT, 'utf8').then(() => true, () => false);
  console.warn(
    `contributions: refresh failed (${error.message}); ` +
      (saved ? 'keeping the saved data.' : 'and there is no saved data.'),
  );
  if (!saved) process.exitCode = 1;
});
