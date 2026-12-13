export interface Contribution {
  repo: string;
  repoUrl: string;
  title: string;
  number: number;
  url: string;
  mergedAt: string;
  additions: number;
  deletions: number;
  changedFiles: number;
  language: string | null;
  stars: number;
}

interface ContributionsPayload {
  generatedAt: string;
  count: number;
  items: Contribution[];
}

const DATA_URL = `${import.meta.env.BASE_URL}api/contributions.json`;

/**
 * Merged pull requests authored by the user in repositories they do not own.
 * Generated at build time by `scripts/generate-github-data.mjs`.
 */
export const fetchContributions = async (): Promise<Contribution[]> => {
  try {
    const res = await fetch(DATA_URL, { cache: 'no-cache' });
    if (!res.ok) return [];

    const payload = (await res.json()) as ContributionsPayload;
    return Array.isArray(payload.items) ? payload.items : [];
  } catch {
    return [];
  }
};
