"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Layers,
  Play,
  RotateCcw,
  Shuffle,
  Sparkles,
  XCircle,
} from "lucide-react";
import type { FlashcardItem, SubjectStudyExtras } from "@/data/dem231/types";
import { startExamAttempt } from "@/lib/storage/store";
import {
  loadStudyProgress,
  resetFlashcardStatuses,
  setFlashcardStatus,
  type StudyProgressData,
} from "@/lib/storage/study-progress";
import { cn } from "@/lib/utils";
import { GraphDiagram } from "./GraphDiagram";
import { RichContent } from "./RichContent";

interface TopicReviewStudioProps {
  subjectId: string;
  subjectName: string;
  subjectCode: string;
  subjectSlug: string;
  extras: SubjectStudyExtras;
  chapters: { id: string; order: number; shortTitle: string; title: string; questionCount: number }[];
  initialTopicOrder?: number; // 0 = all topics (for flashcards)
  initialTab?: "flashcards" | "summary";
}

export function TopicReviewStudio({
  subjectName,
  subjectCode,
  subjectSlug,
  extras,
  chapters,
  initialTopicOrder = 1,
  initialTab = "flashcards",
}: TopicReviewStudioProps) {
  const router = useRouter();
  const [tab, setTab] = useState<"flashcards" | "summary">(initialTab);
  const [selectedTopic, setSelectedTopic] = useState<number>(initialTopicOrder);
  const [filterMode, setFilterMode] = useState<"all" | "unknown" | "known">("all");
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [shuffledOrder, setShuffledOrder] = useState<string[] | null>(null);
  const [progress, setProgress] = useState<StudyProgressData>(() => loadStudyProgress());

  useEffect(() => {
    setProgress(loadStudyProgress());
  }, []);

  // When switching to Summary tab from "Tất cả (0)", default to Chủ đề 1
  function switchTab(nextTab: "flashcards" | "summary") {
    setTab(nextTab);
    if (nextTab === "summary" && selectedTopic === 0) {
      setSelectedTopic(1);
    }
  }

  function selectTopic(topicOrder: number) {
    setSelectedTopic(topicOrder);
    setCardIndex(0);
    setFlipped(false);
    setShuffledOrder(null);
  }

  const topicCards = useMemo(() => {
    const base =
      selectedTopic === 0
        ? extras.flashcards
        : extras.flashcards.filter((c) => c.topicOrder === selectedTopic);

    const ordered = shuffledOrder
      ? [...base].sort((a, b) => shuffledOrder.indexOf(a.id) - shuffledOrder.indexOf(b.id))
      : base;

    if (filterMode === "known") {
      return ordered.filter((c) => progress.flashcards[c.id] === "known");
    }
    if (filterMode === "unknown") {
      return ordered.filter((c) => progress.flashcards[c.id] !== "known");
    }
    return ordered;
  }, [extras.flashcards, selectedTopic, filterMode, progress.flashcards, shuffledOrder]);

  const safeIndex = topicCards.length > 0 ? Math.min(cardIndex, topicCards.length - 1) : 0;
  const currentCard: FlashcardItem | undefined = topicCards[safeIndex];

  const allTopicScopedCards = useMemo(
    () =>
      selectedTopic === 0
        ? extras.flashcards
        : extras.flashcards.filter((c) => c.topicOrder === selectedTopic),
    [extras.flashcards, selectedTopic]
  );
  const knownCount = allTopicScopedCards.filter(
    (c) => progress.flashcards[c.id] === "known"
  ).length;

  useEffect(() => {
    if (tab !== "flashcards") return;
    function onKeyDown(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;
      if (e.code === "Space") {
        e.preventDefault();
        setFlipped((v) => !v);
      } else if (e.code === "ArrowRight") {
        setFlipped(false);
        setCardIndex((i) => (topicCards.length > 0 ? (i + 1) % topicCards.length : 0));
      } else if (e.code === "ArrowLeft") {
        setFlipped(false);
        setCardIndex((i) =>
          topicCards.length > 0 ? (i - 1 + topicCards.length) % topicCards.length : 0
        );
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [tab, topicCards.length]);

  function shuffleDeck() {
    const ids = allTopicScopedCards.map((c) => c.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    setShuffledOrder(ids);
    setCardIndex(0);
    setFlipped(false);
  }

  function markCard(status: "known" | "unknown") {
    if (!currentCard) return;
    const nextProgress = setFlashcardStatus(currentCard.id, status);
    setProgress(nextProgress);
    setFlipped(false);
    if (safeIndex < topicCards.length - 1) {
      setCardIndex(safeIndex + 1);
    }
  }

  function startTopicQuiz(topicOrder: number) {
    const ch = chapters.find((c) => c.order === topicOrder);
    if (!ch) return;
    const { attemptId } = startExamAttempt({
      mode: "CHAPTER",
      chapterId: ch.id,
      shuffleQuestions: true,
      shuffleOptions: true,
    });
    router.push(`/exam?id=${encodeURIComponent(attemptId)}`);
  }

  const activeSummary =
    extras.topicSummaries.find((s) => s.topicOrder === (selectedTopic || 1)) ??
    extras.topicSummaries[0];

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
            Ôn thi Vấn đáp
          </Link>
          <Link
            href={`/study/written?subject=${encodeURIComponent(subjectSlug)}&skill=1`}
            className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Bài KN 1–2–3
          </Link>
        </div>
      </div>

      {/* Header & Mode Switch */}
      <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700 dark:bg-amber-950/70 dark:text-amber-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{subjectCode} • Đề Cương Tóm Tắt & Flashcard 9 Chủ Đề</span>
            </div>
            <h1 className="mt-2 text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
              {tab === "flashcards" ? "Thẻ Ghi Nhớ Flashcard (2 Mặt)" : "Đề Cương Lý Thuyết Trọng Tâm"}
            </h1>
          </div>

          {/* Mode Tabs */}
          <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-700 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => switchTab("flashcards")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors",
                tab === "flashcards"
                  ? "bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-300"
              )}
            >
              <Layers className="h-3.5 w-3.5" />
              <span>Flashcard ({extras.flashcards.length})</span>
            </button>
            <button
              type="button"
              onClick={() => switchTab("summary")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors",
                tab === "summary"
                  ? "bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-300"
              )}
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Đề cương 9 chủ đề</span>
            </button>
          </div>
        </div>

        {/* Topic Pills */}
        <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4 dark:border-slate-800">
          {tab === "flashcards" && (
            <button
              type="button"
              onClick={() => selectTopic(0)}
              className={cn(
                "rounded-lg border px-2.5 py-1.5 text-xs font-bold transition-colors",
                selectedTopic === 0
                  ? "border-indigo-600 bg-indigo-600 text-white"
                  : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              )}
            >
              Tất cả 9 chủ đề
            </button>
          )}
          {extras.topicSummaries.map((s) => {
            const active = selectedTopic === s.topicOrder;
            return (
              <button
                key={s.topicOrder}
                type="button"
                onClick={() => selectTopic(s.topicOrder)}
                className={cn(
                  "rounded-lg border px-2.5 py-1.5 text-xs font-bold transition-colors",
                  active
                    ? "border-indigo-600 bg-indigo-600 text-white"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                )}
              >
                {s.shortTitle}
              </button>
            );
          })}
        </div>
      </section>

      {/* TAB 1: FLASHCARDS */}
      {tab === "flashcards" && (
        <section className="space-y-5">
          {/* Controls & Mastery Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: "all", label: `Tất cả (${allTopicScopedCards.length})` },
                  { id: "unknown", label: `Chưa nhớ (${allTopicScopedCards.length - knownCount})` },
                  { id: "known", label: `Đã thuộc (${knownCount})` },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => {
                    setFilterMode(f.id);
                    setCardIndex(0);
                    setFlipped(false);
                  }}
                  className={cn(
                    "rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors",
                    filterMode === f.id
                      ? "bg-slate-900 text-white dark:bg-indigo-600"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
                  )}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={shuffleDeck}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <Shuffle className="h-3.5 w-3.5" />
                <span>Trộn thẻ</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setProgress(resetFlashcardStatuses(allTopicScopedCards.map((c) => c.id)))
                }
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Học lại</span>
              </button>
            </div>
          </div>

          {!currentCard ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-500" />
              <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                {filterMode === "unknown"
                  ? "Tuyệt vời! Bạn đã thuộc hết thẻ trong mục này."
                  : "Không có thẻ nào khớp bộ lọc."}
              </h3>
              <button
                type="button"
                onClick={() => setFilterMode("all")}
                className="mt-4 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white"
              >
                Xem lại tất cả thẻ
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Interactive Flip Card */}
              <button
                type="button"
                onClick={() => setFlipped((v) => !v)}
                className={cn(
                  "flex min-h-[290px] w-full flex-col justify-between rounded-2xl border-2 p-6 text-left shadow-sm transition-all sm:p-8",
                  flipped
                    ? "border-emerald-300 bg-emerald-50/40 dark:border-emerald-800 dark:bg-emerald-950/20"
                    : "border-slate-200 bg-white hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-700"
                )}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300">
                      Chủ đề {currentCard.topicOrder} • {currentCard.category}
                    </span>
                    <span
                      className={cn(
                        "rounded-lg px-2 py-0.5 text-[11px] font-bold",
                        flipped
                          ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200"
                          : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                      )}
                    >
                      {flipped ? "MẶT SAU — ĐÁP ÁN" : "MẶT TRƯỚC — CÂU HỎI"}
                    </span>
                  </div>
                  <span className="text-xs font-bold text-slate-500">
                    Thẻ {safeIndex + 1} / {topicCards.length}
                  </span>
                </div>

                <div className="my-6 w-full">
                  {!flipped ? (
                    <p className="text-center text-lg font-bold leading-relaxed text-slate-900 sm:text-xl dark:text-white">
                      {currentCard.front}
                    </p>
                  ) : (
                    <div className="space-y-3">
                      <p className="whitespace-pre-line text-sm leading-relaxed text-slate-800 sm:text-base dark:text-slate-100">
                        {currentCard.back}
                      </p>
                      {currentCard.example && (
                        <div className="rounded-xl border border-emerald-200 bg-white/90 px-3.5 py-2.5 text-xs text-slate-700 dark:border-emerald-800 dark:bg-slate-900 dark:text-slate-300">
                          <span className="font-bold text-emerald-700 dark:text-emerald-300">
                            Ví dụ:
                          </span>{" "}
                          {currentCard.example}
                        </div>
                      )}
                      {currentCard.graph && <GraphDiagram graph={currentCard.graph} />}
                    </div>
                  )}
                </div>

                <div className="flex w-full items-center justify-between text-xs text-slate-400">
                  <span>Nhấn vào thẻ hoặc phím Space để lật</span>
                  <span>Phím ← / → để chuyển thẻ</span>
                </div>
              </button>

              {/* Card Navigation & Mastery Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setFlipped(false);
                      setCardIndex((safeIndex - 1 + topicCards.length) % topicCards.length);
                    }}
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>Thẻ trước</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setFlipped(false);
                      setCardIndex((safeIndex + 1) % topicCards.length);
                    }}
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                  >
                    <span>Thẻ sau</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => markCard("unknown")}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-300"
                  >
                    <XCircle className="h-4 w-4" />
                    <span>Cần ôn lại</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => markCard("known")}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-emerald-700"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Đã thuộc thẻ này</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </section>
      )}

      {/* TAB 2: TOPIC SUMMARY */}
      {tab === "summary" && activeSummary && (
        <section className="space-y-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-4 sm:flex-row sm:items-center dark:border-slate-800">
              <div>
                <span className="rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300">
                  {activeSummary.shortTitle}
                </span>
                <h2 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">
                  {activeSummary.title}
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  {activeSummary.overview}
                </p>
              </div>

              <button
                type="button"
                onClick={() => startTopicQuiz(activeSummary.topicOrder)}
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-indigo-700"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>Làm bài Trắc nghiệm {activeSummary.shortTitle}</span>
              </button>
            </div>

            <div className="mt-5 space-y-6">
              {activeSummary.sections.map((sec, idx) => (
                <div key={idx} className="space-y-2.5">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {sec.heading}
                  </h3>
                  <RichContent blocks={sec.blocks} />
                </div>
              ))}
            </div>

            {activeSummary.oralTips.length > 0 && (
              <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/30">
                <div className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-emerald-800 dark:text-emerald-300">
                  <Sparkles className="h-4 w-4" />
                  <span>Mẹo ghi điểm khi thi Vấn đáp</span>
                </div>
                <ul className="space-y-1.5 pl-4 text-sm text-emerald-950 dark:text-emerald-100">
                  {activeSummary.oralTips.map((tip, i) => (
                    <li key={i} className="list-disc">
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
