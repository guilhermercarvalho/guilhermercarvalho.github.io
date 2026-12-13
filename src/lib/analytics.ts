import ReactGA from "react-ga4";

const MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID;

let enabled = false;

/**
 * Only called after the visitor accepts analytics cookies, so nothing is
 * loaded (and no cookie is written) before consent.
 */
export const initGA = () => {
  if (enabled || !MEASUREMENT_ID) return;

  ReactGA.initialize(MEASUREMENT_ID, {
    gtagOptions: { send_page_view: false },
  });
  enabled = true;
};

export const isAnalyticsEnabled = () => enabled;

export const trackPageView = (pagePath: string) => {
  if (enabled && MEASUREMENT_ID) {
    ReactGA.send({ hitType: "pageview", page: pagePath });
  }
};

export const trackEvent = (category: string, action: string, label?: string) => {
  if (enabled && MEASUREMENT_ID) {
    ReactGA.event({
      category,
      action,
      label,
    });
  }
};
