export const CONTACT_EMAIL = 'parulg.796@gmail.com';

export const IMAGES = {
  authorPortrait: './assets/aistudio/WhatsApp_Image_2026-12-19_at_5.04.06_PM_0c671ced.jpeg',
  iiexStage: './assets/aistudio/WhatsApp_Image_2026-12-19_at_3.59.52_PM_9d4b8d57.jpeg',
  iiexPortrait: './assets/aistudio/WhatsApp_Image_2026-12-19_at_3.59.28_PM_e1343d0f.jpeg',
  workshop: './src/assets/images/workshop_global_session_1797675129341.jpg',
  book: './src/assets/images/author_book_stilllife_1797675128894.jpg',
} as const;

export interface SpeakerBio {
  id: 'short' | 'medium' | 'intro';
  label: string;
  lengthNote: string;
  text: string;
}

export const SPEAKER_BIOS: SpeakerBio[] = [
  {
    id: 'short',
    label: 'Short Bio',
    lengthNote: '~50 words · Program & social',
    text: 'Parul is a Senior AI & Data Officer, author, global speaker (IIT Delhi, IIEX Bangkok, IIL USA), and AI coach with 8+ years in business analysis and AI. Creator of the Responsible AI Compass framework, she helps leaders and teams turn complex AI into calm, practical everyday impact.',
  },
  {
    id: 'medium',
    label: 'Full Bio',
    lengthNote: '~110 words · Event page & press',
    text: 'Parul is a Senior AI & Data Officer with over eight years of experience spanning business analysis, enterprise data, and applied artificial intelligence. An author and international speaker—having spoken at IIT Delhi, IIEX Asia Pacific in Bangkok, and IIL USA—she specializes in bridging technical clarity with genuine human trust. Beyond executive rooms, Parul coaches professionals, founders, and global teams through virtual and in-person workshops focused on everyday AI productivity, practical apps, problem discovery, and responsible adoption. Known for combining sharp analytical rigor with warmth, resilience, and curiosity, she equips audiences to thrive alongside AI without losing what makes work meaningful.',
  },
  {
    id: 'intro',
    label: 'Stage Intro Script',
    lengthNote: 'Read aloud by MC · ~30 seconds',
    text: 'Please welcome a voice bringing both sharp strategy and real humanity to artificial intelligence. With over eight years leading business analysis, data, and AI initiatives, she is a Senior AI & Data Officer, author, and coach who has shared her Responsible AI Compass across stages including IIT Delhi, IIEX Bangkok, and IIL USA—please give a warm welcome to Parul.',
  },
];

export interface KeynoteTopic {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  format: string;
  audience: string;
  summary: string;
  takeaways: string[];
}

export const KEYNOTE_TOPICS: KeynoteTopic[] = [
  {
    id: 'compass',
    index: '01',
    title: 'Responsible AI Compass',
    subtitle: 'A Practical Framework for Building Trust',
    format: 'Keynote or Workshop · 35–60 min',
    audience: 'Executives, research leaders, insights & data teams',
    summary:
      'As presented at IIEX Asia Pacific in Bangkok. A clear, eight-pillar compass turning abstract AI ethics into practical decisions across Fairness, Inclusiveness, Transparency, Human Oversight, Accountability, Data Governance, Security, and Sustainability.',
    takeaways: [
      'A plain-English trust checklist teams can apply immediately',
      'How to balance rapid AI innovation with real accountability',
      'Why human oversight strengthens rather than slows adoption',
    ],
  },
  {
    id: 'tuesday-morning',
    index: '02',
    title: 'From Hype to Tuesday Morning',
    subtitle: 'Everyday AI Productivity Through a Business Analysis Lens',
    format: 'Keynote or Interactive Lab · 45–90 min',
    audience: 'Cross-functional teams, analysts, managers & founders',
    summary:
      'Most AI overwhelm comes from starting with apps instead of real problems. Drawing on 8+ years in business analysis, Parul walks audiences through identifying high-value friction and building calm, repeatable daily workflows.',
    takeaways: [
      'How to spot problems worth solving with AI in 10 minutes',
      'Building a minimal, dependable personal AI toolkit',
      'Real workflows for writing, synthesis, and decision clarity',
    ],
  },
  {
    id: 'human-first',
    index: '03',
    title: 'Resilient, Kind & Curious',
    subtitle: 'Leading With Purpose in an AI-Shaped World',
    format: 'Keynote or Fireside Chat · 30–60 min',
    audience: 'Global conferences, leadership offsites, women-in-tech forums',
    summary:
      'An energizing, deeply honest talk on keeping emotion, empathy, and purpose firmly at the center of technological change—showing why kindness and curiosity outperform panic every single time.',
    takeaways: [
      'Replacing AI anxiety with psychological safety and momentum',
      'Leading teams where no one feels embarrassed to start learning',
      'Designing saved hours around meaningful human work and life',
    ],
  },
];

