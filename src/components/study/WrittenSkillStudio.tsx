"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  FilePenLine,
  Pause,
  Play,
  RotateCcw,
  Shuffle,
} from "lucide-react";
import type { SubjectStudyExtras, WrittenExamItem, WrittenSkillGroup } from "@/data/dem231/types";
import {
  loadStudyProgress,
  setWrittenQuestionCheck,
  setWrittenQuestionNote,
  type StudyProgressData,
  type WrittenCheckStatus,
} from "@/lib/storage/study-progress";
import { cn, formatDuration } from "@/lib/utils";
import { RichContent } from "./RichContent";

interface WrittenSkillStudioProps {
  subjectName: string;
  subjectCode: string;
  subjectSlug: string;
  extras: SubjectStudyExtras;
  initialSkillOrder?: number;
  initialExamCode?: string | null;
}

export function WrittenSkillStudio({
  subjectName,
  subjectCode,
  subjectSlug,
  extras,
  initialSkillOrder = 1,
  initialExamCode,
}: WrittenSkillStudioProps) {
  const groups = extras.writtenSkillGroups;
  const [skillOrder, setSkillOrder] = useState<number>(() =>
    groups.some((g) => g.order === initialSkillOrder) ? initialSkillOrder : groups[0]?.order ?? 1
  );

  const currentGroup: WrittenSkillGroup | undefined =
    groups.find((g) => g.order === skillOrder) ?? groups[0];

  const [selectedExamId, setSelectedExamId] = useState<string>(() => {
    if (initialExamCode && currentGroup) {
      const match = currentGroup.exams.find((e) => e.examCode === initialExamCode || e.id === initialExamCode);
      if (match) return match.id;
    }
    return currentGroup?.exams[0]?.id ?? "";
  });

  const [progress, setProgress] = useState<StudyProgressData>(() => loadStudyProgress());
  const [revealedParts, setRevealedParts] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(50 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    setProgress(loadStudyProgress());
  }, []);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const currentExam: WrittenExamItem | undefined =
    currentGroup?.exams.find((e) => e.id === selectedExamId) ?? currentGroup?.exams[0];

  function switchGroup(order: number) {
    setSkillOrder(order);
    const nextGrp = groups.find((g) => g.order === order);
    if (nextGrp?.exams[0]) {
      setSelectedExamId(nextGrp.exams[0].id);
      setSecondsLeft(nextGrp.exams[0].durationMinutes * 60);
    }
    setRevealedParts({});
    setTimerRunning(false);
  }

  function switchExam(exam: WrittenExamItem) {
    setSelectedExamId(exam.id);
    setRevealedParts({});
    setSecondsLeft(exam.durationMinutes * 60);
    setTimerRunning(false);
  }

  function pickRandomExamInGroup() {
    if (!currentGroup || currentGroup.exams.length <= 1) return;
    const candidates = currentGroup.exams.filter((e) => e.id !== currentExam?.id);
    const chosen = candidates[Math.floor(Math.random() * candidates.length)];
    if (chosen) switchExam(chosen);
  }

  function toggleAllForCurrentExam(show: boolean) {
    if (!currentExam) return;
    const next: Record<string, boolean> = { ...revealedParts };
    for (const q of currentExam.questions) {
      q.subParts.forEach((_, idx) => {
        next[`${currentExam.id}-q${q.number}-p${idx}`] = show;
      });
    }
    setRevealedParts(next);
  }

  function handleCheck(key: string, status: WrittenCheckStatus) {
    setProgress(setWrittenQuestionCheck(key, status));
  }

  function handleNote(key: string, note: string) {
    setProgress(setWrittenQuestionNote(key, note));
  }

  if (!currentGroup || !currentExam) return null;

  const allPartKeys = currentExam.questions.flatMap((q) =>
    q.subParts.map((_, idx) => `${currentExam.id}-q${q.number}-p${idx}`)
  );
  const allRevealed = allPartKeys.length > 0 && allPartKeys.every((k) => revealedParts[k]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
      {/* Top Bar */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <Link
          href={`/subject?slug=${encodeURIComponent(subjectSlug)}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Quay lại {subjectName}</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={`/study/oral?subject=${encodeURIComponent(subjectSlug)}`}
            className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
          >
            Ôn thi Vấn đáp (6 đề)
          </Link>
          <Link
            href={`/study/flashcards?subject=${encodeURIComponent(subjectSlug)}`}
            className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Flashcard & Đề cương
          </Link>
        </div>
      </div>

      {/* Header + Skill Group Tabs */}
      <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3 py-1 text-xs font-bold text-sky-700 dark:bg-sky-950/70 dark:text-sky-300">
              <FilePenLine className="h-3.5 w-3.5" />
              <span>{subjectCode} • Luyện Thi Viết Thực Hành (15 Đề ICTU)</span>
            </div>
            <h1 className="mt-2 text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
              {currentGroup.title}
            </h1>
            <p className="mt-1 text-xs text-slate-500 sm:text-sm dark:text-slate-400">
              {currentGroup.subtitle} ({currentGroup.topicScope}) — Tự làm ra giấy rồi bấm hiện từng ý hoặc toàn bộ đáp án để kiểm tra xem mình sai ở đâu.
            </p>
          </div>

          {/* 50-min Timer */}
          <div className="flex shrink-0 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 dark:border-slate-700 dark:bg-slate-800/80">
            <Clock className="h-4 w-4 text-sky-600 dark:text-sky-400" />
            <span className="font-mono text-base font-bold text-slate-900 dark:text-white">
              {formatDuration(secondsLeft)}
            </span>
            <button
              type="button"
              onClick={() => setTimerRunning((v) => !v)}
              className="rounded-lg bg-sky-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-sky-700"
            >
              {timerRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            </button>
            <button
              type="button"
              title="Đặt lại 50 phút"
              onClick={() => {
                setTimerRunning(false);
                setSecondsLeft(currentExam.durationMinutes * 60);
              }}
              className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-200"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* 3 Skill Groups */}
        <div className="mt-5 grid gap-2 border-t border-slate-100 pt-4 sm:grid-cols-3 dark:border-slate-800">
          {groups.map((grp) => {
            const active = grp.order === currentGroup.order;
            return (
              <button
                key={grp.order}
                type="button"
                onClick={() => switchGroup(grp.order)}
                className={cn(
                  "rounded-xl border px-3.5 py-2.5 text-left transition-colors",
                  active
                    ? "border-sky-600 bg-sky-600 text-white shadow-sm"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                )}
              >
                <div className="text-xs font-bold">{grp.title}</div>
                <div className={cn("mt-0.5 text-[11px]", active ? "text-sky-100" : "text-slate-500 dark:text-slate-400")}>
                  {grp.topicScope} • {grp.exams.length} đề
                </div>
              </button>
            );
          })}
        </div>

        {/* Exam Codes Selector inside Skill Group */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {currentGroup.exams.map((ex) => {
            const isActive = ex.id === currentExam.id;
            const correctQ = ex.questions.filter(
              (q) => progress.writtenChecks[`${ex.id}-q${q.number}`] === "correct"
            ).length;
            return (
              <button
                key={ex.id}
                type="button"
                onClick={() => switchExam(ex)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition-colors",
                  isActive
                    ? "border-slate-900 bg-slate-900 text-white dark:border-indigo-500 dark:bg-indigo-600"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                )}
              >
                <span>Mã số {ex.examCode}</span>
                {correctQ > 0 && (
                  <span
                    className={cn(
                      "rounded-full px-1.5 py-0.5 text-[10px]",
                      isActive ? "bg-white/20 text-white" : "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                    )}
                  >
                    {correctQ}/{ex.questions.length}
                  </span>
                )}
              </button>
            );
          })}

          <div className="ml-auto flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={pickRandomExamInGroup}
              className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-700 hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300"
            >
              <Shuffle className="h-3.5 w-3.5" />
              <span>Bốc ngẫu nhiên</span>
            </button>

            <button
              type="button"
              onClick={() => toggleAllForCurrentExam(!allRevealed)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-emerald-700"
            >
              {allRevealed ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              <span>{allRevealed ? "Ẩn toàn bộ đáp án" : "Hiện toàn bộ đáp án"}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Official ICTU Paper Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-xs dark:border-slate-800 dark:bg-slate-900">
        <div>
          <span className="font-bold uppercase text-slate-900 dark:text-white">
            ĐỀ KIỂM TRA THƯỜNG XUYÊN — MÃ SỐ {currentExam.examCode}
          </span>
          <span className="ml-2 text-slate-500 dark:text-slate-400">
            • Hình thức: Thực hành (thi viết) • {currentExam.durationMinutes} phút
          </span>
        </div>
        <span className="rounded-md bg-slate-100 px-2 py-0.5 font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
          {currentExam.topicScope}
        </span>
      </div>

      {/* Questions */}
      <div className="space-y-6">
        {currentExam.questions.map((q) => {
          const qKey = `${currentExam.id}-q${q.number}`;
          const checkStatus = progress.writtenChecks[qKey];
          const mistakeNote = progress.writtenNotes[qKey] ?? "";

          return (
            <article
              key={qKey}
              className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-slate-50/70 px-5 py-3.5 dark:border-slate-800 dark:bg-slate-800/50">
                <span className="rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-bold text-white dark:bg-sky-600">
                  Câu {q.number} ({q.points})
                </span>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleCheck(qKey, "correct")}
                    className={cn(
                      "rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors",
                      checkStatus === "correct"
                        ? "border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
                        : "border-slate-200 bg-white text-slate-500 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400"
                    )}
                  >
                    Đã làm đúng
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCheck(qKey, "review")}
                    className={cn(
                      "rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors",
                      checkStatus === "review"
                        ? "border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-300"
                        : "border-slate-200 bg-white text-slate-500 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400"
                    )}
                  >
                    Cần làm lại
                  </button>
                </div>
              </div>

              <div className="space-y-4 p-5 sm:p-6">
                <RichContent blocks={q.promptBlocks} />

                {/* Sub-parts with individual show/hide answer toggles */}
                <div className="space-y-3 pt-1">
                  {q.subParts.map((sp, idx) => {
                    const pKey = `${qKey}-p${idx}`;
                    const isOpen = Boolean(revealedParts[pKey]);
                    return (
                      <div
                        key={pKey}
                        className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700"
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setRevealedParts((prev) => ({ ...prev, [pKey]: !prev[pKey] }))
                          }
                          className={cn(
                            "flex w-full items-center justify-between gap-2 px-4 py-2.5 text-left text-xs font-bold transition-colors sm:text-sm",
                            isOpen
                              ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300"
                              : "bg-slate-50 text-slate-700 hover:bg-slate-100 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-slate-800"
                          )}
                        >
                          <span className="flex items-center gap-2">
                            {isOpen ? (
                              <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                            ) : (
                              <Eye className="h-4 w-4 text-slate-400" />
                            )}
                            {sp.label}
                          </span>
                          <span className="rounded-lg bg-white px-2.5 py-0.5 text-xs font-semibold text-slate-600 shadow-xs dark:bg-slate-900 dark:text-slate-300">
                            {isOpen ? "Ẩn đáp án" : "Hiện đáp án"}
                          </span>
                        </button>

                        {isOpen && (
                          <div className="border-t border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
                            <RichContent blocks={sp.solution} />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Common mistakes warning (shown whenever at least 1 subpart is open) */}
                {q.commonMistakes.length > 0 &&
                  q.subParts.some((_, idx) => revealedParts[`${qKey}-p${idx}`]) && (
                    <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs dark:border-amber-900/60 dark:bg-amber-950/30">
                      <div className="mb-1 flex items-center gap-1.5 font-bold text-amber-900 dark:text-amber-200">
                        <AlertTriangle className="h-4 w-4" />
                        <span>Các lỗi hay sai để tự đối chiếu bài làm:</span>
                      </div>
                      <ul className="space-y-1 pl-4 text-amber-900 dark:text-amber-100">
                        {q.commonMistakes.map((m, i) => (
                          <li key={i} className="list-disc">
                            {m}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                {/* Mistake Note */}
                <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/50 p-3 dark:border-slate-700 dark:bg-slate-800/30">
                  <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-300">
                    Ghi chú kiểm tra lỗi sai (“Mình sai ở bước nào?”):
                  </label>
                  <textarea
                    rows={2}
                    value={mistakeNote}
                    onChange={(e) => handleNote(qKey, e.target.value)}
                    placeholder="Ví dụ: Quên đổi dấu phủ định kép, nhầm cận trên 2000 thành 1000, quên cộng 10..."
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
