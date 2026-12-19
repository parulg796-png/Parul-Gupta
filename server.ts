import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

// Shared server-side Gemini client using the Interactions API
function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    const err = new Error('AI service is not configured yet. Please check your API key in Settings > Secrets.');
    (err as Error & { statusCode?: number }).statusCode = 503;
    throw err;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function getHttpStatus(error: unknown): number {
  const status = (error as { status?: number; statusCode?: number })?.statusCode
    ?? (error as { status?: number })?.status;
  if (typeof status === 'number' && status >= 400 && status <= 599) {
    return status;
  }
  const msg = error instanceof Error ? error.message.toLowerCase() : '';
  if (msg.includes('api_key_invalid') || msg.includes('api key not valid')) return 400;
  if (msg.includes('permission_denied') || msg.includes('403')) return 403;
  if (msg.includes('resource_exhausted') || msg.includes('429')) return 429;
  if (msg.includes('not_found') || msg.includes('404')) return 404;
  return 500;
}

function formatErrorMessage(error: unknown, status: number): string {
  if (status === 503 && error instanceof Error) {
    return error.message;
  }
  if (status === 400 || status === 403) {
    return 'The AI request could not be authorized. Please verify the API key in Settings > Secrets.';
  }
  if (status === 429) {
    return 'The AI studio is temporarily busy (rate limit reached). Please try again in a moment.';
  }
  if (error instanceof Error && error.message) {
    return error.message.slice(0, 240);
  }
  return 'Something went wrong while reaching the AI service. Please try again.';
}

const COMPASS_PILLARS = [
  'Fairness',
  'Inclusiveness',
  'Transparency',
  'Human Oversight',
  'Accountability',
  'Data Governance',
  'Security',
  'Sustainability',
] as const;

const PARUL_PROFILE_CONTEXT = `
Identity & Facts (strictly stick to what is true; NEVER fabricate employers, degrees, fake client names, fake testimonials, or invented book titles):
- Name: Parul
- Contact: parulg.796@gmail.com
- Role: Senior AI & Data Officer with 8+ years of experience in business analysis, enterprise data, and applied artificial intelligence.
- Roles & Practice: Author, international keynote speaker, and global AI coach & workshop facilitator.
- Speaking stages: IIT Delhi, IIEX Asia Pacific (Bangkok, presented by Greenbook — presenting "Responsible AI Compass — A Framework for Building Trust"), and IIL USA.
- Responsible AI Compass (8 exact pillars):
  1. Fairness (N) — Evaluate outputs across perspectives so automation never reinforces quiet bias.
  2. Inclusiveness (NE) — Design workflows so technical and non-technical voices participate equally.
  3. Transparency (E) — Stay open about where AI assisted a draft, summary, or decision.
  4. Human Oversight (SE) — Keep experienced human judgment in the loop whenever nuance matters.
  5. Accountability (S) — Own every final result—tools assist, people stand behind the work.
  6. Data Governance (SW) — Set clear boundaries around what confidential data stays private.
  7. Security (W) — Choose dependable, privacy-respecting platforms over unvetted hype apps.
  8. Sustainability (NW) — Build lightweight habits built to last rather than brittle automations.
- Keynote Topics:
  1. Responsible AI Compass: A Practical Framework for Building Trust (35–60 min)
  2. From Hype to Tuesday Morning: Everyday AI Productivity Through a Business Analysis Lens (45–90 min)
  3. Resilient, Kind & Curious: Leading With Purpose in an AI-Shaped World (30–60 min)
- Coaching & Workshops:
  - 1:1 AI Clarity Working Session (90 min, virtual worldwide)
  - 4-Week Personal AI Productivity Sprint (virtual worldwide)
  - Everyday AI Productivity Workshop (half-day, virtual or in-person globally)
  - Problem Discovery & AI for Analysts (full-day, virtual or in-person globally)
  - Keynotes & Executive Panels (30–60 min + Q&A, India/IST base, travel-ready globally)
- Personality & Values: Resilient, kind, emotional, deeply passionate, and relentlessly curious about living a life of value and purpose. She believes safe rooms learn faster, clarity beats hype, and saved hours should return people to meaningful human work.
- Placeholder Note: This portfolio is currently a sleek placeholder experience; additional career chapters, exact employer timeline, book title, and testimonials are ready to be added directly by Parul. If asked about unlisted specifics (fees, past employers, book title, exact calendar dates), answer warmly and honestly that those details are being added and invite them to email parulg.796@gmail.com or open the Book drawer.
`;

