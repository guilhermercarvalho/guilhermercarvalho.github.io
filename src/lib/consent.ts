export type ConsentValue = 'granted' | 'denied';

const STORAGE_KEY = 'cookie-consent';

export const CONSENT_EVENT = 'cookie-consent-change';
export const OPEN_SETTINGS_EVENT = 'cookie-settings-open';

/** Current choice, or `null` while the visitor has not decided yet. */
export const getConsent = (): ConsentValue | null => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === 'granted' || stored === 'denied' ? stored : null;
  } catch {
    return null;
  }
};

export const setConsent = (value: ConsentValue) => {
  try {
    localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // Private mode or storage disabled: the choice still applies to this page view.
  }
  window.dispatchEvent(new CustomEvent<ConsentValue>(CONSENT_EVENT, { detail: value }));
};

/** Used by the footer link to reopen the banner. */
export const openConsentSettings = () => {
  window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT));
};

/** Removes the Google Analytics cookies when consent is withdrawn. */
export const clearAnalyticsCookies = () => {
  const host = window.location.hostname;
  const names = document.cookie
    .split(';')
    .map((cookie) => cookie.split('=')[0].trim())
    .filter((name) => name.startsWith('_ga') || name === '_gid' || name === '_gat');

  for (const name of names) {
    document.cookie = `${name}=; Max-Age=0; path=/`;
    document.cookie = `${name}=; Max-Age=0; path=/; domain=${host}`;
    document.cookie = `${name}=; Max-Age=0; path=/; domain=.${host}`;
  }
};
