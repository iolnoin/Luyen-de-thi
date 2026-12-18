import { dem231Chapters, dem231SkillTests } from "@/data/dem231";
import { mlnChapters, mlnSkillTests } from "@/data/mln";
import {
  generateChapterExam,
  generateSkillExam,
  shuffleArray,
  type SourceQuestionRecord,
} from "@/lib/exam/generator";
import { gradeExamAttempt } from "@/lib/exam/grader";
import { QuestionInputSchema, SubjectImportSchema } from "@/lib/exam/schemas";
import { parseQuestionTemplateText } from "@/lib/exam/text-parser";
import type {
  ExamResultSummary,
  ExamSnapshotQuestion,
  ExamSnapshotWithAnswer,
  QuestionAnswer,
  QuestionPayload,
  QuestionType,
  UserQuestionAnswer,
} from "@/lib/exam/types";
import { slugify } from "@/lib/utils";

export const STORAGE_KEY = "onthi_hub_db_v1";
export const CURRENT_DB_VERSION = 2;

export interface StoredSubject {
  id: string;
  slug: string;
  code: string;
  name: string;
  description: string | null;
  color: string;
  icon: string;
  createdAt: string;
}

export interface StoredChapter {
  id: string;
  subjectId: string;
  order: number;
  shortTitle: string;
  title: string;
  description: string | null;
  defaultTime: number;
}

export interface StoredSkillTest {
  id: string;
  subjectId: string;
  order: number;
  title: string;
  description: string | null;
  questionCount: number;
  durationMinutes: number;
  chapterIds: string[];
}

export interface StoredQuestion {
  id: string;
  chapterId: string;
  order: number;
  type: QuestionType;
  prompt: string;
  instruction: string | null;
  payload: QuestionPayload;
  answer: QuestionAnswer;
  explanation: string | null;
}

export interface StoredExamAttempt {
  id: string;
  subjectId: string;
  mode: "CHAPTER" | "SKILL" | "RETRY_WRONG";
  chapterId: string | null;
  skillTestId: string | null;
  title: string;
  durationMinutes: number;
  totalQuestions: number;
  questions: ExamSnapshotWithAnswer[];
  answers: Record<string, UserQuestionAnswer>;
  flagged: string[];
  result: ExamResultSummary | null;
  score: number | null;
  rawPoints: number | null;
  correctCount: number | null;
  partialCount: number | null;
  wrongCount: number | null;
  startedAt: string;
  submittedAt: string | null;
  timeSpentSec: number | null;
}

export interface LocalExamDatabase {
  version: number;
  subjects: StoredSubject[];
  chapters: StoredChapter[];
  skillTests: StoredSkillTest[];
  questions: StoredQuestion[];
  attempts: StoredExamAttempt[];
}

export interface SubjectSummaryItem {
  id: string;
  slug: string;
  code: string;
  name: string;
  description: string | null;
  color: string;
  chapterCount: number;
  questionCount: number;
  skillTestCount: number;
  averageScore: number | null;
  latestAttempt: {
    id: string;
    score: number | null;
    submittedAt: string | null;
  } | null;
}

function makeId(prefix: string): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `${prefix}-${crypto.randomUUID().slice(0, 12)}`;
  }
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

interface BuiltinSeedSpec {
  id: string;
  slug: string;
  code: string;
  name: string;
  description: string;
  color: string;
  icon: string;
  createdAt: string;
  chapterPrefix: string;
  questionPrefix: string;
  skillPrefix: string;
  chapters: typeof mlnChapters;
  skillTests: typeof mlnSkillTests;
}

const BUILTIN_SUBJECT_SPECS: BuiltinSeedSpec[] = [
  {
    id: "subj-mln111",
    slug: "triet-hoc-mac-lenin",
    code: "MLN111",
    name: "Triết học Mác - Lênin",
    description:
      "Ngân hàng đề cương đầy đủ 9 chương/bài (269 câu hỏi) với 3 bài test kĩ năng và đa dạng dạng câu hỏi.",
    color: "indigo",
    icon: "book",
    createdAt: "2026-01-01T00:00:00.000Z",
    chapterPrefix: "ch-mln",
    questionPrefix: "q-mln",
    skillPrefix: "st-mln",
    chapters: mlnChapters,
    skillTests: mlnSkillTests,
  },
  {
    id: "subj-dem231",
    slug: "toan-roi-rac",
    code: "DEM231",
    name: "Toán rời rạc",
    description:
      "Ôn thi kết thúc học phần Vấn đáp (6 đề minh họa), 15 đề Thực hành Kĩ năng 1–2–3, Trắc nghiệm & Flashcard 9 chủ đề.",
    color: "emerald",
    icon: "book",
    createdAt: "2026-09-01T00:00:00.000Z",
    chapterPrefix: "ch-dem",
    questionPrefix: "q-dem",
    skillPrefix: "st-dem",
    chapters: dem231Chapters,
    skillTests: dem231SkillTests,
  },
];

const BUILTIN_SUBJECT_IDS = new Set(BUILTIN_SUBJECT_SPECS.map((s) => s.id));

