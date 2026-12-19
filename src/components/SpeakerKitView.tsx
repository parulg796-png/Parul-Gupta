import { useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  Maximize2,
  Plus,
} from 'lucide-react';
import {
  EVENT_LOGISTICS,
  KEYNOTE_TOPICS,
  PRESS_ASSETS,
  SPEAKER_BIOS,
} from '../data/portfolioData';
import { EditorialImage } from './EditorialImage';

type KitTab = 'bios' | 'topics' | 'photos' | 'logistics';

const PLACEHOLDER_SLOTS = [
  { label: 'Resume & Career Arc', note: 'Drop in employers, roles & milestone dates' },
  { label: 'Published Book', note: 'Add official title, cover & excerpt link' },
  { label: 'Client & Audience Notes', note: 'Slot in verified feedback from teams & hosts' },
  { label: 'Additional Talks & Media', note: 'Link future stages, podcasts & reels' },
];

interface SpeakerKitViewProps {
  onInquireTopic: (topic: string) => void;
  onExpandPhoto: (photo: { src: string; title: string; note: string }) => void;
}

export function SpeakerKitView({ onInquireTopic, onExpandPhoto }: SpeakerKitViewProps) {
  const [tab, setTab] = useState<KitTab>('bios');
  const [activeBioId, setActiveBioId] = useState<'short' | 'medium' | 'intro'>('short');
  const [activeTopicId, setActiveTopicId] = useState(KEYNOTE_TOPICS[0].id);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const activeBio = SPEAKER_BIOS.find((b) => b.id === activeBioId) ?? SPEAKER_BIOS[0];
  const activeTopic = KEYNOTE_TOPICS.find((t) => t.id === activeTopicId) ?? KEYNOTE_TOPICS[0];

  const handleCopy = (text: string, key: string) => {
    void navigator.clipboard?.writeText(text);
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 1600);
  };

  return (
    <section className="mx-auto flex h-full w-full max-w-[1280px] flex-col px-5 py-5 lg:px-8 lg:py-6">
      <div className="flex flex-col gap-3 pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[12px] font-medium tracking-[0.04em] text-[#6B5B8C]">
            IIT Delhi · IIEX Bangkok · IIL USA
          </p>
          <h2 className="mt-1 font-display text-[26px] leading-[1.1] font-bold tracking-[-0.03em] text-[#17191E] sm:text-[30px]">
            Speaker Kit
          </h2>
        </div>

        <div className="inline-flex w-fit flex-wrap rounded-xl border border-[#DFE3EA] bg-white p-1">
          {[
            { id: 'bios' as const, label: 'Bios & Intro' },
            { id: 'topics' as const, label: 'Keynotes' },
            { id: 'photos' as const, label: 'Press Photos' },
            { id: 'logistics' as const, label: 'Logistics & Slots' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`rounded-lg px-3 py-1.5 text-[12.5px] font-semibold transition ${
                tab === item.id ? 'bg-[#17191E] text-white' : 'text-[#555C6B] hover:text-[#17191E]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="reveal-soft min-h-0 flex-1 overflow-y-auto rounded-2xl border border-[#DFE3EA] bg-white p-5 sm:p-6">
        {tab === 'bios' && (
          <div className="grid h-full grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="flex flex-col gap-2 lg:col-span-4">
              {SPEAKER_BIOS.map((bio) => (
                <button
                  key={bio.id}
                  type="button"
                  onClick={() => setActiveBioId(bio.id)}
                  className={`rounded-xl border px-4 py-3.5 text-left transition ${
                    activeBioId === bio.id
                      ? 'border-[#6B5B8C] bg-[#F1EDF7]'
                      : 'border-[#DFE3EA] bg-[#F6F7F9] hover:border-[#C9BBE3] hover:bg-white'
                  }`}
                >
                  <p className="font-display text-[15px] font-bold text-[#17191E]">
                    {bio.label}
                  </p>
                  <p className="mt-0.5 text-[12px] text-[#555C6B]">{bio.lengthNote}</p>
                </button>
              ))}
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-[#EBEEF3] bg-[#F6F7F9] p-5 lg:col-span-8 lg:p-7">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6B5B8C]">
                    {activeBio.label} · Ready to Copy
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(activeBio.text, activeBio.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#17191E] px-3 py-1.5 text-[12px] font-semibold text-white transition hover:bg-[#6B5B8C]"
                  >
                    {copiedKey === activeBio.id ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {copiedKey === activeBio.id ? 'Copied' : 'Copy text'}
                  </button>
                </div>
                <p className="mt-4 text-[16px] leading-[1.7] text-[#17191E] sm:text-[17px]">
                  {activeBio.text}
                </p>
              </div>
              <p className="mt-6 border-t border-[#DFE3EA] pt-3 text-[12px] text-[#555C6B]">
                Need a tailored introduction for your program? Use the inquiry form to reach Parul directly.
              </p>
            </div>
          </div>
        )}

        {tab === 'topics' && (
          <div className="grid h-full grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="flex flex-col gap-2 lg:col-span-5">
              {KEYNOTE_TOPICS.map((topic) => (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => setActiveTopicId(topic.id)}
                  className={`rounded-xl border px-4 py-3.5 text-left transition ${
                    activeTopicId === topic.id
                      ? 'border-[#6B5B8C] bg-[#F1EDF7]'
                      : 'border-[#DFE3EA] bg-[#F6F7F9] hover:border-[#C9BBE3] hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[11px] text-[#6B5B8C] tabular-nums">
                    <span>{topic.index}</span>
                    <span>{topic.format.split('·')[1]?.trim() ?? 'Keynote'}</span>
                  </div>
                  <p className="mt-1 font-display text-[15.5px] font-bold text-[#17191E]">
                    {topic.title}
                  </p>
                  <p className="mt-0.5 text-[12.5px] text-[#555C6B]">{topic.subtitle}</p>
                </button>
              ))}
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-[#EBEEF3] bg-[#F6F7F9] p-5 lg:col-span-7 lg:p-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6B5B8C]">
                  {activeTopic.format}
                </p>
                <h3 className="mt-1.5 font-display text-[22px] font-bold tracking-[-0.025em] text-[#17191E]">
                  {activeTopic.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#555C6B]">
                  {activeTopic.summary}
                </p>

                <div className="mt-5 space-y-2 border-t border-[#DFE3EA] pt-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#555C6B]">
                    Key Takeaways
                  </p>
                  {activeTopic.takeaways.map((point, idx) => (
                    <div key={point} className="flex items-start gap-2.5 text-[13.5px] text-[#17191E]">
                      <span className="font-mono text-[11.5px] text-[#6B5B8C] tabular-nums">
                        0{idx + 1}
                      </span>
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-2">
                <span className="text-[12px] text-[#555C6B]">Best for: {activeTopic.audience}</span>
                <button
                  type="button"
                  onClick={() => onInquireTopic(`Keynote: ${activeTopic.title}`)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#17191E] px-4 py-2 text-[12.5px] font-semibold text-white transition hover:bg-[#6B5B8C]"
                >
                  Book this talk
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}

        {tab === 'photos' && (
          <div className="grid h-full grid-cols-1 gap-5 md:grid-cols-3">
            {PRESS_ASSETS.map((asset) => (
              <div
                key={asset.id}
                className="flex flex-col overflow-hidden rounded-xl border border-[#DFE3EA] bg-[#F6F7F9]"
              >
                <div className="relative h-[240px] w-full overflow-hidden bg-[#EBEEF3] lg:h-[min(40vh,300px)]">
                  <EditorialImage
                    src={asset.src}
                    alt={asset.title}
                    fallbackTitle={asset.title}
                    className={`h-full w-full ${asset.fitClass}`}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      onExpandPhoto({ src: asset.src, title: asset.title, note: asset.note })
                    }
                    className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg bg-white/95 px-2.5 py-1.5 text-[12px] font-semibold text-[#17191E] shadow-sm transition hover:bg-[#F1EDF7] hover:text-[#544572]"
                  >
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Full view
                  </button>
                </div>
                <div className="flex items-center justify-between gap-3 p-4">
                  <div className="min-w-0">
                    <p className="truncate font-display text-[14px] font-bold text-[#17191E]">
                      {asset.title}
                    </p>
                    <p className="text-[11.5px] text-[#555C6B]">{asset.dimensions}</p>
                  </div>
                  <a
                    href={asset.src}
                    download={asset.filename}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#17191E] px-2.5 py-1.5 text-[11.5px] font-semibold text-white transition hover:bg-[#6B5B8C]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    Save
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'logistics' && (
          <div className="grid h-full grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6B5B8C]">
                Stage &amp; Event Details
              </p>
              <dl className="mt-3 divide-y divide-[#EBEEF3] rounded-xl border border-[#EBEEF3] bg-[#F6F7F9]">
                {EVENT_LOGISTICS.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-3 sm:items-center"
                  >
                    <dt className="text-[12.5px] font-semibold text-[#555C6B]">{row.label}</dt>
                    <dd className="text-[13.5px] font-medium text-[#17191E] sm:col-span-2">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-dashed border-[#C9BBE3] bg-[#F1EDF7]/45 p-5 lg:col-span-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#544572]">
                  Placeholder Expansion Slots
                </p>
                <p className="mt-1.5 text-[13px] leading-[1.5] text-[#555C6B]">
                  Modular sections ready to plug in your additional experiences whenever you&rsquo;re ready:
                </p>
                <ul className="mt-4 space-y-2.5">
                  {PLACEHOLDER_SLOTS.map((slot) => (
                    <li
                      key={slot.label}
                      className="flex items-start gap-2.5 rounded-lg bg-white/90 px-3 py-2.5 text-[12.5px]"
                    >
                      <Plus className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6B5B8C]" aria-hidden="true" />
                      <div>
                        <p className="font-semibold text-[#17191E]">{slot.label}</p>
                        <p className="text-[11.5px] text-[#555C6B]">{slot.note}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