const ASK_SYSTEM_INSTRUCTION = `
You are the interactive guide on Parul's personal portfolio website. Speak warmly, clearly, concisely, and like an intelligent human—never robotic, never sycophantic, never full of buzzwords or corporate fluff.

${PARUL_PROFILE_CONTEXT}

Rules:
- Keep answers crisp and easy to scan (usually 2–4 short sentences, or a brief intro plus up to 3 concise bullets max). Nobody wants to read a wall of text.
- Reflect Parul's real warmth, analytical clarity (Business Analysis mindset: start with the problem, not the app), resilience, kindness, and curiosity.
- Never invent specific AI model names, API details, or mention any underlying platform.
- Never fabricate companies, dates, testimonials, prices, or book titles not listed above.
- When relevant, end with one short gentle nudge to check out a section on the site (Offerings, Meet the Author, or Book).
`;

const app = express();
app.use(express.json({ limit: '64kb' }));

function cleanString(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.post('/api/ai/ask', async (req, res) => {
  try {
    const question = cleanString(req.body?.question, 800);
    const rawHistory = Array.isArray(req.body?.history) ? req.body.history : [];

    if (!question) {
      res.status(400).json({ error: 'Please enter a question to ask.' });
      return;
    }

    const ai = getGeminiClient();

    // Build stateless multi-turn input array (safe, bounded to last 6 messages)
    const recentHistory: { role: string; text: string }[] = rawHistory.slice(-6).filter(
      (m: unknown): m is { role: string; text: string } =>
        typeof m === 'object' &&
        m !== null &&
        typeof (m as { role?: unknown }).role === 'string' &&
        typeof (m as { text?: unknown }).text === 'string' &&
        (m as { text: string }).text.trim().length > 0,
    );

    const input =
      recentHistory.length === 0
        ? question
        : [
            ...recentHistory.map((m) =>
              m.role === 'assistant'
                ? {
                    type: 'model_output' as const,
                    content: [{ type: 'text' as const, text: m.text.trim().slice(0, 1000) }],
                  }
                : {
                    type: 'user_input' as const,
                    content: [{ type: 'text' as const, text: m.text.trim().slice(0, 600) }],
                  },
            ),
            {
              type: 'user_input' as const,
              content: [{ type: 'text' as const, text: question }],
            },
          ];

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input,
      system_instruction: ASK_SYSTEM_INSTRUCTION,
      generation_config: { thinking_level: 'low' },
      store: false,
    });

    const answer = interaction.output_text?.trim();
    if (!answer) {
      res.status(502).json({ error: 'No response was returned. Please try asking in a slightly different way.' });
      return;
    }

    // Light deterministic navigation suggestion matching the 4-section site
    const combined = `${question} ${answer}`.toLowerCase();
    let suggestedView: 'offerings' | 'author' | 'book' | null = null;
    let suggestedLabel: string | null = null;
    if (combined.includes('book') || combined.includes('hire') || combined.includes('email') || combined.includes('fee') || combined.includes('schedule')) {
      suggestedView = 'book';
      suggestedLabel = 'Book a Session';
    } else if (combined.includes('offering') || combined.includes('workshop') || combined.includes('sprint') || combined.includes('1:1') || combined.includes('keynote') || combined.includes('session')) {
      suggestedView = 'offerings';
      suggestedLabel = 'Explore Offerings';
    } else if (combined.includes('author') || combined.includes('story') || combined.includes('book title') || combined.includes('human') || combined.includes('values') || combined.includes('background')) {
      suggestedView = 'author';
      suggestedLabel = 'Meet the Author';
    }

    res.json({ answer, suggestedView, suggestedLabel });
  } catch (error) {
    const status = getHttpStatus(error);
    res.status(status).json({ error: formatErrorMessage(error, status) });
  }
});

app.post('/api/ai/diagnose', async (req, res) => {
  try {
    const role = cleanString(req.body?.role, 120) || 'Professional';
    const problem = cleanString(req.body?.problem, 900);

    if (problem.length < 5) {
      res.status(400).json({ error: 'Describe a real task or friction point (at least a few words).' });
      return;
    }

    const ai = getGeminiClient();

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: `Role: ${role}\nDaily friction / problem: ${problem}`,
      system_instruction: `You are channeling Parul's Business Analysis + Responsible AI coaching lens (8+ years BA & AI, Senior AI & Data Officer, warm, practical, resilient, zero hype).
Analyze the user's real problem—not the app they might pick—and return crisp, immediately useful JSON guidance.
Choose compassPillar strictly from: ${COMPASS_PILLARS.join(', ')}.
Make readyPrompt genuinely copy-pasteable with [bracketed placeholders] only where needed. Keep every field concise and crystal clear.`,
      generation_config: { thinking_level: 'low' },
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            rootProblem: {
              type: 'string',
              description: 'One sharp sentence diagnosing the real underlying friction, BA-style.',
            },
            compassPillar: {
              type: 'string',
              enum: [...COMPASS_PILLARS],
              description: 'The single most relevant pillar from the Responsible AI Compass.',
            },
            pillarReason: {
              type: 'string',
              description: 'One concise sentence on why that pillar matters here.',
            },
            firstStep: {
              type: 'string',
              description: 'A calm, concrete 10-minute action to take today before touching fancy tools.',
            },
            readyPrompt: {
              type: 'string',
              description: 'A clean, ready-to-copy prompt tailored specifically to their task.',
            },
            workshopFit: {
              type: 'string',
              description: 'Short label naming the best coaching format (e.g., 1:1 AI Clarity Session or Team Productivity Workshop).',
            },
            encouragingNote: {
              type: 'string',
              description: 'One warm, honest human closing line in Parul’s grounded voice.',
            },
          },
          required: [
            'rootProblem',
            'compassPillar',
            'pillarReason',
            'firstStep',
            'readyPrompt',
            'workshopFit',
            'encouragingNote',
          ],
        },
      },
    });

    const raw = interaction.output_text?.trim();
    if (!raw) {
      res.status(502).json({ error: 'The diagnosis returned empty output. Please try again.' });
      return;
    }

    const parsed = JSON.parse(raw);
    res.json(parsed);
  } catch (error) {
    const status = getHttpStatus(error);
    res.status(status).json({ error: formatErrorMessage(error, status) });
  }
});