function seedBuiltinSubject(spec: BuiltinSeedSpec) {
  const subject: StoredSubject = {
    id: spec.id,
    slug: spec.slug,
    code: spec.code,
    name: spec.name,
    description: spec.description,
    color: spec.color,
    icon: spec.icon,
    createdAt: spec.createdAt,
  };

  const chapters: StoredChapter[] = [];
  const questions: StoredQuestion[] = [];
  const chapterIdByOrder = new Map<number, string>();

  for (const ch of spec.chapters) {
    const chId = `${spec.chapterPrefix}-${ch.order}`;
    chapterIdByOrder.set(ch.order, chId);
    chapters.push({
      id: chId,
      subjectId: spec.id,
      order: ch.order,
      shortTitle: ch.shortTitle,
      title: ch.title,
      description: ch.description,
      defaultTime: ch.defaultTime,
    });

    for (const q of ch.questions) {
      questions.push({
        id: `${spec.questionPrefix}-${ch.order}-${q.order}`,
        chapterId: chId,
        order: q.order,
        type: q.type,
        prompt: q.prompt,
        instruction: q.instruction ?? null,
        payload: structuredClone(q.payload),
        answer: structuredClone(q.answer),
        explanation: q.explanation ?? null,
      });
    }
  }

  const skillTests: StoredSkillTest[] = spec.skillTests.map((st) => ({
    id: `${spec.skillPrefix}-${st.order}`,
    subjectId: spec.id,
    order: st.order,
    title: st.title,
    description: st.description,
    questionCount: st.questionCount,
    durationMinutes: st.durationMinutes,
    chapterIds: st.chapterOrders
      .map((ord) => chapterIdByOrder.get(ord))
      .filter((id): id is string => Boolean(id)),
  }));

  return { subject, chapters, skillTests, questions };
}

export function buildDefaultDatabase(): LocalExamDatabase {
  const subjects: StoredSubject[] = [];
  const chapters: StoredChapter[] = [];
  const skillTests: StoredSkillTest[] = [];
  const questions: StoredQuestion[] = [];

  for (const spec of BUILTIN_SUBJECT_SPECS) {
    const seeded = seedBuiltinSubject(spec);
    subjects.push(seeded.subject);
    chapters.push(...seeded.chapters);
    skillTests.push(...seeded.skillTests);
    questions.push(...seeded.questions);
  }

  return {
    version: CURRENT_DB_VERSION,
    subjects,
    chapters,
    skillTests,
    questions,
    attempts: [],
  };
}

export function migrateDatabaseIfNeeded(db: LocalExamDatabase): {
  db: LocalExamDatabase;
  migrated: boolean;
} {
  if ((db.version ?? 1) >= CURRENT_DB_VERSION) {
    return { db, migrated: false };
  }

  let nextSubjects = [...db.subjects];
  let nextChapters = [...db.chapters];
  let nextSkillTests = [...db.skillTests];
  let nextQuestions = [...db.questions];

  for (const spec of BUILTIN_SUBJECT_SPECS) {
    if (!nextSubjects.some((s) => s.id === spec.id || s.slug === spec.slug)) {
      const seeded = seedBuiltinSubject(spec);
      nextSubjects.push(seeded.subject);
      nextChapters.push(...seeded.chapters);
      nextSkillTests.push(...seeded.skillTests);
      nextQuestions.push(...seeded.questions);
    }
  }

  return {
    db: {
      ...db,
      version: CURRENT_DB_VERSION,
      subjects: nextSubjects,
      chapters: nextChapters,
      skillTests: nextSkillTests,
      questions: nextQuestions,
    },
    migrated: true,
  };
}

export function loadDatabase(): LocalExamDatabase {
  if (typeof window === "undefined") {
    return buildDefaultDatabase();
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const initial = buildDefaultDatabase();
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
      return initial;
    }
    const parsed = JSON.parse(raw) as Partial<LocalExamDatabase>;
    if (!Array.isArray(parsed.subjects) || !Array.isArray(parsed.chapters)) {
      const initial = buildDefaultDatabase();
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
      return initial;
    }
    const baseDb: LocalExamDatabase = {
      version: parsed.version ?? 1,
      subjects: parsed.subjects ?? [],
      chapters: parsed.chapters ?? [],
      skillTests: parsed.skillTests ?? [],
      questions: parsed.questions ?? [],
      attempts: parsed.attempts ?? [],
    };
    const { db, migrated } = migrateDatabaseIfNeeded(baseDb);
    if (migrated) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
    }
    return db;
  } catch {
    return buildDefaultDatabase();
  }
}

export function saveDatabase(db: LocalExamDatabase): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

export function resetDefaultSubject(): LocalExamDatabase {
  const current = loadDatabase();
  const defaults = buildDefaultDatabase();

  const otherSubjects = current.subjects.filter((s) => !BUILTIN_SUBJECT_IDS.has(s.id));
  const otherChapters = current.chapters.filter((c) => !BUILTIN_SUBJECT_IDS.has(c.subjectId));
  const otherChapterIds = new Set(otherChapters.map((c) => c.id));
  const otherQuestions = current.questions.filter((q) => otherChapterIds.has(q.chapterId));
  const otherSkills = current.skillTests.filter((st) => !BUILTIN_SUBJECT_IDS.has(st.subjectId));

  const next: LocalExamDatabase = {
    version: CURRENT_DB_VERSION,
    subjects: [...defaults.subjects, ...otherSubjects],
    chapters: [...defaults.chapters, ...otherChapters],
    skillTests: [...defaults.skillTests, ...otherSkills],
    questions: [...defaults.questions, ...otherQuestions],
    attempts: current.attempts,
  };
  saveDatabase(next);
  return next;
}

