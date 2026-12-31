import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Copy, MoreVertical, RotateCcw } from 'lucide-react';
import '@fontsource-variable/mulish';
import avatar from '../assets/chat-avatar.webp';
import { useLanguage } from '../hooks/useLanguage';
import { labels, welcome } from '../data/chatbot/ui';
import { isExternal, isWeb, parseInline, plain } from '../data/pages/inline';
import { newState, reply, type ChatLang, type ChatState } from '../utils/chatEngine';

interface Message { from: 'bot' | 'user'; text: string; lang: ChatLang }
interface Talk { messages: Message[]; state: ChatState | null }

// The conversation lives in this tab only and is never sent anywhere. Raise the number when ChatState changes.
const KEY = 'dth-chat-1';
const load = (): Talk => {
  try {
    const saved = JSON.parse(sessionStorage.getItem(KEY) ?? 'null') as Talk | null;
    if (saved && Array.isArray(saved.messages)) return saved;
  } catch { /* blocked or damaged storage: start fresh */ }
  return { messages: [], state: null };
};
const save = (talk: Talk) => {
  try { sessionStorage.setItem(KEY, JSON.stringify(talk)); } catch { /* the chat still works, it is just not kept */ }
};

/** pieces that appear one after the other; a link or a bold phrase is never cut in half */
const pieces = (text: string) => text.match(/\s*(?:- )?(?:\*\*[^*]+\*\*\S*|\[[^\]]+\]\([^)\s]+\)\S*|\S+)/g) ?? [];
const readable = (text: string) => plain(text).replace(/\*\*/g, '');

const linkClass = 'rounded-sm font-semibold text-[#0b5cad] underline underline-offset-2 [overflow-wrap:anywhere] hover:text-[#083f78] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0b5cad]';

const Inline: React.FC<{ text: string; onNavigate: () => void }> = ({ text, onNavigate }) => {
  const { language } = useLanguage();
  return (
    <>
      {text.split('**').map((chunk, b) => {
        const parts = parseInline(chunk).map((part, i) => {
          if (!part.href) return <React.Fragment key={i}>{part.text}</React.Fragment>;
          // The guides exist in Greek only, outside the /en and /fr addresses
          if (isExternal(part.href) || (language !== 'el' && part.href.startsWith('/odigoi')))
            return <a key={i} href={part.href} className={linkClass} {...(isWeb(part.href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{part.text}</a>;
          return <Link key={i} to={part.href} onClick={onNavigate} className={linkClass}>{part.text}</Link>;
        });
        return b % 2 ? <strong key={b} className="font-bold">{parts}</strong> : <React.Fragment key={b}>{parts}</React.Fragment>;
      })}
    </>
  );
};

const Rich: React.FC<{ text: string; onNavigate: () => void }> = ({ text, onNavigate }) => (
  <>
    {text.split('\n\n').map((block, i) => {
      const rows = block.split('\n');
      return rows[0].startsWith('- ') ? (
        <ul key={i} className="my-1.5 list-disc space-y-1 pl-4 first:mt-0 last:mb-0">
          {rows.map((row, r) => <li key={r}><Inline text={row.replace(/^- /, '')} onNavigate={onNavigate} /></li>)}
        </ul>
      ) : (
        <p key={i} className="[&:not(:first-child)]:mt-2.5"><Inline text={block} onNavigate={onNavigate} /></p>
      );
    })}
  </>
);

const CopyButton: React.FC<{ text: string; lang: ChatLang }> = ({ text, lang }) => {
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (!done) return;
    const id = window.setTimeout(() => setDone(false), 1600);
    return () => window.clearTimeout(id);
  }, [done]);
  const label = done ? labels[lang].copied : labels[lang].copy;
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={() => { navigator.clipboard?.writeText(readable(text)).then(() => setDone(true), () => undefined); }}
      className="mt-0.5 flex h-6 w-6 items-center justify-center rounded text-black/70 hover:bg-black/5 hover:text-black focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0b5cad]"
    >
      {done ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="h-3 w-3" aria-hidden="true" />}
    </button>
  );
};

