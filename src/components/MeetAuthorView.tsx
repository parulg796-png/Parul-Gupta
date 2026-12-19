import { ArrowRight, BookOpen } from 'lucide-react';
import { BOOK_EXCERPT, IMAGES } from '../data/portfolioData';
import { EditorialImage } from './EditorialImage';

interface MeetAuthorViewProps {
  onOpenBooking: () => void;
  onNavigateToSpeak: () => void;
}

const HIGHLIGHTS = [
  { label: '8+ Years', detail: 'Business Analysis & AI' },
  { label: 'Stages', detail: 'IIT Delhi · IIEX Bangkok · IIL USA' },
  { label: 'Author & Coach', detail: 'Practical, human-centered AI' },
];

export function MeetAuthorView({
  onOpenBooking,
  onNavigateToSpeak,
}: MeetAuthorViewProps) {
  return (
    <section className="mx-auto grid h-full w-full max-w-[1200px] grid-cols-1 gap-8 px-5 py-6 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-8">
      {/* Left: Concise author story + global speaking credentials */}
      <div className="reveal-soft flex flex-col justify-center lg:col-span-6">
        <p className="text-[12px] font-medium tracking-[0.04em] text-[#6B5B8C]">
          Meet Your Author
        </p>
        <h2 className="headline-balance mt-2 font-display text-[clamp(2rem,4vw,3.1rem)] leading-[1.08] font-bold tracking-[-0.032em] text-[#17191E]">
          Analytical rigor,
          <br />
          unmistakably <span className="text-[#6B5B8C]">human.</span>
        </h2>

        <p className="mt-5 text-[15px] leading-[1.68] text-[#555C6B]">
          I&rsquo;m Parul—a Senior AI &amp; Data Officer with 8+ years in business analysis,
          data strategy, and applied AI. My work bridges executive rooms and everyday teams:
          clearing away friction so people can return to judgment, kindness, and meaningful work.
        </p>

        <p className="mt-3 text-[15px] leading-[1.68] text-[#555C6B]">
          Shaped by resilience, curiosity, and zero jargon, my writing and coaching help smart
          people move forward with calm confidence.
        </p>

        <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-[#DFE3EA] pt-5 sm:grid-cols-3">
          {HIGHLIGHTS.map((item) => (
            <div key={item.label}>
              <dt className="font-display text-[15px] font-bold text-[#17191E]">
                {item.label}
              </dt>
              <dd className="mt-1 text-[12px] leading-[1.45] text-[#555C6B]">
                {item.detail}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-7 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onOpenBooking}
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#17191E] px-5 text-[13px] font-semibold text-white transition hover:bg-[#6B5B8C]"
          >
            Work with Parul
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onNavigateToSpeak}
            className="inline-flex h-10 items-center rounded-xl border border-[#DFE3EA] bg-white px-5 text-[13px] font-semibold text-[#17191E] transition hover:border-[#6B5B8C] hover:bg-[#F1EDF7] hover:text-[#544572]"
          >
            Ask a question
          </button>
        </div>
      </div>

      {/* Right: Real author portrait + concise book excerpt */}
      <div className="reveal-soft flex flex-col gap-4 lg:col-span-6">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#DFE3EA] bg-[#EBEEF3] shadow-[0_18px_45px_-28px_rgba(23,25,30,0.24)]">
          <EditorialImage
            src={IMAGES.authorPortrait}
            alt="Parul — Author portrait"
            fallbackTitle="Parul"
            priority
            className="h-full w-full object-cover object-[55%_18%]"
          />
        </div>

        <article className="rounded-2xl border border-[#DFE3EA] bg-white p-6 shadow-[0_18px_45px_-28px_rgba(23,25,30,0.2)]">
          <div className="flex items-center gap-2 border-b border-[#EBEEF3] pb-3 text-[12px] font-semibold text-[#6B5B8C]">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <span>{BOOK_EXCERPT.chapter}</span>
          </div>

          <h3 className="mt-3.5 font-display text-[18px] leading-[1.25] font-bold tracking-[-0.02em] text-[#17191E]">
            {BOOK_EXCERPT.title}
          </h3>

          <p className="mt-2.5 text-[14px] leading-[1.65] text-[#3B404C]">
            {BOOK_EXCERPT.paragraphs[0]} {BOOK_EXCERPT.paragraphs[1]}
          </p>
        </article>
      </div>
    </section>
  );
}