export function listSubjectSummaries(): {
  subjects: SubjectSummaryItem[];
  totalQuestionsAll: number;
} {
  const db = loadDatabase();
  const subjects: SubjectSummaryItem[] = db.subjects.map((s) => {
    const chs = db.chapters.filter((c) => c.subjectId === s.id);
    const chIds = new Set(chs.map((c) => c.id));
    const qCount = db.questions.filter((q) => chIds.has(q.chapterId)).length;
    const stCount = db.skillTests.filter((st) => st.subjectId === s.id).length;

    const finishedAttempts = db.attempts
      .filter((a) => a.subjectId === s.id && a.submittedAt !== null)
      .sort((a, b) => (b.submittedAt ?? "").localeCompare(a.submittedAt ?? ""));

    const scores = finishedAttempts
      .map((a) => a.score)
      .filter((v): v is number => typeof v === "number");
    const averageScore =
      scores.length > 0
        ? Number((scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(2))
        : null;

    const latest = finishedAttempts[0]
      ? {
          id: finishedAttempts[0].id,
          score: finishedAttempts[0].score,
          submittedAt: finishedAttempts[0].submittedAt,
        }
      : null;

    return {
      id: s.id,
      slug: s.slug,
      code: s.code,
      name: s.name,
      description: s.description,
      color: s.color,
      chapterCount: chs.length,
      questionCount: qCount,
      skillTestCount: stCount,
      averageScore,
      latestAttempt: latest,
    };
  });

  const totalQuestionsAll = subjects.reduce((sum, s) => sum + s.questionCount, 0);
  return { subjects, totalQuestionsAll };
}

export function getSubjectWorkspaceData(slugOrId: string) {
  const db = loadDatabase();
  const subject = db.subjects.find((s) => s.slug === slugOrId || s.id === slugOrId);
  if (!subject) return null;

  const subjectChapters = db.chapters
    .filter((c) => c.subjectId === subject.id)
    .sort((a, b) => a.order - b.order);

  const subjectAttempts = db.attempts
    .filter((a) => a.subjectId === subject.id)
    .sort((a, b) => b.startedAt.localeCompare(a.startedAt))
    .slice(0, 25);

  const bestChapterScore = new Map<string, number>();
  const bestSkillScore = new Map<string, number>();
  for (const a of subjectAttempts) {
    if (a.score === null) continue;
    if (a.mode === "CHAPTER" && a.chapterId) {
      const prev = bestChapterScore.get(a.chapterId);
      if (prev === undefined || a.score > prev) bestChapterScore.set(a.chapterId, a.score);
    }
    if (a.mode === "SKILL" && a.skillTestId) {
      const prev = bestSkillScore.get(a.skillTestId);
      if (prev === undefined || a.score > prev) bestSkillScore.set(a.skillTestId, a.score);
    }
  }

  const chapterCountById = new Map<string, number>();
  for (const ch of subjectChapters) {
    chapterCountById.set(
      ch.id,
      db.questions.filter((q) => q.chapterId === ch.id).length
    );
  }

  const chapters = subjectChapters.map((ch) => ({
    id: ch.id,
    order: ch.order,
    shortTitle: ch.shortTitle,
    title: ch.title,
    description: ch.description,
    defaultTime: ch.defaultTime,
    questionCount: chapterCountById.get(ch.id) ?? 0,
    bestScore: bestChapterScore.get(ch.id) ?? null,
  }));

  const chapterById = new Map(subjectChapters.map((c) => [c.id, c]));
  const skillTests = db.skillTests
    .filter((st) => st.subjectId === subject.id)
    .sort((a, b) => a.order - b.order)
    .map((st) => ({
      id: st.id,
      order: st.order,
      title: st.title,
      description: st.description,
      questionCount: st.questionCount,
      durationMinutes: st.durationMinutes,
      chapters: st.chapterIds
        .map((cid) => chapterById.get(cid))
        .filter((c): c is StoredChapter => Boolean(c))
        .sort((a, b) => a.order - b.order)
        .map((c) => ({
          id: c.id,
          order: c.order,
          shortTitle: c.shortTitle,
          questionCount: chapterCountById.get(c.id) ?? 0,
        })),
      bestScore: bestSkillScore.get(st.id) ?? null,
    }));

  return {
    subject: {
      id: subject.id,
      slug: subject.slug,
      code: subject.code,
      name: subject.name,
      description: subject.description,
      color: subject.color,
    },
    chapters,
    skillTests,
    attempts: subjectAttempts.map((a) => ({
      id: a.id,
      mode: a.mode,
      title: a.title,
      durationMinutes: a.durationMinutes,
      totalQuestions: a.totalQuestions,
      score: a.score,
      correctCount: a.correctCount,
      partialCount: a.partialCount,
      wrongCount: a.wrongCount,
      startedAt: a.startedAt,
      submittedAt: a.submittedAt,
      timeSpentSec: a.timeSpentSec,
    })),
  };
}

export function getSubjectManageData(subjectIdOrSlug: string) {
  const db = loadDatabase();
  const subject = db.subjects.find(
    (s) => s.id === subjectIdOrSlug || s.slug === subjectIdOrSlug
  );
  if (!subject) return null;

  const chapters = db.chapters
    .filter((c) => c.subjectId === subject.id)
    .sort((a, b) => a.order - b.order)
    .map((c) => ({
      ...c,
      questions: db.questions
        .filter((q) => q.chapterId === c.id)
        .sort((a, b) => a.order - b.order),
    }));

  const skillTests = db.skillTests
    .filter((st) => st.subjectId === subject.id)
    .sort((a, b) => a.order - b.order);

  return {
    subject,
    chapters,
    skillTests,
  };
}

// Subject CRUD
export function createSubject(input: {
  code: string;
  name: string;
  description?: string | null;
  color: string;
}) {
  const db = loadDatabase();
  const trimmedName = input.name.trim();
  const trimmedCode = input.code.trim().toUpperCase();
  if (!trimmedCode || trimmedName.length < 2) {
    throw new Error("Mã môn và tên môn không hợp lệ");
  }

  const baseSlug = slugify(trimmedName) || slugify(trimmedCode) || "mon-hoc";
  let slug = baseSlug;
  let suffix = 1;
  while (db.subjects.some((s) => s.slug === slug)) {
    slug = `${baseSlug}-${suffix++}`;
  }

  const subject: StoredSubject = {
    id: makeId("subj"),
    slug,
    code: trimmedCode,
    name: trimmedName,
    description: input.description?.trim() || null,
    color: input.color || "indigo",
    icon: "book",
    createdAt: new Date().toISOString(),
  };

  db.subjects.push(subject);
  saveDatabase(db);
  return subject;
}

export function updateSubject(
  id: string,
  input: { code?: string; name?: string; description?: string | null; color?: string }
) {
  const db = loadDatabase();
  const idx = db.subjects.findIndex((s) => s.id === id);
  if (idx === -1) throw new Error("Không tìm thấy môn học");

  const current = db.subjects[idx];
  db.subjects[idx] = {
    ...current,
    ...(input.code !== undefined ? { code: input.code.trim().toUpperCase() } : {}),
    ...(input.name !== undefined ? { name: input.name.trim() } : {}),
    ...(input.description !== undefined
      ? { description: input.description?.trim() || null }
      : {}),
    ...(input.color !== undefined ? { color: input.color } : {}),
  };

  saveDatabase(db);
  return db.subjects[idx];
}

export function deleteSubject(id: string) {
  const db = loadDatabase();
  const chIds = new Set(
    db.chapters.filter((c) => c.subjectId === id).map((c) => c.id)
  );
  db.subjects = db.subjects.filter((s) => s.id !== id);
  db.chapters = db.chapters.filter((c) => c.subjectId !== id);
  db.skillTests = db.skillTests.filter((st) => st.subjectId !== id);
  db.questions = db.questions.filter((q) => !chIds.has(q.chapterId));
  db.attempts = db.attempts.filter((a) => a.subjectId !== id);
  saveDatabase(db);
}

// Chapter CRUD
export function createChapter(
  subjectId: string,
  input: {
    order?: number;
    shortTitle: string;
    title: string;
    description?: string | null;
    defaultTime?: number;
  }
) {
  const db = loadDatabase();
  const existing = db.chapters.filter((c) => c.subjectId === subjectId);
  const maxOrder = existing.reduce((m, c) => Math.max(m, c.order), 0);
  const order = input.order ?? maxOrder + 1;

  const chapter: StoredChapter = {
    id: makeId("ch"),
    subjectId,
    order,
    shortTitle: input.shortTitle.trim(),
    title: input.title.trim(),
    description: input.description?.trim() || null,
    defaultTime: input.defaultTime ?? 30,
  };
  db.chapters.push(chapter);
  saveDatabase(db);
  return chapter;
}

export function updateChapter(
  id: string,
  input: {
    order?: number;
    shortTitle?: string;
    title?: string;
    description?: string | null;
    defaultTime?: number;
  }
) {
  const db = loadDatabase();
  const idx = db.chapters.findIndex((c) => c.id === id);
  if (idx === -1) throw new Error("Không tìm thấy chương");
  const cur = db.chapters[idx];
  db.chapters[idx] = {
    ...cur,
    ...(input.order !== undefined ? { order: input.order } : {}),
    ...(input.shortTitle !== undefined ? { shortTitle: input.shortTitle.trim() } : {}),
    ...(input.title !== undefined ? { title: input.title.trim() } : {}),
    ...(input.description !== undefined ? { description: input.description } : {}),
    ...(input.defaultTime !== undefined ? { defaultTime: input.defaultTime } : {}),
  };
  saveDatabase(db);
  return db.chapters[idx];
}

export function deleteChapter(id: string) {
  const db = loadDatabase();
  db.chapters = db.chapters.filter((c) => c.id !== id);
  db.questions = db.questions.filter((q) => q.chapterId !== id);
  db.skillTests = db.skillTests.map((st) => ({
    ...st,
    chapterIds: st.chapterIds.filter((cid) => cid !== id),
  }));
  saveDatabase(db);
}

// SkillTest CRUD
export function createSkillTest(
  subjectId: string,
  input: {
    order?: number;
    title: string;
    description?: string | null;
    questionCount: number;
    durationMinutes: number;
    chapterIds: string[];
  }
) {
  const db = loadDatabase();
  const existing = db.skillTests.filter((s) => s.subjectId === subjectId);
  const maxOrder = existing.reduce((m, s) => Math.max(m, s.order), 0);

  const st: StoredSkillTest = {
    id: makeId("st"),
    subjectId,
    order: input.order ?? maxOrder + 1,
    title: input.title.trim(),
    description: input.description?.trim() || null,
    questionCount: input.questionCount,
    durationMinutes: input.durationMinutes,
    chapterIds: input.chapterIds,
  };
  db.skillTests.push(st);
  saveDatabase(db);
  return st;
}

export function updateSkillTest(
  id: string,
  input: {
    order?: number;
    title?: string;
    description?: string | null;
    questionCount?: number;
    durationMinutes?: number;
    chapterIds?: string[];
  }
) {
  const db = loadDatabase();
  const idx = db.skillTests.findIndex((s) => s.id === id);
  if (idx === -1) throw new Error("Không tìm thấy bài test kĩ năng");
  const cur = db.skillTests[idx];
  db.skillTests[idx] = {
    ...cur,
    ...(input.order !== undefined ? { order: input.order } : {}),
    ...(input.title !== undefined ? { title: input.title.trim() } : {}),
    ...(input.description !== undefined ? { description: input.description } : {}),
    ...(input.questionCount !== undefined ? { questionCount: input.questionCount } : {}),
    ...(input.durationMinutes !== undefined ? { durationMinutes: input.durationMinutes } : {}),
    ...(input.chapterIds !== undefined ? { chapterIds: input.chapterIds } : {}),
  };
  saveDatabase(db);
  return db.skillTests[idx];
}

export function deleteSkillTest(id: string) {
  const db = loadDatabase();
  db.skillTests = db.skillTests.filter((s) => s.id !== id);
  saveDatabase(db);
}

// Question CRUD
export function createQuestion(
  chapterId: string,
  input: {
    order?: number;
    type: QuestionType;
    prompt: string;
    instruction?: string | null;
    payload: QuestionPayload;
    answer: QuestionAnswer;
    explanation?: string | null;
  }
) {
  const db = loadDatabase();
  const existing = db.questions.filter((q) => q.chapterId === chapterId);
  const maxOrder = existing.reduce((m, q) => Math.max(m, q.order), 0);
  const candidate = {
    order: input.order ?? maxOrder + 1,
    type: input.type,
    prompt: input.prompt,
    instruction: input.instruction ?? null,
    payload: input.payload,
    answer: input.answer,
    explanation: input.explanation ?? null,
  };
  const parsed = QuestionInputSchema.safeParse(candidate);
  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message ?? "Dữ liệu câu hỏi không hợp lệ");
  }

  const question: StoredQuestion = {
    id: makeId("q"),
    chapterId,
    order: parsed.data.order,
    type: parsed.data.type,
    prompt: parsed.data.prompt,
    instruction: parsed.data.instruction ?? null,
    payload: parsed.data.payload as QuestionPayload,
    answer: parsed.data.answer as QuestionAnswer,
    explanation: parsed.data.explanation ?? null,
  };
  db.questions.push(question);
  saveDatabase(db);
  return question;
}

