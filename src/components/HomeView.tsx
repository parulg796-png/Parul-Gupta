import { ArrowRight, MessageSquare, Sparkles } from 'lucide-react';
import type { AppView } from '../types/app';
import type { OfferCategory } from '../data/portfolioData';

interface HomeViewProps {
  onNavigate: (view: AppView) => void;
  onExploreCategory: (category: OfferCategory) => void;
}

const HIGHLIGHTS: {
  index: string;
  title: string;
  detail: string;
  category: OfferCategory;
}[] = [
  {
    index: '01',
    title: '1:1 AI Coaching',
    detail: 'Private sessions & sprints tailored to your real week.',
    category: 'coaching',
  },
  {
    index: '02',
    title: 'Team Workshops',
    detail: 'Hands-on labs, virtual or in-person worldwide.',
    category: 'workshops',
  },
  {
    index: '03',
    title: 'Keynotes & Advisory',
    detail: 'IIT Delhi · IIEX Bangkok · IIL USA — and global stages.',
    category: 'advisory',
  },
];

export function HomeView({ onNavigate, onExploreCategory }: HomeViewProps) {
  return (
    <section className="mx-auto flex h-full w-full max-w-[960px] flex-col items-center justify-center px-5 py-8 text-center lg:px-8">
      <div className="reveal-soft flex w-full flex-col items-center">
        <p className="text-[12px] font-medium tracking-[0.04em] text-[#555C6B]">
          Parul Gupta · Senior AI &amp; Data Officer · Author · Speaker · AI Coach
        </p>

        <h1 className="headline-balance mt-4 font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.03] font-bold tracking-[-0.038em] text-[#17191E]">
          AI coaching, built
          <br />
          around <span className="text-[#6B5B8C]">real work.</span>
        </h1>

        <p className="mt-5 max-w-[56ch] text-[15.5px] leading-[1.62] text-[#555C6B] sm:text-[16.5px]">
          Parul Gupta is an author, international speaker, and AI coach with 8+ years in
          Business Analysis and AI—helping individuals, leaders, and global teams move
          from overwhelm to calm, practical everyday impact.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('offerings')}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#17191E] px-6 text-[13.5px] font-semibold text-white transition hover:bg-[#6B5B8C]"
          >
            Explore Offerings
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('ask')}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#DFE3EA] bg-white px-5 text-[13.5px] font-semibold text-[#17191E] transition hover:border-[#6B5B8C] hover:bg-[#F1EDF7] hover:text-[#544572]"
          >
            <MessageSquare className="h-4 w-4 text-[#6B5B8C]" aria-hidden="true" />
            Ask AI
          </button>
          <button
            type="button"
            onClick={() => onNavigate('lab')}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#DFE3EA] bg-white px-5 text-[13.5px] font-semibold text-[#17191E] transition hover:border-[#6B5B8C] hover:bg-[#F1EDF7] hover:text-[#544572]"
          >
            <Sparkles className="h-4 w-4 text-[#6B5B8C]" aria-hidden="true" />
            Try AI Lab
          </button>
        </div>

        {/* Clean 3-column summary strip linking directly into Offerings */}
        <div className="mt-12 grid w-full grid-cols-1 divide-y divide-[#DFE3EA] border-t border-[#DFE3EA] text-left sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {HIGHLIGHTS.map((item) => (
            <button
              key={item.index}
              type="button"
              onClick={() => onExploreCategory(item.category)}
              className="group flex flex-col justify-between gap-2 px-1 py-5 transition hover:bg-white/60 sm:px-6"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-medium text-[#6B5B8C] tabular-nums">
                  {item.index}
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-[#555C6B] opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" aria-hidden="true" />
              </div>
              <div>
                <p className="font-display text-[15.5px] font-bold text-[#17191E]">
                  {item.title}
                </p>
                <p className="mt-1 text-[13px] leading-[1.5] text-[#555C6B]">
                  {item.detail}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
