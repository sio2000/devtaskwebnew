// The brain of the site chat. No AI and no network: it recognises concepts in what the visitor writes
// (data/chatbot/lexicon.ts) and picks the best prepared answer (faq.ts, topics.ts, verticals.ts).
// Checked by scripts/test-chatbot.mjs.
import { lexicon } from '../data/chatbot/lexicon.ts';
import { faq, small, type Faq } from '../data/chatbot/faq.ts';
import { asks, topics, type AskId, type ChatLang, type Topic } from '../data/chatbot/topics.ts';
import { verticals } from '../data/chatbot/verticals.ts';
import { filler, lines, words, yesNo } from '../data/chatbot/ui.ts';

export type { ChatLang };

export interface ChatState {
  pageLang: ChatLang;
  lang: ChatLang | null;
  topic: string | null;
  /** all the services mentioned, for the summary */
  wanted: string[];
  aspect: 'price' | 'time' | 'examples' | null;
  vertical: string | null;
  expect: AskId | 'name' | null;
  asked: Partial<Record<AskId, number>>;
  details: Partial<Record<AskId | 'note', string>>;
  /** how many times each answer was given, so that the wording changes */
  used: Record<string, number>;
  last: string | null;
  /** the last message of the chat ended with a question */
  open: boolean;
  greeted: boolean;
  summarised: boolean;
}

export const newState = (pageLang: ChatLang): ChatState => ({
  pageLang, lang: null, topic: null, wanted: [], aspect: null, vertical: null, expect: null, asked: {}, details: {},
  used: {}, last: null, open: false, greeted: false, summarised: false,
});

// ---------- words ----------

const strip = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ς/g, 'σ');

