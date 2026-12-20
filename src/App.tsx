import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Header } from './pages/Header';
import { Hero } from './pages/Hero';
import { About } from './pages/About';
import { Projects } from './pages/Projects';
import { CaseStudies } from './pages/CaseStudies';
import { Contributions } from './pages/Contributions';
import { BlogPosts } from './pages/BlogPosts';
import { Toolbox } from './pages/Toolbox';
import { Contact } from './pages/Contact';
import { Footer } from './pages/Footer';
import { initGA, trackPageView } from './lib/analytics';
import { CONSENT_EVENT, getConsent, type ConsentValue } from './lib/consent';
import { CookieBanner } from './components/CookieBanner';
import { NetworkBackground } from './components/NetworkBackground';

function App() {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.documentElement.lang = i18n.language;
    document.title = t('site.title');
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', t('site.description'));
  }, [i18n.language, t]);

  useEffect(() => {
    const handleRoute = () => {
      const page = window.location.pathname + window.location.hash;
      trackPageView(page);
    };

    const startAnalytics = () => {
      initGA();
      handleRoute();
    };

    // Nothing is loaded before the visitor accepts analytics cookies.
    if (getConsent() === 'granted') startAnalytics();

    const onConsentChange = (event: Event) => {
      const value = (event as CustomEvent<ConsentValue>).detail;
      if (value === 'granted') startAnalytics();
    };

    window.addEventListener(CONSENT_EVENT, onConsentChange);
    window.addEventListener('hashchange', handleRoute);
    return () => {
      window.removeEventListener(CONSENT_EVENT, onConsentChange);
      window.removeEventListener('hashchange', handleRoute);
    };
  }, []);

  return (
    <div className="relative">
      <NetworkBackground />
      <div className="relative z-10">
        <Header />
        <main>
          <Hero />
          <Projects />
          <CaseStudies />
          <Contributions />
          <BlogPosts />
          <Toolbox />
          <About />
          <Contact />
        </main>
        <Footer />
        <CookieBanner />
      </div>
    </div>
  );
}

export default App;
