import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../hooks/useLanguage';
import { useIsMobile } from '../hooks/useIsMobile';
import AppShowcases from './AppShowcases';
import MobileRail from './ui/MobileRail';
import { Check, Maximize2 } from 'lucide-react';
import { FaApple, FaAndroid, FaReact, FaCloud, FaRocket, FaLock, FaPalette, FaBolt, FaStore, FaHeartbeat, FaGraduationCap, FaTruck, FaUsers, FaCode, FaSearch, FaPaintBrush, FaSyncAlt } from 'react-icons/fa';
import { SiFlutter, SiKotlin, SiSwift, SiFirebase, SiSupabase } from 'react-icons/si';
import Lottie from 'lottie-react';
// import mobileLottie from '../assets/lottie-mobiledev.json';
const mobileLottie = {};
const hoverSfx = '';
const clickSfx = '';
// @ts-ignore: No types for aos
import AOS from 'aos';
import 'aos/dist/aos.css';
import smartphoneImg from '../assets/smartphone.webp';
import codeImg from '../assets/code.webp';
import ui2Img from '../assets/ui2.webp';
import ui3Img from '../assets/ui3.webp';
import video2Img from '../assets/video2.webp';
import video3Img from '../assets/video3.webp';
import video4Img from '../assets/video4.webp';
import phoneImg from '../assets/phone.webp';
import appsImg from '../assets/apps.webp';
// UI/UX Samples Images
import UIBookReadingApp from '../assets/UIBookReadingApp.webp';
import UIcryptowallet from '../assets/UIcryptowallet.webp';
import UIDatingApp from '../assets/UIDatingApp.webp';
import UIrestaurant from '../assets/UIrestaurant.webp';
import UIsamples from '../assets/UIsamples.webp';
import UIsmarthome from '../assets/UIsmarthome.webp';
import UItravellerapp from '../assets/UItravellerapp.webp';

const unsplashHero = smartphoneImg;
const unsplashTeam = codeImg;
const unsplashUX = ui2Img;
const unsplashCode = ui3Img;
const unsplashEcom = video2Img;
const unsplashHealth = video3Img;
const unsplashEdu = video4Img;
const unsplashOnDemand = video2Img;
const unsplashSocial = video3Img;

function playSound(src: string) {
  if (!src) return;
  const audio = new Audio(src);
  audio.volume = 0.15;
  audio.play();
}

const appTypes = [
  { icon: <FaApple className="text-blue-500 text-4xl" />, title: 'iOS Native', desc: 'Native apps για iPhone & iPad με Swift.' },
  { icon: <FaAndroid className="text-green-500 text-4xl" />, title: 'Android Native', desc: 'Native apps για Android με Kotlin.' },
  { icon: <SiFlutter className="text-cyan-500 text-4xl" />, title: 'Flutter', desc: 'Cross-platform apps με Flutter.' },
  { icon: <FaReact className="text-blue-400 text-4xl" />, title: 'React Native', desc: 'Cross-platform apps με React Native.' },
  { icon: <FaCloud className="text-purple-500 text-4xl" />, title: 'PWAs', desc: 'Progressive Web Apps για κάθε συσκευή.' },
];

const tools = [
  { icon: <SiFlutter className="text-cyan-500 text-3xl" />, name: 'Flutter' },
  { icon: <SiKotlin className="text-purple-500 text-3xl" />, name: 'Kotlin' },
  { icon: <SiSwift className="text-orange-500 text-3xl" />, name: 'Swift' },
  { icon: <FaReact className="text-blue-400 text-3xl" />, name: 'React Native' },
  { icon: <SiFirebase className="text-yellow-500 text-3xl" />, name: 'Firebase' },
  { icon: <SiSupabase className="text-green-500 text-3xl" />, name: 'Supabase' },
  { icon: <FaApple className="text-paper text-3xl" />, name: 'App Store' },
  { icon: <FaAndroid className="text-green-500 text-3xl" />, name: 'Play Store' },
];

const advantages = [
  { icon: <FaBolt className="text-blue-500 text-3xl" />, title: 'Ταχύτητα & Απόδοση', desc: 'Εφαρμογές που φορτώνουν άμεσα και λειτουργούν άψογα.' },
  { icon: <FaLock className="text-purple-500 text-3xl" />, title: 'Ασφάλεια σε Πρώτο Πλάνο', desc: 'Κρυπτογράφηση, ασφαλής διαχείριση δεδομένων, GDPR.' },
  { icon: <FaPalette className="text-pink-500 text-3xl" />, title: 'Καταπληκτικό UI/UX Design', desc: 'Εμπειρία χρήστη που ξεχωρίζει και εντυπωσιάζει.' },
  { icon: <FaRocket className="text-yellow-500 text-3xl" />, title: 'App Store Ready', desc: 'Δημοσίευση & υποστήριξη από την πρώτη μέρα.' },
];

const process = [
  { icon: <FaPalette className="text-blue-400 text-2xl" />, title: 'Ανακάλυψη Ιδέας', desc: 'Συζήτηση, ανάλυση, στόχοι.' },
  { icon: <FaPalette className="text-pink-400 text-2xl" />, title: 'UI/UX Design', desc: 'Wireframes, πρωτότυπα, design.' },
  { icon: <FaCode className="text-purple-400 text-2xl" />, title: 'Υλοποίηση', desc: 'Development, testing, βελτιστοποίηση.' },
  { icon: <FaRocket className="text-yellow-400 text-2xl" />, title: 'Λανσάρισμα', desc: 'App Store, Google Play, υποστήριξη.' },
  { icon: <FaCloud className="text-blue-400 text-2xl" />, title: 'Υποστήριξη', desc: 'Συνεχής βελτίωση & updates.' },
];

