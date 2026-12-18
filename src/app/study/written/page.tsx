"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { getSubjectStudyExtras } from "@/data/dem231";
import { getSubjectWorkspaceData } from "@/lib/storage/store";
import { WrittenSkillStudio } from "@/components/study/WrittenSkillStudio";

function WrittenPageInner() {
  const searchParams = useSearchParams();
  const slug = searchParams.get("subject") || "toan-roi-rac";
  const skillParam = Number(searchParams.get("skill") || "1");
  const examCode = searchParams.get("exam");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  if (!ready) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-12 text-center text-sm text-slate-500">
        Đang tải bài kĩ năng thực hành...
      </div>
    );
  }

  const extras = getSubjectStudyExtras(slug);
  const ws = getSubjectWorkspaceData(slug);

  if (!extras || !extras.hasWrittenSkills || !ws) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">
          Không tìm thấy bài kĩ năng thực hành
        </h1>
        <Link
          href="/"
          className="mt-4 inline-block rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white"
        >
          Quay lại trang chủ
        </Link>
      </div>
    );
  }

  return (
    <WrittenSkillStudio
      subjectName={ws.subject.name}
      subjectCode={ws.subject.code}
      subjectSlug={ws.subject.slug}
      extras={extras}
      initialSkillOrder={skillParam >= 1 && skillParam <= 3 ? skillParam : 1}
      initialExamCode={examCode}
    />
  );
}

export default function WrittenStudyPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl px-4 py-12 text-center text-sm text-slate-500">
          Đang tải bài kĩ năng thực hành...
        </div>
      }
    >
      <WrittenPageInner />
    </Suspense>
  );
}