export function updateQuestion(
  id: string,
  input: {
    order?: number;
    type?: QuestionType;
    prompt?: string;
    instruction?: string | null;
    payload?: QuestionPayload;
    answer?: QuestionAnswer;
    explanation?: string | null;
  }
) {
  const db = loadDatabase();
  const idx = db.questions.findIndex((q) => q.id === id);
  if (idx === -1) throw new Error("Không tìm thấy câu hỏi");
  const cur = db.questions[idx];
  const candidate = {
    order: input.order ?? cur.order,
    type: input.type ?? cur.type,
    prompt: input.prompt ?? cur.prompt,
    instruction: input.instruction !== undefined ? input.instruction : cur.instruction,
    payload: input.payload ?? cur.payload,
    answer: input.answer ?? cur.answer,
    explanation: input.explanation !== undefined ? input.explanation : cur.explanation,
  };
  const parsed = QuestionInputSchema.safeParse(candidate);
  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message ?? "Dữ liệu câu hỏi không hợp lệ");
  }

  db.questions[idx] = {
    ...cur,
    order: parsed.data.order,
    type: parsed.data.type,
    prompt: parsed.data.prompt,
    instruction: parsed.data.instruction ?? null,
    payload: parsed.data.payload as QuestionPayload,
    answer: parsed.data.answer as QuestionAnswer,
    explanation: parsed.data.explanation ?? null,
  };
  saveDatabase(db);
  return db.questions[idx];
}