const useCases = [
  { img: unsplashEcom, title: 'E-commerce', desc: 'Mobile apps για ηλεκτρονικά καταστήματα.' },
  { img: unsplashHealth, title: 'Health & Wellness', desc: 'Εφαρμογές για υγεία, fitness, wellness.' },
  { img: unsplashEdu, title: 'Education', desc: 'Εκπαιδευτικές εφαρμογές, e-learning, quizzes.' },
  { img: unsplashOnDemand, title: 'On-Demand', desc: 'Delivery, booking, υπηρεσίες κατ’ απαίτηση.' },
  { img: unsplashSocial, title: 'Social', desc: 'Social networking, chat, communities.' },
];

export default function MobileAppDevelopmentPage() {
  const { language, t } = useLanguage();
  const isMobile = useIsMobile();
  const [fullscreenImage, setFullscreenImage] = useState<string | null>(null);
  const [fullscreenAlt, setFullscreenAlt] = useState<string>('');
  const [modalImg, setModalImg] = useState<string | null>(null);
  
  useEffect(() => { AOS.init({ duration: 900, once: true }); }, []);

  const openFullscreen = (imageSrc: string, alt: string) => {
    setFullscreenImage(imageSrc);
    setFullscreenAlt(alt);
    document.body.style.overflow = 'hidden';
  };

  const closeFullscreen = () => {
    setFullscreenImage(null);
    setFullscreenAlt('');
    document.body.style.overflow = 'unset';
  };

  // Close on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeFullscreen();
        setModalImg(null);
      }
    };

    if (fullscreenImage || modalImg) {
      document.addEventListener('keydown', handleEscape);
      return () => document.removeEventListener('keydown', handleEscape);
    }
  }, [fullscreenImage, modalImg]);

  // Phones (< 768px) get compact branches below; desktop/tablet markup is untouched.
  const p = t.services.pages.mobileAppDevelopment;
  const mH2 = 'font-display text-[28px] font-bold leading-tight text-center text-iris-gradient';
  const mIntro = 'mt-3 text-center text-[15px] leading-relaxed text-paper-dim';
  const mCta = 'flex h-12 w-full items-center justify-center rounded-full bg-gradient-to-r from-iris-deep to-iris px-6 text-base font-bold text-white shadow-lg shadow-iris/25 transition-transform active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-iris-bright';
  const enlarge = { el: 'Μεγέθυνση εικόνας', en: 'Enlarge image', fr: "Agrandir l'image" }[language];
  const mAppTypes = [
    { Icon: FaApple, card: p.appTypes.cards.ios },
    { Icon: FaAndroid, card: p.appTypes.cards.android },
    { Icon: FaCloud, card: p.appTypes.cards.pwa },
  ];
  const mUiSamples = [
    { img: UIsamples, alt: 'Finance App', ...p.uiSamples.apps.finance },
    { img: UIrestaurant, alt: 'Food Delivery App', ...p.uiSamples.apps.food },
    { img: UItravellerapp, alt: 'Travel Planner App', ...p.uiSamples.apps.travel },
    { img: UIcryptowallet, alt: 'Crypto Wallet App', ...p.uiSamples.apps.crypto },
    { img: UIsmarthome, alt: 'Smart Home App', ...p.uiSamples.apps.smartHome },
    { img: UIDatingApp, alt: 'Dating App', ...p.uiSamples.apps.dating },
    { img: UIBookReadingApp, alt: 'Book Reading App', ...p.uiSamples.apps.book },
  ];

  const uiModal = modalImg && (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 backdrop-blur-sm" onClick={() => setModalImg(null)}>
      <div className="relative max-w-full max-h-full flex items-center justify-center" onClick={e => e.stopPropagation()}>
        <button
          className="absolute top-2 right-2 bg-white/[0.045] hover:bg-ink-800 text-paper rounded-full p-2 shadow-lg text-2xl z-10 focus:outline-none"
          aria-label={t.services.pages.mobileAppDevelopment.uiSamples.modalClose}
          onClick={() => setModalImg(null)}
        >✕</button>
        <img loading="lazy" decoding="async"
          src={modalImg}
          alt="UI Sample Full Size"
          className="max-h-[80vh] max-w-[90vw] rounded-2xl shadow-2xl border-4 border-white object-contain"
          style={{ background: 'white' }}
        />
      </div>
    </div>
  );

  return (
    <div className="bg-gradient-to-br from-ink via-ink-800 to-ink-800 min-h-screen text-paper font-sans">
      {/* Hero Section */}
      {isMobile ? (
        <section className="relative overflow-hidden bg-gradient-to-br from-ink-800 via-ink-800 to-ink-800 px-4 pb-4 pt-10">
          <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-gradient-to-br from-blue-400/30 via-purple-400/20 to-transparent blur-3xl" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 -right-24 h-64 w-64 rounded-full bg-gradient-to-br from-purple-400/30 via-blue-400/20 to-transparent blur-3xl" />
          <div className="relative z-10">
            <h1 className="font-display text-[32px] font-extrabold leading-[1.12] tracking-tight text-iris-gradient break-words">{p.hero.title}</h1>
            <p className="mt-4 text-base leading-relaxed text-paper-dim">{p.hero.subtitle}</p>
            <a href="/contact" className={`mt-6 ${mCta}`}>{p.hero.cta}</a>
            <div className="mt-8 grid grid-cols-2 gap-3">
              <img loading="lazy" decoding="async" src={phoneImg} alt="Mobile Phone" className="aspect-[4/5] w-full rounded-2xl border border-[var(--line-strong)] object-cover shadow-xl" />
              <img loading="lazy" decoding="async" src={smartphoneImg} alt="Smartphone" className="aspect-[4/5] w-full rounded-2xl border border-[var(--line-strong)] object-cover shadow-xl" />
            </div>
          </div>
        </section>
      ) : (
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden pb-10 select-none bg-gradient-to-br from-ink-800 via-ink-800 to-ink-800">
        {/* Animated Background Gradients/Particles */}
        <motion.div className="absolute inset-0 z-0 pointer-events-none">
          <motion.div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-gradient-to-br from-blue-400/40 via-purple-400/30 to-ink/0 rounded-full blur-3xl animate-spin-slow" animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: 'linear' }} />
          <motion.div className="absolute bottom-[-10%] right-[-10%] w-[32vw] h-[32vw] bg-gradient-to-br from-purple-400/40 via-blue-400/30 to-ink/0 rounded-full blur-3xl animate-spin-slow" animate={{ rotate: -360 }} transition={{ duration: 60, repeat: Infinity, ease: 'linear' }} />
          <motion.div className="absolute top-1/4 left-1/4 w-64 h-64 bg-white/[0.06] rounded-full blur-3xl" animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }} />
          <motion.div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-white/[0.06] rounded-full blur-3xl" animate={{ y: [0, 30, 0], rotate: [0, -5, 0] }} transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }} />
        </motion.div>
        {/* HERO CONTENT SPLIT LAYOUT */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 py-32 w-full flex flex-col lg:flex-row items-center justify-between gap-10">
          {/* Left: Text */}
          <motion.div className="flex-1 min-w-0 flex flex-col items-start text-left" initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <motion.h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 md:drop-shadow-lg tracking-tight bg-gradient-to-r from-blue-700 to-purple-600 bg-clip-text text-transparent px-4 break-words" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} style={{ fontFamily: "'IBM Plex Sans', 'Inter', sans-serif", wordBreak: 'break-word', overflowWrap: 'break-word' }}>
              {t.services.pages.mobileAppDevelopment.hero.title}
            </motion.h1>
            <motion.p className="text-base sm:text-lg md:text-xl lg:text-2xl text-paper-dim mb-10 font-medium max-w-2xl px-4 break-words" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }} style={{ wordBreak: 'break-word', overflowWrap: 'break-word' }}>
              {t.services.pages.mobileAppDevelopment.hero.subtitle}
            </motion.p>
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button
                className="inline-block px-10 py-4 bg-gradient-to-r from-blue-600 to-purple-400 text-white rounded-full font-bold text-lg shadow-2xl border-2 border-transparent hover:border-blue-400 hover:shadow-[0_0_32px_0_#a78bfa] focus:outline-none focus:ring-2 focus:ring-blue-400 animate-fade-in flex items-center gap-2 relative overflow-hidden"
                whileHover={{ scale: 1.08, boxShadow: '0 0 32px 0 #a78bfa', filter: 'brightness(1.1)', borderColor: '#a78bfa' }}
                whileTap={{ scale: 0.97 }}
                onMouseEnter={() => playSound(hoverSfx)}
                onClick={() => { window.location.href = '/contact'; }}
              >
                <span className="relative z-10">{t.services.pages.mobileAppDevelopment.hero.cta}</span>
              </motion.button>
            </div>
          </motion.div>
          {/* Right: Animated Phone Images */}
          <motion.div
            className="flex-1 flex items-center justify-center w-full lg:w-auto mt-12 lg:mt-0 gap-6"
            initial={{ opacity: 0, x: 60, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <motion.img
              src={phoneImg}
              alt="Mobile Phone"
              className="w-[132px] h-[215px] min-[375px]:w-[160px] min-[375px]:h-[260px] md:w-[220px] md:h-[360px] object-cover rounded-3xl shadow-2xl border-4 border-white/10/60 bg-white/[0.045]"
              animate={{ y: [0, -18, 0, 18, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              style={{ boxShadow: '0 8px 48px 0 rgba(80,80,200,0.13)' }}
            />
            <motion.img
              src={smartphoneImg}
              alt="Smartphone"
              className="w-[132px] h-[215px] min-[375px]:w-[160px] min-[375px]:h-[260px] md:w-[220px] md:h-[360px] object-cover rounded-3xl shadow-2xl border-4 border-white/10/60 bg-white/[0.045]"
              animate={{ y: [0, 18, 0, -18, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
              style={{ boxShadow: '0 8px 48px 0 rgba(80,80,200,0.13)' }}
            />
          </motion.div>
        </div>
      </section>
      )}

      {/* Types of Mobile App Development */}
      {isMobile ? (
        <section className="px-4 py-12">
          <h2 className={mH2}>{p.appTypes.title}</h2>
          <p className={mIntro}>{p.appTypes.description}</p>
          <ul className="card-ink mt-6 divide-y divide-[var(--line)]">
            {mAppTypes.map(({ Icon, card }) => (
              <li key={card.title} className="flex items-start gap-3.5 px-4 py-4">
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-iris-bright to-iris-deep text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <h3 className="font-display text-[17px] font-semibold leading-snug text-paper">{card.title}</h3>
                    <span className="tag-ink text-paper">{card.badge}</span>
                  </div>
                  <p className="mt-1.5 text-sm leading-snug text-paper-dim">{card.description}</p>
                  <p className="mt-2 flex items-start gap-1.5 text-sm leading-snug text-paper">
                    <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-signal" aria-hidden="true" />
                    <span>{card.detail}</span>
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ) : (
      <section className="relative max-w-xl mx-auto py-20 px-4">
        {/* Floating gradient shapes */}
        <div className="absolute -top-16 -left-16 w-60 h-60 bg-gradient-to-br from-iris/25 via-purple-200 to-ink opacity-40 rounded-full blur-3xl z-0"></div>
        <div className="absolute bottom-0 right-0 w-40 h-40 bg-gradient-to-tr from-iris/20 via-iris/15 to-ink opacity-30 rounded-full blur-2xl z-0"></div>
        <div className="relative z-10 bg-white/[0.04] backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/10/60 p-8 flex flex-col items-center gap-8 overflow-hidden">
          <h2 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-blue-600 via-purple-500 to-blue-400 bg-clip-text text-transparent mb-2 drop-shadow-lg text-center">{t.services.pages.mobileAppDevelopment.appTypes.title}</h2>
          <div className="h-1 w-24 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full mb-6 mx-auto animate-pulse"></div>
          <p className="text-base text-paper-dim mb-6 text-center max-w-lg">{t.services.pages.mobileAppDevelopment.appTypes.description}</p>
          <div className="flex flex-col gap-8 w-full">
            {/* iPhone & iPad Apps */}
            <div className="group bg-white/[0.045] backdrop-blur-xl rounded-2xl shadow-2xl border border-iris/30/60 p-6 flex flex-col items-center text-center transition-all duration-300 hover:shadow-3xl hover:scale-105 hover:-rotate-1 focus:outline-none focus:ring-4 focus:ring-blue-100 relative overflow-hidden w-full">
              <div className="absolute -top-6 -right-6 w-16 h-16 bg-gradient-to-br from-iris/25 to-iris/15 opacity-20 rounded-full blur-2xl z-0"></div>
              <div className="relative z-10 mb-3 flex items-center justify-center w-14 h-14 rounded-full bg-blue-200 shadow-inner border-2 border-blue-300">
                <FaApple className="text-iris-bright text-3xl" />
              </div>
              <h3 className="text-lg font-bold text-paper mb-1 relative z-10">{t.services.pages.mobileAppDevelopment.appTypes.cards.ios.title}</h3>
              <span className="inline-block px-2 py-1 rounded bg-iris/15 text-iris-bright text-xs font-semibold mb-2 relative z-10">{t.services.pages.mobileAppDevelopment.appTypes.cards.ios.badge}</span>
              <p className="text-paper-dim text-base mb-1 relative z-10">{t.services.pages.mobileAppDevelopment.appTypes.cards.ios.description}</p>
              <p className="text-paper-muted text-sm relative z-10">{t.services.pages.mobileAppDevelopment.appTypes.cards.ios.detail}</p>
            </div>
            {/* Android Apps */}
            <div className="group bg-white/[0.045] backdrop-blur-xl rounded-2xl shadow-2xl border border-green-200/60 p-6 flex flex-col items-center text-center transition-all duration-300 hover:shadow-3xl hover:scale-105 hover:rotate-1 focus:outline-none focus:ring-4 focus:ring-green-100 relative overflow-hidden w-full">
              <div className="absolute -top-6 -left-6 w-16 h-16 bg-gradient-to-br from-green-200 to-iris/15 opacity-20 rounded-full blur-2xl z-0"></div>
              <div className="relative z-10 mb-3 flex items-center justify-center w-14 h-14 rounded-full bg-green-200 shadow-inner border-2 border-green-300">
                <FaAndroid className="text-green-400 text-3xl" />
              </div>
              <h3 className="text-lg font-bold text-green-300 mb-1 relative z-10">{t.services.pages.mobileAppDevelopment.appTypes.cards.android.title}</h3>
              <span className="inline-block px-2 py-1 rounded bg-green-100 text-green-700 text-xs font-semibold mb-2 relative z-10">{t.services.pages.mobileAppDevelopment.appTypes.cards.android.badge}</span>
              <p className="text-paper-dim text-base mb-1 relative z-10">{t.services.pages.mobileAppDevelopment.appTypes.cards.android.description}</p>
              <p className="text-paper-muted text-sm relative z-10">{t.services.pages.mobileAppDevelopment.appTypes.cards.android.detail}</p>
            </div>
            {/* Progressive Web Apps */}
            <div className="group bg-white/[0.045] backdrop-blur-xl rounded-2xl shadow-2xl border border-iris/30/60 p-6 flex flex-col items-center text-center transition-all duration-300 hover:shadow-3xl hover:scale-105 hover:-rotate-1 focus:outline-none focus:ring-4 focus:ring-purple-100 relative overflow-hidden w-full">
              <div className="absolute -bottom-6 right-6 w-16 h-16 bg-gradient-to-br from-iris/20 to-iris/15 opacity-20 rounded-full blur-2xl z-0"></div>
              <div className="relative z-10 mb-3 flex items-center justify-center w-14 h-14 rounded-full bg-purple-200 shadow-inner border-2 border-purple-300">
                <FaCloud className="text-purple-400 text-3xl" />
              </div>
              <h3 className="text-lg font-bold text-purple-300 mb-1 relative z-10">{t.services.pages.mobileAppDevelopment.appTypes.cards.pwa.title}</h3>
              <span className="inline-block px-2 py-1 rounded bg-iris/10 text-purple-300 text-xs font-semibold mb-2 relative z-10">{t.services.pages.mobileAppDevelopment.appTypes.cards.pwa.badge}</span>
              <p className="text-paper-dim text-base mb-1 relative z-10">{t.services.pages.mobileAppDevelopment.appTypes.cards.pwa.description}</p>
              <p className="text-paper-muted text-sm relative z-10">{t.services.pages.mobileAppDevelopment.appTypes.cards.pwa.detail}</p>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* Tools & Technologies */}
      {isMobile ? (
        <section className="px-4 py-12">
          <h2 className={mH2}>{p.tools.title}</h2>
          <ul className="mt-6 grid grid-cols-4 gap-2">
            {tools.map((tool) => (
              <li key={tool.name} className="flex flex-col items-center gap-1.5 rounded-xl border border-[var(--line)] bg-white/[0.03] px-1 py-3 text-center">
                <span className="flex h-8 items-center" aria-hidden="true">{tool.icon}</span>
                <span className="text-xs leading-tight text-paper-dim">{tool.name}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : (
      <section className="relative max-w-7xl mx-auto py-24 md:py-32 px-4 overflow-hidden">
        {/* Premium Background - Desktop Only */}
        {!isMobile && (
          <>
            <motion.div
              className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-blue-400/20 via-purple-400/15 to-cyan-400/20 rounded-full blur-3xl"
              animate={{
                scale: [1, 1.2, 1],
                x: [0, 50, 0],
                y: [0, -30, 0],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            <div className="absolute inset-0 bg-gradient-mesh opacity-40" />
            <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(to_right,#6366f1_1px,transparent_1px),linear-gradient(to_bottom,#6366f1_1px,transparent_1px)] bg-[size:48px_48px]" />
          </>
        )}
        <div className="relative z-10">
          <motion.h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-12 text-center gradient-text-premium" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>{t.services.pages.mobileAppDevelopment.tools.title}</motion.h2>
          <motion.div className="flex flex-wrap justify-center gap-8 lg:gap-10 mb-12" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}>
            {tools.map((t, idx) => (
              <motion.div key={t.name} className="group relative flex flex-col items-center gap-2 bg-white/[0.045] backdrop-blur-xl rounded-2xl shadow-xl border border-white/10 p-6 md:p-8 hover:shadow-2xl transition-all duration-300 overflow-hidden" initial={{ opacity: 0, y: 30, scale: 0.95 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} whileHover={{ scale: 1.05, y: -4, boxShadow: '0 0 24px 0 #a5b4fc' }} viewport={{ once: true }} transition={{ duration: 0.5, delay: idx * 0.1 }} onMouseEnter={() => playSound(hoverSfx)} onClick={() => playSound(clickSfx)}>
                {/* Shine Effect */}
                <motion.div
                  className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-ink/30 to-transparent opacity-0 group-hover:opacity-100"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.8 }}
                />
                <div className="relative z-10">{t.icon}</div>
                <span className="relative z-10 text-base text-paper font-semibold mt-2 text-center">{t.name}</span>
              </motion.div>
            ))}
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <img src={appsImg} alt="Ομάδα Mobile Development" className="rounded-3xl shadow-2xl object-cover object-center w-full h-64 md:h-80" loading="lazy" />
            <img src={unsplashUX} alt="Mobile UI/UX" className="rounded-3xl shadow-2xl object-cover object-center w-full h-64 md:h-80" loading="lazy" />
          </div>
        </div>
      </section>
      )}

      {/* UI/UX Samples Section */}
      {isMobile ? (
        <section id="uiux-samples" className="px-4 py-12">
          <h2 className={mH2}>{p.uiSamples.title}</h2>
          <p className={mIntro}>{p.uiSamples.description}</p>
          <MobileRail label={p.uiSamples.title} className="mt-6">
            {mUiSamples.map((s) => (
              <article key={s.alt} className="card-ink flex h-full flex-col overflow-hidden">
                <button
                  type="button"
                  onClick={() => setModalImg(s.img)}
                  aria-label={`${enlarge}: ${s.title}`}
                  className="relative block aspect-[16/10] w-full bg-white/[0.04] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-iris-bright"
                >
                  <img src={s.img} alt={s.alt} className="h-full w-full object-contain" loading="lazy" />
                  <span className="absolute bottom-2 right-2 flex h-9 w-9 items-center justify-center rounded-full bg-ink/80 text-paper ring-1 ring-white/20 backdrop-blur-sm" aria-hidden="true">
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </button>
                <div className="p-4">
                  <h3 className="font-display text-[17px] font-semibold leading-snug text-paper">{s.title}</h3>
                  <p className="mt-1 text-sm leading-snug text-paper-dim">{s.description}</p>
                </div>
              </article>
            ))}
          </MobileRail>
          {uiModal}
        </section>
      ) : (
      <section id="uiux-samples" className="relative max-w-7xl mx-auto py-24 md:py-32 px-2 sm:px-4 overflow-hidden">
        {/* Premium Background - Desktop Only */}
        {!isMobile && (
          <>
            <motion.div
              className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-tl from-indigo-400/20 via-pink-400/15 to-purple-400/20 rounded-full blur-3xl"
              animate={{
                scale: [1.1, 0.9, 1.1],
                x: [0, -40, 0],
                y: [0, 30, 0],
              }}
              transition={{
                duration: 25,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(to_right,#6366f1_1px,transparent_1px),linear-gradient(to_bottom,#6366f1_1px,transparent_1px)] bg-[size:48px_48px]" />
          </>
        )}
        <div className="relative z-10">
          <motion.h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-12 text-center gradient-text-premium" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>{t.services.pages.mobileAppDevelopment.uiSamples.title}</motion.h2>
        <p className="text-lg text-paper-dim text-center max-w-3xl mx-auto mb-10">{t.services.pages.mobileAppDevelopment.uiSamples.description}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {/* Finance App (UIsamples) */}
          <div className="bg-white/[0.05] rounded-3xl shadow-xl border border-white/10 flex flex-col items-center text-center overflow-hidden">
            <img loading="lazy" decoding="async" src={UIsamples} alt="Finance App" className="w-full h-auto sm:h-56 object-cover object-top cursor-pointer transition-transform duration-200 hover:scale-105" onClick={() => setModalImg(UIsamples)} />
            <div className="p-6 md:p-8 flex flex-col flex-1">
              <h3 className="text-xl font-bold text-paper mb-2">{t.services.pages.mobileAppDevelopment.uiSamples.apps.finance.title}</h3>
              <p className="text-paper-dim mb-4 text-base leading-relaxed">{t.services.pages.mobileAppDevelopment.uiSamples.apps.finance.description}</p>
            </div>
          </div>
          {/* Food Delivery App (UIrestaurant) */}
          <div className="bg-white/[0.05] rounded-3xl shadow-xl border border-orange-100/40 flex flex-col items-center text-center overflow-hidden">
            <img loading="lazy" decoding="async" src={UIrestaurant} alt="Food Delivery App" className="w-full h-auto sm:h-56 object-cover object-top cursor-pointer transition-transform duration-200 hover:scale-105" onClick={() => setModalImg(UIrestaurant)} />
            <div className="p-6 md:p-8 flex flex-col flex-1">
              <h3 className="text-xl font-bold text-orange-400 mb-2">{t.services.pages.mobileAppDevelopment.uiSamples.apps.food.title}</h3>
              <p className="text-paper-dim mb-4 text-base leading-relaxed">{t.services.pages.mobileAppDevelopment.uiSamples.apps.food.description}</p>
            </div>
          </div>
          {/* Travel Planner App (UItravellerapp) */}
          <div className="bg-white/[0.05] rounded-3xl shadow-xl border border-white/10 flex flex-col items-center text-center overflow-hidden">
            <img loading="lazy" decoding="async" src={UItravellerapp} alt="Travel Planner App" className="w-full h-auto sm:h-56 object-cover object-top cursor-pointer transition-transform duration-200 hover:scale-105" onClick={() => setModalImg(UItravellerapp)} />
            <div className="p-6 md:p-8 flex flex-col flex-1">
              <h3 className="text-xl font-bold text-paper mb-2">{t.services.pages.mobileAppDevelopment.uiSamples.apps.travel.title}</h3>
              <p className="text-paper-dim mb-4 text-base leading-relaxed">{t.services.pages.mobileAppDevelopment.uiSamples.apps.travel.description}</p>
            </div>
          </div>
          {/* Crypto Wallet App (UIcryptowallet) */}
          <div className="bg-white/[0.05] rounded-3xl shadow-xl border border-iris/30/40 flex flex-col items-center text-center overflow-hidden">
            <img loading="lazy" decoding="async" src={UIcryptowallet} alt="Crypto Wallet App" className="w-full h-auto sm:h-56 object-cover object-top cursor-pointer transition-transform duration-200 hover:scale-105" onClick={() => setModalImg(UIcryptowallet)} />
            <div className="p-6 md:p-8 flex flex-col flex-1">
              <h3 className="text-xl font-bold text-paper mb-2">{t.services.pages.mobileAppDevelopment.uiSamples.apps.crypto.title}</h3>
              <p className="text-paper-dim mb-4 text-base leading-relaxed">{t.services.pages.mobileAppDevelopment.uiSamples.apps.crypto.description}</p>
            </div>
          </div>
          {/* Smart Home Control App (UIsmarthome) */}
          <div className="bg-white/[0.05] rounded-3xl shadow-xl border border-white/10/40 flex flex-col items-center text-center overflow-hidden">
            <img loading="lazy" decoding="async" src={UIsmarthome} alt="Smart Home App" className="w-full h-auto sm:h-56 object-cover object-top cursor-pointer transition-transform duration-200 hover:scale-105" onClick={() => setModalImg(UIsmarthome)} />
            <div className="p-6 md:p-8 flex flex-col flex-1">
              <h3 className="text-xl font-bold text-purple-300 mb-2">{t.services.pages.mobileAppDevelopment.uiSamples.apps.smartHome.title}</h3>
              <p className="text-paper-dim mb-4 text-base leading-relaxed">{t.services.pages.mobileAppDevelopment.uiSamples.apps.smartHome.description}</p>
            </div>
          </div>
          {/* Dating App (UIDatingApp) */}
          <div className="bg-white/[0.05] rounded-3xl shadow-xl border border-pink-100/40 flex flex-col items-center text-center overflow-hidden">
            <img loading="lazy" decoding="async" src={UIDatingApp} alt="Dating App" className="w-full h-auto sm:h-56 object-cover object-top cursor-pointer transition-transform duration-200 hover:scale-105" onClick={() => setModalImg(UIDatingApp)} />
            <div className="p-6 md:p-8 flex flex-col flex-1">
              <h3 className="text-xl font-bold text-pink-400 mb-2">{t.services.pages.mobileAppDevelopment.uiSamples.apps.dating.title}</h3>
              <p className="text-paper-dim mb-4 text-base leading-relaxed">{t.services.pages.mobileAppDevelopment.uiSamples.apps.dating.description}</p>
            </div>
          </div>
          {/* Book Reading App (UIBookReadingApp) */}
          <div className="bg-white/[0.05] rounded-3xl shadow-xl border border-yellow-100/40 flex flex-col items-center text-center overflow-hidden">
            <img loading="lazy" decoding="async" src={UIBookReadingApp} alt="Book Reading App" className="w-full h-auto sm:h-56 object-cover object-top cursor-pointer transition-transform duration-200 hover:scale-105" onClick={() => setModalImg(UIBookReadingApp)} />
            <div className="p-6 md:p-8 flex flex-col flex-1">
              <h3 className="text-xl font-bold text-yellow-300 mb-2">{t.services.pages.mobileAppDevelopment.uiSamples.apps.book.title}</h3>
              <p className="text-paper-dim mb-4 text-base leading-relaxed">{t.services.pages.mobileAppDevelopment.uiSamples.apps.book.description}</p>
            </div>
          </div>
        </div>
        </div>
        {/* Modal για full size εικόνα */}
        {uiModal}
      </section>
      )}

      {/* App Development Process */}
      {isMobile ? (
        <section className="px-4 py-12">
          <h2 className={mH2}>{p.process.title}</h2>
          <p className={mIntro}>{p.process.description}</p>
          <ol className="card-ink mt-6 p-5">
            {p.process.steps.map((step, idx, arr) => (
              <li key={step.title} className="relative flex gap-4 pb-6 last:pb-0">
                {idx < arr.length - 1 && (
                  <span aria-hidden="true" className="absolute bottom-0 left-[15px] top-9 w-0.5 rounded-full bg-gradient-to-b from-iris/60 to-iris/10" />
                )}
                <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-iris to-iris-deep text-sm font-bold text-white ring-4 ring-iris/15">
                  {idx + 1}
                </span>
                <div className="min-w-0 pt-1">
                  <h3 className="font-semibold leading-snug text-paper">{step.title}</h3>
                  <p className="mt-0.5 text-sm leading-snug text-paper-dim">{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      ) : (
      <section className="max-w-4xl mx-auto py-24 px-4">
        <div className="relative bg-gradient-to-br from-iris/20 via-ink-800 to-iris/10/80 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/10 p-10 flex flex-col items-center gap-10 overflow-hidden">
          <h2 className="text-3xl md:text-4xl font-extrabold text-iris-bright mb-8 bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent drop-shadow-lg">{t.services.pages.mobileAppDevelopment.process.title}</h2>
          <p className="text-lg text-paper-dim mb-10 max-w-xl text-center">{t.services.pages.mobileAppDevelopment.process.description}</p>
            {/* Timeline */}
            <div className="relative flex flex-col items-center w-full max-w-2xl mx-auto">
              {t.services.pages.mobileAppDevelopment.process.steps.map((stepItem, idx) => {
                const icons = [<FaPalette className="text-blue-400 text-2xl" />, <FaPalette className="text-pink-400 text-2xl" />, <FaCode className="text-purple-400 text-2xl" />, <FaRocket className="text-yellow-400 text-2xl" />, <FaCloud className="text-blue-400 text-2xl" />];
                const step = { icon: icons[idx], title: stepItem.title, desc: stepItem.desc };
                const arr = t.services.pages.mobileAppDevelopment.process.steps;
                return (
                  <div key={stepItem.title} className="flex items-center w-full mb-8 last:mb-0">
                    <div className="flex flex-col items-center mr-6">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-purple-400 flex items-center justify-center text-white text-2xl font-bold shadow-lg border-4 border-white">
                        {idx + 1}
                      </div>
                      {idx < arr.length - 1 && (
                        <div className="w-1 h-12 bg-gradient-to-b from-iris/30 to-iris/15 mx-auto"></div>
                      )}
                    </div>
                    <div className="flex-1 bg-white/[0.045] backdrop-blur-lg rounded-2xl shadow-md border border-white/10 px-6 py-5 flex flex-col md:flex-row items-center md:items-start gap-4">
                      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-iris/20 to-iris/10 shadow-inner border-2 border-iris/30">
                        {step.icon}
                      </div>
                      <div>
                        <span className="text-base font-semibold text-paper text-center md:text-left block">{step.title}</span>
                        <span className="text-sm text-paper-dim text-center md:text-left block mt-1">{step.desc}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
        </div>
      </section>
      )}

      {/* Portfolio Showcase */}
      <section className="relative max-w-7xl mx-auto py-12 md:py-32 px-4 overflow-hidden">
        {/* Premium Background - Desktop Only */}
        {!isMobile && (
          <>
            <motion.div
              className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-gradient-to-br from-blue-400/20 via-purple-400/15 to-cyan-400/20 rounded-full blur-3xl"
              animate={{
                scale: [1, 1.2, 1],
                x: [0, 50, 0],
                y: [0, -30, 0],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            <div className="absolute inset-0 bg-gradient-mesh opacity-40" />
            <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(to_right,#6366f1_1px,transparent_1px),linear-gradient(to_bottom,#6366f1_1px,transparent_1px)] bg-[size:48px_48px]" />
          </>
        )}
        <div className="relative z-10">
          {isMobile ? (
            <h2 className={`${mH2} mb-6`}>{p.portfolio.title}</h2>
          ) : (
          <motion.h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-12 text-center gradient-text-premium" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>{t.services.pages.mobileAppDevelopment.portfolio.title}</motion.h2>
          )}

          <AppShowcases compact />
        </div>
      </section>

      {/* Final CTA Section */}
      {isMobile ? (
        <section className="px-4 pb-12 pt-2">
          <div className="card-ink p-6 text-center">
            <h2 className="font-display text-2xl font-bold leading-tight text-iris-gradient">{p.finalCta.title}</h2>
            <a href="/contact" className={`mt-5 ${mCta}`}>{p.finalCta.button}</a>
          </div>
        </section>
      ) : (
      <section className="relative max-w-7xl mx-auto py-24 md:py-32 px-4 flex flex-col items-center text-center overflow-hidden">
        {/* Premium Background - Desktop Only */}
        {!isMobile && (
          <>
            <motion.div
              className="absolute top-0 right-0 w-[400px] h-[400px] bg-gradient-to-br from-blue-400/20 via-purple-400/15 to-cyan-400/20 rounded-full blur-3xl"
              animate={{
                scale: [1, 1.2, 1],
                x: [0, 30, 0],
                y: [0, -20, 0],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            <div className="absolute inset-0 opacity-[0.015] bg-[linear-gradient(to_right,#6366f1_1px,transparent_1px),linear-gradient(to_bottom,#6366f1_1px,transparent_1px)] bg-[size:48px_48px]" />
          </>
        )}
        <div className="relative z-10 w-full max-w-4xl">
          <motion.div className="relative bg-white/[0.045] backdrop-blur-xl rounded-3xl shadow-xl border border-white/10 p-8 md:p-12 flex flex-col items-center hover:shadow-2xl transition-all duration-500 overflow-hidden" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
            {/* Animated Gradient Background on Hover */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-cyan-500/5 opacity-0 hover:opacity-100 transition-opacity duration-500 rounded-3xl"
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%'],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                repeatType: 'reverse',
                ease: 'linear',
              }}
              style={{
                backgroundSize: '200% 200%',
              }}
            />
            {/* Shine Effect */}
            <motion.div
              className="absolute inset-0 rounded-3xl bg-gradient-to-r from-transparent via-ink/30 to-transparent opacity-0 hover:opacity-100"
              initial={{ x: '-100%' }}
              whileHover={{ x: '100%' }}
              transition={{ duration: 0.8 }}
            />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-extrabold mb-6 tracking-tight gradient-text-premium">{t.services.pages.mobileAppDevelopment.finalCta.title}</h2>
              <motion.button className="inline-block px-12 py-5 bg-gradient-to-r from-blue-600 to-purple-400 text-white rounded-full font-bold text-xl shadow-3xl border-2 border-transparent hover:border-blue-400 hover:shadow-[0_0_32px_0_#a78bfa] focus:outline-none focus:ring-2 focus:ring-blue-400 animate-fade-in flex items-center gap-2 relative overflow-hidden mt-6" whileHover={{ scale: 1.08, boxShadow: '0 0 32px 0 #a78bfa', filter: 'brightness(1.1)', borderColor: '#a78bfa' }} whileTap={{ scale: 0.97 }} onMouseEnter={() => playSound(hoverSfx)} onClick={() => { window.location.href = '/contact'; }}><span className="relative z-10">{t.services.pages.mobileAppDevelopment.finalCta.button}</span></motion.button>
            </div>
          </motion.div>
        </div>
      </section>
      )}

      {/* Fullscreen Image Modal */}
      {fullscreenImage && (
        <motion.div 
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeFullscreen}
        >
          <motion.div 
            className="relative max-w-4xl max-h-full"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <img loading="lazy" decoding="async" 
              src={fullscreenImage} 
              alt={fullscreenAlt}
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
            />
            <button
              onClick={closeFullscreen}
              className="absolute -top-4 -right-4 w-10 h-10 bg-ink-800 rounded-full flex items-center justify-center text-paper hover:bg-ink-700 transition-colors duration-200 shadow-lg"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="absolute bottom-4 left-4 right-4 text-center">
              <p className="text-white text-lg font-medium bg-black/50 rounded-lg px-4 py-2 backdrop-blur-sm">
                {fullscreenAlt}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
} 