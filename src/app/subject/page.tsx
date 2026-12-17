"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { SubjectWorkspace } from "@/components/subject/SubjectWorkspace";
import { getSubjectWorkspaceData } from "@/lib/storage/store";

function SubjectPageInner() {
  const searchParams = useSearchParams();
  const slug = searchParams.get("slug") || searchParams.get("id") || "triet-hoc-mac-lenin";
  const [data, setData] = useState<ReturnType<typeof getSubjectWorkspaceData>>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    setData(getSubjectWorkspaceData(slug));
    setChecked(true);
  }, [slug]);

  if (!checked) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-12 text-center text-sm text-slate-500">
        Đang tải dữ liệu môn học...
      </div>
    );
  }

  if (!data) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">
          Không tìm thấy môn học
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Môn học này có thể đã bị xóa hoặc đường dẫn không đúng.
        </p>
        <Link
          href="/"
          className="mt-5 inline-block rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white"
        >
          Quay lại trang chủ
        </Link>
      </div>
    );
  }

  return (
    <SubjectWorkspace
      subject={data.subject}
      chapters={data.chapters}
      skillTests={data.skillTests}
      attempts={data.attempts}
    />
  );
}

export default function SubjectPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-12 text-center text-sm text-slate-500">
          Đang tải môn học...
        </div>
      }
    >
      <SubjectPageInner />
    </Suspense>
  );
}