export function deleteQuestion(id: string) {
  const db = loadDatabase();
  db.questions = db.questions.filter((q) => q.id !== id);
  saveDatabase(db);
}

// Import & Export
export function buildSubjectExportJson(subjectId: string): {
  filename: string;
  json: string;
} {
  const data = getSubjectManageData(subjectId);
  if (!data) throw new Error("Không tìm thấy môn học");

  const chapterOrderById = new Map(data.chapters.map((c) => [c.id, c.order]));

  const payload = {
    subject: {
      code: data.subject.code,
      name: data.subject.name,
      description: data.subject.description,
      color: data.subject.color,
    },
    chapters: data.chapters.map((ch) => ({
      order: ch.order,
      shortTitle: ch.shortTitle,
      title: ch.title,
      description: ch.description,
      defaultTime: ch.defaultTime,
      questions: ch.questions.map((q) => ({
        order: q.order,
        type: q.type,
        prompt: q.prompt,
        instruction: q.instruction,
        payload: q.payload,
        answer: q.answer,
        explanation: q.explanation,
      })),
    })),
    skillTests: data.skillTests.map((st) => ({
      order: st.order,
      title: st.title,
      description: st.description,
      questionCount: st.questionCount,
      durationMinutes: st.durationMinutes,
      chapterOrders: st.chapterIds
        .map((cid) => chapterOrderById.get(cid))
        .filter((o): o is number => typeof o === "number")
        .sort((a, b) => a - b),
    })),
  };

  return {
    filename: `${data.subject.slug}-backup.json`,
    json: JSON.stringify(payload, null, 2),
  };
}

