export type AppView = 'home' | 'offerings' | 'speak' | 'author';

export interface AskMessage {
  role: 'user' | 'assistant';
  text: string;
  suggestedView?: 'offerings' | 'author' | 'book' | null;
  suggestedLabel?: string | null;
}

export interface AskResponse {
  answer: string;
  suggestedView?: 'offerings' | 'author' | 'book' | null;
  suggestedLabel?: string | null;
}

export async function askParulGuide(question: string, history: AskMessage[]): Promise<AskResponse> {
  const response = await fetch('/api/ai/ask', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      question,
      history: history.map((m) => ({ role: m.role, text: m.text })),
    }),
  });

  const data = await response.json().catch(() => null);
  if (!response.ok) {
    const message =
      data && typeof data.error === 'string'
        ? data.error
        : `Request failed (${response.status}). Please try again.`;
    throw new Error(message);
  }
  return data as AskResponse;
}
