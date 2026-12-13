import { useTranslation } from 'react-i18next';
import { person } from '../data/person';
import { openConsentSettings } from '../lib/consent';

export function Footer() {
  const { t } = useTranslation();

  const links = [
    { href: t('footer.privacyUrl'), label: t('footer.privacy') },
    { href: t('footer.cookiesUrl'), label: t('footer.cookies') },
    { href: t('footer.termsUrl'), label: t('footer.terms') },
  ];

  return (
    <footer className="py-6 bg-neutral-100/75 dark:bg-neutral-900/70 border-t border-neutral-200/50 dark:border-neutral-700/50">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-sm text-neutral-600 dark:text-neutral-400">
          &copy; {new Date().getFullYear()} {person.name}
        </p>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-neutral-600 dark:text-neutral-400 hover:text-neutral-800 dark:hover:text-neutral-200 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={openConsentSettings}
            className="text-neutral-600 dark:text-neutral-400 hover:text-neutral-800 dark:hover:text-neutral-200 transition-colors"
          >
            {t('footer.settings')}
          </button>
        </div>
      </div>
    </footer>
  );
}