export const PRESS_ASSETS = [
  {
    id: 'stage-photo',
    src: IMAGES.iiexStage,
    filename: 'Parul-IIEX-Asia-Pacific-Stage-Compass.jpeg',
    title: 'IIEX Asia Pacific — On Stage',
    dimensions: 'Landscape · Stage & Slide',
    note: 'Presenting the Responsible AI Compass framework in Bangkok.',
    fitClass: 'object-cover object-center',
  },
  {
    id: 'portrait-photo',
    src: IMAGES.iiexPortrait,
    filename: 'Parul-IIEX-Asia-Pacific-Portrait.jpeg',
    title: 'IIEX Asia Pacific — Portrait',
    dimensions: 'Vertical · Full Length',
    note: 'Official conference backdrop portrait in Bangkok.',
    fitClass: 'object-cover object-top',
  },
  {
    id: 'author-photo',
    src: IMAGES.authorPortrait,
    filename: 'Parul-Author-Portrait.jpeg',
    title: 'Author & Coach Portrait',
    dimensions: 'Landscape · Headshot',
    note: 'Approved portrait for speaker programs, articles, and event pages.',
    fitClass: 'object-cover object-[55%_18%]',
  },
] as const;

export const EVENT_LOGISTICS = [
  { label: 'Delivery Modes', value: 'In-person globally & live virtual broadcasts' },
  { label: 'Audio / Mic', value: 'Lavaliere or headset mic preferred for stage movement' },
  { label: 'Slide Format', value: '16:9 widescreen PDF / PowerPoint / Keynote' },
  { label: 'Interactive Style', value: 'Open to live Q&A, audience polls, and fireside dialogue' },
  { label: 'Travel Base', value: 'India (IST) · Travel-ready across APAC, EMEA & global hubs' },
  { label: 'Direct Booking', value: CONTACT_EMAIL },
] as const;

export interface CompassPillar {
  id: string;
  point: string;
  title: string;
  summary: string;
}

export const RESPONSIBLE_AI_COMPASS: CompassPillar[] = [
  { id: 'fairness', point: 'N', title: 'Fairness', summary: 'Evaluate outputs across perspectives so automation never reinforces quiet bias.' },
  { id: 'inclusiveness', point: 'NE', title: 'Inclusiveness', summary: 'Design workflows so technical and non-technical voices participate equally.' },
  { id: 'transparency', point: 'E', title: 'Transparency', summary: 'Stay open about where AI assisted a draft, summary, or decision.' },
  { id: 'oversight', point: 'SE', title: 'Human Oversight', summary: 'Keep experienced human judgment firmly in the loop whenever nuance matters.' },
  { id: 'accountability', point: 'S', title: 'Accountability', summary: 'Own every final result—tools assist, people stand behind the work.' },
  { id: 'governance', point: 'SW', title: 'Data Governance', summary: 'Set clear, readable boundaries around what confidential data stays private.' },
  { id: 'security', point: 'W', title: 'Security', summary: 'Choose dependable, privacy-respecting platforms over unvetted hype apps.' },
  { id: 'sustainability', point: 'NW', title: 'Sustainability', summary: 'Build lightweight habits built to last rather than brittle automations.' },
];

