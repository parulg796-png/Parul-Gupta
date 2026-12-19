import {
  CONTACT_EMAIL,
  KEYNOTE_TOPICS,
  RESPONSIBLE_AI_COMPASS,
} from './portfolioData';
import type {
  AppView,
  DailySparkResult,
  DiagnoseResult,
  KeynotePitchResult,
} from '../types/app';

export interface CuratedQA {
  id: string;
  question: string;
  keywords: string[];
  answer: string;
  suggestedView?: AppView | 'book' | null;
  suggestedLabel?: string | null;
}

export const CURATED_QA: CuratedQA[] = [
  {
    id: 'right-offering',
    question: 'Which coaching offering is right for me?',
    keywords: ['offering', 'coaching', 'choose', 'sprint', 'session', '1:1', 'right', 'fit', 'cost', 'rate', 'price', 'fee'],
    answer:
      'If you want fast clarity on your real week, start with the 90-minute 1:1 AI Clarity Working Session (virtual worldwide). If you want lasting daily habits and feedback between calls, choose the 4-Week Personal AI Productivity Sprint. For groups, pick the half-day Everyday AI Productivity Workshop or full-day Problem Discovery & AI for Analysts lab. Custom rates are shared directly by email.',
    suggestedView: 'offerings',
    suggestedLabel: 'Explore Offerings',
  },
  {
    id: 'overwhelmed',
    question: 'I feel overwhelmed by AI—where should I start?',
    keywords: ['overwhelm', 'start', 'begin', 'beginner', 'behind', 'confused', 'stress', 'anxious', 'too many', 'apps', 'tools'],
    answer:
      'Skip the 50-tool roundup. Parul teaches a Business Analysis lens: pick one recurring friction point in your week, keep one dependable tool, and test a 10-minute habit before adding anything else. You can try a ready-to-copy prompt right now inside the AI Lab.',
    suggestedView: 'lab',
    suggestedLabel: 'Open AI Lab',
  },
  {
    id: 'workshops',
    question: 'Tell me about her workshops for teams.',
    keywords: ['team', 'workshop', 'company', 'org', 'group', 'training', 'virtual', 'in-person', 'half-day', 'full-day', 'lab'],
    answer:
      'Parul runs hands-on half-day (3.5 hr) and full-day (6 hr) workshops virtually worldwide or in person. Teams bring actual daily bottlenecks, align on Responsible AI guardrails, test practical prompts live, and leave with a Team Playbook they can use on Tuesday morning.',
    suggestedView: 'offerings',
    suggestedLabel: 'View Workshops',
  },
  {
    id: 'stages',
    question: 'Where has Parul spoken?',
    keywords: ['speak', 'speaker', 'stage', 'conference', 'iit', 'delhi', 'iiex', 'bangkok', 'iil', 'usa', 'keynote', 'event', 'talk'],
    answer:
      'Parul has spoken at IIT Delhi, IIEX Asia Pacific in Bangkok (presenting her Responsible AI Compass — A Framework for Building Trust), and IIL USA. Full bios, a 30-second MC intro script, keynote topics, press photos, and stage logistics are ready inside the Speaker Kit.',
    suggestedView: 'kit',
    suggestedLabel: 'Open Speaker Kit',
  },
  {
    id: 'compass',
    question: 'Explain her Responsible AI Compass simply.',
    keywords: ['compass', 'responsible', 'trust', 'pillar', 'fairness', 'transparency', 'oversight', 'accountability', 'governance', 'security', 'sustainability', 'inclusive'],
    answer:
      'It turns abstract AI ethics into eight practical decisions: Fairness, Inclusiveness, Transparency, Human Oversight, Accountability, Data Governance, Security, and Sustainability. The goal is simple—help teams adopt AI with confidence without losing human judgment or trust.',
    suggestedView: 'compass',
    suggestedLabel: 'Explore the Compass',
  },
  {
    id: 'story',
    question: 'What is the human story behind her work?',
    keywords: ['story', 'author', 'human', 'person', 'who', 'background', 'values', 'resilient', 'kind', 'curious', 'book', 'write', 'about'],
    answer:
      'Parul is a Senior AI & Data Officer with 8+ years in business analysis, data strategy, and applied AI—and equally an author, speaker, and coach shaped by resilience, kindness, emotion, and curiosity. She believes safe rooms learn faster and saved hours should return people to meaningful human work.',
    suggestedView: 'author',
    suggestedLabel: 'Meet the Author',
  },
  {
    id: 'different',
    question: 'What makes her approach different?',
    keywords: ['different', 'unique', 'why', 'special', 'approach', 'style', 'philosophy', 'compare', 'better'],
    answer:
      'Most AI coaching starts with hype and long app lists. Parul starts with problem discovery—drawn from 8+ years of business analysis—and pairs analytical rigor with zero-judgment warmth. No jargon, no panic, just habits built around real people and real work.',
    suggestedView: 'offerings',
    suggestedLabel: 'See Offerings',
  },
  {
    id: 'book',
    question: 'How do I book Parul for a conference or session?',
    keywords: ['book', 'hire', 'contact', 'email', 'reach', 'schedule', 'date', 'inquiry', 'invite', 'global', 'travel'],
    answer: `Open the Book drawer to draft your event, workshop, or coaching note—it opens prefilled directly to ${CONTACT_EMAIL} with a one-click Copy option. Parul is based in India (IST) and works virtually worldwide and in person across global hubs.`,
    suggestedView: 'book',
    suggestedLabel: 'Open Inquiry Form',
  },
];

