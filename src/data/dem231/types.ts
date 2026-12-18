export interface GraphNode {
  id: string;
  label: string;
  x: number;
  y: number;
  highlight?: "start" | "end" | "active";
}

export interface GraphEdge {
  from: string;
  to: string;
  weight?: number;
  directed?: boolean;
  highlight?: boolean;
  labelOffsetX?: number;
  labelOffsetY?: number;
}

export interface GraphSpec {
  title?: string;
  width?: number;
  height?: number;
  nodes: GraphNode[];
  edges: GraphEdge[];
}

export interface MatrixSpec {
  title?: string;
  headers: string[];
  rows: (number | string)[][];
}

export interface TableSpec {
  title?: string;
  headers: string[];
  rows: string[][];
}

export type ContentBlock =
  | { type: "text"; text: string }
  | { type: "list"; title?: string; items: string[] }
  | { type: "code"; title?: string; language?: string; code: string }
  | { type: "formula"; label?: string; title?: string; lines: string[] }
  | { type: "matrix"; matrix: MatrixSpec }
  | { type: "graph"; graph: GraphSpec }
  | {
      type: "table";
      title?: string;
      table?: TableSpec;
      headers?: string[];
      rows?: string[][];
    }
  | { type: "callout"; tone: "essence" | "tip" | "warning"; title: string; text: string };

export interface FlashcardItem {
  id: string;
  topicOrder: number;
  category: string;
  front: string;
  back: string;
  example?: string;
  graph?: GraphSpec;
}

export interface TopicSummary {
  topicOrder: number;
  shortTitle: string;
  title: string;
  overview: string;
  sections: {
    heading: string;
    blocks: ContentBlock[];
  }[];
  oralTips: string[];
}

export interface WrittenSubPart {
  label: string;
  solution: ContentBlock[];
}

export interface WrittenQuestionItem {
  number: number;
  points: string;
  promptBlocks: ContentBlock[];
  subParts: WrittenSubPart[];
  commonMistakes: string[];
}

export interface WrittenExamItem {
  id: string;
  skillOrder: 1 | 2 | 3;
  examCode: string;
  title: string;
  durationMinutes: number;
  topicScope: string;
  questions: WrittenQuestionItem[];
}

export interface WrittenSkillGroup {
  order: 1 | 2 | 3;
  title: string;
  subtitle: string;
  topicScope: string;
  durationMinutes: number;
  exams: WrittenExamItem[];
}

export interface OralFollowUpItem {
  id: string;
  question: string;
  whyAsked: string;
  modelAnswer: ContentBlock[];
}

export interface OralQuestionItem {
  number: number;
  points: string;
  topicTag: string;
  promptBlocks: ContentBlock[];
  thinkingHints: string[];
  solutionBlocks: ContentBlock[];
  essenceExplanation: string;
  miniFollowUps: { q: string; a: string }[];
}

export interface OralExamItem {
  id: string;
  examNumber: string;
  title: string;
  durationMinutes: number;
  summaryTags: string[];
  questions: OralQuestionItem[];
  question4FollowUps: OralFollowUpItem[];
}

export interface SubjectStudyExtras {
  subjectSlug: string;
  hasOralExams: boolean;
  hasWrittenSkills: boolean;
  hasFlashcards: boolean;
  oralExams: OralExamItem[];
  writtenSkillGroups: WrittenSkillGroup[];
  topicSummaries: TopicSummary[];
  flashcards: FlashcardItem[];
}
