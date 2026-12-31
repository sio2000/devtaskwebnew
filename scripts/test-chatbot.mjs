// Checks the site chat: node scripts/test-chatbot.mjs   (add --show to print every answer)
// 1. the data: every rule points to existing concepts, both languages exist, no prices, no broken links
// 2. real questions, in Greek, English, greeklish and with typos, get the answer they should
import { readFileSync } from 'node:fs';
import { lexicon } from '../src/data/chatbot/lexicon.ts';
import { faq, small } from '../src/data/chatbot/faq.ts';
import { asks, topics } from '../src/data/chatbot/topics.ts';
import { verticals } from '../src/data/chatbot/verticals.ts';
import { filler, labels, lines, welcome, words } from '../src/data/chatbot/ui.ts';
import { newState, reply } from '../src/utils/chatEngine.ts';

const show = process.argv.includes('--show');
const errors = [];
const fail = (m) => errors.push(m);

// ---------- 1. data ----------
const concepts = new Set(Object.keys(lexicon));
const ids = new Set();
for (const f of [...faq, ...small]) {
  if (ids.has(f.id)) fail(`double id: ${f.id}`);
  ids.add(f.id);
  for (const c of f.when.split(/[+|]/)) if (!concepts.has(c.replace('!', ''))) fail(`${f.id}: unknown concept "${c}"`);
}
for (const t of topics) {
  if (!concepts.has(t.id)) fail(`topic without words: ${t.id}`);
  t.asks.forEach((a) => asks[a] || fail(`${t.id}: unknown ask ${a}`));
}

const texts = [];
const collect = (where, v, lang) => {
  if (typeof v === 'string') texts.push({ where, lang, v });
  else if (Array.isArray(v)) v.forEach((x) => collect(where, x, lang));
  else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) collect(`${where}.${k}`, x, k === 'el' || k === 'en' ? k : lang);
};
[...faq, ...small].forEach((f) => { collect(f.id, { el: f.el, en: f.en }); if (!f.el?.length || !f.en?.length) fail(`${f.id}: a language is missing`); });
topics.forEach((t) => collect(t.id, { el: t.el, en: t.en }));
verticals.forEach((v) => collect(v.id, { el: v.el, en: v.en, name: v.name }));
collect('ui', { asks, labels, lines, welcome, words });

const app = readFileSync(new URL('../src/App.tsx', import.meta.url), 'utf8');
const guides = readFileSync(new URL('../src/data/pages/index.ts', import.meta.url), 'utf8');
for (const { where, lang, v } of texts) {
  if (/[–—]| - /.test(v)) fail(`${where}: dash as punctuation: ${v.slice(0, 60)}`);
  if (/€|\bευρώ\b|\beuros?\b|\$/i.test(v)) fail(`${where}: price: ${v.slice(0, 60)}`);
  const plain = v.replace(/\]\([^)]*\)/g, ']').replace(/\[[^\]]*\]/g, '');
  if (lang === 'en' && /[α-ωά-ώ]/i.test(plain)) fail(`${where}: Greek in the English text: ${plain.slice(0, 80)}`);
  if (lang === 'el' && !/[α-ω]/i.test(plain) && plain.trim().length > 25) fail(`${where}: not Greek: ${plain.slice(0, 60)}`);
  for (const [, href] of v.matchAll(/\]\(([^)]+)\)/g)) {
    if (href.startsWith('/') && !app.includes(`"${href}"`) && !guides.includes(href.split('/').pop())) fail(`${where}: no such page ${href}`);
    if (!/^(\/|https:\/\/|tel:|mailto:)/.test(href)) fail(`${where}: odd link ${href}`);
  }
  for (const [, key] of v.matchAll(/\{(\w+)\}/g)) if (!filler.el[key] && !['ready', 'name'].includes(key)) fail(`${where}: unknown {${key}}`);
}

