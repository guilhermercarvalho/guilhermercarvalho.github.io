import { useEffect, useState } from 'react';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { fetchBlogPosts, type BlogPost } from '../data/blog-posts';
import { person } from '../data/person';
import { Reveal } from '../components/Reveal';

export function BlogPosts() {
  const { t, i18n } = useTranslation();
  const [items, setItems] = useState<BlogPost[]>([]);

  useEffect(() => {
    let cancelled = false;
    fetchBlogPosts().then((posts) => {
      if (!cancelled) setItems(posts);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const isPt = i18n.resolvedLanguage?.startsWith('pt') ?? false;
  const posts = items.filter((post) => post.lang === (isPt ? 'pt' : 'en')).slice(0, 4);

  if (posts.length === 0) return null;

  const dateFormat = new Intl.DateTimeFormat(isPt ? 'pt-BR' : 'en', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
  const formatDate = (value: string) => {
    const [year, month, day] = value.split('-').map(Number);
    if (!year || !month || !day) return value;
    return dateFormat.format(new Date(year, month - 1, day));
  };
  const blogUrl = `${person.sites.blog}${isPt ? '/' : '/en/'}`;

  return (
    <section
      id="posts"
      className="py-20 border-t border-neutral-200/50 dark:border-neutral-700/50 bg-neutral-50/65 dark:bg-neutral-950/65"
    >
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-neutral-900 dark:text-white">
          {t('posts.title')}
        </h2>
        <p className="mt-3 text-center text-neutral-600 dark:text-neutral-400">
          {t('posts.subtitle')}
        </p>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {posts.map((post, index) => (
            <Reveal key={post.url} delay={index * 70} className="h-full">
              <a
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col gap-3 rounded-2xl border border-neutral-200/70 dark:border-neutral-700/70 bg-white dark:bg-neutral-900 p-5 hover:border-blue-500/60 dark:hover:border-blue-400/60 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
              >
                <div className="flex items-center justify-between gap-3 text-xs text-neutral-500 dark:text-neutral-400">
                  <span className="inline-flex items-center gap-2">
                    <BookOpen size={15} className="text-blue-600 dark:text-blue-400" />
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                  </span>
                  <span className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                    {t('posts.read')}
                    <ArrowUpRight size={12} />
                  </span>
                </div>

                <h3 className="font-semibold leading-snug text-neutral-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {post.title}
                </h3>

                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  {post.summary}
                </p>
              </a>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href={blogUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-neutral-300 dark:border-neutral-600 px-6 py-2.5 text-sm font-medium text-neutral-800 dark:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
          >
            {t('posts.viewAll')}
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
