"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Layers,
  Plus,
  Sparkles,
  Target,
} from "lucide-react";
import { getSubjectStudyExtras } from "@/data/dem231";
import { listSubjectSummaries, type SubjectSummaryItem } from "@/lib/storage/store";
import { getSubjectColor } from "@/lib/theme-colors";
import { cn, formatDateTime } from "@/lib/utils";

export default function HomePage() {
  const [subjects, setSubjects] = useState<SubjectSummaryItem[]>([]);
  const [totalQuestionsAll, setTotalQuestionsAll] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const data = listSubjectSummaries();
    setSubjects(data.subjects);
    setTotalQuestionsAll(data.totalQuestionsAll);
    setReady(true);
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      {/* Hero Banner */}
      <section className="mb-10 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Không gian luyện đề tách biệt theo từng môn</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Chọn môn học để bắt đầu ôn thi
            </h1>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              Mỗi môn được tổ chức riêng biệt gồm <strong>Bài test theo từng chương/bài</strong> và{" "}
              <strong>Các bài test kĩ năng tổng hợp</strong>. Chọn bài là vào phòng thi thử tính giờ ngay.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-center dark:border-slate-800 dark:bg-slate-800/60">
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Số môn học</div>
              <div className="mt-0.5 text-xl font-bold text-slate-900 dark:text-white">
                {ready ? subjects.length : "—"}
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-center dark:border-slate-800 dark:bg-slate-800/60">
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Kho câu hỏi</div>
              <div className="mt-0.5 text-xl font-bold text-indigo-600 dark:text-indigo-400">
                {ready ? totalQuestionsAll : "—"}
              </div>
            </div>
            <Link
              href="/manage"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700"
            >
              <Plus className="h-4 w-4" />
              <span>Thêm môn học</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Subject Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Danh sách môn học {ready ? `(${subjects.length})` : ""}
          </h2>
          <Link
            href="/manage"
            className="text-sm font-medium text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
          >
            Quản lý môn & ngân hàng câu hỏi →
          </Link>
        </div>

        {!ready ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="h-72 animate-pulse rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900" />
          </div>
        ) : subjects.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center dark:border-slate-700 dark:bg-slate-900">
            <BookOpen className="mx-auto h-10 w-10 text-slate-400" />
            <h3 className="mt-3 text-base font-semibold text-slate-900 dark:text-white">
              Chưa có môn học nào
            </h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Hãy tạo môn học đầu tiên để thêm chương và bài test kĩ năng.
            </p>
            <Link
              href="/manage"
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              <Plus className="h-4 w-4" />
              <span>Tạo môn học mới</span>
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {subjects.map((subject) => {
              const style = getSubjectColor(subject.color);
              const extras = getSubjectStudyExtras(subject.slug);
              const totalWrittenExams = extras
                ? extras.writtenSkillGroups.reduce((sum, g) => sum + g.exams.length, 0)
                : 0;
              return (
                <article
                  key={subject.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className={cn("h-2 w-full bg-gradient-to-r", style.strip)} />

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-start justify-between gap-3">
                      <span
                        className={cn(
                          "inline-flex items-center rounded-lg border px-2.5 py-1 text-xs font-bold tracking-wide",
                          style.badge
                        )}
                      >
                        {subject.code}
                      </span>
                      {subject.averageScore !== null && (
                        <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          TB: {subject.averageScore}/10
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3 text-xl font-bold text-slate-900 dark:text-white">
                      {subject.name}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">
                      {subject.description || "Luyện đề theo từng chương và các bài test kĩ năng."}
                    </p>

                    {extras && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {extras.hasOralExams && (
                          <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                            {extras.oralExams.length} đề vấn đáp
                          </span>
                        )}
                        {extras.hasWrittenSkills && (
                          <span className="rounded-md bg-sky-50 px-2 py-0.5 text-[11px] font-bold text-sky-700 dark:bg-sky-950/60 dark:text-sky-300">
                            {totalWrittenExams} đề thi viết
                          </span>
                        )}
                        {extras.hasFlashcards && (
                          <span className="rounded-md bg-amber-50 px-2 py-0.5 text-[11px] font-bold text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
                            {extras.flashcards.length} flashcard
                          </span>
                        )}
                      </div>
                    )}

                    <div className="mt-5 grid grid-cols-3 gap-2 rounded-xl bg-slate-50 p-3 text-center dark:bg-slate-800/60">
                      <div>
                        <div className="flex items-center justify-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                          <Layers className="h-3.5 w-3.5" />
                          <span>Chương</span>
                        </div>
                        <div className="mt-0.5 text-sm font-bold text-slate-900 dark:text-white">
                          {subject.chapterCount}
                        </div>
                      </div>
                      <div className="border-x border-slate-200 dark:border-slate-700">
                        <div className="flex items-center justify-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                          <BookOpen className="h-3.5 w-3.5" />
                          <span>Câu hỏi</span>
                        </div>
                        <div className="mt-0.5 text-sm font-bold text-slate-900 dark:text-white">
                          {subject.questionCount}
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center justify-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                          <Target className="h-3.5 w-3.5" />
                          <span>Kĩ năng</span>
                        </div>
                        <div className="mt-0.5 text-sm font-bold text-slate-900 dark:text-white">
                          {subject.skillTestCount}
                        </div>
                      </div>
                    </div>

                    {subject.latestAttempt && subject.latestAttempt.submittedAt && (
                      <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                        Gần nhất:{" "}
                        <span className="font-medium text-slate-700 dark:text-slate-300">
                          {subject.latestAttempt.score}/10
                        </span>{" "}
                        • {formatDateTime(subject.latestAttempt.submittedAt)}
                      </p>
                    )}

                    <div className="mt-5 flex items-center gap-2 pt-2">
                      <Link
                        href={`/subject?slug=${encodeURIComponent(subject.slug)}`}
                        className={cn(
                          "inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold shadow-sm transition-colors",
                          style.button
                        )}
                      >
                        <span>Vào ôn thi</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                      <Link
                        href={`/manage/subject?id=${encodeURIComponent(subject.id)}`}
                        className="inline-flex items-center justify-center rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                      >
                        Quản lý
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
