"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Eye,
  EyeOff,
  HelpCircle,
  Lightbulb,
  MessageSquareMore,
  Pause,
  Play,
  RotateCcw,
  Shuffle,
  Sparkles,
} from "lucide-react";
import type { OralExamItem, SubjectStudyExtras } from "@/data/dem231/types";
import {
  loadStudyProgress,
  setOralQuestionNote,
  setOralQuestionRating,
  type OralRating,
  type StudyProgressData,
} from "@/lib/storage/study-progress";
import { formatDuration, cn } from "@/lib/utils";
import { RichContent } from "./RichContent";

interface OralExamStudioProps {
  subjectName: string;
  subjectCode: string;
  subjectSlug: string;
  extras: SubjectStudyExtras;
  initialExamId?: string | null;
}

export function OralExamStudio({
  subjectName,
  subjectCode,
  subjectSlug,
  extras,
  initialExamId,
}: OralExamStudioProps) {
  const exams = extras.oralExams;
  const [selectedId, setSelectedId] = useState<string>(() => {
    if (initialExamId && exams.some((e) => e.id === initialExamId)) return initialExamId;
    return exams[0]?.id ?? "";
  });
  const [progress, setProgress] = useState<StudyProgressData>(() => loadStudyProgress());

  // 60-minute prep timer
  const [secondsLeft, setSecondsLeft] = useState(60 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  // Per-question reveal state
  const [revealedHints, setRevealedHints] = useState<Record<string, boolean>>({});
  const [revealedSolutions, setRevealedSolutions] = useState<Record<string, boolean>>({});
  const [revealedFollowUps, setRevealedFollowUps] = useState<Record<string, boolean>>({});
  const [revealedQ4, setRevealedQ4] = useState<Record<string, boolean>>({});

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

  const currentExam: OralExamItem | undefined = exams.find((e) => e.id === selectedId) ?? exams[0];

  function selectExam(id: string) {
    setSelectedId(id);
    setRevealedHints({});
    setRevealedSolutions({});
    setRevealedFollowUps({});
    setRevealedQ4({});
  }

  function pickRandomExam() {
    if (exams.length <= 1) return;
    const candidates = exams.filter((e) => e.id !== selectedId);
    const chosen = candidates[Math.floor(Math.random() * candidates.length)];
    if (chosen) {
      selectExam(chosen.id);
      setSecondsLeft(chosen.durationMinutes * 60);
      setTimerRunning(false);
    }
  }

  function handleRating(key: string, rating: OralRating) {
    setProgress(setOralQuestionRating(key, rating));
  }

  function handleNoteChange(key: string, note: string) {
    setProgress(setOralQuestionNote(key, note));
  }

  if (!currentExam) return null;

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
            href={`/study/written?subject=${encodeURIComponent(subjectSlug)}&skill=1`}
            className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Bài KN 1–2–3
          </Link>
          <Link
            href={`/study/flashcards?subject=${encodeURIComponent(subjectSlug)}`}
            className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Flashcard & Đề cương
          </Link>
        </div>
      </div>

      {/* Header & Exam Selector */}
      <section className="mb-6 rounded-2xl border border-emerald-200/80 bg-white p-5 shadow-sm sm:p-6 dark:border-emerald-900/60 dark:bg-slate-900">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{subjectCode} • Phòng Ôn Thi Kết Thúc Học Phần (Vấn Đáp)</span>
            </div>
            <h1 className="mt-2 text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
              Đề Thi Minh Họa Vấn Đáp & Hiểu Bản Chất
            </h1>
            <p className="mt-1 text-xs text-slate-500 sm:text-sm dark:text-slate-400">
              60 phút chuẩn bị — Đọc đề, tự nháp và thử trả lời bằng lời trước khi mở từng lớp gợi ý, đáp án bản chất và mô phỏng Câu 4: Hỏi thêm.
            </p>
          </div>

          {/* 60-min Timer Widget */}
          <div className="flex shrink-0 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 dark:border-slate-700 dark:bg-slate-800/80">
            <Clock className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            <span className="font-mono text-base font-bold text-slate-900 dark:text-white">
              {formatDuration(secondsLeft)}
            </span>
            <button
              type="button"
              onClick={() => setTimerRunning((v) => !v)}
              className="rounded-lg bg-emerald-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-emerald-700"
            >
              {timerRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            </button>
            <button
              type="button"
              title="Đặt lại 60 phút"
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

        {/* Exam Tabs */}
        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
          {exams.map((ex) => {
            const isActive = ex.id === currentExam.id;
            const confidentCount = ex.questions.filter(
              (q) => progress.oralRatings[`${ex.id}-q${q.number}`] === "confident"
            ).length;
            return (
              <button
                key={ex.id}
                type="button"
                onClick={() => selectExam(ex.id)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition-colors",
                  isActive
                    ? "border-emerald-600 bg-emerald-600 text-white shadow-sm"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                )}
              >
                <span>{ex.examNumber}</span>
                {confidentCount > 0 && (
                  <span
                    className={cn(
                      "rounded-full px-1.5 py-0.5 text-[10px]",
                      isActive ? "bg-white/20 text-white" : "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                    )}
                  >
                    {confidentCount}/3
                  </span>
                )}
              </button>
            );
          })}

          <button
            type="button"
            onClick={pickRandomExam}
            className="ml-auto inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-2 text-xs font-bold text-indigo-700 hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300"
          >
            <Shuffle className="h-3.5 w-3.5" />
            <span>Bốc đề ngẫu nhiên</span>
          </button>
        </div>
      </section>

      {/* Active Exam Metadata Banner */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs dark:border-slate-800 dark:bg-slate-900">
        <div>
          <span className="font-bold text-slate-900 dark:text-white">{currentExam.examNumber}: </span>
          <span className="text-slate-600 dark:text-slate-300">{currentExam.title}</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {currentExam.summaryTags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-slate-100 px-2 py-0.5 font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Main Questions 1, 2, 3 */}
      <div className="space-y-6">
        {currentExam.questions.map((q) => {
          const key = `${currentExam.id}-q${q.number}`;
          const hintOpen = Boolean(revealedHints[key]);
          const solOpen = Boolean(revealedSolutions[key]);
          const rating = progress.oralRatings[key];
          const note = progress.oralNotes[key] ?? "";

          return (
            <article
              key={key}
              className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              {/* Question Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-slate-50/70 px-5 py-3.5 dark:border-slate-800 dark:bg-slate-800/50">
                <div className="flex items-center gap-2">
                  <span className="rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-bold text-white dark:bg-emerald-600">
                    Câu {q.number} ({q.points})
                  </span>
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                    {q.topicTag}
                  </span>
                </div>

                {/* Confidence Rating */}
                <div className="flex items-center gap-1.5">
                  <span className="mr-1 hidden text-xs text-slate-500 sm:inline dark:text-slate-400">
                    Độ vững:
                  </span>
                  {(
                    [
                      { id: "weak", label: "Chưa vững", cls: "border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-300" },
                      { id: "ok", label: "Tạm ổn", cls: "border-amber-300 bg-amber-50 text-amber-700 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300" },
                      { id: "confident", label: "Tự tin", cls: "border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300" },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleRating(key, opt.id)}
                      className={cn(
                        "rounded-lg border px-2.5 py-1 text-xs font-semibold transition-all",
                        rating === opt.id
                          ? opt.cls
                          : "border-slate-200 bg-white text-slate-500 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400"
                      )}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4 p-5 sm:p-6">
                {/* Prompt */}
                <RichContent blocks={q.promptBlocks} />

                {/* Personal Draft Box */}
                <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/50 p-3 dark:border-slate-700 dark:bg-slate-800/30">
                  <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-300">
                    Nháp chuẩn bị trả lời vấn đáp của bạn (tự động lưu):
                  </label>
                  <textarea
                    rows={2}
                    value={note}
                    onChange={(e) => handleNoteChange(key, e.target.value)}
                    placeholder="Ghi vắn tắt ý chính, công thức hoặc thứ tự đỉnh bạn tự giải trước khi mở đáp án..."
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 outline-none focus:border-emerald-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  />
                </div>

                {/* Progressive Reveal Buttons */}
                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => setRevealedHints((p) => ({ ...p, [key]: !p[key] }))}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-bold text-amber-800 transition-colors hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300"
                  >
                    <Lightbulb className="h-4 w-4" />
                    <span>{hintOpen ? "Ẩn gợi ý tư duy" : "1. Gợi ý hướng tư duy"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setRevealedSolutions((p) => ({ ...p, [key]: !p[key] }))}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-emerald-700"
                  >
                    {solOpen ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    <span>
                      {solOpen
                        ? "Ẩn đáp án & bản chất"
                        : "2. Hiện Đáp án chi tiết & Giải thích bản chất"}
                    </span>
                  </button>
                </div>

                {/* Layer 1: Hints */}
                {hintOpen && (
                  <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-900/60 dark:bg-amber-950/30">
                    <div className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-amber-900 dark:text-amber-200">
                      <Lightbulb className="h-4 w-4" />
                      <span>Hướng tư duy từng bước:</span>
                    </div>
                    <ul className="space-y-1 pl-4 text-xs leading-relaxed text-amber-900 sm:text-sm dark:text-amber-100">
                      {q.thinkingHints.map((h, i) => (
                        <li key={i} className="list-disc">
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Layer 2: Full Solution + Essence */}
                {solOpen && (
                  <div className="space-y-4 rounded-xl border border-emerald-200 bg-emerald-50/40 p-4 sm:p-5 dark:border-emerald-900/60 dark:bg-emerald-950/20">
                    <div className="flex items-center gap-1.5 text-sm font-bold text-emerald-800 dark:text-emerald-300">
                      <CheckCircle2 className="h-4 w-4" />
                      <span>Đáp án chuẩn & Lời giải chi tiết</span>
                    </div>

                    <RichContent blocks={q.solutionBlocks} />

                    <div className="rounded-xl border border-emerald-300 bg-white p-4 shadow-sm dark:border-emerald-800 dark:bg-slate-900">
                      <div className="mb-1 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>Hiểu bản chất để trả lời trôi chảy trước giảng viên</span>
                      </div>
                      <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                        {q.essenceExplanation}
                      </p>
                    </div>

                    {q.miniFollowUps.length > 0 && (
                      <div className="space-y-2 pt-1">
                        {q.miniFollowUps.map((mf, i) => {
                          const mfKey = `${key}-mf-${i}`;
                          const mfOpen = Boolean(revealedFollowUps[mfKey]);
                          return (
                            <div
                              key={mfKey}
                              className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900"
                            >
                              <button
                                type="button"
                                onClick={() =>
                                  setRevealedFollowUps((p) => ({ ...p, [mfKey]: !p[mfKey] }))
                                }
                                className="flex w-full items-center justify-between gap-2 text-left text-xs font-bold text-slate-800 dark:text-slate-100"
                              >
                                <span className="flex items-center gap-1.5">
                                  <HelpCircle className="h-3.5 w-3.5 text-indigo-500" />
                                  Hỏi xoáy nhanh: {mf.q}
                                </span>
                                {mfOpen ? (
                                  <ChevronUp className="h-4 w-4 shrink-0" />
                                ) : (
                                  <ChevronDown className="h-4 w-4 shrink-0" />
                                )}
                              </button>
                              {mfOpen && (
                                <p className="mt-2 border-t border-slate-100 pt-2 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-300">
                                  {mf.a}
                                </p>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Question 4: Lecturer Follow-ups Simulator */}
      <section className="mt-8 overflow-hidden rounded-2xl border border-indigo-200 bg-white shadow-sm dark:border-indigo-900/70 dark:bg-slate-900">
        <div className="border-b border-indigo-100 bg-indigo-50/70 px-5 py-4 dark:border-indigo-900/60 dark:bg-indigo-950/40">
          <div className="flex items-center gap-2 text-base font-bold text-indigo-900 dark:text-indigo-200">
            <MessageSquareMore className="h-5 w-5" />
            <span>Câu 4: Mô Phỏng Hỏi Thêm Của Giảng Viên (2 điểm)</span>
          </div>
          <p className="mt-1 text-xs text-indigo-700/90 dark:text-indigo-300">
            Thử tự diễn đạt bằng lời trước khi bấm xem gợi ý trả lời chuẩn trọng tâm để lấy trọn điểm vấn đáp.
          </p>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {currentExam.question4FollowUps.map((f, idx) => {
            const isOpen = Boolean(revealedQ4[f.id]);
            return (
              <div key={f.id} className="p-5">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div className="space-y-1">
                    <div className="text-sm font-bold text-slate-900 dark:text-white">
                      Tình huống {idx + 1}: {f.question}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-semibold">Mục đích thầy/cô hỏi:</span> {f.whyAsked}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setRevealedQ4((p) => ({ ...p, [f.id]: !p[f.id] }))}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-700 hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300"
                  >
                    {isOpen ? <EyeOff className="h-3.5 w-3.5" /> : <BookOpen className="h-3.5 w-3.5" />}
                    <span>{isOpen ? "Ẩn trả lời mẫu" : "Xem trả lời mẫu"}</span>
                  </button>
                </div>

                {isOpen && (
                  <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-700 dark:bg-slate-800/50">
                    <RichContent blocks={f.modelAnswer} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
