import { useEffect, useState } from 'react';
import { ArrowUpRight, GitMerge, Star } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { fetchContributions, type Contribution } from '../data/contributions';
import { Reveal } from '../components/Reveal';

export function Contributions() {
  const { t, i18n } = useTranslation();
  const [items, setItems] = useState<Contribution[]>([]);

  useEffect(() => {
    let cancelled = false;
    fetchContributions().then((data) => {
      if (!cancelled) setItems(data);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (items.length === 0) return null;

  const dateFormat = new Intl.DateTimeFormat(i18n.language.startsWith('pt') ? 'pt-BR' : 'en', {
    month: 'short',
    year: 'numeric',
  });

  return (
    <section
      id="contributions"
      className="py-20 border-t border-neutral-200/50 dark:border-neutral-700/50 bg-neutral-50/65 dark:bg-neutral-950/65"
    >
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-neutral-900 dark:text-white">
          {t('contributions.title')}
        </h2>
        <p className="mt-3 text-center text-neutral-600 dark:text-neutral-400">
          {t('contributions.subtitle')}
        </p>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {items.map((item, index) => (
            <Reveal key={`${item.repo}#${item.number}`} delay={index * 70} className="h-full">
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col gap-3 rounded-2xl border border-neutral-200/70 dark:border-neutral-700/70 bg-neutral-50 dark:bg-neutral-950 p-5 hover:border-blue-500/60 dark:hover:border-blue-400/60 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
            >
              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="flex items-center gap-2 font-medium text-neutral-700 dark:text-neutral-200 truncate">
                  <GitMerge size={16} className="text-blue-600 dark:text-blue-400 shrink-0" />
                  {item.repo}
                </span>
                <span className="flex items-center gap-1 text-neutral-500 dark:text-neutral-400 shrink-0">
                  <Star size={14} />
                  {item.stars}
                </span>
              </div>

              <p className="font-semibold leading-snug text-neutral-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {item.title}
              </p>

              <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-neutral-500 dark:text-neutral-400">
                {item.language && <span>{item.language}</span>}
                <span className="text-emerald-700 dark:text-emerald-400">+{item.additions}</span>
                <span className="text-rose-700 dark:text-rose-400">−{item.deletions}</span>
                <span>{dateFormat.format(new Date(item.mergedAt))}</span>
                <span className="ml-auto inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                  {t('contributions.viewPr')}
                  <ArrowUpRight size={12} />
                </span>
              </div>
            </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