export interface StoryChapter {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  paragraphs: string[];
  footnote: string;
}

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'resilience',
    index: '01',
    title: 'Resilience',
    subtitle: 'Steady through every real-life detour',
    paragraphs: [
      'People often see “Senior AI & Data Officer” and picture a straight, effortless line. Real life is rarely drawn with a ruler. Mine has carried detours, quiet tests, and chapters where starting again took real courage.',
      'Resilience did not harden me. It sharpened my calm, deepened my patience, and taught me how to bring steadiness into uncertain rooms.',
    ],
    footnote: 'Even after eight years advising leaders, I still reset difficult weeks with tea, a blank page, and one grounded decision at a time.',
  },
  {
    id: 'kindness',
    index: '02',
    title: 'Kindness',
    subtitle: 'Safe rooms learn faster',
    paragraphs: [
      'Too much of the AI conversation sounds rushed, cold, and intimidating. I refuse to build or coach that way. Innovation means little if it leaves people quietly anxious.',
      'My work starts with respect and zero judgment—creating spaces where asking a basic question feels completely natural.',
    ],
    footnote: 'My favorite conversations after every keynote are always the honest hallway chats with someone who felt nervous to start.',
  },
  {
    id: 'emotion',
    index: '03',
    title: 'Emotion & Purpose',
    subtitle: 'Bringing your whole self to sharp work',
    paragraphs: [
      'Analytical professionals are often told to keep emotion out of strategy. Yet emotion is how we sense what matters, spot blind spots, and build lives rich with real value and purpose.',
      'I bring sharp rigor and genuine heart to every stage, workshop, and coaching call.',
    ],
    footnote: 'People rarely highlight the cleverest framework in a book—they highlight the sentence that sounded unmistakably human.',
  },
  {
    id: 'curiosity',
    index: '04',
    title: 'Curiosity',
    subtitle: 'Still exploring out loud every week',
    paragraphs: [
      'Eight-plus years in business analysis and AI taught me plenty—and convinced me that staying curious is the real superpower.',
      'I love testing practical apps, uncovering unexpected everyday use cases, and turning “that feels overwhelming” into energy and momentum.',
    ],
    footnote: 'Every week I keep one small curiosity experiment just to see what works better—and what simply makes work lighter.',
  },
];

export interface TimelineEntry {
  phase: string;
  title: string;
  lesson: string;
  detail: string;
}

export const JOURNEY_TIMELINE: TimelineEntry[] = [
  {
    phase: 'Foundations',
    title: 'Business Analysis & Problem Discovery',
    lesson: 'Clarify the real problem before choosing any tool.',
    detail: 'Built core analytical discipline translating tangled stakeholder needs into clear, actionable business outcomes.',
  },
  {
    phase: '8+ Years',
    title: 'Senior AI & Data Officer',
    lesson: 'Trust and clarity drive adoption far more than hype.',
    detail: 'Led data and artificial intelligence initiatives bridging executive strategy, daily team workflows, and responsible governance.',
  },
  {
    phase: 'IIEX Bangkok',
    title: 'Speaker — IIEX Asia Pacific',
    lesson: 'Practical frameworks win hearts faster than jargon.',
    detail: 'Presented the Responsible AI Compass — A Framework for Building Trust across eight actionable pillars.',
  },
  {
    phase: 'Author',
    title: 'Writing & Published Work',
    lesson: 'Writing sharpens both insight and honesty.',
    detail: 'Shared reflections on human-centered AI, resilience, and living a life of value and purpose.',
  },
  {
    phase: 'Now Open',
    title: 'Global AI Coaching & Workshops',
    lesson: 'Turn quiet overwhelm into practical daily confidence.',
    detail: 'Virtual coaching worldwide and in-person workshops built around real daily use cases, apps, and problem identification.',
  },
];

export interface SparkCard {
  id: string;
  title: string;
  mood: string;
  prompt: string;
  whyItWorks: string;
}

export const AI_SPARK_CARDS: SparkCard[] = [
  {
    id: 'spark-01',
    title: 'The Focus Unknotter',
    mood: 'Busy weeks',
    prompt:
      'Here is everything sitting on my plate right now: [paste brain dump]. Organize this into three calm groups: one priority worth finishing today, two items that can wait, and anything I can simplify or delegate.',
    whyItWorks: 'Turns mental overload into an immediate, doable afternoon plan.',
  },
  {
    id: 'spark-02',
    title: 'Before the Big Meeting',
    mood: 'BA Problem Lens',
    prompt:
      'I am meeting [audience] about [topic]. Surface three hidden assumptions we should verify first, and write one clear opening question that moves everyone straight to the real problem.',
    whyItWorks: 'Eliminates circling symptoms—straight from 8+ years in business analysis.',
  },
  {
    id: 'spark-03',
    title: 'Clarity & Warmth Check',
    mood: 'High-stakes notes',
    prompt:
      'Review this draft message: [paste draft]. Suggest a version that keeps my exact boundary and decisiveness while sounding respectful, composed, and genuinely human.',
    whyItWorks: 'Sharp communication never needs to feel cold.',
  },
  {
    id: 'spark-04',
    title: 'No-Jargon Coach',
    mood: 'Fast learning',
    prompt:
      'Explain [concept] clearly without buzzwords. Give me one everyday analogy I will remember and one ten-minute practical experiment to try this week.',
    whyItWorks: 'Builds genuine fluency without intimidation.',
  },
  {
    id: 'spark-05',
    title: 'Friday Energy Audit',
    mood: 'Weekly reset',
    prompt:
      'Here is roughly how my week went: [3–5 bullets]. Highlight one recurring time drain and propose one repeatable AI habit that could reclaim an hour next week.',
    whyItWorks: 'Keeps productivity anchored to what actually matters.',
  },
  {
    id: 'spark-06',
    title: 'Red-Team My Idea',
    mood: 'Decision quality',
    prompt:
      'Critique this proposal constructively: [describe idea]. Name two blind spots I may be glossing over and one low-cost way to test the idea before committing fully.',
    whyItWorks: 'Balances big energy with disciplined judgment.',
  },
];

