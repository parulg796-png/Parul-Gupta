import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  SERVICE_OFFERS,
  type OfferCategory,
  type ServiceOffer,
} from '../data/portfolioData';

const CATEGORY_TABS: { id: OfferCategory; label: string }[] = [
  { id: 'all', label: 'All Offerings' },
  { id: 'coaching', label: '1:1 Coaching' },
  { id: 'workshops', label: 'Workshops' },
  { id: 'advisory', label: 'Keynotes' },
];

interface OfferingsViewProps {
  category: OfferCategory;
  onCategoryChange: (category: OfferCategory) => void;
  onBookOffer: (offerTitle: string) => void;
}

export function OfferingsView({
  category,
  onCategoryChange,
  onBookOffer,
}: OfferingsViewProps) {
  const filtered =
    category === 'all'
      ? SERVICE_OFFERS
      : SERVICE_OFFERS.filter((o) => o.category === category);

  const [selectedId, setSelectedId] = useState<string>(SERVICE_OFFERS[0].id);
  const activeOffer: ServiceOffer =
    filtered.find((o) => o.id === selectedId) ?? filtered[0];

  return (
    <section className="mx-auto flex h-full w-full max-w-[1200px] flex-col px-5 py-5 lg:px-8 lg:py-6">
      {/* Header row + clean filter tabs */}
      <div className="flex flex-col gap-3 pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[12px] font-medium tracking-[0.04em] text-[#6B5B8C]">
            Coaching, Workshops &amp; Keynotes
          </p>
          <h2 className="mt-1 font-display text-[26px] leading-[1.1] font-bold tracking-[-0.03em] text-[#17191E] sm:text-[32px]">
            Types of Offerings
          </h2>
        </div>

        <div className="inline-flex w-fit flex-wrap rounded-xl border border-[#DFE3EA] bg-white p-1">
          {CATEGORY_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                onCategoryChange(tab.id);
                const nextList =
                  tab.id === 'all'
                    ? SERVICE_OFFERS
                    : SERVICE_OFFERS.filter((o) => o.category === tab.id);
                if (nextList[0]) setSelectedId(nextList[0].id);
              }}
              className={`rounded-lg px-3 py-1.5 text-[12.5px] font-semibold transition ${
                category === tab.id
                  ? 'bg-[#17191E] text-white'
                  : 'text-[#555C6B] hover:text-[#17191E]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Master-detail single-viewport layout */}
      <div className="reveal-soft grid min-h-0 flex-1 grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: Compact offerings selector list */}
        <div className="flex flex-col gap-2 overflow-y-auto pr-0.5 lg:col-span-5">
          {filtered.map((offer) => {
            const isSelected = offer.id === activeOffer.id;
            return (
              <button
                key={offer.id}
                type="button"
                onClick={() => setSelectedId(offer.id)}
                className={`flex flex-col rounded-xl border px-4 py-3.5 text-left transition ${
                  isSelected
                    ? 'border-[#6B5B8C] bg-[#F1EDF7]'
                    : 'border-[#DFE3EA] bg-white hover:border-[#C9BBE3]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="font-mono font-medium text-[#6B5B8C] tabular-nums">
                    {offer.index}
                  </span>
                  <span className="text-[#555C6B]">
                    {offer.format} · {offer.duration}
                  </span>
                </div>
                <p className="mt-1.5 font-display text-[15.5px] font-bold leading-snug text-[#17191E]">
                  {offer.title}
                </p>
              </button>
            );
          })}
        </div>

        {/* Right: Detailed offering card */}
        <div className="flex flex-col justify-between overflow-y-auto rounded-2xl border border-[#DFE3EA] bg-white p-6 lg:col-span-7 lg:p-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EBEEF3] pb-3.5">
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6B5B8C]">
                {activeOffer.format} · {activeOffer.duration}
              </span>
              <span className="text-[12px] font-medium text-[#555C6B]">
                {activeOffer.investment}
              </span>
            </div>

            <h3 className="mt-4 font-display text-[22px] leading-[1.2] font-bold tracking-[-0.025em] text-[#17191E] sm:text-[26px]">
              {activeOffer.title}
            </h3>

            <p className="mt-3 text-[14.5px] leading-[1.65] text-[#555C6B]">
              {activeOffer.summary}
            </p>

            <div className="mt-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#555C6B]">
                What&rsquo;s Included
              </p>
              <ul className="mt-2.5 space-y-2">
                {activeOffer.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[13.5px] text-[#17191E]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#6B5B8C]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-2 border-t border-[#EBEEF3] pt-4 sm:grid-cols-2">
              {activeOffer.agenda.map((step) => (
                <div key={step.time} className="rounded-lg bg-[#F6F7F9] px-3 py-2.5">
                  <p className="font-mono text-[10.5px] font-medium text-[#6B5B8C]">
                    {step.time}
                  </p>
                  <p className="mt-0.5 text-[13px] font-semibold text-[#17191E]">
                    {step.topic}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#EBEEF3] pt-4">
            <span className="text-[12.5px] text-[#555C6B]">
              Best for: <span className="font-medium text-[#17191E]">{activeOffer.bestFor}</span>
            </span>
            <button
              type="button"
              onClick={() => onBookOffer(activeOffer.title)}
              className="inline-flex items-center gap-2 rounded-xl bg-[#17191E] px-5 py-2.5 text-[13px] font-semibold text-white transition hover:bg-[#6B5B8C]"
            >
              Inquire about this
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