const JOIN: [RegExp, string][] = [
  [/\be[\s-]?shop/g, 'eshop'], [/\be[\s-]commerce/g, 'ecommerce'], [/\bweb[\s-]site/g, 'website'],
  [/\bchat[\s-]bot/g, 'chatbot'], [/\ba\.i\.?(?![a-z])/g, 'ai'], [/\be[\s-]mail/g, 'email'],
  [/\bgoogle[\s-](play|pay|maps?|ads|business)/g, 'google$1'], [/\bapp[\s-]store/g, 'appstore'],
  [/\bapple[\s-]pay/g, 'applepay'], [/\bc#/g, 'csharp'], [/\bc\+\+/g, 'cplusplus'], [/\bux\s*\/\s*ui\b/g, 'uxui'],
];

const normalise = (text: string) => {
  let s = strip(text);
  for (const [from, to] of JOIN) s = s.replace(from, to);
  // "gia sas" is a greeting, "gia ena site" is not
  s = s.replace(/^(?:gia|για)(?=\s*(?:$|[,!.])|\s+(?:sas|sou|σασ|σου)(?:$|[\s,!.]))/, 'γεια');
  return s.replace(/[^a-z0-9α-ω@]+/g, ' ').trim();
};

const SOUND: Record<string, string> = {
  α: 'a', β: 'f', γ: 'g', δ: 'd', ε: 'e', ζ: 'z', η: 'i', θ: '8', ι: 'i', κ: 'k', λ: 'l', μ: 'm', ν: 'n', ξ: 'x', ο: 'o',
  π: 'p', ρ: 'r', σ: 's', τ: 't', υ: 'i', φ: 'f', χ: 'x', ψ: 'ps', ω: 'o',
};
const single = (s: string) => s.replace(/(.)\1+/g, '$1');

/** how a Greek word sounds, so that spelling mistakes and greeklish meet at the same key */
const soundGreek = (w: string) =>
  single(
    w.replace(/μπ/g, 'b').replace(/ντ/g, 'd').replace(/γκ|γγ/g, 'g').replace(/ου/g, 'u').replace(/αι/g, 'e')
      .replace(/ει|οι|υι/g, 'i').replace(/αυ/g, 'af').replace(/ευ/g, 'ef').replace(/[α-ω]/g, (c) => SOUND[c] ?? c),
  );

/** the same key for a Greek word written in Latin letters; `h` and `b` stand for two letters each */
const soundLatin = (w: string): string[] => {
  const base = w.replace(/th/g, '8').replace(/ch|kh|ks|3/g, 'x').replace(/ph/g, 'f').replace(/ou|oy/g, 'U')
    .replace(/au|av/g, 'af').replace(/eu|ev|ey/g, 'ef').replace(/ei|oi|yi/g, 'i').replace(/ai/g, 'e').replace(/mp/g, 'B')
    .replace(/nt/g, 'd').replace(/gk|gg|ng/g, 'g').replace(/[yu]/g, 'i').replace(/w/g, 'o').replace(/v/g, 'f').replace(/[cq]/g, 'k');
  let keys = [''];
  for (const c of base) {
    const options = c === 'h' ? ['i', 'x'] : c === 'b' ? ['f', 'b'] : [c === 'U' ? 'u' : c === 'B' ? 'b' : c];
    keys = keys.length > 8 ? keys.map((k) => k + options[0]) : keys.flatMap((k) => options.map((o) => k + o));
  }
  return keys.map(single);
};

const isGreek = (s: string) => /[α-ω]/.test(s);

// ---------- lexicon ----------

interface Pattern { raw: string; sound: string | null; stem: boolean }

const pattern = (token: string): Pattern => {
  const stem = token.endsWith('*');
  const raw = strip(stem ? token.slice(0, -1) : token);
  return { raw, sound: isGreek(raw) && raw.length > 3 ? soundGreek(raw) : null, stem };
};
const compile = (list: string): Pattern[][] =>
  list.split(',').map((entry) => entry.trim()).filter(Boolean).map((entry) => entry.split(/\s+/).map(pattern));

const concepts = Object.entries(lexicon).map(([id, list]) => ({ id, entries: compile(list) }));
const trades = verticals.map(({ id, words: list }) => ({ id, entries: compile(list) }));

const vocabulary = [...new Map(
  [...concepts, ...trades].flatMap((c) => c.entries.flat()).map((p) => [p.raw + (p.stem ? '*' : ''), p] as const),
).values()];
const exact = new Set(vocabulary.map((p) => p.raw));
const stems = vocabulary.filter((p) => p.stem);
/** never guessed from a misspelling: a wrong guess here would offend or alarm */
const SENSITIVE = new Set(['insult', 'crisis', 'threat', 'complaint']);
const repairable = vocabulary.filter((p) =>
  p.raw.length >= (p.stem ? 7 : 5)
  && !concepts.some((c) => SENSITIVE.has(c.id) && c.entries.some((e) => e.some((x) => x.raw === p.raw))));

// ---------- the message ----------

interface Token { raw: string; sounds: string[] }

const hits = (value: string, target: string, stem: boolean) => (stem ? value.startsWith(target) : value === target);
const fits = (t: Token, p: Pattern) =>
  hits(t.raw, p.raw, p.stem) || (p.sound !== null && t.sounds.some((s) => hits(s, p.sound as string, p.stem)));

/** words of an entry in order, with at most one other word between them */
const contains = (tokens: Token[], entry: Pattern[]) =>
  tokens.some((first, start) => {
    if (!fits(first, entry[0])) return false;
    let at = start;
    for (const p of entry.slice(1)) {
      if (tokens[at + 1] && fits(tokens[at + 1], p)) at += 1;
      else if (tokens[at + 2] && fits(tokens[at + 2], p)) at += 2;
      else return false;
    }
    return true;
  });

/** edits (insert, delete, replace, swap) between two words, given up above `max` */
const distance = (a: string, b: string, max: number) => {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let before: number[] = [];
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) next[j] = Math.min(next[j], before[j - 2] + 1);
    }
    before = row;
    row = next;
  }
  return row[b.length];
};

/** the known word a mistyped one was meant to be */
const repair = (t: Token): Token => {
  let best = { d: 3, size: 0, raw: '' };
  for (const p of repairable) {
    // Greek is compared with Greek, Latin with Latin, and greeklish by its sound
    const same = isGreek(t.raw) === isGreek(p.raw);
    const target = same ? p.raw : p.sound;
    if (!target || target.length < 5) continue;
    for (const form of same ? [t.raw] : t.sounds) {
      if (form[0] !== target[0] || form.length < 5) continue;
      const max = target.length >= 10 ? 2 : 1;
      const cuts = p.stem ? [target.length - 1, target.length, target.length + 1] : [form.length];
      for (const cut of cuts) {
        const d = distance(form.slice(0, cut), target, max);
        if (d <= max && (d < best.d || (d === best.d && target.length > best.size))) best = { d, size: target.length, raw: p.raw };
      }
    }
  }
  return best.raw ? { raw: best.raw, sounds: [] } : t;
};

