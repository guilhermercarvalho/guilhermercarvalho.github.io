export interface BlogPost {
  lang: 'pt' | 'en';
  title: string;
  summary: string;
  url: string;
  date: string;
}

interface BlogPostsPayload {
  generatedAt: string;
  count: number;
  items: BlogPost[];
}

const DATA_URL = `${import.meta.env.BASE_URL}api/posts.json`;

/**
 * Latest posts from the blog RSS feed, snapshotted at build time by
 * `scripts/generate-blog-posts.mjs` so the portfolio has no runtime
 * dependency on the blog.
 */
export const fetchBlogPosts = async (): Promise<BlogPost[]> => {
  try {
    const res = await fetch(DATA_URL, { cache: 'no-cache' });
    if (!res.ok) return [];

    const payload = (await res.json()) as BlogPostsPayload;
    return Array.isArray(payload.items) ? payload.items : [];
  } catch {
    return [];
  }
};
