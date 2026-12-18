import { beforeEach, describe, expect, it } from "vitest";
import {
  dem231Chapters,
  dem231SkillTests,
  dem231StudyExtras,
  getSubjectStudyExtras,
} from "../src/data/dem231";
import { QuestionInputSchema } from "../src/lib/exam/schemas";
import {
  loadStudyProgress,
  resetFlashcardStatuses,
  setFlashcardStatus,
  setOralQuestionNote,
  setOralQuestionRating,
  setWrittenQuestionCheck,
  setWrittenQuestionNote,
} from "../src/lib/storage/study-progress";

function setupMockWindow() {
  const mem = new Map<string, string>();
  const mockLocalStorage = {
    getItem: (k: string) => mem.get(k) ?? null,
    setItem: (k: string, v: string) => {
      mem.set(k, v);
    },
    removeItem: (k: string) => {
      mem.delete(k);
    },
    clear: () => {
      mem.clear();
    },
  };
  Object.defineProperty(globalThis, "window", {
    value: { localStorage: mockLocalStorage },
    configurable: true,
    writable: true,
  });
}

describe("DEM231 (Toán rời rạc) Seed & Study Data Integrity", () => {
  beforeEach(() => {
    setupMockWindow();
  });

  it("contains all 9 topics with 12 validated MCQs each (108 total)", () => {
    expect(dem231Chapters).toHaveLength(9);
    const total = dem231Chapters.reduce((sum, ch) => sum + ch.questions.length, 0);
    expect(total).toBe(108);

    for (const ch of dem231Chapters) {
      expect(ch.questions.length).toBeGreaterThanOrEqual(12);
      for (const q of ch.questions) {
        const res = QuestionInputSchema.safeParse(q);
        expect(
          res.success,
          `Failed on DEM231 ${ch.shortTitle} Câu ${q.order}: ${res.success ? "" : res.error.message}`
        ).toBe(true);
      }
    }

    expect(dem231SkillTests).toHaveLength(3);
  });

  it("provides summaries and >= 10 flashcards for every one of the 9 topics", () => {
    const extras = getSubjectStudyExtras("toan-roi-rac");
    expect(extras).not.toBeNull();
    expect(extras!.topicSummaries).toHaveLength(9);
    expect(extras!.flashcards).toHaveLength(90);

    for (let t = 1; t <= 9; t++) {
      expect(extras!.topicSummaries.some((s) => s.topicOrder === t)).toBe(true);
      const cards = extras!.flashcards.filter((c) => c.topicOrder === t);
      expect(cards.length).toBeGreaterThanOrEqual(10);
    }
  });

  it("includes all 15 written skill exams across KN1, KN2, and KN3 with exact exam codes", () => {
    const groups = dem231StudyExtras.writtenSkillGroups;
    expect(groups).toHaveLength(3);
    expect(groups[0].exams.map((e) => e.examCode)).toEqual([
      "64789",
      "64790",
      "64791",
      "64792",
      "64793",
    ]);
    expect(groups[1].exams.map((e) => e.examCode)).toEqual([
      "64809",
      "64810",
      "64811",
      "64812",
      "64813",
    ]);
    expect(groups[2].exams.map((e) => e.examCode)).toEqual([
      "64829",
      "64830",
      "64831",
      "64832",
      "64833",
    ]);

    for (const grp of groups) {
      for (const ex of grp.exams) {
        expect(ex.questions).toHaveLength(2);
        for (const q of ex.questions) {
          expect(q.subParts.length).toBeGreaterThanOrEqual(1);
        }
      }
    }
  });

  it("includes all 6 oral final exams with 3 main questions and >= 4 Câu 4 follow-ups each", () => {
    const oral = dem231StudyExtras.oralExams;
    expect(oral).toHaveLength(6);
    expect(oral.map((o) => o.id)).toEqual([
      "oral-01",
      "oral-02",
      "oral-03",
      "oral-04",
      "oral-05",
      "oral-06",
    ]);

    for (const ex of oral) {
      expect(ex.questions).toHaveLength(3);
      expect(ex.question4FollowUps.length).toBeGreaterThanOrEqual(4);
    }
  });

  it("persists flashcard mastery, oral self-ratings/notes, and written check/mistake notes", () => {
    setFlashcardStatus("fc-1-1", "known");
    setOralQuestionRating("oral-01-q1", "confident");
    setOralQuestionNote("oral-01-q1", "Gom nhân tử chung vế r");
    setWrittenQuestionCheck("kn1-64790-q2", "review");
    setWrittenQuestionNote("kn1-64790-q2", "Cẩn thận câu Bình là ¬p → ¬r");

    const loaded = loadStudyProgress();
    expect(loaded.flashcards["fc-1-1"]).toBe("known");
    expect(loaded.oralRatings["oral-01-q1"]).toBe("confident");
    expect(loaded.oralNotes["oral-01-q1"]).toBe("Gom nhân tử chung vế r");
    expect(loaded.writtenChecks["kn1-64790-q2"]).toBe("review");
    expect(loaded.writtenNotes["kn1-64790-q2"]).toContain("Bình");

    const afterReset = resetFlashcardStatuses(["fc-1-1"]);
    expect(afterReset.flashcards["fc-1-1"]).toBeUndefined();
  });
});