const GREEKLISH = new Set('thelw thelo tha na kai ke gia ti pws pos poso posa kanei kanete einai mia ena enan den mou sas mporeite mporw mporo eimai eiste exw exo echo exete echete apo sto sth sthn stin ths tis twn ton thn tin pou poy eisai geia gia kalispera kalimera kalhspera kalhmera mas moy opws alla mono pote poia poios yparxei iparxei xreiazomai ftiaxnete ftiaksete ftiaxete thelei theloume selida istoselida efarmogh efarmogi mporei epikoinwnia tilefwno thlefwno euxaristw eyxaristw nai oxi ohi se me'.split(' '));
const ENGLISH = new Set('the a an i you is are do does what how can my for of and it we your need want with have hello hi hey hii good please thanks thank much price prices cost costs when where who why which would could about help yes no not services pricing build make long many this that like start work contact phone im am looking quote speak happy new year merry christmas bonjour vous je est merci salut hola gracias ciao grazie guten ich danke hallo'.split(' '));

const detect = (raw: string[], state: ChatState): ChatLang | 'greeklish' => {
  if (raw.some(isGreek)) return 'el';
  const latin = raw.filter((w) => /[a-z]/.test(w));
  const greeklish = latin.filter((w) => GREEKLISH.has(w)).length;
  const english = latin.filter((w) => ENGLISH.has(w)).length;
  if (greeklish > english) return 'greeklish';
  if (english > greeklish) return 'en';
  const known = (w: string) => exact.has(w) || stems.some((p) => w.startsWith(p.raw));
  const heard = (w: string) => w.length > 3 && soundLatin(w).some((s) => vocabulary.some((p) => p.sound && p.raw.length > 3 && hits(s, p.sound, p.stem)));
  if (latin.some((w) => !known(w) && heard(w))) return 'greeklish';
  return (state.lang ?? state.pageLang) === 'el' ? 'greeklish' : 'en';
};

const tokenise = (text: string, greeklish: boolean): Token[] =>
  normalise(text).split(' ').filter(Boolean).map((raw) => {
    const greek = isGreek(raw);
    // A correctly written word is itself and nothing that merely sounds like it (μέλη, μέλι)
    if (exact.has(raw) || stems.some((p) => raw.startsWith(p.raw))) return { raw, sounds: [] };
    // Short words sound like too many others; only πως/πώς/πός is worth the risk
    const sounds = greek ? (raw.length > 3 ? [soundGreek(raw)] : []) : greeklish ? soundLatin(raw) : [];
    if (raw === 'ποσ') return { raw: 'πωσ', sounds };
    if (!greek && greeklish && raw.length <= 4) {
      const short = SHORT[raw];
      if (short) return { raw: short, sounds: [] };
    }
    const token = { raw, sounds };
    const understood = sounds.some((s) => vocabulary.some((p) => p.sound && hits(s, p.sound, p.stem)));
    return raw.length < 5 || understood || /\d|@/.test(raw) || COMMON.has(raw) || LEAVE.test(raw) ? token : repair(token);
  });

/** greeklish for the little words that entries are made of */
const SHORT: Record<string, string> = {
  ti: 'τι', pws: 'πωσ', pos: 'πωσ', pou: 'που', poy: 'που', na: 'να', tha: 'θα', gia: 'για', sas: 'σασ', mas: 'μασ', me: 'με', se: 'σε',
  sto: 'στο', sth: 'στη', sthn: 'στην', stin: 'στην', to: 'το', h: 'η', i: 'η', den: 'δεν', mou: 'μου', moy: 'μου', sou: 'σου', soy: 'σου',
  apo: 'απο', ap: 'απο', kai: 'και', ke: 'και', san: 'σαν', ena: 'ενα', mia: 'μια', nai: 'ναι', oxi: 'οχι', ohi: 'οχι', dyo: 'δυο', duo: 'δυο',
  geia: 'γεια', eisa: 'εισαι', ths: 'τησ', tis: 'τησ', thn: 'την', tin: 'την', ton: 'τον', exw: 'εχω', exo: 'εχω', ola: 'ολα', ti8a: 'τι',
};
/** everyday words that must not be "corrected" into something else */
const COMMON = new Set('καποιοσ καποια καποιο καποιον κατι αυτοσ αυτη αυτο αυτον αυτην αυτα εκεινο ειναι ειμαι ειμαστε ηταν υπαρχει υπαρχουν μεταξυ επισησ επειδη οταν οπωσ οποτε μονο παντα πρεπει καθολου λοιπον γιατι ακομα ακομη δηλαδη περιπτωση there these their other every still again first think would should could after before people thing things something anything business greece company from where which about shall going getting really very'.split(' '));

