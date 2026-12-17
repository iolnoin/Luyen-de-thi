"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Flag,
  HelpCircle,
  RotateCcw,
  Sparkles,
  XCircle,
} from "lucide-react";
import type {
  DragCategorizeAnswer,
  DragCategorizePayload,
  DragCategorizeUserAnswer,
  DragFillAnswer,
  DragFillPayload,
  DragFillUserAnswer,
  DragMatchAnswer,
  DragMatchPayload,
  DragMatchUserAnswer,
  ExamResultSummary,
  ExamSnapshotWithAnswer,
  MultiChoiceAnswer,
  MultiChoicePayload,
  MultiChoiceUserAnswer,
  SingleChoiceAnswer,
  SingleChoicePayload,
  SingleChoiceUserAnswer,
  TrueFalseAnswer,
  TrueFalsePayload,
  TrueFalseUserAnswer,
} from "@/lib/exam/types";
import { startExamAttempt } from "@/lib/storage/store";
import { cn, formatDateTime, formatDuration } from "@/lib/utils";

interface ExamResultViewProps {
  attempt: {
    id: string;
    mode: string;
    chapterId: string | null;
    skillTestId: string | null;
    subjectSlug: string;
    subjectName: string;
    title: string;
    durationMinutes: number;
    totalQuestions: number;
    submittedAt: string;
    timeSpentSec: number;
    questions: ExamSnapshotWithAnswer[];
    flagged: string[];
    result: ExamResultSummary;
  };
}

type ReviewFilter = "all" | "wrong" | "correct" | "flagged";