export function importSubjectData(
  subjectId: string,
  params: {
    format: "json" | "text";
    targetChapterId?: string;
    dryRun: boolean;
    content: string;
  }
): {
  dryRun?: boolean;
  parsedCount?: number;
  errors?: { blockIndex: number; line: number; message: string }[];
  importedQuestions?: number;
  importedChapters?: number;
} {
  const db = loadDatabase();
  const subjectChapters = db.chapters.filter((c) => c.subjectId === subjectId);

  if (params.format === "text") {
    if (!params.targetChapterId) {
      throw new Error("Vui lòng chọn chương/bài đích khi nhập từ văn bản");
    }
    const chapter = subjectChapters.find((c) => c.id === params.targetChapterId);
    if (!chapter) throw new Error("Chương đích không thuộc môn học này");

    const maxOrder = db.questions
      .filter((q) => q.chapterId === chapter.id)
      .reduce((m, q) => Math.max(m, q.order), 0);

    const parsedText = parseQuestionTemplateText(params.content, maxOrder + 1);
    if (params.dryRun || parsedText.errors.length > 0) {
      return {
        dryRun: true,
        parsedCount: parsedText.questions.length,
        errors: parsedText.errors,
      };
    }

    for (const q of parsedText.questions) {
      db.questions.push({
        id: makeId("q"),
        chapterId: chapter.id,
        order: q.order,
        type: q.type,
        prompt: q.prompt,
        instruction: q.instruction ?? null,
        payload: q.payload,
        answer: q.answer,
        explanation: q.explanation ?? null,
      });
    }
    saveDatabase(db);
    return {
      importedQuestions: parsedText.questions.length,
      importedChapters: 0,
    };
  }

  // JSON format
  let rawJson: unknown;
  try {
    rawJson = JSON.parse(params.content);
  } catch {
    throw new Error("File/chuỗi JSON không đúng cú pháp");
  }

  const normalized = Array.isArray(rawJson) ? { questions: rawJson } : rawJson;
  const validated = SubjectImportSchema.safeParse(normalized);
  if (!validated.success) {
    throw new Error(
      `Cấu trúc JSON không hợp lệ: ${validated.error.issues[0]?.message ?? ""}`
    );
  }

  const data = validated.data;
  const totalQuestions =
    (data.questions?.length ?? 0) +
    (data.chapters?.reduce((s, c) => s + c.questions.length, 0) ?? 0);

  if (params.dryRun) {
    return {
      dryRun: true,
      parsedCount: totalQuestions,
      errors: [],
    };
  }

  let importedQuestions = 0;
  let importedChapters = 0;

  if (data.questions && data.questions.length > 0) {
    if (!params.targetChapterId) {
      throw new Error("JSON dạng mảng câu hỏi yêu cầu chọn chương/bài đích");
    }
    const chapter = subjectChapters.find((c) => c.id === params.targetChapterId);
    if (!chapter) throw new Error("Chương đích không hợp lệ");

    let nextOrder =
      db.questions
        .filter((q) => q.chapterId === chapter.id)
        .reduce((m, q) => Math.max(m, q.order), 0) + 1;

    for (const q of data.questions) {
      db.questions.push({
        id: makeId("q"),
        chapterId: chapter.id,
        order: nextOrder++,
        type: q.type,
        prompt: q.prompt,
        instruction: q.instruction ?? null,
        payload: q.payload as QuestionPayload,
        answer: q.answer as QuestionAnswer,
        explanation: q.explanation ?? null,
      });
      importedQuestions++;
    }
  }

  const chapterIdByOrder = new Map<number, string>(
    subjectChapters.map((c) => [c.order, c.id])
  );

  if (data.chapters && data.chapters.length > 0) {
    for (const ch of data.chapters) {
      const existingCh = db.chapters.find(
        (c) => c.subjectId === subjectId && c.order === ch.order
      );
      let chId: string;
      if (existingCh) {
        existingCh.title = ch.title;
        existingCh.shortTitle = ch.shortTitle;
        existingCh.description = ch.description ?? null;
        existingCh.defaultTime = ch.defaultTime ?? 30;
        chId = existingCh.id;
      } else {
        chId = makeId("ch");
        db.chapters.push({
          id: chId,
          subjectId,
          order: ch.order,
          shortTitle: ch.shortTitle,
          title: ch.title,
          description: ch.description ?? null,
          defaultTime: ch.defaultTime ?? 30,
        });
      }
      chapterIdByOrder.set(ch.order, chId);
      importedChapters++;

      let nextOrder =
        db.questions
          .filter((q) => q.chapterId === chId)
          .reduce((m, q) => Math.max(m, q.order), 0) + 1;

      for (const q of ch.questions) {
        db.questions.push({
          id: makeId("q"),
          chapterId: chId,
          order: nextOrder++,
          type: q.type,
          prompt: q.prompt,
          instruction: q.instruction ?? null,
          payload: q.payload as QuestionPayload,
          answer: q.answer as QuestionAnswer,
          explanation: q.explanation ?? null,
        });
        importedQuestions++;
      }
    }
  }

  if (data.skillTests && data.skillTests.length > 0) {
    for (const st of data.skillTests) {
      const linkedIds = st.chapterOrders
        .map((ord) => chapterIdByOrder.get(ord))
        .filter((cid): cid is string => Boolean(cid));

      const existingSt = db.skillTests.find(
        (item) => item.subjectId === subjectId && item.order === st.order
      );
      if (existingSt) {
        existingSt.title = st.title;
        existingSt.description = st.description ?? null;
        existingSt.questionCount = st.questionCount;
        existingSt.durationMinutes = st.durationMinutes;
        existingSt.chapterIds = linkedIds;
      } else {
        db.skillTests.push({
          id: makeId("st"),
          subjectId,
          order: st.order,
          title: st.title,
          description: st.description ?? null,
          questionCount: st.questionCount,
          durationMinutes: st.durationMinutes,
          chapterIds: linkedIds,
        });
      }
    }
  }

  saveDatabase(db);
  return { importedQuestions, importedChapters };
}

