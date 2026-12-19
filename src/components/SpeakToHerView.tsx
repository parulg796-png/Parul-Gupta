import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, ArrowUpRight, RotateCcw, Sparkles } from 'lucide-react';
import { CURATED_QA, matchCuratedAnswer } from '../data/staticAssistantData';
import type { AppView, AskMessage } from '../types/app';

interface SpeakToHerViewProps {
  messages: AskMessage[];
  setMessages: React.Dispatch<React.SetStateAction<AskMessage[]>>;
  onNavigate: (view: AppView) => void;
  onOpenBooking: () => void;
}

export function SpeakToHerView({
  messages,
  setMessages,
  onNavigate,
  onOpenBooking,
}: SpeakToHerViewProps) {
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const sendQuestion = (question: string) => {
    const cleaned = question.trim();
    if (!cleaned) return;

    const reply = matchCuratedAnswer(cleaned);
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: cleaned },
      {
        role: 'assistant',
        text: reply.answer,
        suggestedView: reply.suggestedView ?? null,
        suggestedLabel: reply.suggestedLabel ?? null,
      },
    ]);
    setInput('');
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendQuestion(input);
  };

  const handleJump = (view: AppView | 'book') => {
    if (view === 'book') {
      onOpenBooking();
    } else {
      onNavigate(view);
    }
  };

  return (
    <section className="mx-auto flex h-full w-full max-w-[1280px] flex-col gap-5 px-5 py-5 lg:grid lg:grid-cols-12 lg:gap-7 lg:px-8 lg:py-6">
      {/* Left: Curated Q&A quick starters */}
      <aside className="reveal-soft flex flex-col justify-between gap-4 lg:col-span-4 lg:border-r lg:border-[#DFE3EA] lg:pr-6">
        <div className="min-h-0 flex-1 overflow-y-auto">
          <p className="text-[12px] font-medium tracking-[0.04em] text-[#6B5B8C]">
            Curated Q&amp;A
          </p>
          <h2 className="mt-1.5 font-display text-[28px] leading-[1.12] font-bold tracking-[-0.03em] text-[#17191E]">
            Ask AI
          </h2>
          <p className="mt-2 text-[13.5px] leading-[1.58] text-[#555C6B]">
            Explore pre-written answers grounded in Parul&rsquo;s real coaching, workshops,
            speaking stages, and Responsible AI Compass—or type a topic below.
          </p>

          <div className="mt-4 flex flex-col gap-1.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#555C6B]">
              Popular Questions
            </p>
            <div className="flex flex-wrap gap-1.5 lg:flex-col">
              {CURATED_QA.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => sendQuestion(item.question)}
                  className="group flex items-center justify-between gap-2 rounded-xl border border-[#DFE3EA] bg-white px-3.5 py-2 text-left text-[12.5px] font-medium text-[#17191E] transition hover:border-[#6B5B8C] hover:bg-[#F1EDF7] hover:text-[#544572]"
                >
                  <span className="leading-snug">{item.question}</span>
                  <ArrowRight className="hidden h-3.5 w-3.5 shrink-0 opacity-40 transition group-hover:translate-x-0.5 group-hover:opacity-100 lg:block" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="hidden items-center justify-between border-t border-[#DFE3EA] pt-3.5 text-[12px] text-[#555C6B] lg:flex">
          <span>Static curated responses</span>
          <button
            type="button"
            onClick={() => setMessages([])}
            className="inline-flex items-center gap-1 font-semibold text-[#544572] transition hover:text-[#17191E]"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            Reset
          </button>
        </div>
      </aside>

      {/* Right: Clean single-viewport Q&A conversation panel */}
      <div className="reveal-soft flex min-h-[420px] flex-1 flex-col overflow-hidden rounded-2xl border border-[#DFE3EA] bg-white shadow-[0_14px_38px_-26px_rgba(23,25,30,0.2)] lg:col-span-8 lg:min-h-0">
        <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-5 py-5 sm:px-7">
          {messages.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-10 text-center">
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F1EDF7] text-[#6B5B8C]">
                <Sparkles className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <h3 className="font-display text-[19px] font-bold tracking-[-0.02em] text-[#17191E]">
                What would you like to know first?
              </h3>
              <p className="mt-1.5 max-w-[40ch] text-[13.5px] leading-[1.55] text-[#555C6B]">
                Select any question on the left or type a keyword like &ldquo;workshops&rdquo;,
                &ldquo;compass&rdquo;, &ldquo;stages&rdquo;, or &ldquo;coaching&rdquo;.
              </p>
            </div>
          ) : (
            messages.map((msg, idx) => (
              <div
                key={`${msg.role}-${idx}`}
                className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[86%] rounded-2xl px-4 py-3 text-[14px] leading-[1.6] whitespace-pre-wrap sm:max-w-[78%] ${
                    msg.role === 'user'
                      ? 'bg-[#17191E] text-white'
                      : 'border border-[#EBEEF3] bg-[#F6F7F9] text-[#17191E]'
                  }`}
                >
                  {msg.text}
                </div>
                {msg.role === 'assistant' && msg.suggestedView && msg.suggestedLabel && (
                  <button
                    type="button"
                    onClick={() => handleJump(msg.suggestedView!)}
                    className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#F1EDF7] px-3 py-1 text-[12px] font-semibold text-[#544572] transition hover:bg-[#6B5B8C] hover:text-white"
                  >
                    {msg.suggestedLabel}
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </button>
                )}
              </div>
            ))
          )}
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 border-t border-[#DFE3EA] bg-white p-3 sm:px-4"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about coaching, workshops, Compass, or speaking…"
            className="flex-1 rounded-xl bg-[#F6F7F9] px-4 py-2.5 text-[14px] text-[#17191E] placeholder:text-[#7A8190] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C9BBE3]"
          />
          {messages.length > 0 && (
            <button
              type="button"
              onClick={() => setMessages([])}
              aria-label="Reset conversation"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#DFE3EA] text-[#555C6B] transition hover:border-[#6B5B8C] hover:text-[#17191E] lg:hidden"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
          <button
            type="submit"
            disabled={!input.trim()}
            className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl bg-[#17191E] px-4 text-[13px] font-semibold text-white transition hover:bg-[#6B5B8C] disabled:opacity-45"
          >
            Ask
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </form>
      </div>
    </section>
  );
}
