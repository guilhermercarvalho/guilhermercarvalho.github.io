import { ArrowUpRight, FileText } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { caseStudies, type CaseLang } from '../data/case-studies';
import { Reveal } from '../components/Reveal';

export function CaseStudies() {
  const { t, i18n } = useTranslation();
  const lang: CaseLang = i18n.resolvedLanguage?.startsWith('pt') ? 'pt-BR' : 'en';

  return (
    <section
      id="cases"
      className="py-20 border-t border-neutral-200/50 dark:border-neutral-700/50 bg-white/65 dark:bg-neutral-900/65"
    >
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-neutral-900 dark:text-white">
          {t('cases.title')}
        </h2>
        <p className="mt-3 text-center text-neutral-600 dark:text-neutral-400">
          {t('cases.subtitle')}
        </p>

        <div className="mt-12 space-y-4">
          {caseStudies.map((study, index) => (
            <Reveal key={study.id} delay={index * 70}>
              <article
                id={`case-${study.id}`}
                className="rounded-3xl border border-neutral-200/70 dark:border-neutral-700/70 bg-neutral-50 dark:bg-neutral-950 overflow-hidden"
              >
                <details className="group">
                  <summary className="cursor-pointer list-none p-6 [&::-webkit-details-marker]:hidden">
                    <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
                      <span className="inline-flex items-center gap-2 font-medium uppercase tracking-wide text-blue-600 dark:text-blue-400">
                        <FileText size={15} />
                        {study.tag[lang]}
                      </span>
                      <span className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 group-hover:underline">
                        {t('cases.open')}
                        <ArrowUpRight size={14} />
                      </span>
                    </div>

                    <h3 className="mt-4 text-xl font-semibold text-neutral-900 dark:text-white">
                      {study.title[lang]}
                    </h3>
                    <p className="mt-2 text-neutral-600 dark:text-neutral-400">
                      {study.summary[lang]}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {study.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full bg-white dark:bg-neutral-900 border border-neutral-200/70 dark:border-neutral-700/70 text-neutral-600 dark:text-neutral-300 px-3 py-1 text-xs font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {study.privateNote && (
                      <p className="mt-3 text-xs text-neutral-500 dark:text-neutral-400">
                        {study.privateNote[lang]}
                      </p>
                    )}
                  </summary>

                  <div className="border-t border-neutral-200/70 dark:border-neutral-700/70 px-6 pb-6 pt-5 grid gap-6 md:grid-cols-2">
                    <div>
                      <h4 className="text-sm font-semibold uppercase tracking-wide text-neutral-900 dark:text-white">
                        {t('cases.context')}
                      </h4>
                      <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
                        {study.context[lang]}
                      </p>

                      <h4 className="mt-5 text-sm font-semibold uppercase tracking-wide text-neutral-900 dark:text-white">
                        {t('cases.constraints')}
                      </h4>
                      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-neutral-600 dark:text-neutral-400">
                        {study.constraints[lang].map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold uppercase tracking-wide text-neutral-900 dark:text-white">
                        {t('cases.decisions')}
                      </h4>
                      <div className="mt-3 space-y-4">
                        {study.decisions.map((decision) => (
                          <div key={decision.title[lang]}>
                            <h5 className="text-sm font-semibold text-neutral-900 dark:text-white">
                              {decision.title[lang]}
                            </h5>
                            <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                              {decision.detail[lang]}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold uppercase tracking-wide text-neutral-900 dark:text-white">
                        {t('cases.results')}
                      </h4>
                      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-neutral-600 dark:text-neutral-400">
                        {study.results[lang].map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold uppercase tracking-wide text-neutral-900 dark:text-white">
                        {t('cases.limits')}
                      </h4>
                      <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
                        {study.limits[lang]}
                      </p>

                      <h4 className="mt-5 text-sm font-semibold uppercase tracking-wide text-neutral-900 dark:text-white">
                        {t('cases.reflection')}
                      </h4>
                      <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
                        {study.reflection[lang]}
                      </p>

                      {study.links && study.links.length > 0 && (
                        <div className="mt-5 flex flex-wrap gap-4">
                          {study.links.map((link) => (
                            <a
                              key={link.href}
                              href={link.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline"
                            >
                              {link.label[lang]}
                              <ArrowUpRight size={14} />
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </details>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
