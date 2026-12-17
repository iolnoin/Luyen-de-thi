import type {
  ChapterPerformance,
  DragCategorizeAnswer,
  DragCategorizeUserAnswer,
  DragFillAnswer,
  DragFillUserAnswer,
  DragMatchAnswer,
  DragMatchPayload,
  DragMatchUserAnswer,
  ExamResultSummary,
  ExamSnapshotWithAnswer,
  GradedQuestionResult,
  MultiChoiceAnswer,
  MultiChoiceUserAnswer,
  SingleChoiceAnswer,
  SingleChoiceUserAnswer,
  TrueFalseAnswer,
  TrueFalsePayload,
  TrueFalseUserAnswer,
  UserQuestionAnswer,
} from "./types";

export function gradeQuestion(
  question: ExamSnapshotWithAnswer,
  rawUserAnswer: UserQuestionAnswer | null | undefined
): GradedQuestionResult {
  const userAnswer = rawUserAnswer ?? null;
  let earned = 0;

  switch (question.type) {
    case "SINGLE_CHOICE": {
      const ans = question.answer as SingleChoiceAnswer;
      const ua = userAnswer as SingleChoiceUserAnswer | null;
      earned = ua?.selectedId === ans.correctId ? 1 : 0;
      break;
    }

    case "MULTI_CHOICE": {
      const ans = question.answer as MultiChoiceAnswer;
      const ua = userAnswer as MultiChoiceUserAnswer | null;
      const expected = new Set(ans.correctIds);
      const selected = new Set(ua?.selectedIds ?? []);
      const isExact =
        expected.size === selected.size &&
        [...expected].every((id) => selected.has(id));
      earned = isExact ? 1 : 0;
      break;
    }

    case "TRUE_FALSE": {
      const payload = question.payload as TrueFalsePayload;
      const ans = question.answer as TrueFalseAnswer;
      const ua = userAnswer as TrueFalseUserAnswer | null;
      const total = payload.statements.length;
      if (total > 0 && ua?.map) {
        let correct = 0;
        for (const st of payload.statements) {
          if (ua.map[st.id] === ans.map[st.id]) {
            correct++;
          }
        }
        earned = Number((correct / total).toFixed(4));
      }
      break;
    }

    case "DRAG_CATEGORIZE": {
      const ans = question.answer as DragCategorizeAnswer;
      const ua = userAnswer as DragCategorizeUserAnswer | null;
      const expectedMap = ans.columnMap;
      const totalExpected = Object.values(expectedMap).reduce(
        (sum, arr) => sum + arr.length,
        0
      );

      if (totalExpected > 0 && ua?.columnMap) {
        let correctHits = 0;
        let wrongHits = 0;

        for (const [colId, placedChips] of Object.entries(ua.columnMap)) {
          const expectedSet = new Set(expectedMap[colId] ?? []);
          const uniquePlaced = new Set(placedChips ?? []);
          for (const chipId of uniquePlaced) {
            if (expectedSet.has(chipId)) {
              correctHits++;
            } else {
              wrongHits++;
            }
          }
        }

        const net = Math.max(0, correctHits - wrongHits);
        earned = Number(Math.min(1, net / totalExpected).toFixed(4));
      }
      break;
    }

    case "DRAG_MATCH": {
      const payload = question.payload as DragMatchPayload;
      const ans = question.answer as DragMatchAnswer;
      const ua = userAnswer as DragMatchUserAnswer | null;
      const total = payload.prompts.length;
      if (total > 0 && ua?.matchMap) {
        let correct = 0;
        for (const pr of payload.prompts) {
          if (ua.matchMap[pr.id] === ans.matchMap[pr.id]) {
            correct++;
          }
        }
        earned = Number((correct / total).toFixed(4));
      }
      break;
    }

    case "DRAG_FILL": {
      const ans = question.answer as DragFillAnswer;
      const ua = userAnswer as DragFillUserAnswer | null;
      earned = ua?.selectedChipId === ans.correctChipId ? 1 : 0;
      break;
    }
  }

  const status: GradedQuestionResult["status"] =
    earned >= 0.9999 ? "correct" : earned > 0 ? "partial" : "wrong";

  return {
    questionId: question.id,
    chapterId: question.chapterId,
    chapterTitle: question.chapterTitle,
    chapterShortTitle: question.chapterShortTitle,
    earned: status === "correct" ? 1 : earned,
    max: 1,
    status,
    userAnswer,
    correctAnswer: question.answer,
  };
}

export function gradeExamAttempt(
  questions: readonly ExamSnapshotWithAnswer[],
  answersByQuestionId: Record<string, UserQuestionAnswer | null | undefined>
): ExamResultSummary {
  const results: GradedQuestionResult[] = [];
  const chapterMap = new Map<string, ChapterPerformance>();

  let rawPoints = 0;
  let correctCount = 0;
  let partialCount = 0;
  let wrongCount = 0;

  for (const q of questions) {
    const res = gradeQuestion(q, answersByQuestionId[q.id]);
    results.push(res);

    rawPoints += res.earned;
    if (res.status === "correct") correctCount++;
    else if (res.status === "partial") partialCount++;
    else wrongCount++;

    const existing = chapterMap.get(q.chapterId) ?? {
      chapterId: q.chapterId,
      chapterTitle: q.chapterTitle,
      shortTitle: q.chapterShortTitle,
      total: 0,
      earned: 0,
      correctCount: 0,
      partialCount: 0,
      wrongCount: 0,
      percentage: 0,
    };

    existing.total += 1;
    existing.earned = Number((existing.earned + res.earned).toFixed(4));
    if (res.status === "correct") existing.correctCount++;
    else if (res.status === "partial") existing.partialCount++;
    else existing.wrongCount++;

    chapterMap.set(q.chapterId, existing);
  }

  const totalQuestions = questions.length;
  const roundedRaw = Number(rawPoints.toFixed(2));
  const score =
    totalQuestions > 0
      ? Math.round((rawPoints / totalQuestions) * 1000) / 100
      : 0;

  const chapterBreakdown = [...chapterMap.values()].map((c) => ({
    ...c,
    percentage: c.total > 0 ? Math.round((c.earned / c.total) * 100) : 0,
  }));

  return {
    score,
    rawPoints: roundedRaw,
    totalQuestions,
    correctCount,
    partialCount,
    wrongCount,
    questions: results,
    chapterBreakdown,
  };
}
