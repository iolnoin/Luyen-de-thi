"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ExamResultView } from "@/components/exam/ExamResultView";
import { getExamAttemptForResult } from "@/lib/storage/store";

function ExamResultInner() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const id = searchParams.get("id") || "";
  const [attempt, setAttempt] = useState<ReturnType<typeof getExamAttemptForResult>>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const found = id ? getExamAttemptForResult(id) : null;
    if (found && (!found.submittedAt || !found.result)) {
      router.replace(`/exam?id=${encodeURIComponent(found.id)}`);
      return;
    }
    setAttempt(found);
    setChecked(true);
  }, [id, router]);

  if (!checked) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center text-sm text-slate-500">
        Đang tải kết quả bài thi...
      </div>
    );
  }

  if (!attempt || !attempt.submittedAt || !attempt.result) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">
          Không tìm thấy kết quả bài thi
        </h1>
        <Link
          href="/"
          className="mt-5 inline-block rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white"
        >
          Về trang chủ
        </Link>
      </div>
    );
  }

  return (
    <ExamResultView
      attempt={{
        id: attempt.id,
        mode: attempt.mode,
        chapterId: attempt.chapterId,
        skillTestId: attempt.skillTestId,
        subjectSlug: attempt.subjectSlug,
        subjectName: attempt.subjectName,
        title: attempt.title,
        durationMinutes: attempt.durationMinutes,
        totalQuestions: attempt.totalQuestions,
        submittedAt: attempt.submittedAt,
        timeSpentSec: attempt.timeSpentSec,
        questions: attempt.questions,
        flagged: attempt.flagged,
        result: attempt.result,
      }}
    />
  );
}

export default function ExamResultPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl px-4 py-16 text-center text-sm text-slate-500">
          Đang tải kết quả...
        </div>
      }
    >
      <ExamResultInner />
    </Suspense>
  );
}
