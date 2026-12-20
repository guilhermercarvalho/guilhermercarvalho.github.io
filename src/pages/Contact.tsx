import { useTranslation } from 'react-i18next';
import cvVersion from '../data/cv-version.json';
import { ArrowUpRight, Download, Github, Linkedin, Mail, MapPin, MessageCircle } from 'lucide-react';
import { person } from '../data/person';
import { Reveal } from '../components/Reveal';

export function Contact() {
  const { t, i18n } = useTranslation();
  const whatsappHref = person.whatsapp
    ? `https://wa.me/${person.whatsapp}?text=${encodeURIComponent(t('contact.whatsappMessage'))}`
    : '';
  const cvHref = i18n.language.startsWith('pt')
    ? `/cv/?v=${cvVersion.version}`
    : `/cv/en.html?v=${cvVersion.version}`;

  return (
    <section id="contact" className="py-20 bg-neutral-50/65 dark:bg-neutral-950/65">
      <Reveal className="max-w-3xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-neutral-900 dark:text-white">
          {t('contact.title')}
        </h2>
        <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400">
          {t('contact.invite')}
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <a
            href={`mailto:${person.contact.email}`}
            className="group rounded-3xl border border-neutral-200/70 dark:border-neutral-700/70 bg-white dark:bg-neutral-900 p-6 text-left hover:border-blue-500/60 dark:hover:border-blue-400/60 hover:shadow-md transition-all"
          >
            <Mail size={22} className="text-blue-600 dark:text-blue-400" />
            <span className="mt-4 block text-sm text-neutral-500 dark:text-neutral-400">Email</span>
            <span className="mt-1 flex items-center justify-between gap-3 font-medium text-neutral-900 dark:text-white">
              {person.contact.email}
              <ArrowUpRight
                size={16}
                className="shrink-0 text-blue-600 dark:text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity"
              />
            </span>
          </a>

          {whatsappHref && (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-3xl border border-neutral-200/70 dark:border-neutral-700/70 bg-white dark:bg-neutral-900 p-6 text-left hover:border-blue-500/60 dark:hover:border-blue-400/60 hover:shadow-md transition-all"
            >
              <MessageCircle size={22} className="text-blue-600 dark:text-blue-400" />
              <span className="mt-4 block text-sm text-neutral-500 dark:text-neutral-400">WhatsApp</span>
              <span className="mt-1 flex items-center justify-between gap-3 font-medium text-neutral-900 dark:text-white">
                {t('contact.whatsappCta')}
                <ArrowUpRight
                  size={16}
                  className="shrink-0 text-blue-600 dark:text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity"
                />
              </span>
            </a>
          )}
        </div>

        <a
          href={cvHref}
          className="mt-4 flex items-center justify-between gap-4 rounded-3xl border border-neutral-200/70 dark:border-neutral-700/70 bg-white dark:bg-neutral-900 px-6 py-4 text-left hover:border-blue-500/60 dark:hover:border-blue-400/60 hover:shadow-md transition-all"
        >
          <span>
            <span className="block text-sm text-neutral-500 dark:text-neutral-400">CV</span>
            <span className="mt-1 block font-medium text-neutral-900 dark:text-white">
              {t('contact.cvCta')}
            </span>
          </span>
          <Download size={20} className="shrink-0 text-blue-600 dark:text-blue-400" />
        </a>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-neutral-600 dark:text-neutral-400">
          <a
            href={person.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            <Github size={16} />
            GitHub
          </a>
          <a
            href={person.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            <Linkedin size={16} />
            LinkedIn
          </a>
          <span className="inline-flex items-center gap-2">
            <MapPin size={16} />
            {person.location.city}, {person.location.state},{' '}
            {person.location.country[i18n.language as keyof typeof person.location.country]}
          </span>
        </div>
      </Reveal>
    </section>
  );
}
