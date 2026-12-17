"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Flag,
  LayoutGrid,
  Send,
  X,
} from "lucide-react";
import type {
  DragCategorizePayload,
  DragCategorizeUserAnswer,
  DragFillPayload,
  DragFillUserAnswer,
  DragMatchPayload,
  DragMatchUserAnswer,
  ExamSnapshotQuestion,
  MultiChoicePayload,
  MultiChoiceUserAnswer,
  SingleChoicePayload,
  SingleChoiceUserAnswer,
  TrueFalsePayload,
  TrueFalseUserAnswer,
  UserQuestionAnswer,
} from "@/lib/exam/types";
import { saveExamDraft, submitExamAttempt } from "@/lib/storage/store";
import { cn, formatDuration } from "@/lib/utils";
import { SingleChoiceQuestion } from "./questions/SingleChoiceQuestion";
import { MultiChoiceQuestion } from "./questions/MultiChoiceQuestion";
import { TrueFalseQuestion } from "./questions/TrueFalseQuestion";
import { DragCategorizeQuestion } from "./questions/DragCategorizeQuestion";
import { DragMatchQuestion } from "./questions/DragMatchQuestion";
import { DragFillQuestion } from "./questions/DragFillQuestion";

interface ExamRunnerProps {
  attempt: {
    id: string;
    subjectSlug: string;
    subjectName: string;
    title: string;
    durationMinutes: number;
    totalQuestions: number;
    startedAt: string;
    questions: ExamSnapshotQuestion[];
    initialAnswers: Record<string, UserQuestionAnswer>;
    initialFlagged: string[];
  };
}

function isQuestionAnswered(
  q: ExamSnapshotQuestion,
  ans: UserQuestionAnswer | undefined
): boolean {
  if (!ans) return false;
  switch (q.type) {
    case "SINGLE_CHOICE":
      return Boolean((ans as SingleChoiceUserAnswer).selectedId);
    case "MULTI_CHOICE":
      return ((ans as MultiChoiceUserAnswer).selectedIds?.length ?? 0) > 0;
    case "TRUE_FALSE": {
      const map = (ans as TrueFalseUserAnswer).map ?? {};
      const stCount = (q.payload as TrueFalsePayload).statements.length;
      return Object.values(map).filter((v) => typeof v === "boolean").length === stCount;
    }
    case "DRAG_CATEGORIZE": {
      const colMap = (ans as DragCategorizeUserAnswer).columnMap ?? {};
      return Object.values(colMap).some((arr) => (arr?.length ?? 0) > 0);
    }
    case "DRAG_MATCH": {
      const matchMap = (ans as DragMatchUserAnswer).matchMap ?? {};
      return Object.values(matchMap).some((v) => Boolean(v));
    }
    case "DRAG_FILL":
      return Boolean((ans as DragFillUserAnswer).selectedChipId);
  }
}

const QUESTION_TYPE_LABELS: Record<ExamSnapshotQuestion["type"], string> = {
  SINGLE_CHOICE: "Chọn 1 đáp án",
  MULTI_CHOICE: "Chọn nhiều đáp án",
  TRUE_FALSE: "Đúng / Sai",
  DRAG_CATEGORIZE: "Kéo thả phân loại",
  DRAG_MATCH: "Kéo thả ghép cặp",
  DRAG_FILL: "Điền vào chỗ trống",
};

