import { useState } from 'react';
import { ArrowRight, Image, Compass as CompassIcon, Maximize2 } from 'lucide-react';
import { IMAGES, RESPONSIBLE_AI_COMPASS } from '../data/portfolioData';
import { EditorialImage } from './EditorialImage';

interface CompassViewProps {
  selectedPillarTitle: string;
  onSelectPillar: (title: string) => void;
  onTryInLab: () => void;
  onExpandPhoto: (photo: { src: string; title: string; note: string }) => void;
}

const NODE_ANGLES = [-90, -45, 0, 45, 90, 135, 180, -135];

export function CompassView({
  selectedPillarTitle,
  onSelectPillar,
  onTryInLab,
  onExpandPhoto,
}: CompassViewProps) {
  const [surfaceMode, setSurfaceMode] = useState<'dial' | 'stage'>('dial');

  const activeIndex = Math.max(
    0,
    RESPONSIBLE_AI_COMPASS.findIndex(
      (p) => p.title.toLowerCase() === selectedPillarTitle.toLowerCase(),
    ),
  );
  const active = RESPONSIBLE_AI_COMPASS[activeIndex];
  const activeAngle = NODE_ANGLES[activeIndex];

  return (
    <section className="mx-auto grid h-full w-full max-w-[1280px] grid-cols-1 gap-6 px-5 py-5 lg:grid-cols-12 lg:items-center lg:gap-8 lg:px-8">
      {/* Left: Interactive 8-pillar SVG dial OR real IIEX stage photo */}
      <div className="reveal-soft flex flex-col gap-3 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-[12px] font-medium tracking-[0.04em] text-[#6B5B8C]">
              Presented at IIEX Asia Pacific · Bangkok
            </p>
            <h2 className="mt-0.5 font-display text-[26px] leading-[1.1] font-bold tracking-[-0.03em] text-[#17191E] sm:text-[30px]">
              Responsible AI Compass
            </h2>
          </div>

          <div className="inline-flex rounded-xl border border-[#DFE3EA] bg-white p-1">
            <button
              type="button"
              onClick={() => setSurfaceMode('dial')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[12px] font-semibold transition ${
                surfaceMode === 'dial' ? 'bg-[#17191E] text-white' : 'text-[#555C6B] hover:text-[#17191E]'
              }`}
            >
              <CompassIcon className="h-3.5 w-3.5" aria-hidden="true" />
              Interactive Dial
            </button>
            <button
              type="button"
              onClick={() => setSurfaceMode('stage')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[12px] font-semibold transition ${
                surfaceMode === 'stage' ? 'bg-[#17191E] text-white' : 'text-[#555C6B] hover:text-[#17191E]'
              }`}
            >
              <Image className="h-3.5 w-3.5" aria-hidden="true" />
              Bangkok Slide
            </button>
          </div>
        </div>

        <div className="relative flex h-[380px] items-center justify-center overflow-hidden rounded-2xl border border-[#DFE3EA] bg-white p-4 lg:h-[min(64vh,520px)]">
          {surfaceMode === 'dial' ? (
            <div className="relative h-full w-full max-w-[480px]">
              <svg
                viewBox="0 0 400 400"
                className="h-full w-full select-none"
                aria-hidden="true"
              >
                <circle cx="200" cy="200" r="145" fill="none" stroke="#EBEEF3" strokeWidth="1.2" />
                <circle cx="200" cy="200" r="102" fill="none" stroke="#DFE3EA" strokeWidth="1" strokeDasharray="3 5" />
                <circle cx="200" cy="200" r="46" fill="#F1EDF7" stroke="#C9BBE3" strokeWidth="1.2" />
                <line x1="200" y1="55" x2="200" y2="345" stroke="#EBEEF3" strokeWidth="1" />
                <line x1="55" y1="200" x2="345" y2="200" stroke="#EBEEF3" strokeWidth="1" />
                <g
                  transform={`rotate(${activeAngle + 90} 200 200)`}
                  className="transition-transform duration-300 ease-out"
                >
                  <polygon points="200,82 193,200 207,200" fill="#6B5B8C" />
                  <polygon points="200,248 195,200 205,200" fill="#DFE3EA" />
                </g>
                <circle cx="200" cy="200" r="6" fill="#17191E" />
                <text
                  x="200"
                  y="204"
                  textAnchor="middle"
                  className="fill-[#544572] font-mono text-[9px] font-medium"
                  dy="28"
                >
                  {active.point}
                </text>
              </svg>

              {RESPONSIBLE_AI_COMPASS.map((pillar, idx) => {
                const rad = (NODE_ANGLES[idx] * Math.PI) / 180;
                const radiusPct = 40;
                const xPct = 50 + radiusPct * Math.cos(rad);
                const yPct = 50 + radiusPct * Math.sin(rad);
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => onSelectPillar(pillar.title)}
                    style={{ left: `${xPct}%`, top: `${yPct}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border px-3 py-1.5 text-[11.5px] font-semibold transition sm:text-[12px] ${
                      isActive
                        ? 'z-10 border-[#6B5B8C] bg-[#17191E] text-white shadow-md'
                        : 'border-[#DFE3EA] bg-white text-[#17191E] hover:border-[#6B5B8C] hover:bg-[#F1EDF7] hover:text-[#544572]'
                    }`}
                  >
                    {pillar.title}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="relative h-full w-full overflow-hidden rounded-xl bg-[#EBEEF3]">
              <EditorialImage
                src={IMAGES.iiexStage}
                alt="Parul presenting the Responsible AI Compass slide at IIEX Asia Pacific in Bangkok"
                fallbackTitle="IIEX Asia Pacific — Stage Slide"
                className="h-full w-full object-contain"
              />
              <button
                type="button"
                onClick={() =>
                  onExpandPhoto({
                    src: IMAGES.iiexStage,
                    title: 'IIEX Asia Pacific — Responsible AI Compass',
                    note: 'Live presentation slide from Bangkok showing all eight trust pillars.',
                  })
                }
                className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-xl bg-white/95 px-3 py-2 text-[12px] font-semibold text-[#17191E] shadow-sm transition hover:bg-[#F1EDF7] hover:text-[#544572]"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                Expand full slide
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Right: Active pillar detail + fast 8-button selector */}
      <div className="reveal-soft flex flex-col justify-between gap-4 lg:col-span-5">
        <div className="rounded-2xl border border-[#DFE3EA] bg-white p-6">
          <div className="flex items-center justify-between font-mono text-[12px] text-[#6B5B8C] tabular-nums">
            <span>{active.point}</span>
            <span>0{activeIndex + 1} / 08</span>
          </div>
          <h3 className="mt-2 font-display text-[28px] leading-[1.12] font-bold tracking-[-0.03em] text-[#17191E]">
            {active.title}
          </h3>
          <p className="mt-3 text-[15px] leading-[1.6] text-[#555C6B]">
            {active.summary}
          </p>
          <button
            type="button"
            onClick={onTryInLab}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#17191E] px-4 py-2.5 text-[13px] font-semibold text-white transition hover:bg-[#6B5B8C]"
          >
            Try matching workflows in AI Lab
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-1.5">
          {RESPONSIBLE_AI_COMPASS.map((pillar, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => onSelectPillar(pillar.title)}
                className={`flex items-center justify-between rounded-xl border px-3 py-2 text-left text-[12.5px] font-medium transition ${
                  isActive
                    ? 'border-[#6B5B8C] bg-[#F1EDF7] font-semibold text-[#544572]'
                    : 'border-[#DFE3EA] bg-white text-[#555C6B] hover:border-[#C9BBE3] hover:text-[#17191E]'
                }`}
              >
                <span className="truncate">{pillar.title}</span>
                <span className="ml-2 font-mono text-[10.5px] opacity-70">{pillar.point}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
