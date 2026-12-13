import featured from './featured.json';

export interface FeaturedInfo {
  imageUrl: string | null;
  stack: string[];
  demo: string | null;
}

const byRepo = new Map(
  featured.map((item) => [
    item.repo,
    {
      imageUrl: item.imageUrl,
      stack: item.stack,
      demo: item.demo,
    } satisfies FeaturedInfo,
  ])
);

/**
 * Presentation metadata for a featured repository, defined in `featured.json`.
 * The file is also read by `scripts/generate-github-data.mjs`, which writes
 * `public/api/projects.json` at build time.
 */
export const getFeaturedInfo = (repoName: string): FeaturedInfo => {
  return (
    byRepo.get(repoName) ?? {
      imageUrl: null,
      stack: [],
      demo: null,
    }
  );
};