export type OfferCategory = 'all' | 'coaching' | 'workshops' | 'advisory';

export interface ServiceOffer {
  id: string;
  category: Exclude<OfferCategory, 'all'>;
  index: string;
  title: string;
  format: string;
  duration: string;
  investment: string;
  summary: string;
  bestFor: string;
  deliverables: string[];
  agenda: {
    time: string;
    topic: string;
    detail: string;
  }[];
}

export const SERVICE_OFFERS: ServiceOffer[] = [
  {
    id: 'single-clarity',
    category: 'coaching',
    index: '01',
    title: 'AI Clarity Working Session (1:1)',
    format: 'Virtual Worldwide',
    duration: '90 min',
    investment: 'Custom Session Rate',
    summary:
      'A high-impact private session built around your actual week. Cut through app overload, pinpoint your three biggest wins, and build live working prompts together.',
    bestFor: 'Professionals, founders, and curious beginners.',
    deliverables: [
      'Direct audit of current apps and friction points',
      'Three repeatable workflows tailored to your voice and role',
      'Written playbook note + 14-day follow-up check-in',
    ],
    agenda: [
      { time: '00–20 min', topic: 'Week audit', detail: 'Find where energy and focus leak across meetings, docs, and decisions.' },
      { time: '20–55 min', topic: 'Live build', detail: 'Solve real tasks together so AI clicks immediately.' },
      { time: '55–75 min', topic: 'Clean toolkit', detail: 'Pick the 2–3 tools worth keeping and drop the rest.' },
      { time: '75–90 min', topic: 'Action plan', detail: 'Leave with a concrete 14-day momentum checklist.' },
    ],
  },
  {
    id: 'clarity-sprint',
    category: 'coaching',
    index: '02',
    title: '4-Week Personal AI Productivity Sprint',
    format: 'Virtual Worldwide',
    duration: '4 weekly calls',
    investment: 'Custom Coaching Rate',
    summary:
      'A month-long partnership to transform how you think, write, analyze, and execute—turning scattered experiments into lasting daily advantage.',
    bestFor: 'Executives, consultants, and ambitious individuals.',
    deliverables: [
      'Four 60-minute private strategy & build sessions',
      'Personal prompt & workflow library built around your work',
      'Direct asynchronous voice/text feedback between calls',
    ],
    agenda: [
      { time: 'Week 01', topic: 'Problem discovery', detail: 'Map high-value work worth reclaiming and capture your tone.' },
      { time: 'Week 02', topic: 'Writing & synthesis', detail: 'Accelerate memos, proposals, research, and follow-ups.' },
      { time: 'Week 03', topic: 'BA thinking with AI', detail: 'Pressure-test decisions, spot risks, and structure messy data.' },
      { time: 'Week 04', topic: 'Sustainable momentum', detail: 'Measure reclaimed time and lock in a long-term habit.' },
    ],
  },
  {
    id: 'team-lab',
    category: 'workshops',
    index: '03',
    title: 'Everyday AI Productivity Workshop',
    format: 'Virtual or In-Person Globally',
    duration: 'Half-day · 3.5 hrs',
    investment: 'Custom Team Proposal',
    summary:
      'An energetic, hands-on workshop where your team brings real daily bottlenecks—and leaves with practical AI workflows, confidence, and Responsible AI guardrails.',
    bestFor: 'Cross-functional teams (10–40 people).',
    deliverables: [
      'Pre-session anonymous friction survey for tailored exercises',
      'Live collaborative lab built around your real industry',
      'Team Playbook + One-Page Responsible AI Charter',
    ],
    agenda: [
      { time: '00–35 min', topic: 'Trust & boundaries', detail: 'Align on the Responsible AI Compass and privacy basics.' },
      { time: '35–105 min', topic: 'Problem-First Lab', detail: 'Spot real daily friction worth solving with AI.' },
      { time: '105–175 min', topic: 'Build & share', detail: 'Teams test and present live working prompts.' },
      { time: '175–210 min', topic: '30-day rollout', detail: 'Lock in two team habits to sustain momentum.' },
    ],
  },
  {
    id: 'ba-workshop',
    category: 'workshops',
    index: '04',
    title: 'Problem Discovery & AI for Analysts',
    format: 'Virtual or In-Person Globally',
    duration: 'Full-day · 6 hrs',
    investment: 'Custom Org Proposal',
    summary:
      'Grounded in 8+ years of business analysis and data leadership. Learn which problems genuinely deserve AI—and how to keep rigor and verification intact.',
    bestFor: 'Business analysts, PMs, operations, and data teams.',
    deliverables: [
      'Reusable Problem-to-AI Feasibility Canvas',
      'Hands-on synthesis, requirements, and stakeholder translation labs',
      'Audit-ready verification workflow',
    ],
    agenda: [
      { time: '09:30', topic: 'Problem vs. symptom', detail: 'Why weak AI pilots start with blurry business questions.' },
      { time: '11:00', topic: 'Requirements prep', detail: 'Uncover edge cases, assumptions, and missing metrics faster.' },
      { time: '13:30', topic: 'Synthesis with rigor', detail: 'Build executive briefs without losing source accuracy.' },
      { time: '15:00', topic: 'Mini-proposal pitch', detail: 'Leave with a grounded AI use case ready for leadership.' },
    ],
  },
  {
    id: 'exec-advisory',
    category: 'advisory',
    index: '05',
    title: 'Keynotes & Executive Panels',
    format: 'Global Stages & Virtual',
    duration: '30–60 min + Q&A',
    investment: 'Custom Speaking Fee',
    summary:
      'High-energy, practical talks on Responsible AI, everyday productivity, and human-centered leadership. Featured at IIT Delhi, IIEX Bangkok, and IIL USA.',
    bestFor: 'Global conferences, leadership summits, and offsites.',
    deliverables: [
      'Tailored keynote shaped for your audience and goals',
      'Full Speaker Kit with bios, intro script & press photos',
      'Live Q&A and active post-session engagement',
    ],
    agenda: [
      { time: 'Topic 01', topic: 'Responsible AI Compass', detail: 'Eight practical pillars for building real organizational trust.' },
      { time: 'Topic 02', topic: 'From Hype to Tuesday Morning', detail: 'Everyday AI productivity through a business analysis lens.' },
      { time: 'Topic 03', topic: 'Resilient, Kind & Curious', detail: 'Leading teams with clarity and purpose through change.' },
    ],
  },
];

