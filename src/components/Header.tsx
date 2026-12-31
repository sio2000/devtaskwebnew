import { useState, useEffect, memo } from 'react';
import { Menu, X, Globe, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../hooks/useLanguage';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { isTranslated } from '../data/pages';
import { localPath, type Language } from '../utils/lang';
import logo from '../assets/logo.webp';
import Flag from './ui/Flag';

const Header = memo(() => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const { language, t } = useLanguage();
  const location = useLocation();
  // The same page in the other language, or its home page when that page exists only in Greek
  const path = location.pathname.replace(/\/+$/, '') || '/';
  const languageHref = (code: Language) => localPath(code, isTranslated(path) ? path : '/');
  const menuLabel = { el: ['Άνοιγμα μενού', 'Κλείσιμο μενού'], en: ['Open menu', 'Close menu'], fr: ['Ouvrir le menu', 'Fermer le menu'] }[language][isMenuOpen ? 1 : 0];

  const languages = [
    { code: 'el' as const, label: 'Ελληνικά' },
    { code: 'en' as const, label: 'English' },
    { code: 'fr' as const, label: 'Français' },
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (isLangMenuOpen && !target.closest('.language-dropdown')) setIsLangMenuOpen(false);
    };
    if (isLangMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isLangMenuOpen]);

  // Close the mobile menu on navigation
  useEffect(() => setIsMenuOpen(false), [location.pathname]);

  // Real links to real pages: crawlers follow them and every page is one click away
  const navItems = [
    { to: '/services', label: t.nav.services },
    { to: '/portfolio', label: t.nav.portfolio },
    { to: '/services/mobile-app-development', label: t.nav.mobileAppSamples },
    { to: '/about', label: t.nav.about },
    ...(language === 'el' ? [{ to: '/odigoi', label: t.nav.guides }] : []),
  ];
  const desktopLink = ({ isActive }: { isActive: boolean }) =>
    `link-underline px-3 py-2 text-sm font-medium transition-colors hover:text-paper ${isActive ? 'text-paper' : 'text-paper-dim'}`;
  const mobileLink = ({ isActive }: { isActive: boolean }) =>
    `block w-full rounded-xl px-4 py-3 text-left text-base font-medium transition-colors hover:bg-veil/5 hover:text-paper ${isActive ? 'bg-veil/5 text-paper' : 'text-paper-dim'}`;

  return (
    <motion.header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'border-b border-[var(--line)] bg-ink/[0.72] backdrop-blur-xl max-md:[.theme-light_&]:bg-ink/95'
          : 'border-b border-transparent bg-gradient-to-b from-ink/80 to-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-[4.5rem] items-center justify-between gap-3">
          {/* Logo */}
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex min-w-0 items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-iris rounded-xl"
          >
            <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-white p-1.5 shadow-sm sm:h-12 sm:w-12">
              <img src={logo} alt="DevTaskHub Logo" className="h-full w-full object-contain" />
            </span>
            <span className="flex min-w-0 flex-col items-start text-left leading-none">
              <span className="font-display whitespace-nowrap text-lg font-bold tracking-tight text-paper sm:text-xl">DevTaskHub</span>
              <span className="font-editorial mt-0.5 hidden truncate text-[13px] italic text-paper-dim sm:block lg:hidden xl:block">{t.nav.tagline}</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} end className={desktopLink}>
                {item.label}
              </NavLink>
            ))}
          </div>

          {/* Right cluster */}
          <div className="flex flex-shrink-0 items-center gap-2 sm:gap-3">
            {/* Language */}
            <div className="language-dropdown relative hidden lg:block">
              <motion.button
                onClick={() => setIsLangMenuOpen((v) => !v)}
                className="flex h-10 items-center gap-2 rounded-full border border-[var(--line)] bg-veil/[0.03] px-3 text-paper-dim transition-colors hover:border-[var(--line-strong)] hover:text-paper"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                aria-expanded={isLangMenuOpen}
                aria-label={`${language.toUpperCase()}: ${language === 'el' ? 'αλλαγή γλώσσας' : language === 'fr' ? 'changer de langue' : 'change language'}`}
              >
                <Flag code={language} className="h-3.5 w-[21px]" />
                <span className="text-sm font-semibold">{language.toUpperCase()}</span>
                <Globe className="hidden h-3.5 w-3.5 opacity-60 lg:block" />
              </motion.button>
              <AnimatePresence>
                {isLangMenuOpen && (
                  <motion.div
                    className="absolute right-0 mt-2 w-48 overflow-hidden rounded-2xl border border-[var(--line)] bg-ink-700 shadow-2xl"
                    initial={{ opacity: 0, y: -8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.96 }}
                    transition={{ duration: 0.2 }}
                  >
                    {languages.map((lang) => (
                      <a
                        key={lang.code}
                        href={languageHref(lang.code)}
                        hrefLang={lang.code}
                        lang={lang.code}
                        aria-current={language === lang.code ? 'true' : undefined}
                        className={`flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-veil/5 ${
                          language === lang.code ? 'border-l-2 border-iris text-paper' : 'text-paper-dim'
                        }`}
                      >
                        <Flag code={lang.code} className="h-4 w-6" />
                        <span className="flex-1 text-sm">{lang.label}</span>
                        {language === lang.code && <span className="h-1.5 w-1.5 rounded-full bg-iris" />}
                      </a>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Contact CTA */}
            <Link
              to="/contact"
              className="btn-accent group !hidden h-10 px-5 text-sm lg:!inline-flex"
            >
              <span>{t.nav.contact}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            {/* Mobile toggle */}
            <button
              onClick={() => setIsMenuOpen((v) => !v)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] text-paper lg:hidden"
              aria-label={menuLabel}
              aria-expanded={isMenuOpen}
            >
              <AnimatePresence mode="wait" initial={false}>
                {isMenuOpen ? (
                  <motion.span key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <X className="h-5 w-5" />
                  </motion.span>
                ) : (
                  <motion.span key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <Menu className="h-5 w-5" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              className="lg:hidden"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="mb-3 space-y-1 rounded-2xl border border-[var(--line)] bg-ink-800/95 p-3 backdrop-blur-xl">
                <NavLink to="/" end className={mobileLink}>
                  {t.nav.home}
                </NavLink>
                {navItems.map((item) => (
                  <NavLink key={item.to} to={item.to} end className={mobileLink}>
                    {item.label}
                  </NavLink>
                ))}

                <Link
                  to="/contact"
                  className="btn-accent mt-2 w-full justify-center px-5 py-3.5 text-base"
                >
                  {t.nav.contact}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>

                {/* Language row */}
                <div className="mt-2 flex items-center gap-2 border-t border-[var(--line)] pt-3">
                  {languages.map((lang) => (
                    <a
                      key={lang.code}
                      href={languageHref(lang.code)}
                      hrefLang={lang.code}
                      aria-current={language === lang.code ? 'true' : undefined}
                      className={`flex flex-1 items-center justify-center gap-2 rounded-xl border px-2 py-2.5 text-sm transition-colors ${
                        language === lang.code
                          ? 'border-iris/60 bg-iris/10 text-paper'
                          : 'border-[var(--line)] text-paper-dim'
                      }`}
                    >
                      <Flag code={lang.code} className="h-3.5 w-[21px]" />
                      {lang.code.toUpperCase()}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
});

Header.displayName = 'Header';

export default Header;
