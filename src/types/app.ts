export type AppView =
  | 'home'
  | 'offerings'
  | 'ask'
  | 'lab'
  | 'compass'
  | 'kit'
  | 'author';

export type LabMode = 'diagnose' | 'keynote' | 'spark';

export interface AskMessage {
  role: 'user' | 'assistant';
  text: string;
  suggestedView?: AppView | 'book' | null;
  suggestedLabel?: string | null;
}

export interface DiagnoseResult {
  rootProblem: string;
  compassPillar: string;
  pillarReason: string;
  firstStep: string;
  readyPrompt: string;
  workshopFit: string;
  encouragingNote: string;
}

export interface KeynotePitchResult {
  title: string;
  hook: string;
  takeaways: string[];
  compassTieIn: string;
  interactiveMoment: string;
}

export interface DailySparkResult {
  cardTitle: string;
  question: string;
  experiment: string;
  closingLine: string;
}