const BotBubble: React.FC<{ children: React.ReactNode; lang?: ChatLang }> = ({ children, lang }) => (
  <div className="flex w-fit max-w-[95%] gap-2.5 rounded-[14px] bg-[#f4f4f4] py-2 pl-4 pr-4 text-[15px] leading-6 text-black">
    <img src={avatar} alt="" width={24} height={24} className="mt-0.5 h-6 w-6 flex-shrink-0 rounded-full bg-[#e0e0e0] object-cover" />
    <div lang={lang} className="min-w-0 [overflow-wrap:break-word]">{children}</div>
  </div>
);

/** Window of the site chat. It looks like the chat visitors already knew; the answers come from utils/chatEngine.ts. */
const ChatPanel: React.FC<{ onNavigate: () => void }> = ({ onNavigate }) => {
  const { language } = useLanguage();
  const pageLang: ChatLang = language === 'el' ? 'el' : 'en';
  const t = labels[pageLang];

  const [talk, setTalk] = useState<Talk>(load);
  const [draft, setDraft] = useState('');
  const [menu, setMenu] = useState(false);
  /** how many pieces of the last answer are visible; 'typing' before the first one, null when all of it is */
  const [shown, setShown] = useState<number | 'typing' | null>(null);

  const list = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const menuBox = useRef<HTMLDivElement>(null);
  const atBottom = useRef(true);

  const { messages } = talk;
  const last = messages[messages.length - 1];

  useEffect(() => {
    // On a phone this would open the keyboard over the welcome
    if (window.matchMedia('(min-width: 640px) and (hover: hover)').matches) input.current?.focus();
  }, []);

  // The answer "is written" after a short pause, a few words at a time
  useEffect(() => {
    if (shown === null || !last) return;
    const total = pieces(last.text).length;
    const id = window.setTimeout(
      () => setShown((n) => {
        const next = (typeof n === 'number' ? n : 0) + Math.max(1, Math.ceil(total / 45));
        return next >= total ? null : next;
      }),
      shown === 'typing' ? 650 + Math.min(750, last.text.length * 2) : 38,
    );
    return () => window.clearTimeout(id);
  }, [shown, last]);

  useLayoutEffect(() => {
    if (list.current && atBottom.current) list.current.scrollTop = list.current.scrollHeight;
  }, [messages.length, shown]);

  useLayoutEffect(() => {
    const el = input.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 112)}px`;
  }, [draft]);

  useEffect(() => {
    if (!menu) return;
    const outside = (e: PointerEvent) => { if (!menuBox.current?.contains(e.target as Node)) setMenu(false); };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [menu]);

  const send = useCallback(() => {
    const text = draft.trim();
    if (!text) return;
    const answer = reply({ ...(talk.state ?? newState(pageLang)), pageLang }, text);
    const next: Talk = {
      messages: [...talk.messages, { from: 'user', text, lang: answer.lang }, { from: 'bot', text: answer.text, lang: answer.lang }],
      state: answer.state,
    };
    save(next);
    atBottom.current = true;
    setTalk(next);
    setShown('typing');
    setDraft('');
  }, [draft, talk, pageLang]);

  const restart = () => {
    const empty: Talk = { messages: [], state: null };
    save(empty);
    setTalk(empty);
    setShown(null);
    setMenu(false);
    input.current?.focus();
  };

  return (
    <div className="flex h-full flex-col bg-white font-['Mulish_Variable',system-ui,sans-serif] text-black">
      <div className="flex h-16 flex-shrink-0 items-center gap-3 bg-[#4a90e2] px-3 text-white">
        <span className="relative flex-shrink-0">
          <img src={avatar} alt="" width={40} height={40} className="h-10 w-10 rounded-full bg-[#e0e0e0] object-cover" />
          <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-[#44f04b]" aria-hidden="true" />
        </span>
        <h2 className="flex-1 truncate font-['Mulish_Variable',system-ui,sans-serif] text-[17px] font-bold tracking-normal min-[360px]:text-[19px] text-white">{t.title}</h2>
        <div
          ref={menuBox}
          className="relative"
          onKeyDown={(e) => { if (menu && e.key === 'Escape') { e.stopPropagation(); setMenu(false); } }}
        >
          <button
            type="button"
            aria-label={t.menu}
            aria-expanded={menu}
            onClick={() => setMenu((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 transition-colors hover:bg-white/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <MoreVertical className="h-4 w-4" aria-hidden="true" />
          </button>
          {menu && (
            <button
              type="button"
              onClick={restart}
              className="absolute right-0 top-11 z-10 flex items-center gap-2 whitespace-nowrap rounded-xl bg-white px-4 py-3 text-[15px] text-black shadow-lg ring-1 ring-black/10 hover:bg-[#f4f4f4] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0b5cad]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              {t.restart}
            </button>
          )}
        </div>
      </div>

      <div
        ref={list}
        role="log"
        aria-live="off"
        aria-label={t.log}
        tabIndex={0}
        onScroll={(e) => { const el = e.currentTarget; atBottom.current = el.scrollHeight - el.scrollTop - el.clientHeight < 60; }}
        className="flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#4a90e2]"
      >
        <div>
          <BotBubble>{welcome[pageLang]}</BotBubble>
          <CopyButton text={welcome[pageLang]} lang={pageLang} />
        </div>
        {messages.map((m, i) => {
          if (m.from === 'user')
            return (
              <div key={i} className="flex justify-end">
                <p lang={m.lang} className="max-w-[85%] whitespace-pre-wrap rounded-[14px] bg-[#86d0fe] px-4 py-2 text-[15px] leading-6 text-black [overflow-wrap:anywhere]">
                  <span className="sr-only">{t.you}: </span>{m.text}
                </p>
              </div>
            );
          const writing = i === messages.length - 1 && shown !== null;
          if (writing && shown === 'typing')
            return (
              <div key={i} aria-hidden="true">
                <BotBubble>
                  <span className="flex h-6 items-center gap-1.5">
                    {[0, 1, 2].map((d) => (
                      <motion.span
                        key={d}
                        className="h-2 w-2 rounded-full bg-[#0170ef]"
                        initial={{ opacity: 0.25 }}
                        animate={{ opacity: [0.25, 1, 0.25] }}
                        transition={{ duration: 1, repeat: Infinity, delay: d * 0.18 }}
                      />
                    ))}
                  </span>
                </BotBubble>
              </div>
            );
          return (
            <div key={i}>
              <BotBubble lang={m.lang}>
                <Rich text={writing ? pieces(m.text).slice(0, shown as number).join('') : m.text} onNavigate={onNavigate} />
              </BotBubble>
              {!writing && <CopyButton text={m.text} lang={pageLang} />}
            </div>
          );
        })}
      </div>

      {/* Screen readers hear the whole answer once, not word by word */}
      <div role="status" lang={last?.lang} className="sr-only">
        {shown === 'typing' ? t.typing : shown === null && last?.from === 'bot' ? readable(last.text) : ''}
      </div>

      <form
        className="mx-3 mt-2 flex sm:mx-4 flex-shrink-0 items-end gap-2 rounded-[14px] bg-[#f0f2f5] p-1 focus-within:ring-2 focus-within:ring-[#4a90e2]"
        onSubmit={(e) => { e.preventDefault(); send(); }}
      >
        <textarea
          ref={input}
          rows={1}
          value={draft}
          maxLength={600}
          aria-label={t.placeholder}
          placeholder={t.placeholder}
          enterKeyHint="send"
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); send(); }
          }}
          className="min-h-[44px] flex-1 resize-none border-0 bg-transparent px-3 py-2.5 text-base leading-6 text-black placeholder:overflow-hidden placeholder:text-ellipsis placeholder:whitespace-nowrap placeholder:text-[14px] placeholder:text-[#5b6472] sm:text-[15px] sm:placeholder:text-[15px] focus:outline-none focus:ring-0"
        />
        <button
          type="submit"
          aria-label={t.send}
          className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-[#038eff] text-white transition-colors hover:bg-[#0170ef] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#083f78] focus-visible:ring-offset-2"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true"><path d="M2.5 20.5v-6.4L11 12 2.5 9.9V3.5L22 12z" /></svg>
        </button>
      </form>
      <p className="flex-shrink-0 py-2 text-center text-xs text-black">
        DevTaskHub | {t.read}{' '}
        <Link to="/terms" onClick={onNavigate} className="rounded-sm font-bold hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0b5cad]">{t.privacy}</Link>
      </p>
    </div>
  );
};

export default ChatPanel;