export function ExamResultView({ attempt }: ExamResultViewProps) {
  const router = useRouter();
  const [filter, setFilter] = useState<ReviewFilter>("all");
  const [retrying, setRetrying] = useState<"same" | "wrong" | null>(null);

  const { result } = attempt;
  const resultMap = new Map(result.questions.map((r) => [r.questionId, r]));
  const flaggedSet = new Set(attempt.flagged);

  const hasWrong = result.questions.some((r) => r.status !== "correct");

  const filteredQuestions = attempt.questions.filter((q) => {
    const r = resultMap.get(q.id);
    if (!r) return false;
    if (filter === "wrong") return r.status !== "correct";
    if (filter === "correct") return r.status === "correct";
    if (filter === "flagged") return flaggedSet.has(q.id);
    return true;
  });

  function startNewAttempt(type: "same" | "wrong") {
    setRetrying(type);
    try {
      const payload =
        type === "wrong"
          ? ({ mode: "RETRY_WRONG", sourceAttemptId: attempt.id } as const)
          : attempt.mode === "SKILL" && attempt.skillTestId
          ? ({ mode: "SKILL", skillTestId: attempt.skillTestId } as const)
          : attempt.mode === "CHAPTER" && attempt.chapterId
          ? ({ mode: "CHAPTER", chapterId: attempt.chapterId } as const)
          : ({ mode: "RETRY_WRONG", sourceAttemptId: attempt.id } as const);

      const { attemptId } = startExamAttempt(payload);
      router.push(`/exam?id=${encodeURIComponent(attemptId)}`);
    } catch {
      setRetrying(null);
    }
  }

  const scorePercent = Math.min(100, Math.max(0, result.score * 10));
  const strokeDash = 2 * Math.PI * 44;
  const strokeOffset = strokeDash * (1 - scorePercent / 100);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <div className="mb-5 flex items-center justify-between">
        <Link
          href={`/subject?slug=${encodeURIComponent(attempt.subjectSlug)}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Quay lại môn {attempt.subjectName}</span>
        </Link>
        <span className="text-xs text-slate-500 dark:text-slate-400">
          Nộp lúc {formatDateTime(attempt.submittedAt)}
        </span>
      </div>

      {/* Score Summary Card */}
      <section className="mb-8 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
          <div className="flex flex-col items-center gap-5 sm:flex-row">
            <div className="relative flex h-28 w-28 shrink-0 items-center justify-center">
              <svg className="h-28 w-28 -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="44"
                  fill="none"
                  strokeWidth="8"
                  className="stroke-slate-100 dark:stroke-slate-800"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="44"
                  fill="none"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={strokeDash}
                  strokeDashoffset={strokeOffset}
                  className={cn(
                    "transition-all duration-700",
                    result.score >= 8
                      ? "stroke-emerald-500"
                      : result.score >= 5
                      ? "stroke-amber-500"
                      : "stroke-rose-500"
                  )}
                />
              </svg>
              <div className="absolute text-center">
                <div className="text-2xl font-bold text-slate-900 dark:text-white">
                  {result.score}
                </div>
                <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  thang 10
                </div>
              </div>
            </div>

            <div className="space-y-2 text-center sm:text-left">
              <div className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                Kết quả bài thi thử
              </div>
              <h1 className="text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
                {attempt.title}
              </h1>
              <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-slate-600 sm:justify-start dark:text-slate-300">
                <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1 font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Đúng: {result.correctCount}
                </span>
                {result.partialCount > 0 && (
                  <span className="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-2.5 py-1 font-semibold text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
                    <HelpCircle className="h-3.5 w-3.5" />
                    Đúng một phần: {result.partialCount}
                  </span>
                )}
                <span className="inline-flex items-center gap-1 rounded-lg bg-rose-50 px-2.5 py-1 font-semibold text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">
                  <XCircle className="h-3.5 w-3.5" />
                  Sai/trống: {result.wrongCount}
                </span>
                <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                  <Clock className="h-3.5 w-3.5" />
                  {formatDuration(attempt.timeSpentSec)} • Tổng điểm: {result.rawPoints}/{result.totalQuestions}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-2.5">
            {(attempt.chapterId || attempt.skillTestId) && (
              <button
                type="button"
                disabled={retrying !== null}
                onClick={() => startNewAttempt("same")}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 disabled:opacity-50"
              >
                <RotateCcw className="h-4 w-4" />
                <span>{retrying === "same" ? "Đang tạo đề..." : "Thi lại đề mới"}</span>
              </button>
            )}
            {hasWrong && (
              <button
                type="button"
                disabled={retrying !== null}
                onClick={() => startNewAttempt("wrong")}
                className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2.5 text-sm font-semibold text-amber-800 hover:bg-amber-100 disabled:opacity-50 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-300"
              >
                <Sparkles className="h-4 w-4" />
                <span>{retrying === "wrong" ? "Đang tạo..." : "Thi lại các câu sai"}</span>
              </button>
            )}
          </div>
        </div>

        {result.chapterBreakdown.length > 1 && (
          <div className="mt-7 border-t border-slate-100 pt-6 dark:border-slate-800">
            <h2 className="mb-3 text-sm font-bold text-slate-900 dark:text-white">
              Thống kê kết quả theo từng chương/bài
            </h2>
            <div className="grid gap-3 sm:grid-cols-3">
              {result.chapterBreakdown.map((ch) => (
                <div
                  key={ch.chapterId}
                  className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40"
                >
                  <div className="flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-100">
                    <span>{ch.shortTitle}</span>
                    <span>
                      {ch.earned}/{ch.total} ({ch.percentage}%)
                    </span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                    <div
                      className={cn(
                        "h-full rounded-full transition-all",
                        ch.percentage >= 80
                          ? "bg-emerald-500"
                          : ch.percentage >= 50
                          ? "bg-amber-500"
                          : "bg-rose-500"
                      )}
                      style={{ width: `${ch.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Review Filter Bar */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          Chi tiết bài làm ({filteredQuestions.length} câu)
        </h2>

        <div className="flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
          {(
            [
              { id: "all", label: `Tất cả (${attempt.questions.length})` },
              {
                id: "wrong",
                label: `Sai & thiếu (${result.wrongCount + result.partialCount})`,
              },
              { id: "correct", label: `Đúng (${result.correctCount})` },
              { id: "flagged", label: `Đã gắn cờ (${attempt.flagged.length})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={cn(
                "rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors",
                filter === tab.id
                  ? "bg-indigo-600 text-white"
                  : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Question Review Cards */}
      <div className="space-y-4">
        {filteredQuestions.map((q) => {
          const originalIdx = attempt.questions.findIndex((item) => item.id === q.id);
          const graded = resultMap.get(q.id)!;
          const isQFlagged = flaggedSet.has(q.id);

          return (
            <article
              key={q.id}
              className={cn(
                "rounded-2xl border bg-white p-5 shadow-sm sm:p-6 dark:bg-slate-900",
                graded.status === "correct"
                  ? "border-emerald-200 dark:border-emerald-900/70"
                  : graded.status === "partial"
                  ? "border-amber-200 dark:border-amber-900/70"
                  : "border-rose-200 dark:border-rose-900/70"
              )}
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-bold text-white dark:bg-slate-700">
                    Câu {originalIdx + 1}
                  </span>
                  <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    {q.chapterShortTitle}
                  </span>
                  {isQFlagged && (
                    <span className="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
                      <Flag className="h-3 w-3 fill-current" />
                      Gắn cờ
                    </span>
                  )}
                </div>

                <span
                  className={cn(
                    "inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold",
                    graded.status === "correct"
                      ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                      : graded.status === "partial"
                      ? "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300"
                      : "bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300"
                  )}
                >
                  {graded.status === "correct"
                    ? "Đúng (1.0/1.0)"
                    : graded.status === "partial"
                    ? `Đúng một phần (${graded.earned}/1.0)`
                    : "Sai / Bỏ trống (0/1.0)"}
                </span>
              </div>

              <h3 className="mb-2 whitespace-pre-line text-sm font-semibold leading-relaxed text-slate-900 sm:text-base dark:text-white">
                {q.prompt}
              </h3>
              {q.instruction && (
                <p className="mb-3 text-xs italic text-slate-500 dark:text-slate-400">
                  ({q.instruction})
                </p>
              )}

              {q.type === "SINGLE_CHOICE" && (() => {
                const payload = q.payload as SingleChoicePayload;
                const ans = q.answer as SingleChoiceAnswer;
                const ua = graded.userAnswer as SingleChoiceUserAnswer | null;
                return (
                  <div className="space-y-2">
                    {payload.options.map((opt, idx) => {
                      const isCorrect = opt.id === ans.correctId;
                      const isPicked = opt.id === ua?.selectedId;
                      return (
                        <div
                          key={opt.id}
                          className={cn(
                            "flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-sm",
                            isCorrect
                              ? "border-emerald-300 bg-emerald-50/80 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200"
                              : isPicked
                              ? "border-rose-300 bg-rose-50/80 text-rose-900 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-200"
                              : "border-slate-200 bg-slate-50/50 text-slate-700 dark:border-slate-800 dark:bg-slate-800/30 dark:text-slate-300"
                          )}
                        >
                          <span>
                            <strong>{String.fromCharCode(65 + idx)}.</strong> {opt.text}
                          </span>
                          <span className="shrink-0 text-xs font-bold">
                            {isCorrect ? "✓ Đáp án đúng" : isPicked ? "✗ Bạn chọn" : ""}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                );
              })()}

              {q.type === "MULTI_CHOICE" && (() => {
                const payload = q.payload as MultiChoicePayload;
                const ans = q.answer as MultiChoiceAnswer;
                const ua = graded.userAnswer as MultiChoiceUserAnswer | null;
                const correctSet = new Set(ans.correctIds);
                const pickedSet = new Set(ua?.selectedIds ?? []);
                return (
                  <div className="space-y-2">
                    {payload.options.map((opt, idx) => {
                      const isCorrect = correctSet.has(opt.id);
                      const isPicked = pickedSet.has(opt.id);
                      return (
                        <div
                          key={opt.id}
                          className={cn(
                            "flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-sm",
                            isCorrect && isPicked
                              ? "border-emerald-300 bg-emerald-50/80 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200"
                              : isCorrect
                              ? "border-emerald-300 border-dashed bg-emerald-50/40 text-emerald-800 dark:border-emerald-800 dark:text-emerald-300"
                              : isPicked
                              ? "border-rose-300 bg-rose-50/80 text-rose-900 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-200"
                              : "border-slate-200 bg-slate-50/50 text-slate-700 dark:border-slate-800 dark:bg-slate-800/30 dark:text-slate-300"
                          )}
                        >
                          <span>
                            <strong>{String.fromCharCode(65 + idx)}.</strong> {opt.text}
                          </span>
                          <span className="shrink-0 text-xs font-bold">
                            {isCorrect && isPicked
                              ? "✓ Đúng"
                              : isCorrect
                              ? "✓ Đáp án đúng (bạn thiếu)"
                              : isPicked
                              ? "✗ Chọn sai"
                              : ""}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                );
              })()}

              {q.type === "TRUE_FALSE" && (() => {
                const payload = q.payload as TrueFalsePayload;
                const ans = q.answer as TrueFalseAnswer;
                const ua = graded.userAnswer as TrueFalseUserAnswer | null;
                return (
                  <div className="space-y-2">
                    {payload.statements.map((st, idx) => {
                      const expected = ans.map[st.id];
                      const picked = ua?.map?.[st.id];
                      const ok = picked === expected;
                      return (
                        <div
                          key={st.id}
                          className={cn(
                            "flex flex-col justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-sm sm:flex-row sm:items-center",
                            ok
                              ? "border-emerald-200 bg-emerald-50/60 dark:border-emerald-900 dark:bg-emerald-950/40"
                              : "border-rose-200 bg-rose-50/60 dark:border-rose-900 dark:bg-rose-950/40"
                          )}
                        >
                          <span>
                            <strong>{idx + 1}.</strong> {st.text}
                          </span>
                          <div className="flex shrink-0 items-center gap-2 text-xs font-bold">
                            <span className="text-slate-500 dark:text-slate-400">
                              Bạn: {picked === true ? "Đúng" : picked === false ? "Sai" : "Trống"}
                            </span>
                            <span className="text-emerald-700 dark:text-emerald-300">
                              • Đáp án: {expected ? "Đúng" : "Sai"}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                );
              })()}

              {q.type === "DRAG_CATEGORIZE" && (() => {
                const payload = q.payload as DragCategorizePayload;
                const ans = q.answer as DragCategorizeAnswer;
                const ua = graded.userAnswer as DragCategorizeUserAnswer | null;
                const chipMap = new Map(payload.chips.map((c) => [c.id, c.text]));
                return (
                  <div className="grid gap-3 md:grid-cols-2">
                    {payload.columns.map((col) => {
                      const expectedIds = ans.columnMap[col.id] ?? [];
                      const userIds = ua?.columnMap?.[col.id] ?? [];
                      return (
                        <div
                          key={col.id}
                          className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs dark:border-slate-800 dark:bg-slate-800/40"
                        >
                          <div className="mb-2 font-bold text-slate-900 dark:text-white">
                            {col.title}
                          </div>
                          <div className="space-y-1">
                            <div className="font-semibold text-emerald-700 dark:text-emerald-300">
                              Đáp án chuẩn:
                            </div>
                            <ul className="list-disc pl-4 text-slate-700 dark:text-slate-200">
                              {expectedIds.map((cid) => (
                                <li key={cid}>{chipMap.get(cid)}</li>
                              ))}
                            </ul>
                            <div className="pt-1 font-semibold text-slate-500 dark:text-slate-400">
                              Bạn đã xếp:{" "}
                              {userIds.length > 0
                                ? userIds.map((cid) => chipMap.get(cid)).join("; ")
                                : "(Trống)"}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                );
              })()}

              {q.type === "DRAG_MATCH" && (() => {
                const payload = q.payload as DragMatchPayload;
                const ans = q.answer as DragMatchAnswer;
                const ua = graded.userAnswer as DragMatchUserAnswer | null;
                const chipMap = new Map(payload.chips.map((c) => [c.id, c.text]));
                return (
                  <div className="space-y-2">
                    {payload.prompts.map((pr, idx) => {
                      const expectedId = ans.matchMap[pr.id];
                      const pickedId = ua?.matchMap?.[pr.id] ?? null;
                      const ok = pickedId === expectedId;
                      return (
                        <div
                          key={pr.id}
                          className={cn(
                            "rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm",
                            ok
                              ? "border-emerald-200 bg-emerald-50/60 dark:border-emerald-900 dark:bg-emerald-950/40"
                              : "border-rose-200 bg-rose-50/60 dark:border-rose-900 dark:bg-rose-950/40"
                          )}
                        >
                          <div className="font-semibold text-slate-900 dark:text-white">
                            {idx + 1}. {pr.text}
                          </div>
                          <div className="mt-1 flex flex-wrap gap-3 text-xs">
                            <span className="text-slate-600 dark:text-slate-300">
                              Bạn chọn: <strong>{pickedId ? chipMap.get(pickedId) : "(Trống)"}</strong>
                            </span>
                            <span className="text-emerald-700 dark:text-emerald-300">
                              Đáp án đúng: <strong>{chipMap.get(expectedId)}</strong>
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                );
              })()}

              {q.type === "DRAG_FILL" && (() => {
                const payload = q.payload as DragFillPayload;
                const ans = q.answer as DragFillAnswer;
                const ua = graded.userAnswer as DragFillUserAnswer | null;
                const chipMap = new Map(payload.chips.map((c) => [c.id, c.text]));
                const correctText = chipMap.get(ans.correctChipId) ?? "";
                const pickedText = ua?.selectedChipId ? chipMap.get(ua.selectedChipId) : null;
                return (
                  <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-sm dark:border-slate-800 dark:bg-slate-800/40">
                    <p className="leading-relaxed text-slate-800 dark:text-slate-100">
                      {payload.textBefore}
                      <span className="mx-1 inline-block rounded bg-emerald-600 px-2 py-0.5 text-xs font-bold text-white">
                        {correctText}
                      </span>
                      {payload.textAfter}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      Bạn đã điền:{" "}
                      <strong
                        className={
                          ua?.selectedChipId === ans.correctChipId
                            ? "text-emerald-600"
                            : "text-rose-600"
                        }
                      >
                        {pickedText ?? "(Bỏ trống)"}
                      </strong>
                    </p>
                  </div>
                );
              })()}
            </article>
          );
        })}
      </div>
    </div>
  );
}
