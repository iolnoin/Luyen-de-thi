"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Clock,
  FilePenLine,
  FileText,
  History,
  Layers,
  MessageSquareMore,
  Play,
  Settings2,
  SlidersHorizontal,
  Sparkles,
  Target,
  X,
} from "lucide-react";
import { getSubjectStudyExtras } from "@/data/dem231";
import { startExamAttempt } from "@/lib/storage/store";
import { getSubjectColor } from "@/lib/theme-colors";
import { cn, formatDateTime, formatDuration } from "@/lib/utils";

interface ChapterItem {
  id: string;
  order: number;
  shortTitle: string;
  title: string;
  description: string | null;
  defaultTime: number;
  questionCount: number;
  bestScore: number | null;
}

interface SkillTestItem {
  id: string;
  order: number;
  title: string;
  description: string | null;
  questionCount: number;
  durationMinutes: number;
  chapters: { id: string; order: number; shortTitle: string; questionCount: number }[];
  bestScore: number | null;
}

interface AttemptItem {
  id: string;
  mode: string;
  title: string;
  durationMinutes: number;
  totalQuestions: number;
  score: number | null;
  correctCount: number | null;
  partialCount: number | null;
  wrongCount: number | null;
  startedAt: string;
  submittedAt: string | null;
  timeSpentSec: number | null;
}

interface SubjectWorkspaceProps {
  subject: {
    id: string;
    slug: string;
    code: string;
    name: string;
    description: string | null;
    color: string;
  };
  chapters: ChapterItem[];
  skillTests: SkillTestItem[];
  attempts: AttemptItem[];
}

interface CustomModalState {
  mode: "CHAPTER" | "SKILL";
  targetId: string;
  title: string;
  maxQuestions: number;
  questionCount: number;
  durationMinutes: number;
  shuffleQuestions: boolean;
  shuffleOptions: boolean;
}