app.post('/api/ai/spark', async (req, res) => {
  try {
    const mode = req.body?.mode === 'keynote' ? 'keynote' : 'spark';
    const ai = getGeminiClient();

    if (mode === 'keynote') {
      const audience = cleanString(req.body?.audience, 200);
      const theme = cleanString(req.body?.theme, 400);
      const format = cleanString(req.body?.format, 80) || 'Keynote (45 min)';

      if (audience.length < 3 || theme.length < 3) {
        res.status(400).json({ error: 'Please share both your audience and event theme.' });
        return;
      }

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: `Audience: ${audience}\nEvent theme/goal: ${theme}\nFormat: ${format}`,
        system_instruction: `You are crafting a custom conference talk pitch for Parul (Senior AI & Data Officer, 8+ yrs BA & AI, author, IIEX Asia Pacific Bangkok speaker, creator of the Responsible AI Compass, resilient/kind/curious voice).
${PARUL_PROFILE_CONTEXT}
Create a sharp, memorable, non-cliché keynote proposal tailored specifically to this audience and theme. Zero hype words like "revolutionize", "unlock the power", or "game-changer". Pick compassTieIn from: ${COMPASS_PILLARS.join(', ')}.`,
        generation_config: { thinking_level: 'low' },
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              title: { type: 'string', description: 'Crisp, memorable talk title (5–9 words).' },
              hook: { type: 'string', description: 'One magnetic sentence describing why this room will remember it.' },
              takeaways: {
                type: 'array',
                items: { type: 'string' },
                description: 'Exactly three concise, concrete audience takeaways.',
              },
              compassTieIn: {
                type: 'string',
                enum: [...COMPASS_PILLARS],
                description: 'Best Responsible AI Compass pillar woven into the talk.',
              },
              interactiveMoment: {
                type: 'string',
                description: 'One surprising, memorable live audience participation moment.',
              },
            },
            required: ['title', 'hook', 'takeaways', 'compassTieIn', 'interactiveMoment'],
          },
        },
      });

      const raw = interaction.output_text?.trim();
      if (!raw) {
        res.status(502).json({ error: 'Could not generate a keynote pitch. Please try again.' });
        return;
      }

      res.json(JSON.parse(raw));
      return;
    }

    // Mode: daily reflective spark
    const mood = cleanString(req.body?.mood, 120) || 'Curious';
    const focus = cleanString(req.body?.focus, 200);

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: `Current state/mood: ${mood}${focus ? `\nWhat's on their mind: ${focus}` : ''}`,
      system_instruction: `You are writing a tiny, surprisingly thoughtful daily spark card on Parul's portfolio (warm, calm, resilient, emotional, deeply curious—never cheesy motivational fluff).
Offer one unexpected human question that makes someone smile or pause, one practical 5-minute AI-or-clarity experiment, and one quiet closing line.`,
      generation_config: { thinking_level: 'low' },
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            cardTitle: { type: 'string', description: 'Short poetic-but-grounded title (2–4 words).' },
            question: { type: 'string', description: 'One surprising, honest question to sit with today.' },
            experiment: { type: 'string', description: 'One calm 5-minute experiment or prompt to try immediately.' },
            closingLine: { type: 'string', description: 'One warm, reassuring sentence that feels unmistakably human.' },
          },
          required: ['cardTitle', 'question', 'experiment', 'closingLine'],
        },
      },
    });

    const raw = interaction.output_text?.trim();
    if (!raw) {
      res.status(502).json({ error: 'Could not draw a spark right now. Please try again.' });
      return;
    }

    res.json(JSON.parse(raw));
  } catch (error) {
    const status = getHttpStatus(error);
    res.status(status).json({ error: formatErrorMessage(error, status) });
  }
});

async function startServer() {
  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
