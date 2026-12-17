"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Download,
  Edit3,
  FileUp,
  Layers,
  Plus,
  Search,
  Target,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import type { QuestionAnswer, QuestionPayload, QuestionType } from "@/lib/exam/types";
import {
  buildSubjectExportJson,
  createChapter,
  createSkillTest,
  deleteChapter,
  deleteQuestion,
  deleteSkillTest,
  importSubjectData,
  updateChapter,
  updateSkillTest,
} from "@/lib/storage/store";
import { cn } from "@/lib/utils";
import { QuestionFormModal, type EditableQuestion } from "./QuestionFormModal";

interface ManagerChapter {
  id: string;
  order: number;
  shortTitle: string;
  title: string;
  description: string | null;
  defaultTime: number;
  questions: {
    id: string;
    order: number;
    type: QuestionType;
    prompt: string;
    instruction: string | null;
    payload: QuestionPayload;
    answer: QuestionAnswer;
    explanation: string | null;
  }[];
}

interface ManagerSkillTest {
  id: string;
  order: number;
  title: string;
  description: string | null;
  questionCount: number;
  durationMinutes: number;
  chapterIds: string[];
}

interface SubjectManagerProps {
  subject: {
    id: string;
    slug: string;
    code: string;
    name: string;
    color: string;
  };
  chapters: ManagerChapter[];
  skillTests: ManagerSkillTest[];
  onChanged: () => void;
}

const SAMPLE_TEXT_TEMPLATE = `Câu 1: Triết học ra đời từ đâu?
*A. Từ thực tiễn, do nhu cầu của thực tiễn
B. Từ sự suy tư của con người về bản thân mình
C. Từ sự sáng tạo của nhà tư tưởng
D. Từ ý muốn chủ quan của con người

Câu 2: Những điều kiện lịch sử cho sự ra đời của triết học Mác?
HD: Chọn 2 phương án đúng nhất
A. Chủ nghĩa duy vật siêu hình
*B. Sự xuất hiện của giai cấp vô sản
*C. Sự phát triển của phương thức sản xuất TBCN
D. Phong trào dân tộc

Câu 3 [TF]: Chỉ ra các phát biểu Đúng/Sai:
1) Thực tiễn là cơ sở của nhận thức [Đ]
2) Thực tiễn là một loại nhận thức độc lập [S]

Câu 4 [FILL]: Triết học Mác là ___ của giai cấp công nhân.
*thế giới quan khoa học | tư tưởng tôn giáo | kinh nghiệm cảm tính`;

const SAMPLE_JSON_TEMPLATE = JSON.stringify(
  {
    questions: [
      {
        order: 1,
        type: "SINGLE_CHOICE",
        prompt: "Câu hỏi mẫu chọn 1 đáp án?",
        payload: {
          options: [
            { id: "A", text: "Phương án đúng" },
            { id: "B", text: "Phương án sai 1" },
            { id: "C", text: "Phương án sai 2" },
            { id: "D", text: "Phương án sai 3" },
          ],
        },
        answer: { correctId: "A" },
      },
    ],
  },
  null,
  2
);