export function SubjectWorkspace({
  subject,
  chapters,
  skillTests,
  attempts,
}: SubjectWorkspaceProps) {
  const router = useRouter();
  const style = getSubjectColor(subject.color);
  const studyExtras = getSubjectStudyExtras(subject.slug);
  const [startingKey, setStartingKey] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [customModal, setCustomModal] = useState<CustomModalState | null>(null);

  const totalQuestions = chapters.reduce((s, c) => s + c.questionCount, 0);

  function startExam(params: {
    key: string;
    mode: "CHAPTER" | "SKILL";
    chapterId?: string;
    skillTestId?: string;
    questionCount?: number;
    durationMinutes?: number;
    shuffleQuestions?: boolean;
    shuffleOptions?: boolean;
  }) {
    setError(null);
    setStartingKey(params.key);
    try {
      const { attemptId } = startExamAttempt({
        mode: params.mode,
        chapterId: params.chapterId,
        skillTestId: params.skillTestId,
        questionCount: params.questionCount,
        durationMinutes: params.durationMinutes,
        shuffleQuestions: params.shuffleQuestions ?? true,
        shuffleOptions: params.shuffleOptions ?? true,
      });
      router.push(`/exam?id=${encodeURIComponent(attemptId)}`);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Không thể bắt đầu bài thi");
      setStartingKey(null);
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      {/* Breadcrumb */}
      <div className="mb-5 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Quay lại danh sách môn học</span>
        </Link>
        <Link
          href={`/manage/subject?id=${encodeURIComponent(subject.id)}`}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <Settings2 className="h-4 w-4" />
          <span>Quản lý môn & đề thi</span>
        </Link>
      </div>

      {/* Subject Header Card */}
      <section className="mb-8 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className={cn("h-2.5 w-full bg-gradient-to-r", style.strip)} />
        <div className="flex flex-col justify-between gap-6 p-6 sm:flex-row sm:items-center sm:p-7">
          <div className="space-y-2">
            <span
              className={cn(
                "inline-flex items-center rounded-lg border px-2.5 py-1 text-xs font-bold",
                style.badge
              )}
            >
              {subject.code}
            </span>
            <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
              {subject.name}
            </h1>
            {subject.description && (
              <p className="max-w-2xl text-sm text-slate-600 dark:text-slate-300">
                {subject.description}
              </p>
            )}
          </div>

          <div className="flex shrink-0 flex-wrap gap-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-center dark:border-slate-800 dark:bg-slate-800/60">
              <div className="text-xs text-slate-500 dark:text-slate-400">Chương / Bài</div>
              <div className="text-lg font-bold text-slate-900 dark:text-white">{chapters.length}</div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-center dark:border-slate-800 dark:bg-slate-800/60">
              <div className="text-xs text-slate-500 dark:text-slate-400">Tổng câu hỏi</div>
              <div className="text-lg font-bold text-indigo-600 dark:text-indigo-400">{totalQuestions}</div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-center dark:border-slate-800 dark:bg-slate-800/60">
              <div className="text-xs text-slate-500 dark:text-slate-400">Bài kĩ năng</div>
              <div className="text-lg font-bold text-emerald-600 dark:text-emerald-400">{skillTests.length}</div>
            </div>
          </div>
        </div>
      </section>

      {error && (
        <div className="mb-6 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700 dark:border-rose-900 dark:bg-rose-950/60 dark:text-rose-300">
          {error}
        </div>
      )}

      {/* DEM231 Special Study Hub: Oral Exams + Written Skills 1-2-3 + Flashcards/Summaries */}
      {studyExtras && (
        <section className="mb-10 space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-300">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Ôn Thi Chuyên Biệt {subject.name} (Vấn Đáp • Thực Hành • Flashcard)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Thiết kế đúng theo cấu trúc học phần: thi hết môn Vấn đáp, 3 bài thi viết Kĩ năng và thẻ ghi nhớ 9 chủ đề
              </p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {/* Card 1: Oral Final Exams */}
            {studyExtras.hasOralExams && (
              <div className="flex flex-col justify-between rounded-2xl border border-emerald-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md dark:border-emerald-900/60 dark:bg-slate-900">
                <div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300">
                    <MessageSquareMore className="h-3.5 w-3.5" />
                    Thi Kết Thúc Học Phần
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-slate-900 dark:text-white">
                    Ôn Thi Vấn Đáp (6 Đề)
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    Đồng hồ chuẩn bị 60 phút, mở từng lớp Gợi ý → Lời giải từng bước & Bản chất vấn đáp → Mô phỏng Câu 4: Hỏi thêm.
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
                  <Link
                    href={`/study/oral?subject=${encodeURIComponent(subject.slug)}`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700"
                  >
                    <span>Vào phòng ôn Vấn đáp</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            )}

            {/* Card 2: Written Skill Practice 1, 2, 3 */}
            {studyExtras.hasWrittenSkills && (
              <div className="flex flex-col justify-between rounded-2xl border border-sky-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md dark:border-sky-900/60 dark:bg-slate-900">
                <div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-sky-50 px-2.5 py-1 text-xs font-bold text-sky-700 dark:bg-sky-950/70 dark:text-sky-300">
                    <FilePenLine className="h-3.5 w-3.5" />
                    Thi Viết Thực Hành (50 phút)
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-slate-900 dark:text-white">
                    Bài Kĩ Năng 1, 2, 3 ({studyExtras.writtenSkillGroups.reduce((s, g) => s + g.exams.length, 0)} Đề)
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    Đủ 15 mã đề thi viết thực hành kèm chức năng Hiện/Ẩn đáp án chi tiết từng ý và ghi chú kiểm tra lỗi sai.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {studyExtras.writtenSkillGroups.map((g) => (
                      <Link
                        key={g.order}
                        href={`/study/written?subject=${encodeURIComponent(subject.slug)}&skill=${g.order}`}
                        className="rounded-lg border border-sky-200 bg-sky-50/70 px-2.5 py-1 text-xs font-bold text-sky-700 hover:bg-sky-100 dark:border-sky-800 dark:bg-sky-950/50 dark:text-sky-300"
                      >
                        KN {g.order} ({g.exams.length} đề)
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
                  <Link
                    href={`/study/written?subject=${encodeURIComponent(subject.slug)}&skill=1`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-sky-700"
                  >
                    <span>Làm đề & So đáp án KN 1–3</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            )}

            {/* Card 3: Flashcards & Topic Summaries */}
            {studyExtras.hasFlashcards && (
              <div className="flex flex-col justify-between rounded-2xl border border-amber-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md dark:border-amber-900/60 dark:bg-slate-900">
                <div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-700 dark:bg-amber-950/70 dark:text-amber-300">
                    <Layers className="h-3.5 w-3.5" />
                    Hệ Thống Hóa Kiến Thức
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-slate-900 dark:text-white">
                    Flashcard ({studyExtras.flashcards.length} thẻ) & Đề cương
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    Lật thẻ 2 mặt định nghĩa, định lý, công thức & mẹo vấn đáp cho cả 9 chủ đề; lọc Chưa nhớ / Đã thuộc.
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
                  <div className="flex gap-2">
                    <Link
                      href={`/study/flashcards?subject=${encodeURIComponent(subject.slug)}&topic=1&tab=flashcards`}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-amber-600 px-3 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-amber-700"
                    >
                      <span>Học Flashcard</span>
                    </Link>
                    <Link
                      href={`/study/flashcards?subject=${encodeURIComponent(subject.slug)}&topic=1&tab=summary`}
                      className="inline-flex items-center justify-center rounded-xl border border-amber-300 bg-amber-50 px-3 py-2.5 text-xs font-bold text-amber-800 transition-colors hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-200"
                    >
                      Đề cương
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Section 1: Skill Tests */}
      <section className="mb-10 space-y-4">
        <div className="flex items-center gap-2.5">
          <div className={cn("flex h-9 w-9 items-center justify-center rounded-xl", style.iconBg)}>
            <Target className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Bài Test Kĩ Năng ({skillTests.length})
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Đề thi thử tổng hợp câu hỏi phân bổ đều từ các bài trong nhóm kĩ năng
            </p>
          </div>
        </div>

        {skillTests.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
            Chưa có bài test kĩ năng nào. Bạn có thể tạo ở mục{" "}
            <Link
              href={`/manage/subject?id=${encodeURIComponent(subject.id)}`}
              className="font-semibold text-indigo-600 underline"
            >
              Quản lý môn & đề thi
            </Link>
            .
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-3">
            {skillTests.map((st) => {
              const availableCount = st.chapters.reduce((s, c) => s + c.questionCount, 0);
              const actualCount = Math.min(st.questionCount, availableCount);
              const isLoading = startingKey === `skill-${st.id}`;

              return (
                <div
                  key={st.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300">
                        <Target className="h-3.5 w-3.5" />
                        Kĩ năng {st.order}
                      </span>
                      {st.bestScore !== null && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300">
                          <Award className="h-3.5 w-3.5" />
                          Cao nhất: {st.bestScore}/10
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3 text-lg font-bold text-slate-900 dark:text-white">
                      {st.title}
                    </h3>
                    {st.description && (
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {st.description}
                      </p>
                    )}

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {st.chapters.map((ch) => (
                        <span
                          key={ch.id}
                          className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                        >
                          {ch.shortTitle}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
                    <div className="mb-3 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1 font-medium">
                        <FileText className="h-3.5 w-3.5" />
                        {actualCount} câu (kho {availableCount})
                      </span>
                      <span className="inline-flex items-center gap-1 font-medium">
                        <Clock className="h-3.5 w-3.5" />
                        {st.durationMinutes} phút
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={availableCount === 0 || isLoading}
                        onClick={() =>
                          startExam({
                            key: `skill-${st.id}`,
                            mode: "SKILL",
                            skillTestId: st.id,
                          })
                        }
                        className={cn(
                          "inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold shadow-sm transition-colors disabled:cursor-not-allowed disabled:opacity-50",
                          style.button
                        )}
                      >
                        <Play className="h-4 w-4 fill-current" />
                        <span>{isLoading ? "Đang tạo đề..." : "Vào thi ngay"}</span>
                      </button>

                      <button
                        type="button"
                        disabled={availableCount === 0}
                        title="Tuỳ chỉnh số câu & thời gian"
                        onClick={() =>
                          setCustomModal({
                            mode: "SKILL",
                            targetId: st.id,
                            title: st.title,
                            maxQuestions: availableCount,
                            questionCount: actualCount,
                            durationMinutes: st.durationMinutes,
                            shuffleQuestions: true,
                            shuffleOptions: true,
                          })
                        }
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 disabled:opacity-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                      >
                        <SlidersHorizontal className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Section 2: Chapter Tests */}
      <section className="mb-10 space-y-4">
        <div className="flex items-center gap-2.5">
          <div className={cn("flex h-9 w-9 items-center justify-center rounded-xl", style.iconBg)}>
            <Layers className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Bài Test Theo Chương / Bài ({chapters.length})
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Ôn tập trọn vẹn từng chương trong đề cương với chế độ thi thử tính giờ
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {chapters.map((ch) => {
            const isLoading = startingKey === `chapter-${ch.id}`;
            return (
              <div
                key={ch.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                      {ch.shortTitle}
                    </span>
                    {ch.bestScore !== null && (
                      <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300">
                        <Award className="h-3 w-3" />
                        {ch.bestScore}/10
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2.5 line-clamp-2 text-sm font-bold leading-snug text-slate-900 dark:text-white">
                    {ch.title}
                  </h3>
                  {ch.description && (
                    <p className="mt-1 line-clamp-2 text-xs text-slate-500 dark:text-slate-400">
                      {ch.description}
                    </p>
                  )}
                </div>

                <div className="mt-4 border-t border-slate-100 pt-3.5 dark:border-slate-800">
                  <div className="mb-3 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1 font-medium">
                      <BookOpen className="h-3.5 w-3.5" />
                      {ch.questionCount} câu hỏi
                    </span>
                    <span className="inline-flex items-center gap-1 font-medium">
                      <Clock className="h-3.5 w-3.5" />
                      {ch.defaultTime} phút
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={ch.questionCount === 0 || isLoading}
                      onClick={() =>
                        startExam({
                          key: `chapter-${ch.id}`,
                          mode: "CHAPTER",
                          chapterId: ch.id,
                        })
                      }
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-indigo-600 dark:hover:bg-indigo-700"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                      <span>{isLoading ? "Đang tạo đề..." : studyExtras ? "Trắc nghiệm" : "Vào thi"}</span>
                    </button>
                    {studyExtras && (
                      <>
                        <Link
                          href={`/study/flashcards?subject=${encodeURIComponent(subject.slug)}&topic=${ch.order}&tab=flashcards`}
                          title="Flashcard chủ đề này"
                          className="inline-flex h-9 items-center justify-center rounded-xl border border-amber-200 bg-amber-50 px-2.5 text-xs font-bold text-amber-800 transition-colors hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-200"
                        >
                          Thẻ
                        </Link>
                        <Link
                          href={`/study/flashcards?subject=${encodeURIComponent(subject.slug)}&topic=${ch.order}&tab=summary`}
                          title="Tóm tắt lý thuyết chủ đề này"
                          className="inline-flex h-9 items-center justify-center rounded-xl border border-slate-200 bg-white px-2.5 text-xs font-bold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                        >
                          Lý thuyết
                        </Link>
                      </>
                    )}
                    <button
                      type="button"
                      disabled={ch.questionCount === 0}
                      title="Tuỳ chỉnh đề chương"
                      onClick={() =>
                        setCustomModal({
                          mode: "CHAPTER",
                          targetId: ch.id,
                          title: `${ch.shortTitle}: ${ch.title}`,
                          maxQuestions: ch.questionCount,
                          questionCount: ch.questionCount,
                          durationMinutes: ch.defaultTime,
                          shuffleQuestions: true,
                          shuffleOptions: true,
                        })
                      }
                      className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 disabled:opacity-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                    >
                      <SlidersHorizontal className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 3: Recent Attempts */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
            <History className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Lịch sử làm bài gần đây
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Lưu trên trình duyệt này — xem lại kết quả chi tiết hoặc tiếp tục bài đang làm dở
            </p>
          </div>
        </div>

        {attempts.length === 0 ? (
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
            Bạn chưa làm bài thi nào trong môn học này.
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {attempts.map((a) => {
                const isFinished = Boolean(a.submittedAt);
                return (
                  <div
                    key={a.id}
                    className="flex flex-col justify-between gap-3 px-5 py-4 sm:flex-row sm:items-center"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={cn(
                            "rounded-md px-2 py-0.5 text-xs font-semibold",
                            a.mode === "SKILL"
                              ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300"
                              : a.mode === "RETRY_WRONG"
                              ? "bg-amber-50 text-amber-700 dark:bg-amber-950/70 dark:text-amber-300"
                              : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                          )}
                        >
                          {a.mode === "SKILL"
                            ? "Test Kĩ Năng"
                            : a.mode === "RETRY_WRONG"
                            ? "Ôn câu sai"
                            : "Theo Chương"}
                        </span>
                        <span className="text-sm font-semibold text-slate-900 dark:text-white">
                          {a.title}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                        <span>{formatDateTime(a.submittedAt ?? a.startedAt)}</span>
                        <span>• {a.totalQuestions} câu</span>
                        {a.timeSpentSec !== null && (
                          <span>• Thời gian làm: {formatDuration(a.timeSpentSec)}</span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      {isFinished ? (
                        <>
                          <span
                            className={cn(
                              "rounded-xl px-3 py-1.5 text-sm font-bold",
                              (a.score ?? 0) >= 8
                                ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                                : (a.score ?? 0) >= 5
                                ? "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300"
                                : "bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300"
                            )}
                          >
                            {a.score}/10
                          </span>
                          <Link
                            href={`/exam/result?id=${encodeURIComponent(a.id)}`}
                            className="rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                          >
                            Xem lại
                          </Link>
                        </>
                      ) : (
                        <Link
                          href={`/exam?id=${encodeURIComponent(a.id)}`}
                          className="rounded-xl bg-amber-500 px-3.5 py-2 text-xs font-semibold text-white hover:bg-amber-600"
                        >
                          Tiếp tục làm
                        </Link>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* Quick Customize Modal */}
      {customModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Tuỳ chỉnh đề thi thử
                </h3>
                <p className="mt-0.5 line-clamp-2 text-xs text-slate-500 dark:text-slate-400">
                  {customModal.title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCustomModal(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Số lượng câu hỏi (tối đa {customModal.maxQuestions})
                </label>
                <input
                  type="number"
                  min={1}
                  max={customModal.maxQuestions}
                  value={customModal.questionCount}
                  onChange={(e) =>
                    setCustomModal({
                      ...customModal,
                      questionCount: Math.max(
                        1,
                        Math.min(customModal.maxQuestions, Number(e.target.value) || 1)
                      ),
                    })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Thời gian làm bài (phút)
                </label>
                <input
                  type="number"
                  min={1}
                  max={180}
                  value={customModal.durationMinutes}
                  onChange={(e) =>
                    setCustomModal({
                      ...customModal,
                      durationMinutes: Math.max(1, Math.min(180, Number(e.target.value) || 1)),
                    })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div className="space-y-2 pt-1">
                <label className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                  <input
                    type="checkbox"
                    checked={customModal.shuffleQuestions}
                    onChange={(e) =>
                      setCustomModal({ ...customModal, shuffleQuestions: e.target.checked })
                    }
                    className="h-4 w-4 rounded border-slate-300 text-indigo-600"
                  />
                  <span>Trộn ngẫu nhiên thứ tự câu hỏi</span>
                </label>
                <label className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                  <input
                    type="checkbox"
                    checked={customModal.shuffleOptions}
                    onChange={(e) =>
                      setCustomModal({ ...customModal, shuffleOptions: e.target.checked })
                    }
                    className="h-4 w-4 rounded border-slate-300 text-indigo-600"
                  />
                  <span>Trộn thứ tự các phương án trả lời</span>
                </label>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setCustomModal(null)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Huỷ
              </button>
              <button
                type="button"
                onClick={() => {
                  const cfg = customModal;
                  setCustomModal(null);
                  startExam({
                    key: `custom-${cfg.targetId}`,
                    mode: cfg.mode,
                    ...(cfg.mode === "CHAPTER"
                      ? { chapterId: cfg.targetId }
                      : { skillTestId: cfg.targetId }),
                    questionCount: cfg.questionCount,
                    durationMinutes: cfg.durationMinutes,
                    shuffleQuestions: cfg.shuffleQuestions,
                    shuffleOptions: cfg.shuffleOptions,
                  });
                }}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold shadow-sm",
                  style.button
                )}
              >
                <Play className="h-4 w-4 fill-current" />
                <span>Bắt đầu thi</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