const LEAVE = /^(επισκεπτ|επισκεψ|εσωτερικ|καθημεριν|κρατα$|εμεισ$|λεπτα$|ποιουσ$|χωρεσ$|χωροσ$|απαιτησ)/;
const DATE = /^(μεχρι|εωσ|ωσ|πριν|mexri|by|until|before)\s.*(ιανουαρ|φεβρουαρ|μαρτι|απριλι|μαιο|ιουνι|ιουλι|αυγουστ|σεπτεμβρ|οκτωβρ|νοεμβρ|δεκεμβρ|καλοκαιρ|πασχα|χριστουγ|january|february|march|april|may|june|july|august|september|october|november|december|summer|easter|christmas)/;
const APPS = /εφαρμογ|efarmog|\bapps?\b|application|android|αντροιντ|\bios\b|iphone/;
const EXPLICIT_SEO = /\bseo\b|σεο|\brank|κατατα|οργανικ|organic/;
const UX = /\bux|\bui\b|figma|wireframe/;
const MONEY = /κοστ|τιμ[ηεω]|χρεω|χρημα|λεφτα|kost|timi|times|lefta|xrimata|cost|price|much|charge/;
const QUESTION = /^(τι|πωσ|ποσο|ποσα|ποσοι|ποσεσ|ποσον|ποτε|που|ποιοσ|ποια|ποιο|ποιοι|ποιεσ|γιατι|μπορειτε|μπορω|μπορουμε|μπορει|κανετε|εχετε|ειστε|εισαι|υπαρχει|γινεται|γινονται|αναλαμβανετε|φτιαχνετε|ti|pws|pos|poso|posa|pote|pou|poios|poia|poio|giati|mporeite|mporw|kanete|exete|eiste|eisai|ginetai|ftiaxnete|what|how|when|where|who|why|which|can|could|do|does|is|are|will|would|should)(\s|$)/;

interface Unit { concepts: Set<string>; trade: string | null; question: boolean; tokens: Token[]; size: number }

const read = (text: string, greeklish: boolean, asksSomething: boolean): Unit => {
  const tokens = tokenise(text, greeklish);
  const found = new Set(concepts.filter((c) => c.entries.some((e) => contains(tokens, e))).map((c) => c.id));
  const plain = normalise(text);
  const question = asksSomething || QUESTION.test(plain);

  // Words that mean something else in company
  if (/\d\s*[+*×]\s*\d/.test(text)) found.add('math');
  if (/👍|👌|✅|💪/u.test(text)) found.add('yes');
  if (/\bsell|πουλ[αηω]|\bpoul/.test(plain) && /online|ιντερνετ|διαδικτυ|ηλεκτρονικα|internet|diadikt/.test(plain)) found.add('t_eshop');
  // "I want a portfolio" asks for a website, not for our work
  if (found.has('want') && /portfolio|πορτφολιο/.test(plain) && !/σασ( |$)|δειτε|δω |δειξ|your|see|show/.test(plain)) {
    found.delete('examples');
    found.add('t_web');
  }
  if (found.has('want') && found.has('t_eshop')) found.delete('responsive');
  if (!question) found.delete('versus');
  if (found.has('time') && !MONEY.test(plain)) found.delete('price');
  if (found.has('examples') && !found.has('want')) found.delete('make');
  if (APPS.test(plain)) found.delete('responsive');
  else if (found.has('responsive')) found.delete('t_app');
  if (/\bweb ?(app|εφαρμογ|efarmog)/.test(plain)) found.delete('t_app');
  if (found.has('t_seo') && !EXPLICIT_SEO.test(plain) && found.has('make') && (found.has('t_web') || found.has('t_eshop'))) found.delete('t_seo');
  if (found.has('t_design') && !UX.test(plain) && topics.some((t) => t.id !== 't_design' && found.has(t.id))) found.delete('t_design');
  if (found.has('isbot') || found.has('botname') || found.has('botmaker')) ['t_ai', 't_chatbot'].forEach((c) => found.delete(c));
  return { concepts: found, trade: trades.find((v) => v.entries.some((e) => contains(tokens, e)))?.id ?? null, question, tokens, size: tokens.length };
};

// ---------- answers ----------

const compileRule = (rule: Faq) => ({
  rule,
  groups: rule.when.split('+').map((g) => ({ not: g[0] === '!', any: g.replace('!', '').split('|') })),
});
const faqRules = faq.map(compileRule);
const smallRules = small.map(compileRule);
type Rule = (typeof faqRules)[number];

