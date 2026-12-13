import featured from './featured.json';

export interface RepoInfo {
  title: string;
  blogPost: string | null;
  imageUrl: string;
}

interface RepoInfoFallback {
  title: string;
  blogPost: null;
  imageUrl: string;
}

const PLACEHOLDER_IMAGE = 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600';

// Order matters: the first four entries are the cards rendered on the site.
// `featured.json` is also read by `scripts/generate-github-data.mjs`, which
// produces `public/api/projects.json` at build time.
export const projectShared: Record<string, RepoInfo> = Object.fromEntries(
  featured.map((item) => [
    item.repo,
    { title: item.title, blogPost: item.blogPost, imageUrl: item.imageUrl } satisfies RepoInfo,
  ])
);

export const getProjectInfo = (repoName: string): RepoInfo | RepoInfoFallback => {
  return projectShared[repoName] ?? {
    title: repoName.replace(/-/g, ' '),
    blogPost: null,
    imageUrl: PLACEHOLDER_IMAGE,
  };
};
