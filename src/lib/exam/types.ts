export type QuestionType =
  | "SINGLE_CHOICE"
  | "MULTI_CHOICE"
  | "TRUE_FALSE"
  | "DRAG_CATEGORIZE"
  | "DRAG_MATCH"
  | "DRAG_FILL";

export interface ChoiceOption {
  id: string;
  text: string;
}

export interface SingleChoicePayload {
  options: ChoiceOption[];
}
export interface SingleChoiceAnswer {
  correctId: string;
}
export interface SingleChoiceUserAnswer {
  selectedId: string | null;
}

export interface MultiChoicePayload {
  options: ChoiceOption[];
  selectCount: number;
}
export interface MultiChoiceAnswer {
  correctIds: string[];
}
export interface MultiChoiceUserAnswer {
  selectedIds: string[];
}

export interface TrueFalseStatement {
  id: string;
  text: string;
}
export interface TrueFalsePayload {
  statements: TrueFalseStatement[];
}
export interface TrueFalseAnswer {
  map: Record<string, boolean>;
}
export interface TrueFalseUserAnswer {
  map: Record<string, boolean | null>;
}

export interface DragChip {
  id: string;
  text: string;
}

export interface DragColumn {
  id: string;
  title: string;
}

export interface DragCategorizePayload {
  columns: DragColumn[];
  chips: DragChip[];
}
export interface DragCategorizeAnswer {
  columnMap: Record<string, string[]>;
}
export interface DragCategorizeUserAnswer {
  columnMap: Record<string, string[]>;
}

export interface DragMatchPrompt {
  id: string;
  text: string;
}
export interface DragMatchPayload {
  prompts: DragMatchPrompt[];
  chips: DragChip[];
}
export interface DragMatchAnswer {
  matchMap: Record<string, string>;
}
export interface DragMatchUserAnswer {
  matchMap: Record<string, string | null>;
}

export interface DragFillPayload {
  textBefore: string;
  textAfter: string;
  chips: DragChip[];
}
export interface DragFillAnswer {
  correctChipId: string;
}
export interface DragFillUserAnswer {
  selectedChipId: string | null;
}

export type QuestionPayload =
  | SingleChoicePayload
  | MultiChoicePayload
  | TrueFalsePayload
  | DragCategorizePayload
  | DragMatchPayload
  | DragFillPayload;

export type QuestionAnswer =
  | SingleChoiceAnswer
  | MultiChoiceAnswer
  | TrueFalseAnswer
  | DragCategorizeAnswer
  | DragMatchAnswer
  | DragFillAnswer;

export type UserQuestionAnswer =
  | SingleChoiceUserAnswer
  | MultiChoiceUserAnswer
  | TrueFalseUserAnswer
  | DragCategorizeUserAnswer
  | DragMatchUserAnswer
  | DragFillUserAnswer;

export interface QuestionSeedInput {
  order: number;
  type: QuestionType;
  prompt: string;
  instruction?: string | null;
  payload: QuestionPayload;
  answer: QuestionAnswer;
  explanation?: string | null;
}

export interface ExamSnapshotQuestion {
  id: string;
  chapterId: string;
  chapterTitle: string;
  chapterShortTitle: string;
  order: number;
  type: QuestionType;
  prompt: string;
  instruction: string | null;
  payload: QuestionPayload;
  answer?: QuestionAnswer;
  explanation: string | null;
}

export type ExamSnapshotWithAnswer = ExamSnapshotQuestion & {
  answer: QuestionAnswer;
};

export interface GradedQuestionResult {
  questionId: string;
  chapterId: string;
  chapterTitle: string;
  chapterShortTitle: string;
  earned: number;
  max: 1;
  status: "correct" | "partial" | "wrong";
  userAnswer: UserQuestionAnswer | null;
  correctAnswer: QuestionAnswer;
}

export interface ChapterPerformance {
  chapterId: string;
  chapterTitle: string;
  shortTitle: string;
  total: number;
  earned: number;
  correctCount: number;
  partialCount: number;
  wrongCount: number;
  percentage: number;
}

export interface ExamResultSummary {
  score: number;
  rawPoints: number;
  totalQuestions: number;
  correctCount: number;
  partialCount: number;
  wrongCount: number;
  questions: GradedQuestionResult[];
  chapterBreakdown: ChapterPerformance[];
}