const matches = (r: Rule, found: Set<string>) => r.groups.every((g) => g.any.some((c) => found.has(c)) !== g.not);
const weight = (r: Rule) => r.rule.p ?? r.groups.filter((g) => !g.not).length * 10;
const bestOf = (rules: Rule[], found: Set<string>) =>
  rules.filter((r) => matches(r, found)).sort((a, b) => weight(b) - weight(a))[0] as Rule | undefined;

const topicOf = (id: string | null) => topics.find((t) => t.id === id);
/** a website is part of these anyway, so it is not a second service */
const COVERS_WEB = ['t_eshop', 't_booking', 't_redesign', 't_seo', 't_menu', 't_chatbot', 't_saas'];
const topicsIn = (found: Set<string>): Topic[] => {
  const list = topics.filter((t) => found.has(t.id));
  return list.filter((t) => t.id !== 't_web' || !list.some((o) => COVERS_WEB.includes(o.id)));
};

/** is what we say about this kind of business also an answer about this service? */
const suits = (trade: string, topic: string) =>
  trade === 'startup' || topic === 't_web' || topic === 't_redesign'
  || (topic === 't_booking' && !['law', 'accounting', 'build', 'trades', 'fashion', 'handmade', 'products', 'shop', 'ngo', 'creative'].includes(trade))
  || (topic === 't_eshop' && ['fashion', 'handmade', 'products'].includes(trade))
  || (topic === 't_menu' && trade === 'food')
  || (topic === 't_app' && ['gym', 'delivery'].includes(trade));

const LEVEL = { project: 14, longProject: 20, aspect: 16.5, more: 15, trade: 12.5, intro: 8, tradeOnly: 7 };
/** what a visitor may say instead of answering our question */
const INTERRUPT = ['price', 'time', 'quote', 'contact', 'phone', 'human', 'callback', 'isbot', 'insult', 'threat', 'crisis', 'inject', 'wrong', 'thanks', 'bye',
  'later', 'examples', 'whyus', 'joke', 'howareyou', 'hackreq', 'sendit', 'expensive', 'cheap', 'discount', 'hello'];
const CONTACT_IDS = ['contact', 'phone', 'email', 'phoneAndEmail', 'where', 'hours'];

const EMAIL = /[^\s@<>()]+@[^\s@<>()]+\.[a-z]{2,}/i;
const PHONE = /(?:\+|00)?\d(?:[\s().-]?\d){9,13}/;
const LINK = /(?:https?:\/\/|www\.)\S+|\b[a-z0-9-]{2,}\.(?:gr|com|eu|net|org|shop|store|io|app|site|online|info)\b\S*/i;
const NAME = /(?:με λένε|με λενε|ονομάζομαι|ονομαζομαι|το όνομά μου είναι|me lene|my name is|i am called)\s+([\p{L}]{2,20})/iu;
const clean = (s: string) => s.replace(/\s+/g, ' ').replace(/[[\]()*<>{}]/g, '').trim().slice(0, 140);

