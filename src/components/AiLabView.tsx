import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Check,
  Compass,
  Copy,
  Mic2,
  RefreshCw,
  Sparkles,
  Sun,
} from 'lucide-react';
import {
  SPARK_DECK_BY_MOOD,
  SPARK_MOODS,
  WORKFLOW_TEMPLATES,
  buildStaticKeynotePitch,
  matchWorkflowDiagnosis,
} from '../data/staticAssistantData';
import type {
  DiagnoseResult,
  KeynotePitchResult,
  LabMode,
} from '../types/app';

interface AiLabViewProps {
  mode: LabMode;
  setMode: (mode: LabMode) => void;
  onInspectPillar: (pillarTitle: string) => void;
  onSendKeynotePitch: (pitchSummary: string) => void;
}

export function AiLabView({
  mode,
  setMode,
  onInspectPillar,
  onSendKeynotePitch,
}: AiLabViewProps) {
  // Mode 1: Problem -> Workflow (static curated blueprints)
  const [role, setRole] = useState(WORKFLOW_TEMPLATES[0].role);
  const [problem, setProblem] = useState(WORKFLOW_TEMPLATES[0].problem);
  const [diagnoseResult, setDiagnoseResult] = useState<DiagnoseResult>(
    WORKFLOW_TEMPLATES[0].result,
  );

  // Mode 2: Keynote Pitcher (static tailored talk angles)
  const [audience, setAudience] = useState('Global product & research leaders');
  const [theme, setTheme] = useState('Building real trust with responsible AI');
  const [format, setFormat] = useState('Keynote (45 min)');
  const [pitchResult, setPitchResult] = useState<KeynotePitchResult>(() =>
    buildStaticKeynotePitch(
      'Global product & research leaders',
      'Building real trust with responsible AI',
      'Keynote (45 min)',
    ),
  );

  // Mode 3: Daily Spark (curated fixed deck per mood)
  const [mood, setMood] = useState<string>(SPARK_MOODS[0]);
  const [sparkIndex, setSparkIndex] = useState(0);

  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeSparkList = SPARK_DECK_BY_MOOD[mood] ?? SPARK_DECK_BY_MOOD[SPARK_MOODS[0]];
  const sparkResult = activeSparkList[sparkIndex % activeSparkList.length];

  const copyText = (text: string, id: string) => {
    void navigator.clipboard?.writeText(text);
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1600);
  };

  const handleDiagnose = (e: FormEvent) => {
    e.preventDefault();
    setDiagnoseResult(matchWorkflowDiagnosis(role, problem));
  };

  const handlePitch = (e: FormEvent) => {
    e.preventDefault();
    setPitchResult(buildStaticKeynotePitch(audience, theme, format));
  };

  return (
    <section className="mx-auto flex h-full w-full max-w-[1280px] flex-col px-5 py-5 lg:px-8 lg:py-6">
      <div className="flex flex-col gap-3 pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[12px] font-medium tracking-[0.04em] text-[#6B5B8C]">
            Static Interactive Toolkit
          </p>
          <h2 className="mt-1 font-display text-[26px] leading-[1.1] font-bold tracking-[-0.03em] text-[#17191E] sm:text-[30px]">
            AI Lab
          </h2>
        </div>

        <div className="inline-flex w-fit flex-wrap rounded-xl border border-[#DFE3EA] bg-white p-1">
          <button
            type="button"
            onClick={() => setMode('diagnose')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[12.5px] font-semibold transition ${
              mode === 'diagnose' ? 'bg-[#17191E] text-white' : 'text-[#555C6B] hover:text-[#17191E]'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Problem → Workflow
          </button>
          <button
            type="button"
            onClick={() => setMode('keynote')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[12.5px] font-semibold transition ${
              mode === 'keynote' ? 'bg-[#17191E] text-white' : 'text-[#555C6B] hover:text-[#17191E]'
            }`}
          >
            <Mic2 className="h-3.5 w-3.5" aria-hidden="true" />
            Keynote Pitcher
          </button>
          <button
            type="button"
            onClick={() => setMode('spark')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[12.5px] font-semibold transition ${
              mode === 'spark' ? 'bg-[#17191E] text-white' : 'text-[#555C6B] hover:text-[#17191E]'
            }`}
          >
            <Sun className="h-3.5 w-3.5" aria-hidden="true" />
            Daily Spark
          </button>
        </div>
      </div>

      {/* Mode 1: Problem -> Workflow */}
      {mode === 'diagnose' && (
        <div className="reveal-soft grid min-h-0 flex-1 grid-cols-1 gap-5 lg:grid-cols-12">
          <form
            onSubmit={handleDiagnose}
            className="flex flex-col justify-between rounded-2xl border border-[#DFE3EA] bg-white p-5 lg:col-span-5"
          >
            <div className="space-y-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#555C6B]">
                  Pick a common bottleneck
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {WORKFLOW_TEMPLATES.map((tpl) => (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => {
                        setRole(tpl.role);
                        setProblem(tpl.problem);
                        setDiagnoseResult(tpl.result);
                      }}
                      className="rounded-lg bg-[#EBEEF3] px-2.5 py-1.5 text-[12px] font-medium text-[#17191E] transition hover:bg-[#F1EDF7] hover:text-[#544572]"
                    >
                      {tpl.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="lab-role" className="text-[12px] font-semibold text-[#17191E]">
                  Your role
                </label>
                <input
                  id="lab-role"
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="e.g., Product Manager, Consultant, Founder"
                  className="mt-1.5 w-full rounded-xl border border-[#DFE3EA] bg-[#F6F7F9] px-3.5 py-2.5 text-[14px] text-[#17191E] placeholder:text-[#7A8190] focus:border-[#6B5B8C] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="lab-problem" className="text-[12px] font-semibold text-[#17191E]">
                  Daily task draining your focus
                </label>
                <textarea
                  id="lab-problem"
                  rows={3}
                  value={problem}
                  onChange={(e) => setProblem(e.target.value)}
                  placeholder="Describe the friction point…"
                  className="mt-1.5 w-full resize-none rounded-xl border border-[#DFE3EA] bg-[#F6F7F9] px-3.5 py-2.5 text-[14px] leading-[1.55] text-[#17191E] placeholder:text-[#7A8190] focus:border-[#6B5B8C] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#17191E] px-4 py-3 text-[13.5px] font-semibold text-white transition hover:bg-[#6B5B8C]"
            >
              Show matching workflow
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>

          <div className="flex flex-col justify-between overflow-y-auto rounded-2xl border border-[#DFE3EA] bg-white p-5 lg:col-span-7 lg:p-6">
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#EBEEF3] pb-3.5">
                <div className="max-w-[52ch]">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6B5B8C]">
                    Root Problem Lens
                  </p>
                  <p className="mt-1 font-display text-[17px] leading-[1.35] font-bold text-[#17191E]">
                    {diagnoseResult.rootProblem}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onInspectPillar(diagnoseResult.compassPillar)}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#F1EDF7] px-3 py-1.5 text-[12px] font-semibold text-[#544572] transition hover:bg-[#6B5B8C] hover:text-white"
                >
                  <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                  {diagnoseResult.compassPillar}
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-[#F6F7F9] p-3.5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#555C6B]">
                    First 10-Min Step
                  </p>
                  <p className="mt-1 text-[13.5px] leading-[1.5] text-[#17191E]">
                    {diagnoseResult.firstStep}
                  </p>
                </div>
                <div className="rounded-xl bg-[#F6F7F9] p-3.5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#555C6B]">
                    Why {diagnoseResult.compassPillar} Matters
                  </p>
                  <p className="mt-1 text-[13.5px] leading-[1.5] text-[#17191E]">
                    {diagnoseResult.pillarReason}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-[#DFE3EA] bg-[#17191E] p-4 text-white">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#C9BBE3]">
                    Ready-to-Copy Prompt
                  </span>
                  <button
                    type="button"
                    onClick={() => copyText(diagnoseResult.readyPrompt, 'diag-prompt')}
                    className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1 text-[11.5px] font-semibold text-white transition hover:bg-white/20"
                  >
                    {copiedId === 'diag-prompt' ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                    {copiedId === 'diag-prompt' ? 'Copied' : 'Copy'}
                  </button>
                </div>
                <p className="mt-2 font-mono text-[12.5px] leading-[1.6] text-slate-100">
                  {diagnoseResult.readyPrompt}
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#EBEEF3] pt-3 text-[13px]">
              <p className="text-[#555C6B]">
                <span className="font-semibold text-[#17191E]">Note:</span>{' '}
                {diagnoseResult.encouragingNote}
              </p>
              <span className="font-mono text-[11px] text-[#544572]">
                Fit: {diagnoseResult.workshopFit}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Mode 2: Event Planner Keynote Pitcher */}
      {mode === 'keynote' && (
        <div className="reveal-soft grid min-h-0 flex-1 grid-cols-1 gap-5 lg:grid-cols-12">
          <form
            onSubmit={handlePitch}
            className="flex flex-col justify-between rounded-2xl border border-[#DFE3EA] bg-white p-5 lg:col-span-5"
          >
            <div className="space-y-4">
              <div>
                <label htmlFor="pitch-audience" className="text-[12px] font-semibold text-[#17191E]">
                  Who is in the room?
                </label>
                <input
                  id="pitch-audience"
                  type="text"
                  value={audience}
                  onChange={(e) => setAudience(e.target.value)}
                  placeholder="e.g., Global HR leaders, 300 attendees"
                  className="mt-1.5 w-full rounded-xl border border-[#DFE3EA] bg-[#F6F7F9] px-3.5 py-2.5 text-[14px] text-[#17191E] placeholder:text-[#7A8190] focus:border-[#6B5B8C] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="pitch-theme" className="text-[12px] font-semibold text-[#17191E]">
                  Event theme or focus
                </label>
                <textarea
                  id="pitch-theme"
                  rows={3}
                  value={theme}
                  onChange={(e) => setTheme(e.target.value)}
                  placeholder="e.g., Responsible AI trust, everyday productivity, human leadership"
                  className="mt-1.5 w-full resize-none rounded-xl border border-[#DFE3EA] bg-[#F6F7F9] px-3.5 py-2.5 text-[14px] leading-[1.55] text-[#17191E] placeholder:text-[#7A8190] focus:border-[#6B5B8C] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <p className="text-[12px] font-semibold text-[#17191E]">Format</p>
                <div className="mt-1.5 grid grid-cols-3 gap-2">
                  {['Keynote (45 min)', 'Workshop (90 min)', 'Fireside (30 min)'].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        setFormat(opt);
                        setPitchResult(buildStaticKeynotePitch(audience, theme, opt));
                      }}
                      className={`rounded-xl border px-2 py-2 text-[12px] font-semibold transition ${
                        format === opt
                          ? 'border-[#17191E] bg-[#17191E] text-white'
                          : 'border-[#DFE3EA] bg-[#F6F7F9] text-[#555C6B] hover:border-[#6B5B8C] hover:text-[#17191E]'
                      }`}
                    >
                      {opt.split(' ')[0]}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#17191E] px-4 py-3 text-[13.5px] font-semibold text-white transition hover:bg-[#6B5B8C]"
            >
              Build tailored talk pitch
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>

          <div className="flex flex-col justify-between overflow-y-auto rounded-2xl border border-[#DFE3EA] bg-white p-5 lg:col-span-7 lg:p-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6B5B8C]">
                  {format} Proposal
                </span>
                <button
                  type="button"
                  onClick={() => onInspectPillar(pitchResult.compassTieIn)}
                  className="inline-flex items-center gap-1 rounded-full bg-[#F1EDF7] px-3 py-1 text-[12px] font-semibold text-[#544572] transition hover:bg-[#6B5B8C] hover:text-white"
                >
                  <Compass className="h-3 w-3" aria-hidden="true" />
                  Pillar: {pitchResult.compassTieIn}
                </button>
              </div>

              <div>
                <h3 className="font-display text-[22px] leading-[1.18] font-bold tracking-[-0.025em] text-[#17191E] sm:text-[26px]">
                  {pitchResult.title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.55] text-[#555C6B]">
                  {pitchResult.hook}
                </p>
              </div>

              <div className="space-y-2 border-y border-[#EBEEF3] py-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#555C6B]">
                  Three Audience Takeaways
                </p>
                {pitchResult.takeaways.map((item, i) => (
                  <div key={item} className="flex items-start gap-2.5 text-[13.5px] text-[#17191E]">
                    <span className="font-mono text-[12px] font-medium text-[#6B5B8C] tabular-nums">
                      0{i + 1}
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="rounded-xl bg-[#F6F7F9] p-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#555C6B]">
                  Live Room Moment
                </p>
                <p className="mt-1 text-[13.5px] leading-[1.5] text-[#17191E]">
                  {pitchResult.interactiveMoment}
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  onSendKeynotePitch(
                    `${pitchResult.title} (${format} for ${audience || 'event audience'}) — ${pitchResult.hook}`,
                  )
                }
                className="inline-flex items-center gap-2 rounded-xl bg-[#17191E] px-4 py-2.5 text-[13px] font-semibold text-white transition hover:bg-[#6B5B8C]"
              >
                Send this pitch to Parul
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() =>
                  copyText(
                    `${pitchResult.title}\n${pitchResult.hook}\n\nTakeaways:\n- ${pitchResult.takeaways.join('\n- ')}\n\nLive moment: ${pitchResult.interactiveMoment}`,
                    'pitch-copy',
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#DFE3EA] bg-white px-3.5 py-2.5 text-[13px] font-semibold text-[#17191E] transition hover:border-[#6B5B8C]"
              >
                {copiedId === 'pitch-copy' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copiedId === 'pitch-copy' ? 'Copied' : 'Copy pitch'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mode 3: Daily Spark (curated fixed deck) */}
      {mode === 'spark' && (
        <div className="reveal-soft grid min-h-0 flex-1 grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-2xl border border-[#DFE3EA] bg-white p-5 lg:col-span-5">
            <div>
              <p className="text-[12px] font-semibold text-[#17191E]">
                How does your week feel?
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {SPARK_MOODS.map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => {
                      setMood(m);
                      setSparkIndex(0);
                    }}
                    className={`rounded-full px-3.5 py-2 text-[12.5px] font-semibold transition ${
                      mood === m
                        ? 'bg-[#6B5B8C] text-white'
                        : 'bg-[#EBEEF3] text-[#17191E] hover:bg-[#F1EDF7] hover:text-[#544572]'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
              <p className="mt-5 text-[13.5px] leading-[1.6] text-[#555C6B]">
                Choose a mood to flip through Parul&rsquo;s curated reflection cards—each
                pairing one honest question with a calm five-minute experiment.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setSparkIndex((prev) => prev + 1)}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#17191E] px-4 py-3 text-[13.5px] font-semibold text-white transition hover:bg-[#6B5B8C]"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              Next spark card ({(sparkIndex % activeSparkList.length) + 1}/{activeSparkList.length})
            </button>
          </div>

          <div className="flex flex-col justify-center rounded-2xl border border-[#DFE3EA] bg-[#17191E] p-6 text-white lg:col-span-7 lg:p-10">
            <div className="flex flex-col gap-5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#C9BBE3]">
                  {sparkResult.cardTitle} · {mood}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    copyText(
                      `${sparkResult.cardTitle}\n\n${sparkResult.question}\n\n5-min experiment: ${sparkResult.experiment}\n\n${sparkResult.closingLine}`,
                      'spark-copy',
                    )
                  }
                  className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1 text-[11.5px] font-semibold text-white transition hover:bg-white/20"
                >
                  {copiedId === 'spark-copy' ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  {copiedId === 'spark-copy' ? 'Copied' : 'Copy card'}
                </button>
              </div>

              <p className="headline-balance font-display text-[24px] leading-[1.22] font-bold tracking-[-0.025em] sm:text-[30px]">
                &ldquo;{sparkResult.question}&rdquo;
              </p>

              <div className="rounded-xl border border-white/12 bg-white/5 p-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#C9BBE3]">
                  5-Minute Experiment
                </p>
                <p className="mt-1.5 text-[14px] leading-[1.6] text-slate-100">
                  {sparkResult.experiment}
                </p>
              </div>

              <p className="text-[14px] italic text-slate-300">
                {sparkResult.closingLine}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
