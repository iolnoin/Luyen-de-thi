"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { SubjectManagerClient } from "@/components/manage/SubjectManagerClient";
import { getSubjectManageData } from "@/lib/storage/store";

function ManageSubjectInner() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id") || searchParams.get("slug") || "subj-mln111";
  const [data, setData] = useState<ReturnType<typeof getSubjectManageData>>(null);
  const [checked, setChecked] = useState(false);

  const reload = useCallback(() => {
    setData(getSubjectManageData(id));
    setChecked(true);
  }, [id]);

  useEffect(() => {
    reload();
  }, [reload]);

  if (!checked) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-12 text-center text-sm text-slate-500">
        Đang tải dữ liệu quản lý môn...
      </div>
    );
  }

  if (!data) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">
          Không tìm thấy môn học
        </h1>
        <Link
          href="/manage"
          className="mt-5 inline-block rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white"
        >
          Quay lại Quản lý môn học
        </Link>
      </div>
    );
  }

  return (
    <SubjectManagerClient
      subject={data.subject}
      chapters={data.chapters}
      skillTests={data.skillTests}
      onChanged={reload}
    />
  );
}

export default function ManageSubjectDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-12 text-center text-sm text-slate-500">
          Đang tải...
        </div>
      }
    >
      <ManageSubjectInner />
    </Suspense>
  );
}
