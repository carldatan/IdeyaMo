export type ProjectIdea = {
  title: string;
  summary: string;
  objectives: string[];
  features: string[];
  techStack: string[];
  plan: { phase: string; tasks: string[] }[];
};

export type GenerationResult = { ideas: ProjectIdea[] };

export type HistoryRow = {
  id: string;
  created_at: string;
  field: string;
  difficulty: string;
  technology: string;
  result: GenerationResult;
};
