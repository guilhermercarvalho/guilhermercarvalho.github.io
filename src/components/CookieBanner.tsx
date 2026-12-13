import { useEffect, useState } from 'react';
import { Cookie } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import {
  clearAnalyticsCookies,
  getConsent,
  OPEN_SETTINGS_EVENT,
  setConsent,
  type ConsentValue,
} from '../lib/consent';

export function CookieBanner() {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(() => getConsent() === null);

  useEffect(() => {
    const open = () => setVisible(true);
    window.addEventListener(OPEN_SETTINGS_EVENT, open);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, open);
  }, []);

  if (!visible) return null;

  const decide = (value: ConsentValue) => {
    const previous = getConsent();
    setConsent(value);
    setVisible(false);

    // Withdrawing consent must stop analytics already loaded on this page.
    if (value === 'denied' && previous === 'granted') {
      clearAnalyticsCookies();
      window.location.reload();
    }
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-[60] p-4">
      <div
        role="dialog"
        aria-modal="false"
        aria-label={t('cookies.bannerLabel')}
        className="mx-auto max-w-3xl rounded-2xl border border-neutral-200/80 dark:border-neutral-700/80 bg-white/95 dark:bg-neutral-900/95 backdrop-blur-md p-5 shadow-xl"
      >
        <div className="flex items-start gap-3">
          <Cookie size={20} className="mt-0.5 shrink-0 text-blue-600 dark:text-blue-400" aria-hidden="true" />
          <div>
            <p className="text-sm text-neutral-700 dark:text-neutral-300">
              {t('cookies.message')}{' '}
              <a
                href={t('cookies.policyUrl')}
                className="font-medium text-blue-600 dark:text-blue-400 underline underline-offset-2"
              >
                {t('cookies.policy')}
              </a>
            </p>

            <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => decide('denied')}
                className="rounded-full border border-neutral-300 dark:border-neutral-600 px-5 py-2 text-sm font-medium text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
              >
                {t('cookies.reject')}
              </button>
              <button
                type="button"
                onClick={() => decide('granted')}
                className="rounded-full bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
              >
                {t('cookies.accept')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