// Exam Session Operations
function toSourceRecord(
  q: StoredQuestion,
  ch: StoredChapter
): SourceQuestionRecord {
  return {
    id: q.id,
    chapterId: q.chapterId,
    chapterTitle: ch.title,
    chapterShortTitle: ch.shortTitle,
    order: q.order,
    type: q.type,
    prompt: q.prompt,
    instruction: q.instruction,
    payload: q.payload,
    answer: q.answer,
    explanation: q.explanation,
  };
}

export function startExamAttempt(input: {
  mode: "CHAPTER" | "SKILL" | "RETRY_WRONG";
  chapterId?: string;
  skillTestId?: string;
  sourceAttemptId?: string;
  questionCount?: number;
  durationMinutes?: number;
  shuffleQuestions?: boolean;
  shuffleOptions?: boolean;
}): { attemptId: string } {
  const db = loadDatabase();
  const shuffleQuestions = input.shuffleQuestions ?? true;
  const shuffleOptions = input.shuffleOptions ?? true;

  let subjectId = "";
  let title = "";
  let durationMinutes = input.durationMinutes ?? 30;
  let snapshot: ExamSnapshotWithAnswer[] = [];
  let chapterId: string | null = null;
  let skillTestId: string | null = null;

  if (input.mode === "CHAPTER") {
    const ch = db.chapters.find((c) => c.id === input.chapterId);
    if (!ch) throw new Error("Không tìm thấy chương/bài");
    const chQuestions = db.questions
      .filter((q) => q.chapterId === ch.id)
      .sort((a, b) => a.order - b.order);
    if (chQuestions.length === 0) {
      throw new Error("Chương/bài này chưa có câu hỏi nào");
    }

    subjectId = ch.subjectId;
    chapterId = ch.id;
    title = `${ch.shortTitle}: ${ch.title}`;
    durationMinutes = input.durationMinutes ?? ch.defaultTime;
    snapshot = generateChapterExam(
      chQuestions.map((q) => toSourceRecord(q, ch)),
      {
        questionCount: input.questionCount,
        shuffleQuestions,
        shuffleOptions,
      }
    );
  } else if (input.mode === "SKILL") {
    const st = db.skillTests.find((s) => s.id === input.skillTestId);
    if (!st) throw new Error("Không tìm thấy bài test kĩ năng");

    const buckets = st.chapterIds
      .map((cid) => db.chapters.find((c) => c.id === cid))
      .filter((c): c is StoredChapter => Boolean(c))
      .sort((a, b) => a.order - b.order)
      .map((ch) => ({
        chapterId: ch.id,
        questions: db.questions
          .filter((q) => q.chapterId === ch.id)
          .sort((a, b) => a.order - b.order)
          .map((q) => toSourceRecord(q, ch)),
      }));

    snapshot = generateSkillExam(buckets, {
      questionCount: input.questionCount ?? st.questionCount,
      shuffleOptions,
    });
    if (snapshot.length === 0) {
      throw new Error("Các chương trong bài kĩ năng chưa có câu hỏi");
    }

    subjectId = st.subjectId;
    skillTestId = st.id;
    title = st.title;
    durationMinutes = input.durationMinutes ?? st.durationMinutes;
  } else {
    const prev = db.attempts.find((a) => a.id === input.sourceAttemptId);
    if (!prev || !prev.result) {
      throw new Error("Không tìm thấy kết quả bài thi gốc");
    }
    const wrongIds = new Set(
      prev.result.questions
        .filter((r) => r.status !== "correct")
        .map((r) => r.questionId)
    );
    const filtered = prev.questions.filter((q) => wrongIds.has(q.id));
    if (filtered.length === 0) {
      throw new Error("Bạn đã làm đúng tất cả câu hỏi ở lần thi này!");
    }

    subjectId = prev.subjectId;
    chapterId = prev.chapterId;
    skillTestId = prev.skillTestId;
    title = `Ôn lại câu sai — ${prev.title}`;
    durationMinutes = input.durationMinutes ?? Math.max(5, filtered.length);
    snapshot = shuffleQuestions ? shuffleArray(filtered) : filtered;
  }

  const attempt: StoredExamAttempt = {
    id: makeId("att"),
    subjectId,
    mode: input.mode,
    chapterId,
    skillTestId,
    title,
    durationMinutes,
    totalQuestions: snapshot.length,
    questions: snapshot,
    answers: {},
    flagged: [],
    result: null,
    score: null,
    rawPoints: null,
    correctCount: null,
    partialCount: null,
    wrongCount: null,
    startedAt: new Date().toISOString(),
    submittedAt: null,
    timeSpentSec: null,
  };

  db.attempts.push(attempt);
  saveDatabase(db);
  return { attemptId: attempt.id };
}