export function SubjectManagerClient({
  subject,
  chapters,
  skillTests,
  onChanged,
}: SubjectManagerProps) {
  const [activeTab, setActiveTab] = useState<"chapters" | "skills" | "questions" | "import">(
    "chapters"
  );

  const [chapterModal, setChapterModal] = useState<{
    id?: string;
    order: number;
    shortTitle: string;
    title: string;
    description: string;
    defaultTime: number;
  } | null>(null);

  const [skillModal, setSkillModal] = useState<{
    id?: string;
    order: number;
    title: string;
    description: string;
    questionCount: number;
    durationMinutes: number;
    chapterIds: string[];
  } | null>(null);

  const [selectedChapterId, setSelectedChapterId] = useState<string>(chapters[0]?.id ?? "");
  const [typeFilter, setTypeFilter] = useState<string>("ALL");
  const [keyword, setKeyword] = useState("");
  const [questionModal, setQuestionModal] = useState<{
    open: boolean;
    initial: EditableQuestion | null;
  }>({ open: false, initial: null });

  const [importFormat, setImportFormat] = useState<"text" | "json">("text");
  const [importChapterId, setImportChapterId] = useState<string>(chapters[0]?.id ?? "");
  const [importContent, setImportContent] = useState("");
  const [importPreview, setImportPreview] = useState<{
    parsedCount?: number;
    errors?: { blockIndex: number; line: number; message: string }[];
    error?: string;
    successMsg?: string;
  } | null>(null);
  const [importing, setImporting] = useState(false);

  const selectedChapter = chapters.find((c) => c.id === selectedChapterId) ?? chapters[0];
  const filteredQuestions = (selectedChapter?.questions ?? []).filter((q) => {
    if (typeFilter !== "ALL" && q.type !== typeFilter) return false;
    if (keyword.trim() && !q.prompt.toLowerCase().includes(keyword.toLowerCase())) {
      return false;
    }
    return true;
  });

  const saveChapter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chapterModal) return;
    if (chapterModal.id) {
      updateChapter(chapterModal.id, {
        order: chapterModal.order,
        shortTitle: chapterModal.shortTitle,
        title: chapterModal.title,
        description: chapterModal.description || null,
        defaultTime: chapterModal.defaultTime,
      });
    } else {
      createChapter(subject.id, {
        order: chapterModal.order,
        shortTitle: chapterModal.shortTitle,
        title: chapterModal.title,
        description: chapterModal.description || null,
        defaultTime: chapterModal.defaultTime,
      });
    }
    setChapterModal(null);
    onChanged();
  };

  const handleDeleteChapter = (id: string, label: string) => {
    if (!window.confirm(`Xóa "${label}" và toàn bộ câu hỏi trong chương này?`)) return;
    deleteChapter(id);
    onChanged();
  };

  const saveSkillTest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!skillModal) return;
    if (skillModal.id) {
      updateSkillTest(skillModal.id, {
        order: skillModal.order,
        title: skillModal.title,
        description: skillModal.description || null,
        questionCount: skillModal.questionCount,
        durationMinutes: skillModal.durationMinutes,
        chapterIds: skillModal.chapterIds,
      });
    } else {
      createSkillTest(subject.id, {
        order: skillModal.order,
        title: skillModal.title,
        description: skillModal.description || null,
        questionCount: skillModal.questionCount,
        durationMinutes: skillModal.durationMinutes,
        chapterIds: skillModal.chapterIds,
      });
    }
    setSkillModal(null);
    onChanged();
  };

  const handleDeleteSkillTest = (id: string, title: string) => {
    if (!window.confirm(`Xóa "${title}"?`)) return;
    deleteSkillTest(id);
    onChanged();
  };

  const handleDeleteQuestion = (id: string) => {
    if (!window.confirm("Xóa câu hỏi này?")) return;
    deleteQuestion(id);
    onChanged();
  };

  const runImport = (dryRun: boolean) => {
    setImporting(true);
    setImportPreview(null);
    try {
      const targetId = importChapterId || chapters[0]?.id;
      const res = importSubjectData(subject.id, {
        format: importFormat,
        targetChapterId: targetId,
        dryRun,
        content: importContent,
      });
      if (dryRun || (res.errors && res.errors.length > 0)) {
        setImportPreview({
          parsedCount: res.parsedCount,
          errors: res.errors ?? [],
        });
      } else {
        setImportPreview({
          successMsg: `Đã nhập thành công ${res.importedQuestions ?? 0} câu hỏi${
            res.importedChapters ? ` và ${res.importedChapters} chương` : ""
          }!`,
        });
        setImportContent("");
        onChanged();
      }
    } catch (err) {
      setImportPreview({
        error: err instanceof Error ? err.message : "Import thất bại",
      });
    } finally {
      setImporting(false);
    }
  };

  const downloadExportJson = () => {
    const { filename, json } = buildSubjectExportJson(subject.id);
    const blob = new Blob([json], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const downloadSampleJson = () => {
    const blob = new Blob([SAMPLE_JSON_TEMPLATE], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "mau-cau-hoi.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link
            href="/manage"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Tất cả môn học</span>
          </Link>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
            {subject.code} — {subject.name}
          </h1>
        </div>

        <Link
          href={`/subject?slug=${encodeURIComponent(subject.slug)}`}
          className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Mở giao diện thi thử →
        </Link>
      </div>

      {/* Tabs */}
      <div className="mb-6 flex flex-wrap gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        {(
          [
            { id: "chapters", label: `Chương / Bài (${chapters.length})`, icon: Layers },
            { id: "skills", label: `Bài Test Kĩ Năng (${skillTests.length})`, icon: Target },
            { id: "questions", label: "Ngân hàng Câu hỏi", icon: Search },
            { id: "import", label: "Nhập / Xuất hàng loạt", icon: Upload },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors",
                activeTab === tab.id
                  ? "bg-indigo-600 text-white"
                  : "bg-white text-slate-600 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              )}
            >
              <Icon className="h-4 w-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: Chapters */}
      {activeTab === "chapters" && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Danh sách chương / bài trong đề cương
            </h2>
            <button
              type="button"
              onClick={() =>
                setChapterModal({
                  order: (chapters[chapters.length - 1]?.order ?? 0) + 1,
                  shortTitle: `Bài ${(chapters[chapters.length - 1]?.order ?? 0) + 1}`,
                  title: "",
                  description: "",
                  defaultTime: 30,
                })
              }
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              <Plus className="h-4 w-4" />
              <span>Thêm chương/bài</span>
            </button>
          </div>

          <div className="divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
            {chapters.length === 0 ? (
              <p className="p-8 text-center text-sm text-slate-500">
                Chưa có chương/bài nào. Hãy bấm &ldquo;Thêm chương/bài&rdquo; để bắt đầu.
              </p>
            ) : (
              chapters.map((ch) => (
                <div
                  key={ch.id}
                  className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                        #{ch.order} • {ch.shortTitle}
                      </span>
                      <span className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
                        {ch.questions.length} câu • {ch.defaultTime} phút
                      </span>
                    </div>
                    <h3 className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                      {ch.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedChapterId(ch.id);
                        setActiveTab("questions");
                      }}
                      className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      Xem câu hỏi
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setChapterModal({
                          id: ch.id,
                          order: ch.order,
                          shortTitle: ch.shortTitle,
                          title: ch.title,
                          description: ch.description ?? "",
                          defaultTime: ch.defaultTime,
                        })
                      }
                      className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      <Edit3 className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteChapter(ch.id, ch.shortTitle)}
                      className="rounded-lg p-2 text-slate-500 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/60"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      )}

      {/* TAB 2: Skill Tests */}
      {activeTab === "skills" && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Cấu hình Bài Test Kĩ Năng
            </h2>
            <button
              type="button"
              disabled={chapters.length === 0}
              onClick={() =>
                setSkillModal({
                  order: (skillTests[skillTests.length - 1]?.order ?? 0) + 1,
                  title: `Bài Test Kĩ Năng ${(skillTests[skillTests.length - 1]?.order ?? 0) + 1}`,
                  description: "",
                  questionCount: 45,
                  durationMinutes: 45,
                  chapterIds: chapters.slice(0, 3).map((c) => c.id),
                })
              }
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
            >
              <Plus className="h-4 w-4" />
              <span>Thêm bài kĩ năng</span>
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {skillTests.map((st) => {
              const linkedChapters = chapters.filter((c) => st.chapterIds.includes(c.id));
              return (
                <div
                  key={st.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300">
                        Kĩ năng #{st.order}
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() =>
                            setSkillModal({
                              id: st.id,
                              order: st.order,
                              title: st.title,
                              description: st.description ?? "",
                              questionCount: st.questionCount,
                              durationMinutes: st.durationMinutes,
                              chapterIds: st.chapterIds,
                            })
                          }
                          className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                        >
                          <Edit3 className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteSkillTest(st.id, st.title)}
                          className="rounded-lg p-1.5 text-slate-500 hover:bg-rose-50 hover:text-rose-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    <h3 className="mt-2.5 text-base font-bold text-slate-900 dark:text-white">
                      {st.title}
                    </h3>
                    {st.description && (
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        {st.description}
                      </p>
                    )}
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {linkedChapters.map((c) => (
                        <span
                          key={c.id}
                          className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                        >
                          {c.shortTitle}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-4 border-t border-slate-100 pt-3 text-xs font-medium text-slate-500 dark:border-slate-800">
                    Mặc định: {st.questionCount} câu • {st.durationMinutes} phút
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* TAB 3: Question Bank */}
      {activeTab === "questions" && (
        <section className="space-y-4">
          <div className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-1 flex-wrap items-center gap-2.5">
              <select
                value={selectedChapter?.id ?? ""}
                onChange={(e) => setSelectedChapterId(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                {chapters.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.shortTitle} ({c.questions.length} câu)
                  </option>
                ))}
              </select>

              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                <option value="ALL">Mọi dạng câu</option>
                <option value="SINGLE_CHOICE">Chọn 1 đáp án</option>
                <option value="MULTI_CHOICE">Chọn nhiều đáp án</option>
                <option value="TRUE_FALSE">Đúng / Sai</option>
                <option value="DRAG_FILL">Điền chỗ trống</option>
                <option value="DRAG_MATCH">Ghép cặp</option>
                <option value="DRAG_CATEGORIZE">Phân loại cột</option>
              </select>

              <input
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Tìm nội dung câu hỏi..."
                className="min-w-48 flex-1 rounded-xl border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>

            {selectedChapter && (
              <button
                type="button"
                onClick={() => setQuestionModal({ open: true, initial: null })}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                <Plus className="h-4 w-4" />
                <span>Thêm câu hỏi</span>
              </button>
            )}
          </div>

          <div className="space-y-3">
            {filteredQuestions.map((q) => (
              <div
                key={q.id}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:flex-row sm:items-start dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-slate-900 px-2 py-0.5 text-xs font-bold text-white dark:bg-slate-700">
                      Câu {q.order}
                    </span>
                    <span className="rounded bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300">
                      {q.type}
                    </span>
                  </div>
                  <p className="whitespace-pre-line text-sm font-medium text-slate-900 dark:text-white">
                    {q.prompt}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() =>
                      setQuestionModal({
                        open: true,
                        initial: {
                          id: q.id,
                          chapterId: selectedChapter.id,
                          order: q.order,
                          type: q.type,
                          prompt: q.prompt,
                          instruction: q.instruction,
                          payload: q.payload,
                          answer: q.answer,
                          explanation: q.explanation,
                        },
                      })
                    }
                    className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    <Edit3 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteQuestion(q.id)}
                    className="rounded-lg p-2 text-slate-500 hover:bg-rose-50 hover:text-rose-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* TAB 4: Bulk Import / Export */}
      {activeTab === "import" && (
        <section className="grid gap-6 lg:grid-cols-[1fr_340px]">
          <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Nhập câu hỏi hàng loạt
              </h2>
              <div className="flex rounded-xl border border-slate-200 p-1 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => {
                    setImportFormat("text");
                    setImportPreview(null);
                  }}
                  className={cn(
                    "rounded-lg px-3 py-1 text-xs font-semibold",
                    importFormat === "text"
                      ? "bg-indigo-600 text-white"
                      : "text-slate-600 dark:text-slate-300"
                  )}
                >
                  Dán văn bản mẫu
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setImportFormat("json");
                    setImportPreview(null);
                  }}
                  className={cn(
                    "rounded-lg px-3 py-1 text-xs font-semibold",
                    importFormat === "json"
                      ? "bg-indigo-600 text-white"
                      : "text-slate-600 dark:text-slate-300"
                  )}
                >
                  File / Chuỗi JSON
                </button>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Chương / Bài nhận câu hỏi
              </label>
              <select
                value={importChapterId || chapters[0]?.id || ""}
                onChange={(e) => setImportChapterId(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                {chapters.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.shortTitle} — {c.title}
                  </option>
                ))}
              </select>
            </div>

            {importFormat === "json" && (
              <div className="flex flex-wrap items-center gap-3">
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  <FileUp className="h-4 w-4" />
                  <span>Chọn file .json từ máy</span>
                  <input
                    type="file"
                    accept=".json,application/json"
                    className="hidden"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        setImportContent(await file.text());
                      }
                    }}
                  />
                </label>
                <button
                  type="button"
                  onClick={downloadSampleJson}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:underline"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Tải file JSON mẫu</span>
                </button>
              </div>
            )}

            <textarea
              rows={12}
              value={importContent}
              onChange={(e) => setImportContent(e.target.value)}
              placeholder={
                importFormat === "text" ? SAMPLE_TEXT_TEMPLATE : SAMPLE_JSON_TEMPLATE
              }
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 font-mono text-xs outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-100"
            />

            {importPreview && (
              <div className="space-y-2">
                {importPreview.error && (
                  <p className="rounded-xl bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">
                    {importPreview.error}
                  </p>
                )}
                {importPreview.successMsg && (
                  <p className="flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>{importPreview.successMsg}</span>
                  </p>
                )}
                {typeof importPreview.parsedCount === "number" && (
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs dark:border-slate-700 dark:bg-slate-800/60">
                    <p className="font-semibold text-slate-900 dark:text-white">
                      Kiểm tra hợp lệ: {importPreview.parsedCount} câu hỏi sẵn sàng nhập.
                    </p>
                    {importPreview.errors && importPreview.errors.length > 0 && (
                      <ul className="mt-2 list-disc space-y-1 pl-4 text-rose-600 dark:text-rose-400">
                        {importPreview.errors.map((err, i) => (
                          <li key={i}>
                            Khối #{err.blockIndex} (dòng {err.line}): {err.message}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </div>
            )}

            <div className="flex flex-wrap justify-end gap-2">
              <button
                type="button"
                disabled={!importContent.trim() || importing}
                onClick={() => runImport(true)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:text-slate-200"
              >
                Kiểm tra trước
              </button>
              <button
                type="button"
                disabled={!importContent.trim() || importing}
                onClick={() => runImport(false)}
                className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
              >
                {importing ? "Đang nhập..." : "Nhập vào ngân hàng đề"}
              </button>
            </div>
          </div>

          <aside className="space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Sao lưu & Xuất đề cương
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Tải về toàn bộ chương, bài kĩ năng và câu hỏi của môn này dưới dạng JSON để lưu trữ hoặc chia sẻ.
              </p>
              <button
                type="button"
                onClick={downloadExportJson}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                <Download className="h-4 w-4" />
                <span>Xuất toàn bộ môn (.json)</span>
              </button>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Hướng dẫn mẫu văn bản
              </h3>
              <pre className="mt-2 overflow-x-auto whitespace-pre-wrap rounded-xl bg-slate-50 p-3 text-[11px] text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                {SAMPLE_TEXT_TEMPLATE}
              </pre>
            </div>
          </aside>
        </section>
      )}

      {/* Chapter Modal */}
      {chapterModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm">
          <form
            onSubmit={saveChapter}
            className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {chapterModal.id ? "Cập nhật chương/bài" : "Thêm chương/bài mới"}
              </h3>
              <button
                type="button"
                onClick={() => setChapterModal(null)}
                className="rounded-lg p-1 text-slate-400"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold">Thứ tự</label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={chapterModal.order}
                    onChange={(e) =>
                      setChapterModal({ ...chapterModal, order: Number(e.target.value) || 1 })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold">Thời gian (phút)</label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={chapterModal.defaultTime}
                    onChange={(e) =>
                      setChapterModal({
                        ...chapterModal,
                        defaultTime: Number(e.target.value) || 30,
                      })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold">Tên ngắn *</label>
                <input
                  required
                  value={chapterModal.shortTitle}
                  onChange={(e) =>
                    setChapterModal({ ...chapterModal, shortTitle: e.target.value })
                  }
                  placeholder="VD: Bài 1"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold">Tiêu đề đầy đủ *</label>
                <input
                  required
                  value={chapterModal.title}
                  onChange={(e) => setChapterModal({ ...chapterModal, title: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                />
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setChapterModal(null)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-sm"
              >
                Huỷ
              </button>
              <button
                type="submit"
                className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white"
              >
                Lưu
              </button>
            </div>
          </form>
        </div>
      )}

      {/* SkillTest Modal */}
      {skillModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm">
          <form
            onSubmit={saveSkillTest}
            className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {skillModal.id ? "Cập nhật Bài Kĩ Năng" : "Tạo Bài Kĩ Năng mới"}
              </h3>
              <button
                type="button"
                onClick={() => setSkillModal(null)}
                className="rounded-lg p-1 text-slate-400"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-3">
              <div>
                <label className="mb-1 block text-xs font-semibold">Tên bài kĩ năng *</label>
                <input
                  required
                  value={skillModal.title}
                  onChange={(e) => setSkillModal({ ...skillModal, title: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold">Số câu mặc định</label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={skillModal.questionCount}
                    onChange={(e) =>
                      setSkillModal({
                        ...skillModal,
                        questionCount: Number(e.target.value) || 45,
                      })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold">Thời gian (phút)</label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={skillModal.durationMinutes}
                    onChange={(e) =>
                      setSkillModal({
                        ...skillModal,
                        durationMinutes: Number(e.target.value) || 45,
                      })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold">
                  Các chương/bài nằm trong bài kĩ năng này *
                </label>
                <div className="max-h-40 space-y-1.5 overflow-y-auto rounded-xl border border-slate-200 p-3 dark:border-slate-700">
                  {chapters.map((c) => {
                    const checked = skillModal.chapterIds.includes(c.id);
                    return (
                      <label
                        key={c.id}
                        className="flex cursor-pointer items-center gap-2 text-xs"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={(e) => {
                            const nextIds = e.target.checked
                              ? [...skillModal.chapterIds, c.id]
                              : skillModal.chapterIds.filter((x) => x !== c.id);
                            setSkillModal({ ...skillModal, chapterIds: nextIds });
                          }}
                        />
                        <span className="font-semibold">{c.shortTitle}:</span>
                        <span className="truncate text-slate-500">{c.title}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setSkillModal(null)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-sm"
              >
                Huỷ
              </button>
              <button
                type="submit"
                disabled={skillModal.chapterIds.length === 0}
                className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
              >
                Lưu
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Question Modal */}
      {questionModal.open && selectedChapter && (
        <QuestionFormModal
          chapterId={selectedChapter.id}
          initial={questionModal.initial}
          onClose={() => setQuestionModal({ open: false, initial: null })}
          onSaved={() => {
            setQuestionModal({ open: false, initial: null });
            onChanged();
          }}
        />
      )}
    </div>
  );
}
