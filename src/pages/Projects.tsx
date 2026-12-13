import { useEffect, useState } from 'react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { fetchProjects, type ProjectSummary } from '../data/github-api';
import { getFeaturedInfo } from '../data/projects-shared';
import { Reveal } from '../components/Reveal';

const CARD_KEYS: Record<string, string> = {
  'technical-test_track-land': 'trackland',
  'producer-consumer-hid': 'simulator',
};

export function Projects() {
  const { t } = useTranslation();
  const [projects, setProjects] = useState<ProjectSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const repos = await fetchProjects();
        if (!cancelled) {
          setProjects(repos);
          setError(null);
        }
      } catch (err) {
        console.error('Failed to load projects:', err);
        if (!cancelled) {
          setError(t('work.loadError'));
          setProjects([]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [t]);

  if (loading) {
    return (
      <div className="py-20 text-center">
        <div className="animate-spin inline-block w-12 h-12 border-4 border-blue-500 rounded-full border-t-transparent"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-20 text-center text-red-600 dark:text-red-400">
        {error}
      </div>
    );
  }

  return (
    <section id="work" className="py-20 bg-neutral-50/65 dark:bg-neutral-950/65">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12 text-neutral-900 dark:text-white">
          {t('work.title')}
        </h2>
        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project, index) => {
            const key = CARD_KEYS[project.name];
            const info = getFeaturedInfo(project.name);
            const title = key
              ? t(`work.cards.${key}.title`)
              : project.name.replace(/-/g, ' ');
            const description = key
              ? t(`work.cards.${key}.description`)
              : (project.description ?? '');

            return (
              <Reveal key={project.name} delay={index * 90} className="h-full">
                <article className="flex h-full flex-col rounded-3xl bg-white dark:bg-neutral-900 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden border border-neutral-200/50 dark:border-neutral-700/50">
                {info.imageUrl && (
                  <img
                    src={info.imageUrl}
                    alt={`${title} — ${description}`}
                    width={1200}
                    height={800}
                    loading="lazy"
                    className="w-full aspect-[3/2] object-cover"
                  />
                )}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-semibold text-neutral-900 dark:text-white">
                    {title}
                  </h3>
                  <p className="mt-2 text-neutral-600 dark:text-neutral-400">
                    {description}
                  </p>

                  {info.stack.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-4">
                      {info.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 px-3 py-1 text-xs font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
                    <a
                      href={project.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline font-medium"
                    >
                      <ExternalLink size={16} />
                      {t('work.viewCode')}
                    </a>
                    {info.demo && (
                      <a
                        href={info.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline font-medium"
                      >
                        <ArrowUpRight size={16} />
                        {t('work.viewDemo')}
                      </a>
                    )}
                  </div>
                </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
