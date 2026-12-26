export type Command = {
  cmd: string;
  desc: string;
};

export type Concept = {
  title: string;
  body: string;
};

export type QuizQuestion = {
  q: string;
  options: string[];
  answer: number;
  explain: string;
};

export type Resource = {
  title: string;
  url: string;
};

export type Lesson = {
  id: string;
  title: string;
  minutes: number;
  xp: number;
  objective: string;
  why: string;
  concepts: Concept[];
  steps: string[];
  commands: Command[];
  tools: string[];
  defense: string[];
  practice: Resource[];
  quiz: QuizQuestion[];
};

export type Phase = {
  id: string;
  number: number;
  title: string;
  tagline: string;
  icon: string;
  accent: string;
  weeks: string;
  summary: string;
  outcomes: string[];
  lessons: Lesson[];
};

export type Tool = {
  id: string;
  name: string;
  category: "Recon" | "Web" | "Network" | "Exploitation" | "Passwords" | "Mobile" | "Defense" | "Utility";
  what: string;
  example: string;
};
