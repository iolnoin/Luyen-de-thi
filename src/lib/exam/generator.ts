import type {
  DragCategorizePayload,
  DragFillPayload,
  DragMatchPayload,
  ExamSnapshotWithAnswer,
  MultiChoicePayload,
  QuestionAnswer,
  QuestionPayload,
  QuestionType,
  SingleChoicePayload,
} from "./types";

export interface SourceQuestionRecord {
  id: string;
  chapterId: string;
  chapterTitle: string;
  chapterShortTitle: string;
  order: number;
  type: QuestionType;
  prompt: string;
  instruction: string | null;
  payload: QuestionPayload;
  answer: QuestionAnswer;
  explanation: string | null;
}

export function shuffleArray<T>(items: readonly T[], rng: () => number = Math.random): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function prepareQuestionForExam(
  q: SourceQuestionRecord,
  shuffleOptions: boolean,
  rng: () => number
): ExamSnapshotWithAnswer {
  let payload: QuestionPayload = structuredClone(q.payload);

  if (q.type === "SINGLE_CHOICE" && shuffleOptions) {
    const p = payload as SingleChoicePayload;
    payload = { ...p, options: shuffleArray(p.options, rng) };
  } else if (q.type === "MULTI_CHOICE" && shuffleOptions) {
    const p = payload as MultiChoicePayload;
    payload = { ...p, options: shuffleArray(p.options, rng) };
  } else if (q.type === "DRAG_CATEGORIZE") {
    const p = payload as DragCategorizePayload;
    payload = { ...p, chips: shuffleArray(p.chips, rng) };
  } else if (q.type === "DRAG_MATCH") {
    const p = payload as DragMatchPayload;
    payload = { ...p, chips: shuffleArray(p.chips, rng) };
  } else if (q.type === "DRAG_FILL") {
    const p = payload as DragFillPayload;
    payload = { ...p, chips: shuffleArray(p.chips, rng) };
  }

  return {
    id: q.id,
    chapterId: q.chapterId,
    chapterTitle: q.chapterTitle,
    chapterShortTitle: q.chapterShortTitle,
    order: q.order,
    type: q.type,
    prompt: q.prompt,
    instruction: q.instruction,
    payload,
    answer: structuredClone(q.answer),
    explanation: q.explanation,
  };
}

export function generateChapterExam(
  questions: readonly SourceQuestionRecord[],
  options: {
    questionCount?: number;
    shuffleQuestions?: boolean;
    shuffleOptions?: boolean;
    rng?: () => number;
  } = {}
): ExamSnapshotWithAnswer[] {
  const {
    questionCount,
    shuffleQuestions = true,
    shuffleOptions = true,
    rng = Math.random,
  } = options;

  const sorted = [...questions].sort((a, b) => a.order - b.order);
  const pool = shuffleQuestions ? shuffleArray(sorted, rng) : sorted;
  const limit =
    typeof questionCount === "number" && questionCount > 0
      ? Math.min(questionCount, pool.length)
      : pool.length;

  return pool.slice(0, limit).map((q) => prepareQuestionForExam(q, shuffleOptions, rng));
}

export function generateSkillExam(
  chaptersWithQuestions: readonly {
    chapterId: string;
    questions: readonly SourceQuestionRecord[];
  }[],
  options: {
    questionCount: number;
    shuffleOptions?: boolean;
    rng?: () => number;
  }
): ExamSnapshotWithAnswer[] {
  const { questionCount, shuffleOptions = true, rng = Math.random } = options;

  const buckets = chaptersWithQuestions
    .map((ch) => ({
      chapterId: ch.chapterId,
      remaining: shuffleArray(ch.questions, rng),
      picked: [] as SourceQuestionRecord[],
    }))
    .filter((b) => b.remaining.length > 0);

  if (buckets.length === 0 || questionCount <= 0) {
    return [];
  }

  const totalAvailable = buckets.reduce((sum, b) => sum + b.remaining.length, 0);
  const targetTotal = Math.min(questionCount, totalAvailable);

  // Round-robin / balanced allocation across chapters so each chapter gets an equal share
  let totalPicked = 0;
  let active = buckets.filter((b) => b.remaining.length > 0);

  while (totalPicked < targetTotal && active.length > 0) {
    const needed = targetTotal - totalPicked;
    const perBucket = Math.max(1, Math.floor(needed / active.length));
    let progressed = false;

    for (const bucket of active) {
      if (totalPicked >= targetTotal) break;
      const take = Math.min(perBucket, bucket.remaining.length, targetTotal - totalPicked);
      if (take > 0) {
        bucket.picked.push(...bucket.remaining.splice(0, take));
        totalPicked += take;
        progressed = true;
      }
    }

    if (!progressed) break;
    active = buckets.filter((b) => b.remaining.length > 0);
  }

  const combined = buckets.flatMap((b) => b.picked);
  const shuffledCombined = shuffleArray(combined, rng);
  return shuffledCombined.map((q) => prepareQuestionForExam(q, shuffleOptions, rng));
}