/** Answers `text` and returns the reply with the updated state of the conversation. */
export function reply(previous: ChatState, text: string): { text: string; lang: ChatLang; state: ChatState } {
  const s: ChatState = structuredClone(previous);
  const email = EMAIL.test(text);
  const phone = PHONE.test(text);
  const link = !email && LINK.test(text);
  const body = text.replace(EMAIL, ' ').replace(PHONE, ' ').replace(LINK, ' ');

  const heard = detect(normalise(body).split(' ').filter(Boolean), s);
  const greeklish = heard === 'greeklish';
  const lang: ChatLang = heard === 'en' ? 'en' : 'el';
  s.lang = lang;

  const pick = (id: string, options: string | string[]) => {
    const list = Array.isArray(options) ? options : [options];
    const n = s.used[id] ?? 0;
    s.used[id] = n + 1;
    return list[n % list.length];
  };
  const line = (id: keyof typeof lines) => pick(id, lines[id][lang]);
  // "Great!" would be tactless after "my website is not showing up"
  const cheer = () => (/(^| )(δεν|den|προβλημα|βοηθεια|not|isn|doesn|problem|help|bad)( |$)/.test(normalise(text)) ? '' : line('want'));
  const topic = () => topicOf(s.topic);
  const join = (...parts: (string | false | null | undefined)[]) => parts.filter(Boolean).join(' ');
  const asksAlready = (out: string) => /[?;]\s*$/.test(out);

  const summaryRows = () => {
    const rows: [string, string][] = [];
    const names = s.wanted.map((id) => topicOf(id)?.[lang].name).filter(Boolean);
    if (names.length) rows.push([words[lang].service, names.join(', ')]);
    (Object.keys(asks) as AskId[]).forEach((id) => {
      const value = s.details[id];
      if (value) rows.push([asks[id].label[lang], value]);
    });
    if (s.details.note) rows.push([words[lang].note, s.details.note]);
    return rows;
  };
  const readyMail = () => {
    const w = words[lang];
    const content = [w.intro, '', ...summaryRows().map(([k, v]) => `${k}: ${v}`), '', w.outro, ''].join('\r\n');
    const encode = (v: string) => encodeURIComponent(v).replace(/[()']/g, (c) => `%${c.charCodeAt(0).toString(16)}`);
    return `[${w.ready}](mailto:info@devtaskhub.com?subject=${encode(w.subject)}&body=${encode(content)})`;
  };
  const summary = () => {
    s.summarised = true;
    s.expect = null;
    return `${line('summary')}\n\n${summaryRows().map(([k, v]) => `- **${k}:** ${v}`).join('\n')}\n\n${line('send')}`;
  };

  /** the next question about the project, or an open one when we do not know the service */
  const nextAsk = (): string => {
    const t = topic();
    if (!t) return line('open');
    if (s.summarised) return '';
    const id = t.asks.find((a) => !s.details[a] && (s.asked[a] ?? 0) < 2 && s.expect !== a) ?? null;
    if (!id) return '';
    s.asked[id] = (s.asked[id] ?? 0) + 1;
    s.expect = id;
    return asks[id][lang];
  };
  const withAsk = (out: string) => (asksAlready(out) ? out : join(out, nextAsk()));

  // ----- what was said -----
  const parts = body.split(/(?<=[.!?;\u037e\n])\s+|\n+/).filter((p) => /[\p{L}\d]/u.test(p));
  const whole = read(body, greeklish, /[?;\u037e]/.test(body));
  const units = parts.length > 1 ? parts.map((p) => read(p, greeklish, /[?;\u037e]\s*$/.test(p))) : [whole];
  const has = (c: string) => whole.concepts.has(c);

  // "about how much, then?" after we talked about cost
  if (has('ballpark') && s.aspect === 'price' && !/\d/.test(body)) whole.concepts.add('price');

  const mentioned = topicsIn(whole.concepts);
  const newTrade = whole.trade && whole.trade !== s.vertical ? whole.trade : null;
  if (whole.trade) {
    s.vertical = whole.trade;
    s.details.business ??= verticals.find((v) => v.id === whole.trade)?.name[lang];
  }
  const remember = (list: Topic[]) => {
    if (!list.length) return;
    s.topic = list[0].id;
    if (s.summarised && !s.wanted.includes(list[0].id)) s.summarised = false;
    list.forEach((t) => { if (!s.wanted.includes(t.id)) s.wanted.push(t.id); });
  };
  const tradeLine = () => {
    const v = verticals.find((o) => o.id === newTrade);
    return v ? v[lang] : '';
  };

  const say = (r: Rule) => {
    const { id, ask } = r.rule;
    const repeated = s.last === id && !Array.isArray(r.rule[lang]);
    const out = join(repeated && line('again'), pick(id, r.rule[lang]));
    if (id === 'botname') s.expect = 'name';
    return { id, out: ask ? withAsk(out) : out };
  };

  /** best answer for one question, or null */
  const answer = (u: Unit): { id: string; out: string } | null => {
    const c = u.concepts;
    const here = topicsIn(c);
    const rule = bestOf(faqRules, c);
    const top = rule ? weight(rule) : 0;
    if (rule && top >= 38) return say(rule);
    const place = ['where', 'hours'].map((id) => faqRules.find((r) => r.rule.id === id) as Rule).filter((r) => matches(r, c));
    if (rule && place.length && CONTACT_IDS.includes(rule.rule.id)) {
      const all = [...new Set([rule, ...place])];
      if (all.length > 1) return { id: rule.rule.id, out: all.map((r) => say(r).out).join('\n\n') };
    }

    const follow = u.size <= 6 && here.length > 0 && !c.has('want') && !['price', 'time', 'examples', 'more', 'include', 'quote'].some((a) => c.has(a))
      && /^(και|kai|and|για|gia|for|αν|what about|how about)/.test(u.tokens.map((t) => t.raw).join(' '));
    const price = c.has('price') || (c.has('quote') && here.length > 0) || (follow && s.aspect === 'price');
    const time = c.has('time') || (follow && s.aspect === 'time');

    if ((price || time) && top < LEVEL.aspect) {
      remember(here);
      const t = topic();
      s.aspect = price ? 'price' : 'time';
      const id = `${t?.id ?? 'any'}:${price ? 'price' : ''}${time ? 'time' : ''}`;
      const again = s.last === id;
      const texts = [
        price && (t && !again ? t[lang].price : line('price')),
        time && (t && !(again && !price) ? t[lang].time : line('time')),
        price && line('quote'),
      ];
      const contact = CONTACT_IDS.map((cid) => faqRules.find((r) => r.rule.id === cid) as Rule).find((r) => matches(r, c));
      const out = join(...texts);
      return { id, out: contact ? `${out}\n\n${say(contact).out}` : withAsk(out) };
    }

    const wants = c.has('want') || c.has('make');
    const project = here.length > 0 && wants && !c.has('problem') ? (u.size >= 12 && !u.question ? LEVEL.longProject : LEVEL.project) : 0;
    const more = c.has('more') || c.has('include') ? (here.length || s.topic ? LEVEL.more : 0) : 0;
    const intro = here.length ? (newTrade ? LEVEL.trade : LEVEL.intro) : 0;
    const level = Math.max(project, more, intro);

    if (rule && top >= level && !(rule.rule.id === 'consult' && newTrade)) {
      if (here.length) remember(here);
      if (rule.rule.id.startsWith('examples') || (rule.rule.id === 'since' && u.trade)) {
        s.aspect = 'examples';
        const field = verticals.find((v) => v.id === u.trade)?.[lang];
        if (field && u.trade !== 'startup') return { id: 'examples', out: field.includes('](') || u.trade === 'gym' ? join(field, line('portfolio')) : line('noSample') };
      }
      return say(rule);
    }
    if (more && more === level) {
      if (here.length) remember(here);
      const t = topic() as Topic;
      return { id: `${t.id}:more`, out: withAsk(t[lang].more) };
    }
    if (level > 0) {
      remember(here);
      const t = here[0];
      if (here.length > 1) {
        return { id: 'several', out: `${line(here.length === 2 ? 'both' : 'several')}\n\n${here.slice(0, 5).map((o) => `- **${o[lang].name}:** ${o[lang].one}`).join('\n')}\n\n${nextAsk()}`.trim() };
      }
      const seen = s.used[t.id] ?? 0;
      const base = pick(t.id, [t[lang].intro, t[lang].more]);
      if (newTrade && suits(newTrade, t.id)) return { id: t.id, out: withAsk(join(cheer(), tradeLine())) };
      const plain = base.replace(/^(Ναι|Yes), (.)/, (_, __, first: string) => first.toUpperCase());
      const open = /^(τι|πωσ|ποι|ποσ|που|what|which|how|where)/.test(u.tokens[0]?.raw ?? '');
      return { id: t.id, out: withAsk(open ? plain : u.question || (!c.has('want') && (c.has('can') || c.has('make'))) ? base : join(!seen && cheer(), plain)) };
    }
    if (u.trade && newTrade) return { id: `trade:${u.trade}`, out: s.topic ? withAsk(tradeLine()) : join(tradeLine(), line('whichService')) };
    return null;
  };

  // ----- choosing the reply -----
  const finish = (id: string, out: string) => {
    s.last = id;
    const filled = out
      .replace(/\{ready\}/g, readyMail)
      .replace(/\{(tel|mail|form)\}/g, (_, key: string) => filler[lang][key]);
    s.open = /[?;]\s*$/.test(filled);
    return { text: filled, lang, state: s };
  };

  // A greeting is returned once, in the words it came in
  let hello = '';
  if (has('hello') && !s.greeted && whole.size > 2) {
    const plain = normalise(body);
    hello = lang === 'en'
      ? /good morning/.test(plain) ? 'Good morning!' : /good evening/.test(plain) ? 'Good evening!' : 'Hello!'
      : /καλημερ|kal[ih]mer/.test(plain) ? 'Καλημέρα!' : /καλησπερ|kal[ih]sper/.test(plain) ? 'Καλησπέρα!' : 'Γεια σου!';
  }
  if (has('hello')) s.greeted = true;
  const reply1 = (id: string, out: string) => finish(id, join(hello, out));

  const urgent = bestOf(faqRules, whole.concepts);
  if (urgent && weight(urgent) >= 38) return finish(urgent.rule.id, say(urgent).out);

  const name = text.match(NAME)?.[1];
  const greetName = () => pick('name', lines.name[lang]).replace('{name}', name ?? clean(text));
  if (name && whole.size <= 7 && !whole.question && !mentioned.length) {
    s.expect = null;
    return finish('name', withAsk(greetName()));
  }

  if (email || phone) {
    remember(mentioned);
    return reply1('details', line('details'));
  }
  if (link && s.expect !== 'site' && !whole.question && !mentioned.length) return reply1('link', line('link'));

  // An answer to the question we asked
  const interrupted = whole.question || INTERRUPT.some(has) || (has('more') && whole.size <= 4 && s.expect !== 'products');
  if (s.expect && !interrupted) {
    const expect = s.expect;
    if (expect === 'name') {
      s.expect = null;
      if (whole.size <= 2 && !mentioned.length && !has('no') && !has('yes')) return finish('name', withAsk(greetName()));
    } else {
      const strong = bestOf(faqRules, whole.concepts);
      // A new service with "I want" starts over; anything else is the answer
      const changes = has('want') && mentioned.some((t) => t.id !== s.topic && t.id !== 't_web') && expect !== 'feature' && expect !== 'channel';
      if (!changes && !(strong && weight(strong) >= 21 && !(expect === 'platforms' && strong.rule.id === 'onecode'))) {
        const dunno = has('dunno');
        if (!dunno) {
          const known = expect === 'business' && whole.trade ? verticals.find((v) => v.id === whole.trade)?.name[lang] : null;
          const bare = whole.size <= 2 ? (has('no') ? 'no' : has('yes') ? 'yes' : null) : null;
          s.details[DATE.test(normalise(body)) ? 'deadline' : expect] = known ?? (bare && yesNo[expect]?.[lang][bare]) ?? clean(text);
        } else s.asked[expect] = 2;
        s.expect = null;
        const ack = dunno ? line('ackDunno') : tradeLine() || line('ack');
        const next = nextAsk();
        const answered = topic()?.asks.filter((a) => s.details[a]).length ?? 0;
        if (!next && !s.summarised && answered > 0) return finish('summary', newTrade ? `${ack}\n\n${summary()}` : summary());
        return finish('ack', join(ack, next));
      }
    }
  }

  if (has('sendit')) return s.wanted.length || Object.keys(s.details).length ? finish('summary', summary()) : reply1('sendEmpty', line('sendEmpty'));

  // Several questions in one message are answered one by one
  const questions = units.filter((u) => u.question);
  if (questions.length) remember(mentioned);
  const replies: { id: string; out: string }[] = [];
  for (const u of questions.length ? questions.slice(0, 3) : [whole]) {
    const r = answer(u);
    if (r && !replies.some((o) => o.id === r.id)) replies.push(r);
  }
  if (!replies.length && questions.length) {
    const r = answer(whole);
    if (r) replies.push(r);
  }
  if (replies.length) {
    // Only the last one may end with our question
    return reply1(replies[replies.length - 1].id, replies.map((r) => r.out).join('\n\n'));
  }

  const talk = bestOf(smallRules, whole.concepts);
  if (talk && whole.size <= 12) {
    const alone = talk.rule.id === 'hello' ? s.used.hello ?? 0 : 1;
    const out = say(talk).out;
    const plain = normalise(body);
    if (!alone && lang === 'el' && /καλημερ|kal[ih]mer/.test(plain)) return finish('hello', out.replace('Γεια σου!', 'Καλημέρα!'));
    if (!alone && lang === 'el' && /καλησπερ|kal[ih]sper/.test(plain)) return finish('hello', out.replace('Γεια σου!', 'Καλησπέρα!'));
    return finish(talk.rule.id, out);
  }

  if (has('dunno')) return finish('dunno', withAsk(line('ackDunno')));
  if (has('yes') && whole.size <= 4) return finish('yes', s.topic && !s.summarised ? withAsk(line('ack')) : line('yes'));
  if (has('no') && whole.size <= 4) return finish('no', line('no'));
  if (has('want') && !whole.question) return reply1('wantWhat', line('wantWhat'));

  if (whole.question && whole.size > 0) return reply1('unknown', line('unknown'));
  if (previous.open && whole.size > 0 && /[aeiouyαεηιουω]/.test(normalise(body)) && previous.last !== 'unclear') {
    s.details.note = clean(text);
    return reply1('noted', withAsk(line('noted')));
  }
  return reply1('unclear', line('unclear'));
}