export function ExamRunner({ attempt }: ExamRunnerProps) {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, UserQuestionAnswer>>(
    attempt.initialAnswers
  );
  const [flagged, setFlagged] = useState<string[]>(attempt.initialFlagged);
  const [saveStatus, setSaveStatus] = useState<"saved" | "saving" | "idle">("idle");
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showMobileNav, setShowMobileNav] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const totalDurationSec = attempt.durationMinutes * 60;
  const [remainingSec, setRemainingSec] = useState<number>(() => {
    const elapsed = Math.floor(
      (Date.now() - new Date(attempt.startedAt).getTime()) / 1000
    );
    return Math.max(0, totalDurationSec - Math.max(0, elapsed));
  });

  const answersRef = useRef(answers);
  const flaggedRef = useRef(flagged);
  const hasAutoSubmitted = useRef(false);

  answersRef.current = answers;
  flaggedRef.current = flagged;

  const currentQuestion = attempt.questions[currentIndex];

  const answeredCount = useMemo(
    () => attempt.questions.filter((q) => isQuestionAnswered(q, answers[q.id])).length,
    [attempt.questions, answers]
  );

  // Debounced auto-save draft to localStorage
  useEffect(() => {
    setSaveStatus("saving");
    const timer = setTimeout(() => {
      saveExamDraft(attempt.id, answersRef.current, flaggedRef.current);
      setSaveStatus("saved");
    }, 250);

    return () => clearTimeout(timer);
  }, [answers, flagged, attempt.id]);

  const handleSubmit = useCallback(() => {
    if (submitting) return;
    setSubmitting(true);
    setSubmitError(null);
    const elapsedSec = Math.min(
      totalDurationSec,
      Math.max(1, totalDurationSec - remainingSec)
    );
    try {
      submitExamAttempt(
        attempt.id,
        answersRef.current,
        flaggedRef.current,
        elapsedSec
      );
      router.push(`/exam/result?id=${encodeURIComponent(attempt.id)}`);
    } catch (e) {
      setSubmitError(e instanceof Error ? e.message : "Không thể nộp bài");
      setSubmitting(false);
    }
  }, [attempt.id, remainingSec, router, submitting, totalDurationSec]);

  // Countdown timer
  useEffect(() => {
    const interval = setInterval(() => {
      const elapsed = Math.floor(
        (Date.now() - new Date(attempt.startedAt).getTime()) / 1000
      );
      const nextRemaining = Math.max(0, totalDurationSec - Math.max(0, elapsed));
      setRemainingSec(nextRemaining);
      if (nextRemaining <= 0 && !hasAutoSubmitted.current) {
        hasAutoSubmitted.current = true;
        handleSubmit();
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [attempt.startedAt, handleSubmit, totalDurationSec]);

  // Keyboard arrow navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "ArrowLeft") {
        setCurrentIndex((i) => Math.max(0, i - 1));
      } else if (e.key === "ArrowRight") {
        setCurrentIndex((i) => Math.min(attempt.questions.length - 1, i + 1));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [attempt.questions.length]);

  const toggleFlag = (questionId: string) => {
    setFlagged((prev) =>
      prev.includes(questionId)
        ? prev.filter((id) => id !== questionId)
        : [...prev, questionId]
    );
  };

  const updateAnswer = (questionId: string, nextAnswer: UserQuestionAnswer) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: nextAnswer,
    }));
  };

  const isFlagged = flagged.includes(currentQuestion.id);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Sticky Exam Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/95">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="min-w-0">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {attempt.subjectName}
            </div>
            <h1 className="truncate text-sm font-bold text-slate-900 sm:text-base dark:text-white">
              {attempt.title}
            </h1>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <span className="hidden text-xs text-slate-400 sm:inline">
              {saveStatus === "saving"
                ? "Đang lưu..."
                : saveStatus === "saved"
                ? "Đã lưu nháp"
                : ""}
            </span>

            <div className="hidden items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 sm:flex dark:bg-slate-800 dark:text-slate-200">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
              <span>
                {answeredCount}/{attempt.totalQuestions}
              </span>
            </div>

            <div
              className={cn(
                "flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-sm font-bold tabular-nums",
                remainingSec <= 60
                  ? "animate-pulse border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/70 dark:text-rose-300"
                  : remainingSec <= 300
                  ? "border-amber-300 bg-amber-50 text-amber-700 dark:border-amber-800 dark:bg-amber-950/70 dark:text-amber-300"
                  : "border-slate-200 bg-slate-50 text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              )}
            >
              <Clock className="h-4 w-4" />
              <span>{formatDuration(remainingSec)}</span>
            </div>

            <button
              type="button"
              onClick={() => setShowMobileNav(true)}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-700 lg:hidden dark:border-slate-700 dark:text-slate-200"
              aria-label="Mở bản đồ câu hỏi"
            >
              <LayoutGrid className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setShowConfirmModal(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 sm:px-4 sm:text-sm"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Nộp bài</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[1fr_290px]">
        {/* Question Card */}
        <section className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm sm:p-7 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4 dark:border-slate-800">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-lg bg-indigo-600 px-2.5 py-1 text-xs font-bold text-white">
                  Câu {currentIndex + 1}/{attempt.totalQuestions}
                </span>
                <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  {currentQuestion.chapterShortTitle}
                </span>
                <span className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-500 dark:border-slate-700 dark:text-slate-400">
                  {QUESTION_TYPE_LABELS[currentQuestion.type]}
                </span>
              </div>

              <button
                type="button"
                onClick={() => toggleFlag(currentQuestion.id)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors",
                  isFlagged
                    ? "border-amber-300 bg-amber-50 text-amber-700 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-300"
                    : "border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                )}
              >
                <Flag className={cn("h-3.5 w-3.5", isFlagged && "fill-current")} />
                <span>{isFlagged ? "Đã gắn cờ" : "Gắn cờ xem lại"}</span>
              </button>
            </div>

            <div className="mb-5 space-y-2">
              <h2 className="whitespace-pre-line text-base font-semibold leading-relaxed text-slate-900 sm:text-lg dark:text-white">
                {currentQuestion.prompt}
              </h2>
              {currentQuestion.instruction && (
                <p className="text-xs font-medium italic text-slate-500 sm:text-sm dark:text-slate-400">
                  ({currentQuestion.instruction})
                </p>
              )}
            </div>

            {currentQuestion.type === "SINGLE_CHOICE" && (
              <SingleChoiceQuestion
                payload={currentQuestion.payload as SingleChoicePayload}
                value={answers[currentQuestion.id] as SingleChoiceUserAnswer | undefined}
                onChange={(v) => updateAnswer(currentQuestion.id, v)}
              />
            )}

            {currentQuestion.type === "MULTI_CHOICE" && (
              <MultiChoiceQuestion
                payload={currentQuestion.payload as MultiChoicePayload}
                value={answers[currentQuestion.id] as MultiChoiceUserAnswer | undefined}
                onChange={(v) => updateAnswer(currentQuestion.id, v)}
              />
            )}

            {currentQuestion.type === "TRUE_FALSE" && (
              <TrueFalseQuestion
                payload={currentQuestion.payload as TrueFalsePayload}
                value={answers[currentQuestion.id] as TrueFalseUserAnswer | undefined}
                onChange={(v) => updateAnswer(currentQuestion.id, v)}
              />
            )}

            {currentQuestion.type === "DRAG_CATEGORIZE" && (
              <DragCategorizeQuestion
                payload={currentQuestion.payload as DragCategorizePayload}
                value={answers[currentQuestion.id] as DragCategorizeUserAnswer | undefined}
                onChange={(v) => updateAnswer(currentQuestion.id, v)}
              />
            )}

            {currentQuestion.type === "DRAG_MATCH" && (
              <DragMatchQuestion
                payload={currentQuestion.payload as DragMatchPayload}
                value={answers[currentQuestion.id] as DragMatchUserAnswer | undefined}
                onChange={(v) => updateAnswer(currentQuestion.id, v)}
              />
            )}

            {currentQuestion.type === "DRAG_FILL" && (
              <DragFillQuestion
                payload={currentQuestion.payload as DragFillPayload}
                value={answers[currentQuestion.id] as DragFillUserAnswer | undefined}
                onChange={(v) => updateAnswer(currentQuestion.id, v)}
              />
            )}
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-5 dark:border-slate-800">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Câu trước</span>
            </button>

            <span className="hidden text-xs text-slate-400 sm:inline">
              Phím mũi tên ← / → để chuyển câu
            </span>

            {currentIndex < attempt.questions.length - 1 ? (
              <button
                type="button"
                onClick={() =>
                  setCurrentIndex((i) => Math.min(attempt.questions.length - 1, i + 1))
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-indigo-600 dark:hover:bg-indigo-700"
              >
                <span>Câu tiếp</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowConfirmModal(true)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                <Send className="h-4 w-4" />
                <span>Hoàn thành & Nộp bài</span>
              </button>
            )}
          </div>
        </section>

        {/* Desktop Navigator */}
        <aside className="hidden lg:block">
          <div className="sticky top-22 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Bản đồ câu hỏi
            </h3>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Đã làm {answeredCount}/{attempt.totalQuestions} câu
            </p>

            <div className="mt-4 grid grid-cols-5 gap-2">
              {attempt.questions.map((q, idx) => {
                const isDone = isQuestionAnswered(q, answers[q.id]);
                const isQFlagged = flagged.includes(q.id);
                const isCurrent = idx === currentIndex;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    className={cn(
                      "relative flex h-9 items-center justify-center rounded-lg border text-xs font-bold transition-all",
                      isCurrent
                        ? "border-indigo-600 ring-2 ring-indigo-500/30"
                        : "border-transparent",
                      isDone
                        ? "bg-emerald-500 text-white"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                    )}
                  >
                    {idx + 1}
                    {isQFlagged && (
                      <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border border-white bg-amber-400 dark:border-slate-900" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded bg-emerald-500" />
                <span>Đã trả lời</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded bg-slate-200 dark:bg-slate-700" />
                <span>Chưa trả lời</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-amber-400" />
                <span>Đã gắn cờ xem lại</span>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Mobile Drawer */}
      {showMobileNav && (
        <div className="fixed inset-0 z-50 flex items-end bg-slate-950/50 backdrop-blur-xs lg:hidden">
          <div className="max-h-[80vh] w-full overflow-y-auto rounded-t-2xl bg-white p-5 dark:bg-slate-900">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Bản đồ câu hỏi ({answeredCount}/{attempt.totalQuestions})
              </h3>
              <button
                type="button"
                onClick={() => setShowMobileNav(false)}
                className="rounded-lg p-1 text-slate-500"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="grid grid-cols-6 gap-2">
              {attempt.questions.map((q, idx) => {
                const isDone = isQuestionAnswered(q, answers[q.id]);
                const isQFlagged = flagged.includes(q.id);
                const isCurrent = idx === currentIndex;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => {
                      setCurrentIndex(idx);
                      setShowMobileNav(false);
                    }}
                    className={cn(
                      "relative flex h-10 items-center justify-center rounded-lg border text-xs font-bold",
                      isCurrent ? "border-indigo-600 ring-2 ring-indigo-500/30" : "border-transparent",
                      isDone
                        ? "bg-emerald-500 text-white"
                        : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                    )}
                  >
                    {idx + 1}
                    {isQFlagged && (
                      <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-amber-400" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Confirm Submit Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Xác nhận nộp bài thi?
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  Bạn đã làm{" "}
                  <strong>
                    {answeredCount}/{attempt.totalQuestions}
                  </strong>{" "}
                  câu hỏi.
                  {attempt.totalQuestions - answeredCount > 0 && (
                    <span className="text-amber-600 dark:text-amber-400">
                      {" "}
                      Còn {attempt.totalQuestions - answeredCount} câu chưa trả lời.
                    </span>
                  )}
                </p>
              </div>
            </div>

            {submitError && (
              <p className="mt-3 rounded-lg bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">
                {submitError}
              </p>
            )}

            <div className="mt-6 flex items-center justify-end gap-2">
              <button
                type="button"
                disabled={submitting}
                onClick={() => setShowConfirmModal(false)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Làm tiếp
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={handleSubmit}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                <span>{submitting ? "Đang chấm điểm..." : "Nộp bài ngay"}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
