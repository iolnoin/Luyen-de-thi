import { beforeEach, describe, expect, it } from "vitest";
import {
  STORAGE_KEY,
  buildDefaultDatabase,
  createChapter,
  createSubject,
  deleteSubject,
  getExamAttemptForResult,
  getExamAttemptForRunner,
  getSubjectWorkspaceData,
  importSubjectData,
  listSubjectSummaries,
  loadDatabase,
  startExamAttempt,
  submitExamAttempt,
} from "../src/lib/storage/store";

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

describe("Client localStorage Store", () => {
  beforeEach(() => {
    setupMockWindow();
  });

  it("builds default v2 database with both MLN111 (269 Qs) and DEM231 (9 topics, 108 Qs)", () => {
    const db = buildDefaultDatabase();
    expect(db.version).toBe(2);
    expect(db.subjects).toHaveLength(2);
    expect(db.chapters).toHaveLength(18);
    expect(db.questions).toHaveLength(269 + 108);
    expect(db.skillTests).toHaveLength(6);
  });

  it("migrates v1 localStorage containing MLN111, custom subject, and attempts without data loss", () => {
    const v1Payload = {
      version: 1,
      subjects: [
        {
          id: "subj-mln111",
          slug: "triet-hoc-mac-lenin",
          code: "MLN111",
          name: "Triết học Mác - Lênin",
          description: "Old desc",
          color: "indigo",
          icon: "book",
          createdAt: "2026-01-01T00:00:00.000Z",
        },
        {
          id: "subj-custom-1",
          slug: "custom-mon",
          code: "CUST",
          name: "Môn tự tạo",
          description: null,
          color: "rose",
          icon: "book",
          createdAt: "2026-02-01T00:00:00.000Z",
        },
      ],
      chapters: [
        {
          id: "ch-mln-1",
          subjectId: "subj-mln111",
          order: 1,
          shortTitle: "Bài 1",
          title: "Cũ",
          description: null,
          defaultTime: 30,
        },
      ],
      skillTests: [],
      questions: [],
      attempts: [
        {
          id: "att-old-1",
          subjectId: "subj-mln111",
          mode: "CHAPTER",
          chapterId: "ch-mln-1",
          skillTestId: null,
          title: "Old attempt",
          durationMinutes: 30,
          totalQuestions: 1,
          questions: [],
          answers: {},
          flagged: [],
          result: null,
          score: 9.5,
          rawPoints: null,
          correctCount: null,
          partialCount: null,
          wrongCount: null,
          startedAt: "2026-03-01T00:00:00.000Z",
          submittedAt: "2026-03-01T00:10:00.000Z",
          timeSpentSec: 600,
        },
      ],
    };

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(v1Payload));
    const migrated = loadDatabase();
    expect(migrated.version).toBe(2);
    expect(migrated.subjects.map((s) => s.id)).toEqual([
      "subj-mln111",
      "subj-custom-1",
      "subj-dem231",
    ]);
    expect(migrated.attempts).toHaveLength(1);
    expect(migrated.attempts[0].id).toBe("att-old-1");
    expect(migrated.chapters.filter((c) => c.subjectId === "subj-dem231")).toHaveLength(9);
  });

  it("lists subjects, runs a Skill Test exam end-to-end, and supports RETRY_WRONG", () => {
    const summary = listSubjectSummaries();
    expect(summary.totalQuestionsAll).toBe(269 + 108);

    const workspace = getSubjectWorkspaceData("triet-hoc-mac-lenin");
    expect(workspace).not.toBeNull();
    expect(workspace!.skillTests).toHaveLength(3);

    const { attemptId } = startExamAttempt({
      mode: "SKILL",
      skillTestId: "st-mln-1",
    });

    const runnerData = getExamAttemptForRunner(attemptId);
    expect(runnerData).not.toBeNull();
    expect(runnerData!.totalQuestions).toBe(45);
    // Ensure answers are stripped in runner mode
    expect((runnerData!.questions[0] as { answer?: unknown }).answer).toBeUndefined();

    const result = submitExamAttempt(attemptId, {}, [], 120);
    expect(result.score).toBe(0);
    expect(result.wrongCount).toBe(45);

    const resultView = getExamAttemptForResult(attemptId);
    expect(resultView?.submittedAt).not.toBeNull();

    const retry = startExamAttempt({
      mode: "RETRY_WRONG",
      sourceAttemptId: attemptId,
    });
    const retryRunner = getExamAttemptForRunner(retry.attemptId);
    expect(retryRunner!.totalQuestions).toBe(45);
  });

  it("creates subject, chapter, imports text template, and deletes subject cleanly", () => {
    const subj = createSubject({ code: "HCM202", name: "Tư tưởng Hồ Chí Minh", color: "emerald" });
    const ch = createChapter(subj.id, { shortTitle: "Chương 1", title: "Khái niệm" });

    const imp = importSubjectData(subj.id, {
      format: "text",
      targetChapterId: ch.id,
      dryRun: false,
      content: "Câu 1: Test?\n*A. Đúng\nB. Sai",
    });
    expect(imp.importedQuestions).toBe(1);

    expect(listSubjectSummaries().subjects).toHaveLength(3);
    deleteSubject(subj.id);
    expect(listSubjectSummaries().subjects).toHaveLength(2);
  });
});
