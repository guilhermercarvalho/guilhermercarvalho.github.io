#!/usr/bin/env node
/**
 * Builds the static JSON API the site consumes:
 *
 *   public/api/contributions.json — merged pull requests authored by the user in
 *                                   repositories they do not own
 *   public/api/projects.json      — featured repositories with their languages
 *
 * Runs at build time in CI (with `GITHUB_TOKEN`) and locally via `npm run data`.
 * The token never reaches the browser: the site only downloads the generated JSON.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const API = 'https://api.github.com';
const USER = 'guilhermercarvalho';
const MAX_CONTRIBUTIONS = 12;
// Only surface recent activity; older merges stay out of the API payload.
const RECENT_YEARS = 3;
const SINCE = new Date();
SINCE.setFullYear(SINCE.getFullYear() - RECENT_YEARS);
const OUT_DIR = join(ROOT, 'public', 'api');

const TOKEN = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || process.env.VITE_GITHUB_TOKEN || '';
const headers = {
  Accept: 'application/vnd.github+json',
  'X-GitHub-Api-Version': '2022-11-28',
  'User-Agent': `${USER}-portfolio`,
  ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}),
};

if (!TOKEN) {
  console.warn('[data] no token found; using unauthenticated requests (60 req/h)');
}

async function api(path) {
  const res = await fetch(`${API}${path}`, { headers });
  if (!res.ok) {
    throw new Error(`${path} -> ${res.status} ${res.statusText}`);
  }
  return res.json();
}

async function mapLimit(items, limit, fn) {
  const out = new Array(items.length);
  let cursor = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (cursor < items.length) {
      const index = cursor++;
      out[index] = await fn(items[index], index);
    }
  });
  await Promise.all(workers);
  return out;
}

async function writeJson(name, payload) {
  await mkdir(OUT_DIR, { recursive: true });
  const file = join(OUT_DIR, name);
  await writeFile(file, `${JSON.stringify(payload, null, 2)}\n`);
  console.log(`[data] wrote ${file}`);
}

async function buildContributions() {
  const sinceDate = SINCE.toISOString().slice(0, 10);
  const query = encodeURIComponent(`author:${USER} type:pr is:merged merged:>=${sinceDate}`);
  const search = await api(`/search/issues?q=${query}&sort=updated&order=desc&per_page=50`);

  const ownRepos = (item) => item.repository_url?.includes(`/repos/${USER}/`);
  const merged = (search.items ?? [])
    .filter(
      (item) =>
        item.pull_request?.merged_at &&
        new Date(item.pull_request.merged_at) >= SINCE &&
        !ownRepos(item)
    )
    .sort((a, b) => new Date(b.pull_request.merged_at) - new Date(a.pull_request.merged_at))
    .slice(0, MAX_CONTRIBUTIONS);

  const repos = new Map();
  const items = await mapLimit(merged, 4, async (item) => {
    const fullName = item.repository_url.split('/repos/')[1];
    const base = {
      repo: fullName,
      repoUrl: `https://github.com/${fullName}`,
      title: item.title,
      number: item.number,
      url: item.html_url,
      mergedAt: item.pull_request.merged_at,
    };

    try {
      const [pull, repo] = await Promise.all([
        api(`/repos/${fullName}/pulls/${item.number}`),
        repos.has(fullName)
          ? repos.get(fullName)
          : api(`/repos/${fullName}`).then((data) => {
              repos.set(fullName, data);
              return data;
            }),
      ]);

      return {
        ...base,
        additions: pull.additions ?? 0,
        deletions: pull.deletions ?? 0,
        changedFiles: pull.changed_files ?? 0,
        language: repo.language ?? null,
        stars: repo.stargazers_count ?? 0,
      };
    } catch (error) {
      console.warn(`[data] skipped details for ${fullName}#${item.number}: ${error.message}`);
      return { ...base, additions: 0, deletions: 0, changedFiles: 0, language: null, stars: 0 };
    }
  });

  await writeJson('contributions.json', {
    generatedAt: new Date().toISOString(),
    user: USER,
    source: 'github-search',
    windowYears: RECENT_YEARS,
    since: SINCE.toISOString(),
    count: items.length,
    items,
  });
}

async function buildProjects() {
  const featured = JSON.parse(await readFile(join(ROOT, 'src', 'data', 'featured.json'), 'utf8'));

  const items = await mapLimit(featured, 4, async (item) => {
    const [repo, languages] = await Promise.all([
      api(`/repos/${USER}/${item.repo}`),
      api(`/repos/${USER}/${item.repo}/languages`),
    ]);

    return {
      name: repo.name,
      description: repo.description,
      html_url: repo.html_url,
      stargazers_count: repo.stargazers_count,
      topics: repo.topics ?? [],
      programmingLanguages: languages,
    };
  });

  await writeJson('projects.json', {
    generatedAt: new Date().toISOString(),
    source: 'github-repos',
    count: items.length,
    items,
  });
}

for (const [name, build] of [
  ['contributions', buildContributions],
  ['projects', buildProjects],
]) {
  try {
    await build();
  } catch (error) {
    // Keep the committed snapshot instead of failing the deploy.
    console.warn(`[data] ${name} generation failed, keeping existing snapshot: ${error.message}`);
  }
}