export function matchCuratedAnswer(input: string): {
  answer: string;
  suggestedView?: AppView | 'book' | null;
  suggestedLabel?: string | null;
} {
  const normalized = input.toLowerCase();
  const exact = CURATED_QA.find(
    (item) => item.question.toLowerCase() === normalized.trim(),
  );
  if (exact) {
    return {
      answer: exact.answer,
      suggestedView: exact.suggestedView,
      suggestedLabel: exact.suggestedLabel,
    };
  }

  let best: CuratedQA | null = null;
  let bestScore = 0;

  for (const item of CURATED_QA) {
    let score = 0;
    for (const kw of item.keywords) {
      if (normalized.includes(kw)) {
        score += kw.length > 5 ? 2 : 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      best = item;
    }
  }

  if (best && bestScore > 0) {
    return {
      answer: best.answer,
      suggestedView: best.suggestedView,
      suggestedLabel: best.suggestedLabel,
    };
  }

  return {
    answer: `This static Q&A covers Parul's coaching, workshops, speaking (IIT Delhi · IIEX Bangkok · IIL USA), Responsible AI Compass, and author profile. For a specific question or custom request, send a quick note directly to ${CONTACT_EMAIL} via the inquiry form.`,
    suggestedView: 'book',
    suggestedLabel: 'Open Inquiry Form',
  };
}

interface WorkflowTemplate {
  id: string;
  label: string;
  keywords: string[];
  role: string;
  problem: string;
  result: DiagnoseResult;
}

export const WORKFLOW_TEMPLATES: WorkflowTemplate[] = [
  {
    id: 'meeting-notes',
    label: 'Meeting notes & updates',
    keywords: ['meeting', 'note', 'summary', 'update', 'friday', 'status', 'recap', 'stakeholder', 'minutes'],
    role: 'Team Manager',
    problem: 'I spend 2 hours every Friday turning messy meeting notes into stakeholder updates.',
    result: {
      rootProblem: 'Information is captured as raw conversation instead of structured decisions, forcing manual re-reading every week.',
      compassPillar: 'Transparency',
      pillarReason: 'Clearly flagging what AI summarized versus what humans confirmed protects trust with leadership.',
      firstStep: 'Before your next call ends, spend 2 minutes labeling three bullets: Decisions, Open Questions, and Owners.',
      readyPrompt:
        'Turn these raw meeting notes into a crisp stakeholder update with three sections: (1) Decisions Made, (2) Next Actions with Owners & Dates, and (3) Risks or Open Questions to verify. Keep it under 180 words and mark any missing info as [needs confirmation]. Notes: [paste notes]',
      workshopFit: 'Everyday AI Productivity Workshop',
      encouragingNote: 'Clear structure frees your Friday—your voice and judgment still own the final send.',
    },
  },
  {
    id: 'vague-requests',
    label: 'Vague stakeholder requests',
    keywords: ['vague', 'requirement', 'analyst', 'ba', 'assumption', 'scope', 'brief', 'unclear', 'problem', 'request'],
    role: 'Business Analyst',
    problem: 'Stakeholders give vague requests and I lose days chasing hidden assumptions.',
    result: {
      rootProblem: 'Teams jump to proposed solutions before agreeing on the actual business problem or success metric.',
      compassPillar: 'Accountability',
      pillarReason: 'Tools can surface blind spots, yet clear ownership ensures the team validates every assumption before building.',
      firstStep: 'Write down the exact outcome you think is being asked for in one plain sentence—and confirm it before drafting requirements.',
      readyPrompt:
        'I received this request from [stakeholder role]: "[paste request]". Act as a sharp business analyst. List 4 hidden assumptions we should verify, 3 clarifying questions in plain English, and 1 draft problem statement we can test in our kickoff meeting.',
      workshopFit: 'Problem Discovery & AI for Analysts',
      encouragingNote: 'Good analysis is still the highest-leverage skill in any AI-shaped room.',
    },
  },
  {
    id: 'inbox-overload',
    label: 'Inbox & scattered priorities',
    keywords: ['inbox', 'email', 'scattered', 'focus', 'busy', 'priority', 'overload', 'founder', 'overwhelm', 'time'],
    role: 'Founder',
    problem: 'My inbox and half-finished ideas make every morning feel scattered.',
    result: {
      rootProblem: 'Urgent incoming pings are mixing with important strategic work in one undifferentiated list.',
      compassPillar: 'Sustainability',
      pillarReason: 'A calm five-minute sorting ritual beats chasing brittle automations you stop using in two weeks.',
      firstStep: 'Do a 3-minute brain dump of everything pulling at your attention before opening your inbox.',
      readyPrompt:
        'Here is everything sitting on my plate today: [paste list]. Sort it into three calm groups: (1) One priority worth finishing today, (2) Two items that can wait until later this week, and (3) Anything I can simplify, shorten, or delegate. Keep the tone grounded and realistic.',
      workshopFit: '1:1 AI Clarity Working Session',
      encouragingNote: 'Progress starts with calmer mornings, not faster exhaustion.',
    },
  },
  {
    id: 'privacy-docs',
    label: 'Confidential data & privacy',
    keywords: ['privacy', 'data', 'confidential', 'client', 'security', 'safe', 'leak', 'sensitive', 'policy', 'risk'],
    role: 'Operations Lead',
    problem: 'Our team wants to use AI on client docs without risking private data.',
    result: {
      rootProblem: 'Unclear boundaries leave people either avoiding helpful tools completely or pasting sensitive details carelessly.',
      compassPillar: 'Data Governance',
      pillarReason: 'Simple red/amber/green rules around confidential data unlock safe, confident adoption.',
      firstStep: 'Write a 3-line team rule defining what can never be pasted into public tools and how to redact names/numbers first.',
      readyPrompt:
        'Help me draft a one-page, plain-English Responsible AI checklist for a [team type] team. Cover: what data stays strictly private, how to anonymize examples safely, and when a human reviewer must double-check an output.',
      workshopFit: 'Everyday AI Productivity Workshop',
      encouragingNote: 'Clear boundaries do not slow curiosity—they make rooms feel safe enough to learn.',
    },
  },
  {
    id: 'draft-review',
    label: 'Tone & draft accuracy',
    keywords: ['write', 'draft', 'tone', 'message', 'edit', 'human', 'check', 'review', 'communication', 'cold'],
    role: 'Leader / Manager',
    problem: 'AI drafts sound robotic or miss the nuance of sensitive messages.',
    result: {
      rootProblem: 'Asking AI to invent a message from scratch strips away your voice, empathy, and situational context.',
      compassPillar: 'Human Oversight',
      pillarReason: 'Keep experienced human judgment firmly in the loop whenever relationships or nuance matter.',
      firstStep: 'Dictate or write 3 messy, honest bullet points in your own words first—use AI only to tighten clarity.',
      readyPrompt:
        'Review this rough draft: [paste draft]. Suggest a clearer, tighter version that keeps my exact boundary and honesty while sounding respectful, calm, and unmistakably human. Highlight anything that sounds overly generic.',
      workshopFit: '4-Week Personal AI Productivity Sprint',
      encouragingNote: 'Sharp communication never needs to sound cold.',
    },
  },
];

export function matchWorkflowDiagnosis(
  roleInput: string,
  problemInput: string,
): DiagnoseResult {
  const combined = `${roleInput} ${problemInput}`.toLowerCase();
  let best = WORKFLOW_TEMPLATES[0];
  let bestScore = 0;

  for (const tpl of WORKFLOW_TEMPLATES) {
    let score = 0;
    for (const kw of tpl.keywords) {
      if (combined.includes(kw)) score += 1;
    }
    if (score > bestScore) {
      bestScore = score;
      best = tpl;
    }
  }

  // Personalize gently with their stated role without calling any external API
  const cleanRole = roleInput.trim();
  if (!cleanRole || bestScore > 0) {
    return best.result;
  }

  return {
    rootProblem: `As a ${cleanRole}, the friction usually hides in repeating raw setup work before clarifying the single decision or outcome that matters.`,
    compassPillar: 'Human Oversight',
    pillarReason:
      'Use AI to structure options and first drafts while keeping your domain judgment in charge of final decisions.',
    firstStep:
      'Spend 10 minutes writing down what "done well" looks like for this task, plus one repeatable input you already have.',
    readyPrompt: `I work as a ${cleanRole} and want to simplify this task: "${problemInput.trim() || '[describe task]'}". Ask me 3 clarifying questions first, then propose a calm, repeatable workflow keeping human review in the loop.`,
    workshopFit: '1:1 AI Clarity Working Session',
    encouragingNote:
      'Start small, test one honest experiment this week, and keep only what genuinely lightens the load.',
  };
}

export function buildStaticKeynotePitch(
  audience: string,
  theme: string,
  format: string,
): KeynotePitchResult {
  const cleanAudience = audience.trim() || 'your audience';
  const cleanTheme = theme.trim() || 'practical, human-centered AI';
  const lower = `${cleanAudience} ${cleanTheme}`.toLowerCase();

  const chosenTopic =
    lower.includes('trust') ||
    lower.includes('ethic') ||
    lower.includes('govern') ||
    lower.includes('risk') ||
    lower.includes('policy') ||
    lower.includes('board') ||
    lower.includes('exec') ||
    lower.includes('research') ||
    lower.includes('insight')
      ? KEYNOTE_TOPICS[0]
      : lower.includes('human') ||
          lower.includes('culture') ||
          lower.includes('lead') ||
          lower.includes('hr') ||
          lower.includes('fear') ||
          lower.includes('anxiety') ||
          lower.includes('women') ||
          lower.includes('purpose')
        ? KEYNOTE_TOPICS[2]
        : KEYNOTE_TOPICS[1];

  const pillar =
    chosenTopic.id === 'compass'
      ? RESPONSIBLE_AI_COMPASS[0].title
      : chosenTopic.id === 'tuesday-morning'
        ? RESPONSIBLE_AI_COMPASS[3].title
        : RESPONSIBLE_AI_COMPASS[1].title;

  const interactiveMoment =
    format.toLowerCase().includes('workshop')
      ? `Live 10-minute "Problem Before Prompt" sprint where ${cleanAudience} turn one real bottleneck into a working draft.`
      : format.toLowerCase().includes('fireside')
        ? `Candid unscripted Q&A collecting anonymous "questions you feel nervous to ask about AI" from ${cleanAudience}.`
        : `A live 90-second room pulse where ${cleanAudience} name their biggest friction point—and Parul reframes one live on stage.`;

  return {
    title: chosenTopic.title,
    hook: `Tailored ${format.toLowerCase()} for ${cleanAudience} focused on ${cleanTheme}—drawing on Parul's stages at IIT Delhi, IIEX Bangkok, and IIL USA.`,
    takeaways: chosenTopic.takeaways,
    compassTieIn: pillar,
    interactiveMoment,
  };
}

export const SPARK_MOODS = [
  'Overwhelmed',
  'Curious',
  'Leading a team',
  'Building something new',
  'Starting over',
] as const;

export const SPARK_DECK_BY_MOOD: Record<string, DailySparkResult[]> = {
  Overwhelmed: [
    {
      cardTitle: 'Unknot the Week',
      question: 'If you only had energy for one honest win today, which item would make everything else feel quieter?',
      experiment: 'Write your messy list down and pick just one task to finish, two to defer, and one to simplify—no extra apps required.',
      closingLine: 'Calm clarity usually beats frantic speed.',
    },
    {
      cardTitle: 'Protect Five Hours',
      question: 'If AI freed up five completely unhurried hours next week, what meaningful work or human moment would you give them to?',
      experiment: 'Identify one recurring 30-minute summary or draft this week and turn it into a reusable prompt template.',
      closingLine: 'Saved time only matters when it returns you to what counts.',
    },
  ],
  Curious: [
    {
      cardTitle: 'One Small Experiment',
      question: 'What is one everyday task you tolerate simply because you have always done it that way?',
      experiment: 'Ask an AI assistant to explain that workflow like an outsider and suggest one tiny 5-minute shortcut to test.',
      closingLine: 'Staying curious is a steadier superpower than trying to know everything.',
    },
    {
      cardTitle: 'No-Jargon Lens',
      question: 'Which buzzword in your field still feels slightly fuzzy beneath the surface?',
      experiment: 'Ask for one everyday analogy you will actually remember—and one practical example from your own role.',
      closingLine: 'There are no embarrassing starting questions.',
    },
  ],
  'Leading a team': [
    {
      cardTitle: 'Safe Rooms First',
      question: 'Do people on your team feel genuinely safe admitting they do not know where to start with AI?',
      experiment: 'Open your next team check-in by sharing one small thing you tested yourself—including what did not work.',
      closingLine: 'Safe rooms learn faster than pressured ones.',
    },
    {
      cardTitle: 'Trust Checklist',
      question: 'Where does your team already rely on AI drafts without a clear boundary for human review?',
      experiment: 'Pick one pillar from the Responsible AI Compass—Transparency or Human Oversight—and agree on one simple habit.',
      closingLine: 'Tools assist; thoughtful people stand behind the work.',
    },
  ],
  'Building something new': [
    {
      cardTitle: 'Problem Before Tool',
      question: 'Are you falling in love with the tool—or verifying the real human friction underneath it?',
      experiment: 'Ask for two blind spots in your current idea and one low-cost way to test it before committing a full week.',
      closingLine: 'Analytical rigor protects creative courage.',
    },
    {
      cardTitle: 'Quiet Red-Team',
      question: 'What assumption in your plan has gone unchallenged simply because everyone is polite?',
      experiment: 'Write your idea in three honest sentences and list the one piece of evidence that would change your mind.',
      closingLine: 'Honest questions now save painful detours later.',
    },
  ],
  'Starting over': [
    {
      cardTitle: 'Not a Straight Line',
      question: 'What did a real-life detour quietly teach you that an effortless path never could?',
      experiment: 'List three strengths you already carry into this new chapter—patience, judgment, listening, or pattern-spotting.',
      closingLine: 'Resilience does not have to harden you; it can sharpen your calm.',
    },
    {
      cardTitle: 'One Grounded Step',
      question: 'What is the smallest respectful action you can take today without needing the entire five-year map?',
      experiment: 'Set aside 15 minutes with a blank page and write one sentence describing the life or work value that matters most now.',
      closingLine: 'Starting again takes courage—and steady steps carry further than haste.',
    },
  ],
};