export function getExamAttemptForRunner(attemptId: string) {
  const db = loadDatabase();
  const attempt = db.attempts.find((a) => a.id === attemptId);
  if (!attempt) return null;
  const subject = db.subjects.find((s) => s.id === attempt.subjectId);

  const safeQuestions: ExamSnapshotQuestion[] = attempt.questions.map(
    ({ answer: _omit, ...rest }) => rest
  );

  return {
    id: attempt.id,
    subjectSlug: subject?.slug ?? "",
    subjectName: subject?.name ?? "",
    title: attempt.title,
    durationMinutes: attempt.durationMinutes,
    totalQuestions: attempt.totalQuestions,
    startedAt: attempt.startedAt,
    submittedAt: attempt.submittedAt,
    questions: safeQuestions,
    initialAnswers: attempt.answers,
    initialFlagged: attempt.flagged,
  };
}

export function getExamAttemptForResult(attemptId: string) {
  const db = loadDatabase();
  const attempt = db.attempts.find((a) => a.id === attemptId);
  if (!attempt) return null;
  const subject = db.subjects.find((s) => s.id === attempt.subjectId);

  return {
    id: attempt.id,
    mode: attempt.mode,
    chapterId: attempt.chapterId,
    skillTestId: attempt.skillTestId,
    subjectSlug: subject?.slug ?? "",
    subjectName: subject?.name ?? "",
    title: attempt.title,
    durationMinutes: attempt.durationMinutes,
    totalQuestions: attempt.totalQuestions,
    startedAt: attempt.startedAt,
    submittedAt: attempt.submittedAt,
    timeSpentSec: attempt.timeSpentSec ?? 0,
    questions: attempt.questions,
    flagged: attempt.flagged,
    result: attempt.result,
  };
}

export function saveExamDraft(
  attemptId: string,
  answers: Record<string, UserQuestionAnswer>,
  flagged: string[]
) {
  const db = loadDatabase();
  const idx = db.attempts.findIndex((a) => a.id === attemptId);
  if (idx === -1 || db.attempts[idx].submittedAt) return;

  db.attempts[idx] = {
    ...db.attempts[idx],
    answers,
    flagged,
  };
  saveDatabase(db);
}

export function submitExamAttempt(
  attemptId: string,
  answers?: Record<string, UserQuestionAnswer>,
  flagged?: string[],
  timeSpentSec?: number
): ExamResultSummary {
  const db = loadDatabase();
  const idx = db.attempts.findIndex((a) => a.id === attemptId);
  if (idx === -1) throw new Error("Không tìm thấy lượt thi");

  const attempt = db.attempts[idx];
  if (attempt.submittedAt && attempt.result) {
    return attempt.result;
  }

  const finalAnswers = answers ?? attempt.answers;
  const finalFlagged = flagged ?? attempt.flagged;
  const result = gradeExamAttempt(attempt.questions, finalAnswers);

  const now = new Date();
  const fallbackSec = Math.max(
    1,
    Math.round((now.getTime() - new Date(attempt.startedAt).getTime()) / 1000)
  );
  const maxSec = attempt.durationMinutes * 60;

  db.attempts[idx] = {
    ...attempt,
    answers: finalAnswers,
    flagged: finalFlagged,
    result,
    score: result.score,
    rawPoints: result.rawPoints,
    correctCount: result.correctCount,
    partialCount: result.partialCount,
    wrongCount: result.wrongCount,
    submittedAt: now.toISOString(),
    timeSpentSec: Math.min(maxSec, timeSpentSec ?? fallbackSec),
  };

  saveDatabase(db);
  return result;
}
