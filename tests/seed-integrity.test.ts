import { describe, expect, it } from "vitest";
import { mlnChapters, mlnSkillTests } from "../src/data/mln";
import { QuestionInputSchema } from "../src/lib/exam/schemas";

describe("MLN Seed Data Integrity", () => {
  it("contains all 9 chapters with exact question counts totaling 269", () => {
    expect(mlnChapters).toHaveLength(9);
    const counts = mlnChapters.map((c) => c.questions.length);
    expect(counts).toEqual([30, 29, 30, 30, 30, 30, 30, 30, 30]);
    const total = counts.reduce((a, b) => a + b, 0);
    expect(total).toBe(269);
  });

  it("validates every single question against QuestionInputSchema", () => {
    for (const chapter of mlnChapters) {
      for (const q of chapter.questions) {
        const result = QuestionInputSchema.safeParse(q);
        expect(
          result.success,
          `Failed on ${chapter.shortTitle} Câu ${q.order}: ${result.success ? "" : result.error.message}`
        ).toBe(true);
      }
    }
  });

  it("defines 3 skill tests covering Chapters 1-3, 4-6, and 7-9", () => {
    expect(mlnSkillTests).toHaveLength(3);
    expect(mlnSkillTests[0].chapterOrders).toEqual([1, 2, 3]);
    expect(mlnSkillTests[1].chapterOrders).toEqual([4, 5, 6]);
    expect(mlnSkillTests[2].chapterOrders).toEqual([7, 8, 9]);
  });
});
