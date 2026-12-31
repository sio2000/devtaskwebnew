import React, { useState } from 'react';
import { ChevronDown, CheckCircle, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';
import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt, FaInstagram, FaFacebook, FaTiktok, FaYoutube, FaPaperPlane, FaGoogle, FaLinkedin } from 'react-icons/fa';
import SectionHeading from './ui/SectionHeading';
import SectionDecor from './ui/SectionDecor';
import Reveal from './ui/Reveal';
import Frame from './ui/Frame';
import { getAttribution, trackAction } from '../utils/analytics';

// Optional field: empty is fine, otherwise 7 to 15 digits with the usual separators (same rule as send-contact.ts)
const isValidPhone = (value: string) => {
  const v = value.trim();
  if (!v) return true;
  const digits = v.replace(/\D/g, '').length;
  return /^\+?[\d\s().-]+$/.test(v) && digits >= 7 && digits <= 15;
};

type ContactProps = {
  /** /contact page: heading rendered as h1 */
  standalone?: boolean;
};

const Contact: React.FC<ContactProps> = ({ standalone = false }) => {
  const { language, t } = useLanguage();
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', service: '', subject: '', message: '' });
  const [errors, setErrors] = useState({ name: false, email: false, phone: false, message: false });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [failed, setFailed] = useState(false);
  const [botField, setBotField] = useState('');

  const validate = () => {
    const newErrors = {
      name: !formData.name.trim(),
      email: !formData.email.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(formData.email),
      phone: !isValidPhone(formData.phone),
      message: !formData.message.trim(),
    };
    setErrors(newErrors);
    return !Object.values(newErrors).some(Boolean);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: false });
  };

  const openMailtoFallback = () => {
    const subject = encodeURIComponent(formData.subject || t.contact.mailtoSubject);
    const phoneText = formData.phone.trim() ? `${t.contact.form.phone}: ${formData.phone.trim()}\n` : '';
    const serviceText = formData.service ? `${t.contact.form.service}: ${formData.service}\n` : '';
    const body = encodeURIComponent(`${t.contact.form.name}: ${formData.name}\n${t.contact.form.email}: ${formData.email}\n${phoneText}${serviceText}\n${formData.message}`);
    window.location.href = `mailto:info@devtaskhub.com?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (botField) return; // honeypot tripped — silently drop
    if (!validate()) return;
    setLoading(true);
    setSuccess(false);
    setFailed(false);
    try {
      const response = await fetch('/.netlify/functions/send-contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          'bot-field': botField,
          name: formData.name,
          email: formData.email,
          phone: formData.phone.trim(),
          service: formData.service,
          subject: formData.subject,
          message: formData.message,
          ...getAttribution(),
        }),
      });
      if (!response.ok) throw new Error('Submission failed');
      trackAction('contact_submit');
      setSuccess(true);
      setFormData({ name: '', email: '', phone: '', service: '', subject: '', message: '' });
    } catch {
      // the visitor may have no mail app, so say it as well
      setFailed(true);
      openMailtoFallback();
    } finally {
      setLoading(false);
    }
  };

  const basicTile = 'bg-gradient-to-br from-iris-bright to-iris-deep text-white';
  const contactLinks = [
    { icon: FaEnvelope, value: 'info@devtaskhub.com', href: 'mailto:info@devtaskhub.com', tile: basicTile },
    { icon: FaPhoneAlt, value: '+30 697 198 2563', href: 'tel:+306971982563', tile: basicTile },
    { icon: FaInstagram, value: 'Instagram', href: 'https://www.instagram.com/devtaskhub/', tile: 'bg-[linear-gradient(45deg,#F58529,#DD2A7B,#8134AF)] text-white' },
    { icon: FaFacebook, value: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61594834146080', tile: 'bg-[#1877F2] text-white' },
    { icon: FaTiktok, value: 'TikTok', href: 'https://www.tiktok.com/@devtaskhub', tile: 'bg-white text-black' },
    { icon: FaYoutube, value: 'YouTube', href: 'https://www.youtube.com/@Devtaskhub', tile: 'bg-[#FF0000] text-white' },
    { icon: FaLinkedin, value: 'LinkedIn', href: 'https://www.linkedin.com/company/devtaskhub/', tile: 'bg-[#0A66C2] text-white' },
    { icon: FaGoogle, value: language === 'el' ? 'Google: κριτικές' : language === 'fr' ? 'Google : avis' : 'Google reviews', href: 'https://www.google.com/maps?cid=11768498020634389953', tile: 'bg-white text-[#4285F4]' },
    { icon: FaMapMarkerAlt, value: t.footer.location, href: null, tile: basicTile },
  ];

  const field = 'w-full rounded-xl border bg-veil/[0.03] px-4 py-3 text-paper placeholder:text-paper-muted transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-iris/60';
  const fieldOk = 'border-[var(--field)] focus:border-iris/60';
  const fieldErr = 'border-red-400/70 focus:ring-red-400/60';

  return (
    <section id="contact" className="surface-ink tint-aqua relative overflow-hidden py-24 md:py-32">
      <SectionDecor name="contact" edge={standalone ? undefined : 2} />
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          as={standalone ? 'h1' : 'h2'}
          index="07"
          label={language === 'el' ? 'Ας μιλήσουμε' : language === 'fr' ? 'Parlons-en' : "Let's talk"}
          title={t.contact.title}
          kicker={language === 'el' ? 'και δωρεάν προσφορά' : language === 'fr' ? 'et devis gratuit' : 'and a free quote'}
          align="center"
          className="mb-6"
        />
        <Reveal className="mb-14 text-center">
          <p className="mx-auto max-w-2xl whitespace-pre-line text-lg text-paper-dim">{t.contact.description}</p>
        </Reveal>

        {standalone && (
          <Reveal className="frame mx-auto mb-14 max-w-3xl rounded-2xl border border-[var(--line)] bg-ink-800 p-6 sm:p-8">
            <h2 className="font-display text-xl font-semibold text-paper">{t.contact.next.title}</h2>
            <ol className="mt-4 space-y-3">
              {t.contact.next.items.map((item, i) => (
                <li key={i} className="flex gap-3 leading-relaxed text-paper-dim">
                  <span aria-hidden="true" className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-veil/[0.06] font-mono text-xs text-iris-bright">{i + 1}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
            <p className="mt-5 text-sm text-paper-muted">{t.contact.next.hours}</p>
          </Reveal>
        )}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]">
          {/* Form */}
          <Reveal className="card-ink p-5 sm:p-7 md:p-9">
            <form
              name="contact"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
              className="flex flex-col gap-5"
              autoComplete="off"
            >
              <input type="hidden" name="form-name" value="contact" />
              <p className="hidden" aria-hidden="true">
                <label>
                  Don't fill this out if you're human:
                  <input name="bot-field" tabIndex={-1} autoComplete="off" value={botField} onChange={(e) => setBotField(e.target.value)} />
                </label>
              </p>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-paper-dim">
                    {t.contact.form.nameLabel} <span className="text-iris-bright">{t.contact.form.required}</span>
                  </label>
                  <input
                    type="text" id="name" name="name" value={formData.name} onChange={handleChange} required
                    aria-invalid={errors.name} aria-describedby={errors.name ? 'name-error' : undefined}
                    className={`${field} ${errors.name ? fieldErr : fieldOk}`} placeholder={t.contact.form.namePlaceholder} autoComplete="name"
                  />
                  {errors.name && <span id="name-error" role="alert" className="mt-1 block text-xs text-red-400">{t.contact.form.nameRequired}</span>}
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-paper-dim">
                    {t.contact.form.emailLabel} <span className="text-iris-bright">{t.contact.form.required}</span>
                  </label>
                  <input
                    type="email" id="email" name="email" value={formData.email} onChange={handleChange} required
                    aria-invalid={errors.email} aria-describedby={errors.email ? 'email-error' : undefined}
                    className={`${field} ${errors.email ? fieldErr : fieldOk}`} placeholder={t.contact.form.emailPlaceholder} autoComplete="email"
                  />
                  {errors.email && <span id="email-error" role="alert" className="mt-1 block text-xs text-red-400">{t.contact.form.emailRequired}</span>}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="phone" className="mb-2 block text-sm font-medium text-paper-dim">{t.contact.form.phoneLabel}</label>
                <input
                  type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} inputMode="tel"
                  aria-invalid={errors.phone} aria-describedby={errors.phone ? 'phone-error' : undefined}
                  className={`${field} ${errors.phone ? fieldErr : fieldOk}`} placeholder={t.contact.form.phonePlaceholder} autoComplete="tel"
                />
                {errors.phone && <span id="phone-error" role="alert" className="mt-1 block text-xs text-red-400">{t.contact.form.phoneInvalid}</span>}
              </div>
              <div>
                <label htmlFor="service" className="mb-2 block text-sm font-medium text-paper-dim">{t.contact.form.serviceLabel}</label>
                <div className="relative">
                  <select
                    id="service" name="service" value={formData.service} onChange={handleChange}
                    className={`${field} ${fieldOk} cursor-pointer appearance-none pr-10 [&>option]:bg-ink-700 [&>option]:text-paper`}
                  >
                    <option value="">{t.contact.form.servicePlaceholder}</option>
                    <option value={t.contact.services.web}>{t.contact.services.web}</option>
                    <option value={t.contact.services.mobile}>{t.contact.services.mobile}</option>
                    <option value={t.contact.services.eshop}>{t.contact.services.eshop}</option>
                    <option value={t.contact.services.booking}>{t.contact.services.booking}</option>
                    <option value={t.contact.services.saas}>{t.contact.services.saas}</option>
                    <option value={t.contact.services.ai}>{t.contact.services.ai}</option>
                    <option value={t.contact.services.seo}>{t.contact.services.seo}</option>
                    <option value={t.contact.services.social}>{t.contact.services.social}</option>
                    <option value={t.contact.services.other}>{t.contact.services.other}</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-paper-muted" />
                </div>
              </div>
              </div>

              <div>
                <label htmlFor="subject" className="mb-2 block text-sm font-medium text-paper-dim">{t.contact.form.subjectLabel}</label>
                <input
                  type="text" id="subject" name="subject" value={formData.subject} onChange={handleChange}
                  className={`${field} ${fieldOk}`} placeholder={t.contact.form.subjectPlaceholder} autoComplete="off"
                />
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-paper-dim">
                  {t.contact.form.messageLabel} <span className="text-iris-bright">{t.contact.form.required}</span>
                </label>
                <textarea
                  id="message" name="message" value={formData.message} onChange={handleChange} required rows={5}
                  aria-invalid={errors.message} aria-describedby={errors.message ? 'message-error' : undefined}
                  className={`${field} resize-none ${errors.message ? fieldErr : fieldOk}`} placeholder={t.contact.form.messagePlaceholder}
                />
                {errors.message && <span id="message-error" role="alert" className="mt-1 block text-xs text-red-400">{t.contact.form.messageRequired}</span>}
              </div>

              <motion.button
                type="submit"
                className="btn-accent group mt-1 w-full justify-center px-6 py-4 text-base disabled:cursor-not-allowed disabled:opacity-60"
                whileHover={{ scale: loading ? 1 : 1.01 }}
                whileTap={{ scale: 0.99 }}
                disabled={loading}
              >
                {loading ? (
                  <svg className="h-5 w-5 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                  </svg>
                ) : (
                  <FaPaperPlane className="h-4 w-4" />
                )}
                <span>{loading ? t.contact.form.sending : t.contact.form.send}</span>
              </motion.button>
              <p className="text-center text-xs leading-relaxed text-paper-muted">
                {language === 'el'
                  ? 'Χρησιμοποιούμε τα στοιχεία σας μόνο για να σας απαντήσουμε. '
                  : language === 'fr'
                    ? 'Nous utilisons vos informations uniquement pour vous répondre. '
                    : 'We use your details only to reply to you. '}
                <Link to="/terms" className="underline underline-offset-2 transition-colors hover:text-paper">
                  {language === 'el' ? 'Πολιτική Απορρήτου' : language === 'fr' ? 'Politique de confidentialité' : 'Privacy Policy'}
                </Link>
              </p>
              {success && (
                <motion.div role="status" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-1 flex items-center justify-center gap-2 text-signal">
                  <CheckCircle className="h-5 w-5" />
                  {t.contact.success}
                </motion.div>
              )}
              {failed && (
                <p role="alert" className="mt-1 text-center text-sm text-red-300">
                  {language === 'el'
                    ? 'Το μήνυμα δεν στάλθηκε. Στείλτε το από το email σας ή καλέστε μας:'
                    : language === 'fr'
                      ? "Le message n'a pas été envoyé. Envoyez-le par e-mail ou appelez-nous :"
                      : 'The message was not sent. Send it from your email or call us:'}{' '}
                  <a href="tel:+306971982563" className="whitespace-nowrap underline underline-offset-4">+30 697 198 2563</a>
                </p>
              )}
            </form>
          </Reveal>

          {/* Contact links */}
          <div className="flex flex-col gap-3">
            {contactLinks.map((link, index) => {
              const Icon = link.icon;
              const cls = 'group flex items-center gap-4 rounded-2xl p-4';
              const inner = (
                <>
                  <span className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl shadow-[0_6px_18px_-8px_var(--shadow-deep)] ${link.tile}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="break-words text-base font-medium text-paper">{link.value}</span>
                  {link.href && <ArrowUpRight className="ml-auto h-4 w-4 text-paper-muted opacity-0 transition-opacity group-hover:opacity-100" />}
                </>
              );
              return (
                <Reveal key={index} delay={index * 0.05}>
                <Frame className="rounded-2xl border border-[var(--line)] bg-ink-800 hover:border-iris/30">
                {link.href ? (
                <a
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  onClick={link.href.startsWith('tel:') ? () => trackAction('click_phone') : link.href.startsWith('mailto:') ? () => trackAction('click_email') : undefined}
                  className={cls}
                >
                  {inner}
                </a>
                ) : (
                <div className={cls}>{inner}</div>
                )}
                </Frame>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