// ---------- 2. questions ----------
// [message, expected id of the answer (or a list), language, page language]
const Q = readFileSync(new URL('./chatbot-questions.txt', import.meta.url), 'utf8')
  .split(/\r?\n/).filter((l) => l.trim() && !l.startsWith('#'));
let passed = 0;
for (const row of Q) {
  const [message, expected, lang = 'el', page = 'el'] = row.split('|').map((x) => x.trim());
  const r = reply(newState(page), message.replace(/\\n/g, '\n'));
  const ok = expected.split(',').includes(r.state.last) && r.lang === lang;
  if (ok) passed += 1;
  else fail(`"${message}" gave ${r.state.last} (${r.lang}), expected ${expected} (${lang})`);
  if (/\{\w+\}|undefined|\[object/.test(r.text)) fail(`"${message}": unfilled text: ${r.text}`);
  if (show) console.log(`\n> ${message}\n[${r.state.last}] ${r.text}`);
}

// ---------- 3. conversations ----------
const talk = (page, messages) => {
  let state = newState(page);
  return messages.map((m) => {
    const r = reply(state, m);
    state = r.state;
    if (show) console.log(`\n>> ${m}\n[${state.last}] ${r.text}`);
    return { id: state.last, ...r };
  });
};
const expect = (name, turns, wanted) => wanted.forEach((w, i) => {
  if (w === null) return;
  const ok = w instanceof RegExp ? w.test(turns[i].text) : turns[i].id === w;
  if (!ok) fail(`${name}, turn ${i + 1}: expected ${w}, got ${turns[i].id}: ${turns[i].text.slice(0, 160)}`);
});

expect('site for a restaurant', talk('el', ['καλησπέρα, θέλω μια ιστοσελίδα', 'για εστιατόριο', 'από το μηδέν', 'έχω μόνο λογότυπο', 'ευχαριστώ πολύ']),
  [/Καλησπέρα!.*είδους επιχείρηση/s, /εστίασης/, 'ack', /Υπηρεσία:\*\* Ιστοσελίδα[\s\S]*Εστίαση[\s\S]*μηδέν[\s\S]*mailto:/, 'thanks']);
expect('question during the intake', talk('el', ['θέλω ένα eshop', 'πόσο κοστίζει;', 'γύρω στα 50', 'πουλάω ρούχα']),
  ['t_eshop', 't_eshop:price', 'ack', /ρούχα/]);
expect('follow-ups', talk('el', ['πόσο κοστίζει μια ιστοσελίδα;', 'και για εφαρμογή;', 'και σε πόσο καιρό;', 'πες μου περισσότερα']),
  ['t_web:price', 't_app:price', 't_app:time', 't_app:more']);
expect('language change', talk('el', ['γεια', 'do you build mobile apps?', 'και πόσο κάνουν;']), ['hello', 't_app', 't_app:price']);
expect('does not know', talk('en', ['I need an app', 'not sure', 'both', 'in the summer']), ['t_app', /No problem/, 'ack', 'summary']);
expect('name', talk('el', ['πώς σε λένε;', 'Γιώργος', 'με λένε Μαρία']), ['botname', /Χάρηκα, Γιώργος/, /Χάρηκα, Μαρία/]);
expect('repeats', talk('el', ['τηλέφωνο;', 'τηλέφωνο;', 'asdfgh', 'qwrtp', 'zxcvb']), ['phone', 'phone', 'unclear', 'unclear', 'unclear']);
{
  const [a, b] = talk('el', ['γεια', 'γεια']);
  if (a.text === b.text) fail('the same greeting twice');
}

console.log(`${faq.length + small.length} answers, ${topics.length} services, ${verticals.length} kinds of business, ${concepts.size} concepts`);
console.log(`${passed}/${Q.length} questions as expected`);
if (errors.length) {
  console.error(`\n${errors.length} problems:\n- ${errors.join('\n- ')}`);
  process.exit(1);
}
console.log('OK');
