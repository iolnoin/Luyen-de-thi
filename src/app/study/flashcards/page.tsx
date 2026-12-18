"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { getSubjectStudyExtras } from "@/data/dem231";
import { getSubjectWorkspaceData } from "@/lib/storage/store";
import { TopicReviewStudio } from "@/components/study/TopicReviewStudio";

function FlashcardsPageInner() {
  const searchParams = useSearchParams();
  const slug = searchParams.get("subject") || "toan-roi-rac";
  const topicParam = searchParams.get("topic");
  const tabParam = searchParams.get("tab") === "summary" ? "summary" : "flashcards";
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  if (!ready) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-12 text-center text-sm text-slate-500">
        Đang tải flashcard & đề cương...
      </div>
    );
  }

  const extras = getSubjectStudyExtras(slug);
  const ws = getSubjectWorkspaceData(slug);

  if (!extras || !extras.hasFlashcards || !ws) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">
          Không tìm thấy bộ flashcard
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

  const initialTopicOrder =
    topicParam !== null && !Number.isNaN(Number(topicParam))
      ? Math.max(0, Math.min(9, Number(topicParam)))
      : tabParam === "summary"
      ? 1
      : 1;

  return (
    <TopicReviewStudio
      subjectId={ws.subject.id}
      subjectName={ws.subject.name}
      subjectCode={ws.subject.code}
      subjectSlug={ws.subject.slug}
      extras={extras}
      chapters={ws.chapters}
      initialTopicOrder={initialTopicOrder}
      initialTab={tabParam}
    />
  );
}

export default function FlashcardsStudyPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl px-4 py-12 text-center text-sm text-slate-500">
          Đang tải flashcard & đề cương...
        </div>
      }
    >
      <FlashcardsPageInner />
    </Suspense>
  );
}
