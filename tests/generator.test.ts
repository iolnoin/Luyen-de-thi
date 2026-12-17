import { describe, expect, it } from "vitest";
import { generateChapterExam, generateSkillExam, type SourceQuestionRecord } from "../src/lib/exam/generator";

function makeChapterQuestions(chapterId: string, count: number): SourceQuestionRecord[] {
  return Array.from({ length: count }, (_, i) => ({
    id: `${chapterId}-q${i + 1}`,
    chapterId,
    chapterTitle: `Chủ đề ${chapterId}`,
    chapterShortTitle: chapterId,
    order: i + 1,
    type: "SINGLE_CHOICE",
    prompt: `Câu ${i + 1}`,
    instruction: null,
    payload: {
      options: [
        { id: "A", text: "A" },
        { id: "B", text: "B" },
      ],
    },
    answer: { correctId: "A" },
    explanation: null,
  }));
}

describe("Exam Generator", () => {
  it("distributes 45 skill test questions evenly across 3 chapters without duplicates", () => {
    const ch1 = makeChapterQuestions("b1", 30);
    const ch2 = makeChapterQuestions("b2", 29);
    const ch3 = makeChapterQuestions("b3", 30);

    const exam = generateSkillExam(
      [
        { chapterId: "b1", questions: ch1 },
        { chapterId: "b2", questions: ch2 },
        { chapterId: "b3", questions: ch3 },
      ],
      { questionCount: 45 }
    );

    expect(exam).toHaveLength(45);
    const ids = new Set(exam.map((q) => q.id));
    expect(ids.size).toBe(45);

    const countByChapter = exam.reduce<Record<string, number>>((acc, q) => {
      acc[q.chapterId] = (acc[q.chapterId] ?? 0) + 1;
      return acc;
    }, {});
    expect(countByChapter["b1"]).toBe(15);
    expect(countByChapter["b2"]).toBe(15);
    expect(countByChapter["b3"]).toBe(15);
  });

  it("caps skill test cleanly when total available is smaller than requested", () => {
    const exam = generateSkillExam(
      [
        { chapterId: "b1", questions: makeChapterQuestions("b1", 5) },
        { chapterId: "b2", questions: makeChapterQuestions("b2", 10) },
      ],
      { questionCount: 45 }
    );
    expect(exam).toHaveLength(15);
  });

  it("generates chapter exam with optional shuffling and limit", () => {
    const questions = makeChapterQuestions("b1", 30);
    const all = generateChapterExam(questions, { shuffleQuestions: false });
    expect(all).toHaveLength(30);
    expect(all[0].id).toBe("b1-q1");

    const subset = generateChapterExam(questions, { questionCount: 10 });
    expect(subset).toHaveLength(10);
  });
});
