import {
  Activity,
  Code2,
  Container,
  Database,
  LayoutDashboard,
  Server,
  Sparkles,
  TestTube2,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Reveal } from '../components/Reveal';
import { toolbox, type ToolboxGroup, type ToolboxLang } from '../data/toolbox';

const ICONS: Record<ToolboxGroup['icon'], LucideIcon> = {
  code: Code2,
  server: Server,
  layout: LayoutDashboard,
  database: Database,
  test: TestTube2,
  container: Container,
  activity: Activity,
  wrench: Wrench,
  sparkles: Sparkles,
};

export function Toolbox() {
  const { t, i18n } = useTranslation();
  const lang: ToolboxLang = i18n.resolvedLanguage?.startsWith('pt') ? 'pt-BR' : 'en';

  return (
    <section
      id="stack"
      className="py-20 border-t border-neutral-200/50 dark:border-neutral-700/50 bg-neutral-50/65 dark:bg-neutral-950/65"
    >
      <div className="max-w-6xl mx-auto px-4">
        <Reveal className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-neutral-900 dark:text-white">
            {t('toolbox.title')}
          </h2>
          <p className="mt-3 text-neutral-600 dark:text-neutral-400">
            {t('toolbox.subtitle')}
          </p>
          <p className="mt-2 text-xs text-neutral-500 dark:text-neutral-500">
            {t('toolbox.method')}
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {toolbox.map((group, index) => {
            const Icon = ICONS[group.icon];

            return (
              <Reveal key={group.id} delay={index * 60} className="h-full">
                <article className="flex h-full flex-col rounded-3xl border border-neutral-200/60 dark:border-neutral-700/60 bg-white/85 dark:bg-neutral-900/85 p-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <h3 className="text-base font-semibold text-neutral-900 dark:text-white">
                      {group.title[lang]}
                    </h3>
                  </div>

                  <p className="mt-3 text-sm text-neutral-600 dark:text-neutral-400">
                    {group.description[lang]}
                  </p>

                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full bg-neutral-100 dark:bg-neutral-800 px-2.5 py-1 text-xs font-medium text-neutral-700 dark:text-neutral-300"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
