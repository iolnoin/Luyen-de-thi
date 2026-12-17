"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ExamRunner } from "@/components/exam/ExamRunner";
import { getExamAttemptForRunner } from "@/lib/storage/store";

function ExamPageInner() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const id = searchParams.get("id") || "";
  const [attempt, setAttempt] = useState<ReturnType<typeof getExamAttemptForRunner>>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const found = id ? getExamAttemptForRunner(id) : null;
    if (found?.submittedAt) {
      router.replace(`/exam/result?id=${encodeURIComponent(found.id)}`);
      return;
    }
    setAttempt(found);
    setChecked(true);
  }, [id, router]);

  if (!checked) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center text-sm text-slate-500">
        Đang chuẩn bị phòng thi...
      </div>
    );
  }

  if (!attempt) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">
          Không tìm thấy bài thi
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Lượt thi này không tồn tại trên trình duyệt hiện tại.
        </p>
        <Link
          href="/"
          className="mt-5 inline-block rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white"
        >
          Về trang chủ
        </Link>
      </div>
    );
  }

  return <ExamRunner attempt={attempt} />;
}

export default function ExamPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl px-4 py-16 text-center text-sm text-slate-500">
          Đang chuẩn bị phòng thi...
        </div>
      }
    >
      <ExamPageInner />
    </Suspense>
  );
}
