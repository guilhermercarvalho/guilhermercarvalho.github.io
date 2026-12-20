import { useTranslation } from 'react-i18next';
import { ArrowUpRight, Briefcase, Download, GraduationCap, Languages } from 'lucide-react';
import cv from '../data/cv.json';
import cvVersion from '../data/cv-version.json';
import { person } from '../data/person';
import { Reveal } from '../components/Reveal';

type CvLang = 'pt-BR' | 'en';

export function About() {
  const { t, i18n } = useTranslation();
  const lang: CvLang = i18n.resolvedLanguage?.startsWith('pt') ? 'pt-BR' : 'en';
  const cvHref = lang === 'pt-BR' ? `/cv/?v=${cvVersion.version}` : `/cv/en.html?v=${cvVersion.version}`;
  const education = cv.education[lang];
  const languages = cv.languages[lang];

  return (
    <section
      id="about"
      className="py-20 border-t border-neutral-200/50 dark:border-neutral-700/50 bg-white/65 dark:bg-neutral-900/65"
    >
      <div className="max-w-5xl mx-auto px-4">
        <Reveal className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-neutral-900 dark:text-white">
            {t('about.title')}
          </h2>
          <p className="mt-6 text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
            {t('about.text')}
          </p>
          <a
            href={person.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline"
          >
            {t('about.recommendations')}
            <ArrowUpRight size={14} />
          </a>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <Reveal>
            <h3 className="flex items-center gap-2 text-xl font-bold text-neutral-900 dark:text-white">
              <Briefcase size={20} className="text-blue-600 dark:text-blue-400" />
              {t('about.experienceTitle')}
            </h3>

            <ol className="mt-6 space-y-6 border-l border-neutral-200 dark:border-neutral-700 pl-5">
              {cv.experience.map((job) => (
                <li key={`${job.company}-${job.date[lang]}`} className="relative">
                  <span
                    className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full border-2 border-white dark:border-neutral-900 bg-blue-600 dark:bg-blue-400"
                    aria-hidden="true"
                  />
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <h4 className="font-semibold text-neutral-900 dark:text-white">
                      {job.title[lang]}{' '}
                      <span className="font-normal text-neutral-600 dark:text-neutral-400">
                        · {job.company}
                      </span>
                    </h4>
                    <span className="text-xs text-neutral-500 dark:text-neutral-400">
                      {job.date[lang]}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">
                    {job.location[lang]}
                  </p>
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-neutral-600 dark:text-neutral-400">
                    {job.bullets[lang].slice(0, 2).map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>

            <a
              href={cvHref}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-neutral-300 dark:border-neutral-600 px-5 py-2 text-sm font-medium text-neutral-800 dark:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
            >
              <Download size={15} />
              {t('about.cvCta')}
            </a>
          </Reveal>

          <div className="space-y-4">
            <Reveal delay={70}>
              <div className="rounded-3xl border border-neutral-200/70 dark:border-neutral-700/70 bg-neutral-50 dark:bg-neutral-950 p-6">
                <h3 className="text-base font-semibold text-neutral-900 dark:text-white">
                  {t('now.title')}
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-neutral-600 dark:text-neutral-400">
                  <li>
                    <strong className="text-neutral-800 dark:text-neutral-200">
                      {t('now.focusLabel')}:
                    </strong>{' '}
                    {t('now.focus')}
                  </li>
                  <li>
                    <strong className="text-neutral-800 dark:text-neutral-200">
                      {t('now.buildingLabel')}:
                    </strong>{' '}
                    {t('now.building')}
                  </li>
                  <li>
                    <strong className="text-neutral-800 dark:text-neutral-200">
                      {t('now.writingLabel')}:
                    </strong>{' '}
                    {t('now.writing')}
                  </li>
                </ul>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div className="rounded-3xl border border-neutral-200/70 dark:border-neutral-700/70 bg-neutral-50 dark:bg-neutral-950 p-6 space-y-4 text-sm text-neutral-600 dark:text-neutral-400">
                <div>
                  <h3 className="flex items-center gap-2 text-base font-semibold text-neutral-900 dark:text-white">
                    <GraduationCap size={18} className="text-blue-600 dark:text-blue-400" />
                    {t('about.educationLabel')}
                  </h3>
                  {education.map((item) => (
                    <div key={item.degree} className="mt-2">
                      <p className="font-medium text-neutral-800 dark:text-neutral-200">
                        {item.degree}
                      </p>
                      <p>{item.school}</p>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400">{item.meta}</p>
                    </div>
                  ))}
                </div>

                <div>
                  <h3 className="flex items-center gap-2 text-base font-semibold text-neutral-900 dark:text-white">
                    <Languages size={18} className="text-blue-600 dark:text-blue-400" />
                    {t('about.languagesLabel')}
                  </h3>
                  <p className="mt-2">{languages}</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
