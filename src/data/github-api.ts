export interface ProjectSummary {
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  topics: string[];
  programmingLanguages: Record<string, number>;
}

interface ProjectsPayload {
  generatedAt: string;
  count: number;
  items: ProjectSummary[];
}

const CACHE_TTL = 60 * 60 * 1000; // 1 hora
const CACHE_KEY = 'portfolio_projects_cache_v2';
const DATA_URL = `${import.meta.env.BASE_URL}api/projects.json`;

/**
 * Featured repositories, pre-fetched at build time by
 * `scripts/generate-github-data.mjs` so no token is needed in the browser.
 */
export const fetchProjects = async (): Promise<ProjectSummary[]> => {
  const cached = getFromCache();
  if (cached) return cached;

  const res = await fetch(DATA_URL);
  if (!res.ok) throw new Error(`Failed to load projects: ${res.status}`);

  const payload = (await res.json()) as ProjectsPayload;
  const items = (payload.items ?? []).filter((item) => Boolean(item));
  if (items.length > 0) saveToCache(items);

  return items;
};

function getFromCache(): ProjectSummary[] | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const { data, timestamp } = JSON.parse(raw);
    if (Date.now() - timestamp < CACHE_TTL) {
      return data;
    }
    localStorage.removeItem(CACHE_KEY);
  } catch {
    localStorage.removeItem(CACHE_KEY);
  }
  return null;
}

function saveToCache(projects: ProjectSummary[]) {
  const payload = {
    data: projects,
    timestamp: Date.now(),
  };
  localStorage.setItem(CACHE_KEY, JSON.stringify(payload));
}
