import { memo } from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { Link } from 'react-router-dom';
import { FaInstagram, FaFacebook, FaTiktok, FaYoutube, FaLinkedin, FaGoogle } from 'react-icons/fa';
import logo from '../assets/logo.webp';
import Marquee from './ui/Marquee';

const Footer = memo(() => {
  const { language, t } = useLanguage();
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const servicesList = [
    { label: t.footer.services.webDevelopment, slug: 'web-development' },
    { label: t.footer.services.mobileAppDevelopment, slug: 'mobile-app-development' },
    { label: t.footer.services.ecommerceDevelopment, slug: 'ecommerce-development' },
    { label: t.footer.services.chatbotsAIAgents, slug: 'chatbots-ai-agents' },
    { label: t.footer.services.aiIntegrationApplications, slug: 'ai-integration-applications' },
    { label: t.footer.services.seoWebsiteOptimization, slug: 'seo-website-optimization' },
    { label: language === 'el' ? 'Ανάπτυξη SaaS' : 'SaaS development', slug: 'saas-development' },
  ];

  // Company pages: in Greek only for now, labels follow the visitor's language
  const companyLinks = [
    { to: '/about', label: t.nav.about },
    { to: '/portfolio', label: t.nav.portfolio },
    { to: '/odigoi', label: t.nav.guides },
    { to: '/kataskevi-istoselidon-thessaloniki', label: language === 'el' ? 'Ιστοσελίδες Θεσσαλονίκη' : language === 'fr' ? 'Sites web à Thessalonique' : 'Websites in Thessaloniki' },
    { to: '/terms', label: t.footer.terms },
  ];
  const companyTitle = language === 'el' ? 'Εταιρεία' : language === 'fr' ? 'Entreprise' : 'Company';
  const hours = language === 'el' ? 'Δευτέρα έως Κυριακή, 09:00 έως 21:00' : language === 'fr' ? 'Du lundi au dimanche, 9h à 21h' : 'Monday to Sunday, 09:00 to 21:00';

  const socials = [
    // brand tiles: same as the contact section
    { Icon: FaFacebook, label: t.footer.social.facebook, href: 'https://www.facebook.com/profile.php?id=61594834146080', tile: 'bg-[#1877F2] text-white' },
    { Icon: FaInstagram, label: t.footer.social.instagram, href: 'https://www.instagram.com/devtaskhub/', tile: 'bg-[linear-gradient(45deg,#F58529,#DD2A7B,#8134AF)] text-white' },
    { Icon: FaTiktok, label: t.footer.social.tiktok, href: 'https://www.tiktok.com/@devtaskhub', tile: 'bg-white text-black' },
    { Icon: FaYoutube, label: 'YouTube', href: 'https://www.youtube.com/@Devtaskhub', tile: 'bg-[#FF0000] text-white' },
    { Icon: FaLinkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/company/devtaskhub/', tile: 'bg-[#0A66C2] text-white' },
    { Icon: FaGoogle, label: 'Google', href: 'https://www.google.com/maps?cid=11768498020634389953', tile: 'bg-white text-[#4285F4]' },
  ];

  const ctaWord = language === 'el' ? 'ΕΧΕΙΣ ΙΔΕΑ; ΑΣ ΤΗΝ ΥΛΟΠΟΙΗΣΟΥΜΕ' : language === 'fr' ? 'UNE IDÉE ? CONSTRUISONS-LA' : "GOT AN IDEA? LET'S BUILD IT";

  return (
    <footer className="surface-ink relative overflow-hidden border-t border-[var(--line)]">
      {/* Big CTA marquee */}
      <Link to="/contact" className="group block w-full border-b border-[var(--line)] py-8">
        <span className="sr-only">{ctaWord}</span>
        <div aria-hidden="true">
        <Marquee duration={26} pauseOnHover={false}>
          {Array.from({ length: 4 }).map((_, i) => (
            <span key={i} className="flex items-center whitespace-nowrap">
              <span className="font-display px-8 text-4xl font-bold text-paper transition-colors group-hover:text-iris-bright sm:text-6xl">{ctaWord}</span>
              <ArrowUpRight className="h-8 w-8 text-iris-bright sm:h-12 sm:w-12" />
            </span>
          ))}
        </Marquee>
        </div>
      </Link>

      <div className="relative z-10 mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white p-1.5">
                <img src={logo} alt="DevTaskHub Logo" className="h-full w-full object-contain" loading="lazy" />
              </span>
              <span className="font-display text-2xl font-bold text-paper">DevTaskHub</span>
            </div>
            <p className="max-w-xs leading-relaxed text-paper-dim">{t.footer.description}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {socials.map(({ Icon, label, href, tile }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={`flex h-11 w-11 items-center justify-center rounded-xl shadow-[0_6px_18px_-8px_rgba(0,0,0,0.8)] transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-iris-bright ${tile}`}
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h2 className="mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-paper-muted">{t.nav.services}</h2>
            <ul className="space-y-3">
              {servicesList.map((service) => (
                <li key={service.slug}>
                  <Link to={`/services/${service.slug}`} className="link-underline text-paper-dim transition-colors hover:text-paper">
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h2 className="mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-paper-muted">{companyTitle}</h2>
            <ul className="space-y-3">
              {companyLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="link-underline text-paper-dim transition-colors hover:text-paper">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-paper-muted">{t.nav.contact}</h2>
            <div className="space-y-3 text-paper-dim">
              <p>{t.footer.location}</p>
              <a href="tel:+306971982563" className="link-underline block transition-colors hover:text-paper">{t.contact.info.phone}</a>
              <a href="mailto:info@devtaskhub.com" className="link-underline block transition-colors hover:text-paper">{t.contact.info.email}</a>
              <p className="text-sm text-paper-muted">{hours}</p>
              <Link to="/contact" className="link-underline block text-paper transition-colors hover:text-iris-bright">{t.nav.contact}</Link>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[var(--line)] pt-8 sm:flex-row">
          <p className="text-sm text-paper-muted">© {new Date().getFullYear()} DevTaskHub. {t.footer.rights}</p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 rounded-full border border-[var(--line)] px-4 py-2 text-sm text-paper-dim transition-colors hover:border-iris/40 hover:text-paper"
          >
            <ArrowUp className="h-4 w-4" /> Top
          </button>
        </div>
      </div>
    </footer>
  );
});

Footer.displayName = 'Footer';

export default Footer;
