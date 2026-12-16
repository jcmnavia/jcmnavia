import {execSync} from 'node:child_process';

/**
 * The date shown as "Last updated" in the footer: the date of the last
 * commit, or today when there are uncommitted changes (local work).
 * The contribution data is ignored because every build refreshes it, and
 * a scheduled rebuild should not make the page claim it was edited that day.
 */
function lastUpdated() {
  const today = new Date().toISOString().slice(0, 10);
  try {
    const run = (cmd) => execSync(cmd, {stdio: ['ignore', 'pipe', 'ignore']}).toString().trim();
    const dirty = run(
      "git status --porcelain -- . ':!src/app/content/github-contributions.json'",
    );
    return dirty ? today : run('git log -1 --format=%cs') || today;
  } catch {
    return today;
  }
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_LAST_UPDATED: lastUpdated(),
  },
};

export default nextConfig;
