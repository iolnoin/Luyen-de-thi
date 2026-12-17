"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Edit3,
  Layers,
  Plus,
  RotateCcw,
  Target,
  Trash2,
  X,
} from "lucide-react";
import {
  createSubject,
  deleteSubject,
  resetDefaultSubject,
  updateSubject,
} from "@/lib/storage/store";
import {
  getSubjectColor,
  SUBJECT_COLOR_STYLES,
  type SubjectColor,
} from "@/lib/theme-colors";
import { cn } from "@/lib/utils";

interface SubjectSummary {
  id: string;
  slug: string;
  code: string;
  name: string;
  description: string | null;
  color: string;
  chapterCount: number;
  questionCount: number;
  skillTestCount: number;
}

export function ManageSubjectsClient({
  subjects,
  onChanged,
}: {
  subjects: SubjectSummary[];
  onChanged: () => void;
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<SubjectSummary | null>(null);

  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [color, setColor] = useState<SubjectColor>("indigo");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const openCreate = () => {
    setEditing(null);
    setCode("");
    setName("");
    setDescription("");
    setColor("indigo");
    setError(null);
    setModalOpen(true);
  };

  const openEdit = (s: SubjectSummary) => {
    setEditing(s);
    setCode(s.code);
    setName(s.name);
    setDescription(s.description ?? "");
    setColor((s.color as SubjectColor) || "indigo");
    setError(null);
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    try {
      if (editing) {
        updateSubject(editing.id, { code, name, description, color });
      } else {
        createSubject({ code, name, description, color });
      }
      setModalOpen(false);
      onChanged();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Không thể lưu môn học");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = (s: SubjectSummary) => {
    if (!window.confirm(`Xóa môn "${s.name}" và toàn bộ chương, câu hỏi của môn này?`)) {
      return;
    }
    deleteSubject(s.id);
    onChanged();
  };

  const handleResetDefault = () => {
    if (
      !window.confirm(
        "Khôi phục lại nguyên trạng môn Triết học Mác - Lênin (269 câu hỏi, 9 chương, 3 bài kĩ năng)?"
      )
    ) {
      return;
    }
    resetDefaultSubject();
    onChanged();
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Quản lý Môn học & Đề cương
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Tạo môn học riêng biệt, sắp xếp chương/bài, cấu hình bài test kĩ năng và nhập câu hỏi (lưu trên trình duyệt & hỗ trợ xuất JSON)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleResetDefault}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Khôi phục đề MLN111</span>
          </button>
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700"
          >
            <Plus className="h-4 w-4" />
            <span>Tạo môn học mới</span>
          </button>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {subjects.map((s) => {
          const style = getSubjectColor(s.color);
          return (
            <div
              key={s.id}
              className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div className={cn("h-2 w-full bg-gradient-to-r", style.strip)} />
              <div className="p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span
                      className={cn(
                        "inline-block rounded-lg border px-2.5 py-0.5 text-xs font-bold",
                        style.badge
                      )}
                    >
                      {s.code}
                    </span>
                    <h2 className="mt-2 text-lg font-bold text-slate-900 dark:text-white">
                      {s.name}
                    </h2>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => openEdit(s)}
                      title="Sửa thông tin môn"
                      className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800"
                    >
                      <Edit3 className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(s)}
                      title="Xóa môn học"
                      className="rounded-lg p-2 text-slate-500 hover:bg-rose-50 hover:text-rose-600 dark:text-slate-400 dark:hover:bg-rose-950/60"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {s.description && (
                  <p className="mt-1.5 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">
                    {s.description}
                  </p>
                )}

                <div className="mt-4 flex flex-wrap gap-4 text-xs font-medium text-slate-600 dark:text-slate-300">
                  <span className="inline-flex items-center gap-1">
                    <Layers className="h-3.5 w-3.5 text-slate-400" />
                    {s.chapterCount} chương/bài
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <BookOpen className="h-3.5 w-3.5 text-slate-400" />
                    {s.questionCount} câu hỏi
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Target className="h-3.5 w-3.5 text-slate-400" />
                    {s.skillTestCount} bài kĩ năng
                  </span>
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
                  <Link
                    href={`/manage/subject?id=${encodeURIComponent(s.id)}`}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 dark:bg-indigo-600 dark:hover:bg-indigo-700"
                  >
                    <span>Soạn chương, kĩ năng & câu hỏi</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href={`/subject?slug=${encodeURIComponent(s.slug)}`}
                    className="rounded-xl border border-slate-200 px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    Mở trang thi
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Create / Edit Subject Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm">
          <form
            onSubmit={handleSave}
            className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {editing ? "Cập nhật môn học" : "Tạo môn học mới"}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Mã môn học *
                </label>
                <input
                  required
                  placeholder="VD: MLN111, HCM202, VNR202..."
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Tên môn học *
                </label>
                <input
                  required
                  placeholder="VD: Kinh tế chính trị Mác - Lênin"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Mô tả ngắn
                </label>
                <textarea
                  rows={2}
                  placeholder="Ghi chú nội dung đề cương của môn..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Màu nhận diện môn
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(Object.keys(SUBJECT_COLOR_STYLES) as SubjectColor[]).map((c) => {
                    const st = SUBJECT_COLOR_STYLES[c];
                    return (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setColor(c)}
                        className={cn(
                          "flex items-center gap-2 rounded-xl border px-2.5 py-2 text-xs font-medium transition-all",
                          color === c
                            ? "border-indigo-600 ring-2 ring-indigo-500/20"
                            : "border-slate-200 dark:border-slate-700"
                        )}
                      >
                        <span className={cn("h-3 w-3 rounded-full bg-gradient-to-r", st.strip)} />
                        <span className="truncate">{st.label.split(" ")[0]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {error && (
                <p className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">
                  {error}
                </p>
              )}
            </div>

            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 dark:border-slate-700 dark:text-slate-300"
              >
                Huỷ
              </button>
              <button
                type="submit"
                disabled={saving}
                className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
              >
                {saving ? "Đang lưu..." : editing ? "Lưu thay đổi" : "Tạo môn học"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