export const BOOK_EXCERPT = {
  title: 'Notes from a Human-Centered AI Practice',
  chapter: 'Selected Passage · On Purpose & Time',
  paragraphs: [
    'Every generation receives tools that promise speed. Few pause long enough to ask what the saved hour is actually for.',
    'If artificial intelligence frees five hours a week only so you can rush through five more hours of exhaustion, we have missed the point. The real opportunity is bold and human: clear away repetitive friction so you can return to judgment, empathy, creative courage, and the people who matter most.',
    'Strong analysis starts with listening. Trustworthy AI starts with accountability. Everything lasting I have built grew from those two truths.',
  ],
};

export interface GlobalHub {
  id: string;
  city: string;
  regionLabel: string;
  timeZone: string;
  deliveryNote: string;
}

export const GLOBAL_HUBS: GlobalHub[] = [
  { id: 'ist', city: 'India', regionLabel: 'IST · Home Base', timeZone: 'Asia/Kolkata', deliveryNote: 'In-person & virtual' },
  { id: 'bkk', city: 'Bangkok', regionLabel: 'ICT · IIEX Stage', timeZone: 'Asia/Bangkok', deliveryNote: 'APAC travel-ready' },
  { id: 'sgp', city: 'Singapore', regionLabel: 'SGT · APAC', timeZone: 'Asia/Singapore', deliveryNote: 'Virtual & in-person' },
  { id: 'lon', city: 'London', regionLabel: 'GMT / BST · Europe', timeZone: 'Europe/London', deliveryNote: 'Virtual & travel-ready' },
  { id: 'nyc', city: 'New York', regionLabel: 'ET · Americas', timeZone: 'America/New_York', deliveryNote: 'Virtual sessions' },
];
