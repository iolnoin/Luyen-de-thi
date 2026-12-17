"use client";

import { useCallback, useEffect, useState } from "react";
import { ManageSubjectsClient } from "@/components/manage/ManageSubjectsClient";
import { listSubjectSummaries, type SubjectSummaryItem } from "@/lib/storage/store";

export default function ManagePage() {
  const [subjects, setSubjects] = useState<SubjectSummaryItem[]>([]);
  const [ready, setReady] = useState(false);

  const reload = useCallback(() => {
    const data = listSubjectSummaries();
    setSubjects(data.subjects);
    setReady(true);
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  if (!ready) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-12 text-center text-sm text-slate-500">
        Đang tải danh sách môn học...
      </div>
    );
  }

  return (
    <ManageSubjectsClient
      subjects={subjects.map((s) => ({
        id: s.id,
        slug: s.slug,
        code: s.code,
        name: s.name,
        description: s.description,
        color: s.color,
        chapterCount: s.chapterCount,
        questionCount: s.questionCount,
        skillTestCount: s.skillTestCount,
      }))}
      onChanged={reload}
    />
  );
}
