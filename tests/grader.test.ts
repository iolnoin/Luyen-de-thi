import { describe, expect, it } from "vitest";
import { gradeExamAttempt, gradeQuestion } from "../src/lib/exam/grader";
import type { ExamSnapshotWithAnswer } from "../src/lib/exam/types";

function makeBase(
  id: string,
  type: ExamSnapshotWithAnswer["type"],
  payload: ExamSnapshotWithAnswer["payload"],
  answer: ExamSnapshotWithAnswer["answer"],
  chapterId = "ch1"
): ExamSnapshotWithAnswer {
  return {
    id,
    chapterId,
    chapterTitle: `Chủ đề ${chapterId}`,
    chapterShortTitle: chapterId,
    order: 1,
    type,
    prompt: "Prompt",
    instruction: null,
    payload,
    answer,
    explanation: null,
  };
}

describe("gradeQuestion & gradeExamAttempt", () => {
  it("grades SINGLE_CHOICE correctly", () => {
    const q = makeBase(
      "q1",
      "SINGLE_CHOICE",
      { options: [{ id: "A", text: "1" }, { id: "B", text: "2" }] },
      { correctId: "A" }
    );
    expect(gradeQuestion(q, { selectedId: "A" }).earned).toBe(1);
    expect(gradeQuestion(q, { selectedId: "B" }).earned).toBe(0);
    expect(gradeQuestion(q, null).earned).toBe(0);
  });

  it("grades MULTI_CHOICE as all-or-nothing", () => {
    const q = makeBase(
      "q2",
      "MULTI_CHOICE",
      {
        selectCount: 2,
        options: [
          { id: "A", text: "1" },
          { id: "B", text: "2" },
          { id: "C", text: "3" },
        ],
      },
      { correctIds: ["B", "C"] }
    );
    expect(gradeQuestion(q, { selectedIds: ["C", "B"] }).earned).toBe(1);
    expect(gradeQuestion(q, { selectedIds: ["B"] }).earned).toBe(0);
    expect(gradeQuestion(q, { selectedIds: ["A", "B", "C"] }).earned).toBe(0);
  });

  it("grades TRUE_FALSE with partial credit", () => {
    const q = makeBase(
      "q3",
      "TRUE_FALSE",
      {
        statements: [
          { id: "1", text: "s1" },
          { id: "2", text: "s2" },
          { id: "3", text: "s3" },
          { id: "4", text: "s4" },
        ],
      },
      { map: { "1": true, "2": false, "3": true, "4": false } }
    );
    const res = gradeQuestion(q, { map: { "1": true, "2": false, "3": false, "4": null } });
    expect(res.earned).toBe(0.5);
    expect(res.status).toBe("partial");
  });

  it("grades DRAG_CATEGORIZE with partial credit and distractor penalty", () => {
    const q = makeBase(
      "q4",
      "DRAG_CATEGORIZE",
      {
        columns: [
          { id: "col1", title: "C1" },
          { id: "col2", title: "C2" },
        ],
        chips: [
          { id: "c1", text: "1" },
          { id: "c2", text: "2" },
          { id: "d1", text: "distractor" },
        ],
      },
      { columnMap: { col1: ["c1"], col2: ["c2"] } }
    );

    expect(gradeQuestion(q, { columnMap: { col1: ["c1"], col2: ["c2"] } }).earned).toBe(1);
    // 1 correct + 1 wrong distractor -> max(0, 1 - 1) / 2 = 0
    expect(gradeQuestion(q, { columnMap: { col1: ["c1", "d1"], col2: [] } }).earned).toBe(0);
    // 1 correct, 0 wrong -> 0.5 partial
    expect(gradeQuestion(q, { columnMap: { col1: ["c1"], col2: [] } }).earned).toBe(0.5);
  });

  it("grades DRAG_MATCH with partial credit and DRAG_FILL exact", () => {
    const qMatch = makeBase(
      "q5",
      "DRAG_MATCH",
      {
        prompts: [
          { id: "p1", text: "P1" },
          { id: "p2", text: "P2" },
        ],
        chips: [
          { id: "c1", text: "C1" },
          { id: "c2", text: "C2" },
        ],
      },
      { matchMap: { p1: "c1", p2: "c2" } }
    );
    expect(gradeQuestion(qMatch, { matchMap: { p1: "c1", p2: null } }).earned).toBe(0.5);

    const qFill = makeBase(
      "q6",
      "DRAG_FILL",
      {
        textBefore: "A ",
        textAfter: " B",
        chips: [{ id: "c1", text: "X" }, { id: "d1", text: "Y" }],
      },
      { correctChipId: "c1" }
    );
    expect(gradeQuestion(qFill, { selectedChipId: "c1" }).earned).toBe(1);
    expect(gradeQuestion(qFill, { selectedChipId: "d1" }).earned).toBe(0);
  });

  it("computes 10-point score and chapter breakdown in gradeExamAttempt", () => {
    const q1 = makeBase(
      "q1",
      "SINGLE_CHOICE",
      { options: [{ id: "A", text: "1" }, { id: "B", text: "2" }] },
      { correctId: "A" },
      "ch1"
    );
    const q2 = makeBase(
      "q2",
      "TRUE_FALSE",
      { statements: [{ id: "1", text: "a" }, { id: "2", text: "b" }] },
      { map: { "1": true, "2": false } },
      "ch2"
    );

    const summary = gradeExamAttempt([q1, q2], {
      q1: { selectedId: "A" },
      q2: { map: { "1": true, "2": true } },
    });

    // q1 = 1.0, q2 = 0.5 -> raw = 1.5 / 2 -> score = 7.5
    expect(summary.rawPoints).toBe(1.5);
    expect(summary.score).toBe(7.5);
    expect(summary.correctCount).toBe(1);
    expect(summary.partialCount).toBe(1);
    expect(summary.wrongCount).toBe(0);
    expect(summary.chapterBreakdown).toHaveLength(2);
    expect(summary.chapterBreakdown[0].percentage).toBe(100);
    expect(summary.chapterBreakdown[1].percentage).toBe(50);
  });
});
