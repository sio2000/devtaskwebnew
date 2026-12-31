// Objects of the background scenery (ui/SectionDecor): image, place and size (phones first) and how far
// it travels while scrolling (px; only where the browser can do it without scripts, see .decor-travel).
import bag from '../assets/bg/shopping-bag.webp';
import braces from '../assets/bg/braces.webp';
import browser from '../assets/bg/browser.webp';
import bubble from '../assets/bg/bubble.webp';
import chip from '../assets/bg/chip.webp';
import code from '../assets/bg/code-3d.webp';
import cursor from '../assets/bg/cursor.webp';
import database from '../assets/bg/database-3d.webp';
import doc from '../assets/bg/doc.webp';
import gamepad from '../assets/bg/gamepad.webp';
import heart from '../assets/bg/heart.webp';
import pencil from '../assets/bg/pencil.webp';
import phone from '../assets/bg/phone-3d.webp';
import plane from '../assets/bg/plane.webp';
import play from '../assets/bg/play.webp';
import rings from '../assets/bg/rings.webp';
import search from '../assets/bg/search.webp';
import toggle from '../assets/bg/toggle.webp';

export type DecorObject = [src: string, className: string, travel: number];

/** Home page sections, and the pages that have a scene of their own */
export const sceneObjects: Record<string, DecorObject[]> = {
  hero: [[code, 'hidden lg:block w-32 left-[43%] bottom-[7.5rem]', 30]],
  why: [[braces, 'w-20 right-4 top-6 md:w-28 md:right-8 lg:right-auto lg:left-[max(2rem,calc(50%-38rem))] lg:top-3', 10]],
  services: [[search, 'w-16 right-4 top-6 md:w-24 md:right-8 md:top-6 xl:w-32 xl:right-[max(1.5rem,calc(50%-37rem))] xl:top-[20.75rem]', 6]],
  portfolio: [
    [browser, 'w-16 left-6 top-6 md:w-20 lg:w-32 xl:w-52 md:left-[max(1rem,calc(50%-39rem))] md:top-28', 90],
    [phone, 'w-16 right-6 top-6 md:w-20 lg:w-32 xl:w-52 md:right-[max(1rem,calc(50%-39rem))] md:top-20', 140],
  ],
  about: [
    [cursor, 'w-14 right-5 top-6 md:hidden', 0],
    [rings, 'hidden lg:block w-80 right-[max(4rem,calc(50%-34rem))] bottom-20', 70],
  ],
  faq: [
    [bubble, 'w-[4.5rem] left-5 top-6 md:w-28 xl:w-48 md:left-[max(1rem,calc(50%-39rem))] md:top-24 xl:top-44', 80],
    [toggle, 'hidden xl:block w-44 right-[max(1rem,calc(50%-38rem))] bottom-40', 120],
  ],
  contact: [
    [plane, 'w-[4.5rem] right-5 top-6 md:w-24 lg:w-48 lg:right-[max(1rem,calc(50%-37rem))] lg:top-20', 60],
    [cursor, 'hidden lg:block w-28 left-[max(1rem,calc(50%-36rem))] top-36', 50],
  ],
  'portfolio-page': [
    [browser, 'hidden md:block md:w-20 lg:w-28 xl:w-44 left-[max(1rem,calc(50%-39rem))] top-16', 40],
    [phone, 'hidden md:block md:w-20 lg:w-28 xl:w-44 right-[max(1rem,calc(50%-39rem))] top-12', 60],
  ],
  terms: [
    [doc, 'w-16 right-4 top-4 md:w-28 lg:w-40 md:right-[max(1rem,calc(50%-38rem))] md:top-20', 40],
    [search, 'hidden xl:block w-32 left-[max(1rem,calc(50%-39rem))] top-[34%]', 60],
    [toggle, 'hidden xl:block w-32 right-[max(1rem,calc(50%-39rem))] top-[66%]', 60],
  ],
  missing: [
    [search, 'w-20 right-6 top-6 md:right-8 md:w-28 xl:w-36 xl:right-[5%]', 0],
    [cursor, 'hidden md:block w-28 left-[14%] bottom-[16%]', 0],
  ],
};

/** The object that stands for each service, next to its page title */
export const serviceObject: Record<string, string> = {
  'web-development': code,
  'mobile-app-development': phone,
  'chatbots-ai-agents': bubble,
  'social-media-management': heart,
  'video-animation-production': play,
  'seo-website-optimization': search,
  'ux-ui-design': pencil,
  'database-cloud-infrastructure': database,
  'ai-integration-applications': chip,
  'ecommerce-development': bag,
  'game-development': gamepad,
};

/** Smaller objects for every other section of a service page, in this order */
export const sectionObjects = [braces, cursor, toggle, rings];

/** Closing block of a service page */
export const closingObject = plane;

/** Guides, projects and the other text pages: title object, then two in the side margins */
export const contentObjects: Record<string, [string, string, string]> = {
  guide: [doc, search, bubble],
  hub: [doc, search, pencil],
  case: [browser, phone, rings],
  about: [rings, code, bubble],
  landing: [cursor, browser, heart],
  service: [toggle, database, code],
};

/** In-depth part under a service page */
export const guideObjects: DecorObject[] = [
  [doc, 'w-14 right-5 top-3 md:w-20 xl:w-40 xl:right-[max(1rem,calc(50%-38rem))] xl:top-28', 40],
  [rings, 'hidden xl:block w-40 left-[max(1rem,calc(50%-38rem))] top-[36%]', 60],
  [bubble, 'hidden xl:block w-36 right-[max(1rem,calc(50%-38rem))] top-[68%]', 60],
];
