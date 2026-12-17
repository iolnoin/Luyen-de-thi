import { beforeEach, describe, expect, it } from "vitest";
import {
  buildDefaultDatabase,
  createChapter,
  createSubject,
  deleteSubject,
  getExamAttemptForResult,
  getExamAttemptForRunner,
  getSubjectWorkspaceData,
  importSubjectData,
  listSubjectSummaries,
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

  it("builds default MLN111 database with 9 chapters, 269 questions, 3 skill tests", () => {
    const db = buildDefaultDatabase();
    expect(db.subjects).toHaveLength(1);
    expect(db.chapters).toHaveLength(9);
    expect(db.questions).toHaveLength(269);
    expect(db.skillTests).toHaveLength(3);
  });

  it("lists subjects, runs a Skill Test exam end-to-end, and supports RETRY_WRONG", () => {
    const summary = listSubjectSummaries();
    expect(summary.totalQuestionsAll).toBe(269);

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

    expect(listSubjectSummaries().subjects).toHaveLength(2);
    deleteSubject(subj.id);
    expect(listSubjectSummaries().subjects).toHaveLength(1);
  });
});
