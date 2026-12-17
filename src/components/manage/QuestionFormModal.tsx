"use client";

import { useState } from "react";
import { Plus, Trash2, X } from "lucide-react";
import type {
  DragCategorizeAnswer,
  DragCategorizePayload,
  DragFillAnswer,
  DragFillPayload,
  DragMatchAnswer,
  DragMatchPayload,
  MultiChoiceAnswer,
  MultiChoicePayload,
  QuestionAnswer,
  QuestionPayload,
  QuestionType,
  SingleChoiceAnswer,
  SingleChoicePayload,
  TrueFalseAnswer,
  TrueFalsePayload,
} from "@/lib/exam/types";
import { createQuestion, updateQuestion } from "@/lib/storage/store";

export interface EditableQuestion {
  id?: string;
  chapterId: string;
  order?: number;
  type: QuestionType;
  prompt: string;
  instruction: string | null;
  payload: QuestionPayload;
  answer: QuestionAnswer;
  explanation: string | null;
}

const LETTERS = ["A", "B", "C", "D", "E", "F"];

export function QuestionFormModal({
  chapterId,
  initial,
  onClose,
  onSaved,
}: {
  chapterId: string;
  initial: EditableQuestion | null;
  onClose: () => void;
  onSaved: () => void;
}) {
  const [type, setType] = useState<QuestionType>(initial?.type ?? "SINGLE_CHOICE");
  const [prompt, setPrompt] = useState(initial?.prompt ?? "");
  const [instruction, setInstruction] = useState(initial?.instruction ?? "");
  const [explanation] = useState(initial?.explanation ?? "");

  const initOptions =
    initial && (initial.type === "SINGLE_CHOICE" || initial.type === "MULTI_CHOICE")
      ? (initial.payload as SingleChoicePayload | MultiChoicePayload).options
      : [
          { id: "A", text: "" },
          { id: "B", text: "" },
          { id: "C", text: "" },
          { id: "D", text: "" },
        ];
  const [options, setOptions] = useState(initOptions);
  const [singleCorrectId, setSingleCorrectId] = useState<string>(
    initial?.type === "SINGLE_CHOICE"
      ? (initial.answer as SingleChoiceAnswer).correctId
      : "A"
  );
  const [multiCorrectIds, setMultiCorrectIds] = useState<string[]>(
    initial?.type === "MULTI_CHOICE"
      ? (initial.answer as MultiChoiceAnswer).correctIds
      : ["A", "B"]
  );

  const [tfStatements, setTfStatements] = useState<
    { id: string; text: string; isTrue: boolean }[]
  >(() => {
    if (initial?.type === "TRUE_FALSE") {
      const p = initial.payload as TrueFalsePayload;
      const a = initial.answer as TrueFalseAnswer;
      return p.statements.map((st) => ({
        id: st.id,
        text: st.text,
        isTrue: Boolean(a.map[st.id]),
      }));
    }
    return [
      { id: "1", text: "", isTrue: true },
      { id: "2", text: "", isTrue: false },
      { id: "3", text: "", isTrue: true },
      { id: "4", text: "", isTrue: false },
    ];
  });

  const [fillBefore, setFillBefore] = useState(
    initial?.type === "DRAG_FILL" ? (initial.payload as DragFillPayload).textBefore : ""
  );
  const [fillAfter, setFillAfter] = useState(
    initial?.type === "DRAG_FILL" ? (initial.payload as DragFillPayload).textAfter : ""
  );
  const [fillChips, setFillChips] = useState<{ id: string; text: string }[]>(
    initial?.type === "DRAG_FILL"
      ? (initial.payload as DragFillPayload).chips
      : [
          { id: "c1", text: "" },
          { id: "d1", text: "" },
          { id: "d2", text: "" },
        ]
  );
  const [fillCorrectId, setFillCorrectId] = useState(
    initial?.type === "DRAG_FILL" ? (initial.answer as DragFillAnswer).correctChipId : "c1"
  );

  const [matchPairs, setMatchPairs] = useState<{ id: string; promptText: string; chipText: string }[]>(
    () => {
      if (initial?.type === "DRAG_MATCH") {
        const p = initial.payload as DragMatchPayload;
        const a = initial.answer as DragMatchAnswer;
        const chipMap = new Map(p.chips.map((c) => [c.id, c.text]));
        return p.prompts.map((pr, idx) => ({
          id: pr.id || `p${idx + 1}`,
          promptText: pr.text,
          chipText: chipMap.get(a.matchMap[pr.id]) ?? "",
        }));
      }
      return [
        { id: "p1", promptText: "", chipText: "" },
        { id: "p2", promptText: "", chipText: "" },
      ];
    }
  );
  const [matchDistractors, setMatchDistractors] = useState<string>(() => {
    if (initial?.type === "DRAG_MATCH") {
      const p = initial.payload as DragMatchPayload;
      const a = initial.answer as DragMatchAnswer;
      const used = new Set(Object.values(a.matchMap));
      return p.chips
        .filter((c) => !used.has(c.id))
        .map((c) => c.text)
        .join("\n");
    }
    return "";
  });

  const [catColumns, setCatColumns] = useState<{ id: string; title: string; itemsText: string }[]>(
    () => {
      if (initial?.type === "DRAG_CATEGORIZE") {
        const p = initial.payload as DragCategorizePayload;
        const a = initial.answer as DragCategorizeAnswer;
        const chipMap = new Map(p.chips.map((c) => [c.id, c.text]));
        return p.columns.map((col) => ({
          id: col.id,
          title: col.title,
          itemsText: (a.columnMap[col.id] ?? []).map((cid) => chipMap.get(cid) ?? "").join("\n"),
        }));
      }
      return [
        { id: "col1", title: "1) Nhóm A", itemsText: "" },
        { id: "col2", title: "2) Nhóm B", itemsText: "" },
      ];
    }
  );
  const [catDistractors, setCatDistractors] = useState<string>(() => {
    if (initial?.type === "DRAG_CATEGORIZE") {
      const p = initial.payload as DragCategorizePayload;
      const a = initial.answer as DragCategorizeAnswer;
      const used = new Set(Object.values(a.columnMap).flat());
      return p.chips
        .filter((c) => !used.has(c.id))
        .map((c) => c.text)
        .join("\n");
    }
    return "";
  });

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSaving(true);

    let payload: QuestionPayload;
    let answer: QuestionAnswer;

    if (type === "SINGLE_CHOICE") {
      payload = { options: options.filter((o) => o.text.trim()) };
      answer = { correctId: singleCorrectId };
    } else if (type === "MULTI_CHOICE") {
      const validOpts = options.filter((o) => o.text.trim());
      payload = { options: validOpts, selectCount: Math.max(2, multiCorrectIds.length) };
      answer = { correctIds: multiCorrectIds };
    } else if (type === "TRUE_FALSE") {
      const valid = tfStatements.filter((s) => s.text.trim());
      payload = { statements: valid.map((s) => ({ id: s.id, text: s.text.trim() })) };
      const map: Record<string, boolean> = {};
      valid.forEach((s) => {
        map[s.id] = s.isTrue;
      });
      answer = { map };
    } else if (type === "DRAG_FILL") {
      const validChips = fillChips.filter((c) => c.text.trim());
      payload = {
        textBefore: fillBefore,
        textAfter: fillAfter,
        chips: validChips.map((c) => ({ id: c.id, text: c.text.trim() })),
      };
      answer = { correctChipId: fillCorrectId };
    } else if (type === "DRAG_MATCH") {
      const validPairs = matchPairs.filter((p) => p.promptText.trim() && p.chipText.trim());
      const chips = validPairs.map((p, idx) => ({ id: `c${idx + 1}`, text: p.chipText.trim() }));
      matchDistractors
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean)
        .forEach((txt, idx) => chips.push({ id: `d${idx + 1}`, text: txt }));
      const matchMap: Record<string, string> = {};
      validPairs.forEach((p, idx) => {
        matchMap[p.id] = `c${idx + 1}`;
      });
      payload = {
        prompts: validPairs.map((p) => ({ id: p.id, text: p.promptText.trim() })),
        chips,
      };
      answer = { matchMap };
    } else {
      const chips: { id: string; text: string }[] = [];
      const columnMap: Record<string, string[]> = {};
      let counter = 1;
      for (const col of catColumns) {
        const items = col.itemsText
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean);
        columnMap[col.id] = [];
        for (const item of items) {
          const id = `c${counter++}`;
          chips.push({ id, text: item });
          columnMap[col.id].push(id);
        }
      }
      catDistractors
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean)
        .forEach((txt, idx) => chips.push({ id: `d${idx + 1}`, text: txt }));

      payload = {
        columns: catColumns.map((c) => ({ id: c.id, title: c.title.trim() })),
        chips,
      };
      answer = { columnMap };
    }

    try {
      const data = {
        type,
        prompt: prompt.trim() || "Kéo thả nội dung phù hợp:",
        instruction: instruction.trim() || null,
        payload,
        answer,
        explanation: explanation.trim() || null,
      };

      if (initial?.id) {
        updateQuestion(initial.id, data);
      } else {
        createQuestion(chapterId, data);
      }
      onSaved();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Dữ liệu câu hỏi chưa hợp lệ");
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm">
      <form
        onSubmit={handleSubmit}
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            {initial?.id ? "Chỉnh sửa câu hỏi" : "Thêm câu hỏi mới"}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Dạng câu hỏi
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as QuestionType)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                <option value="SINGLE_CHOICE">Chọn 1 đáp án (A/B/C/D)</option>
                <option value="MULTI_CHOICE">Chọn nhiều đáp án (2-3 ý)</option>
                <option value="TRUE_FALSE">Đúng / Sai nhiều phát biểu</option>
                <option value="DRAG_FILL">Kéo thả điền chỗ trống</option>
                <option value="DRAG_MATCH">Kéo thả ghép cặp</option>
                <option value="DRAG_CATEGORIZE">Kéo thả phân loại cột</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Ghi chú hướng dẫn (tuỳ chọn)
              </label>
              <input
                placeholder="VD: Chọn 2 phương án đúng nhất"
                value={instruction}
                onChange={(e) => setInstruction(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Nội dung câu hỏi *
            </label>
            <textarea
              required
              rows={2}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Nhập câu hỏi..."
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>

          {(type === "SINGLE_CHOICE" || type === "MULTI_CHOICE") && (
            <div className="space-y-2.5 rounded-xl bg-slate-50 p-4 dark:bg-slate-800/50">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                  Các phương án (tích chọn đáp án đúng)
                </span>
                {options.length < 6 && (
                  <button
                    type="button"
                    onClick={() =>
                      setOptions([...options, { id: LETTERS[options.length], text: "" }])
                    }
                    className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600"
                  >
                    <Plus className="h-3.5 w-3.5" /> Thêm phương án
                  </button>
                )}
              </div>

              {options.map((opt, idx) => (
                <div key={opt.id} className="flex items-center gap-2">
                  {type === "SINGLE_CHOICE" ? (
                    <input
                      type="radio"
                      name="single-correct"
                      checked={singleCorrectId === opt.id}
                      onChange={() => setSingleCorrectId(opt.id)}
                      className="h-4 w-4 text-indigo-600"
                    />
                  ) : (
                    <input
                      type="checkbox"
                      checked={multiCorrectIds.includes(opt.id)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setMultiCorrectIds([...multiCorrectIds, opt.id]);
                        } else {
                          setMultiCorrectIds(multiCorrectIds.filter((x) => x !== opt.id));
                        }
                      }}
                      className="h-4 w-4 text-indigo-600"
                    />
                  )}
                  <span className="w-5 text-xs font-bold text-slate-500">{opt.id}.</span>
                  <input
                    required
                    value={opt.text}
                    onChange={(e) => {
                      const copy = [...options];
                      copy[idx] = { ...copy[idx], text: e.target.value };
                      setOptions(copy);
                    }}
                    placeholder={`Nội dung đáp án ${opt.id}`}
                    className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  />
                </div>
              ))}
            </div>
          )}

          {type === "TRUE_FALSE" && (
            <div className="space-y-2.5 rounded-xl bg-slate-50 p-4 dark:bg-slate-800/50">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                  Danh sách phát biểu Đúng / Sai
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setTfStatements([
                      ...tfStatements,
                      { id: String(tfStatements.length + 1), text: "", isTrue: true },
                    ])
                  }
                  className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600"
                >
                  <Plus className="h-3.5 w-3.5" /> Thêm ý
                </button>
              </div>
              {tfStatements.map((st, idx) => (
                <div key={st.id} className="flex items-center gap-2">
                  <span className="w-5 text-xs font-bold text-slate-500">{idx + 1})</span>
                  <input
                    required
                    value={st.text}
                    onChange={(e) => {
                      const copy = [...tfStatements];
                      copy[idx] = { ...copy[idx], text: e.target.value };
                      setTfStatements(copy);
                    }}
                    placeholder={`Phát biểu ${idx + 1}`}
                    className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  />
                  <select
                    value={st.isTrue ? "true" : "false"}
                    onChange={(e) => {
                      const copy = [...tfStatements];
                      copy[idx] = { ...copy[idx], isTrue: e.target.value === "true" };
                      setTfStatements(copy);
                    }}
                    className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  >
                    <option value="true">Đúng</option>
                    <option value="false">Sai</option>
                  </select>
                </div>
              ))}
            </div>
          )}

          {type === "DRAG_FILL" && (
            <div className="space-y-3 rounded-xl bg-slate-50 p-4 dark:bg-slate-800/50">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">
                    Đoạn văn trước chỗ trống
                  </label>
                  <input
                    value={fillBefore}
                    onChange={(e) => setFillBefore(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">
                    Đoạn văn sau chỗ trống
                  </label>
                  <input
                    value={fillAfter}
                    onChange={(e) => setFillAfter(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                    Các thẻ từ (tích chọn thẻ đúng)
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setFillChips([...fillChips, { id: `c${Date.now()}`, text: "" }])
                    }
                    className="text-xs font-semibold text-indigo-600"
                  >
                    + Thêm thẻ
                  </button>
                </div>
                {fillChips.map((chip, idx) => (
                  <div key={chip.id} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="fill-correct"
                      checked={fillCorrectId === chip.id}
                      onChange={() => setFillCorrectId(chip.id)}
                    />
                    <input
                      required
                      value={chip.text}
                      onChange={(e) => {
                        const copy = [...fillChips];
                        copy[idx] = { ...copy[idx], text: e.target.value };
                        setFillChips(copy);
                      }}
                      placeholder="Nội dung thẻ..."
                      className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {type === "DRAG_MATCH" && (
            <div className="space-y-3 rounded-xl bg-slate-50 p-4 dark:bg-slate-800/50">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                  Các cặp Vế trái — Đáp án đúng
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setMatchPairs([
                      ...matchPairs,
                      { id: `p${matchPairs.length + 1}`, promptText: "", chipText: "" },
                    ])
                  }
                  className="text-xs font-semibold text-indigo-600"
                >
                  + Thêm dòng
                </button>
              </div>
              {matchPairs.map((pair, idx) => (
                <div key={pair.id} className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]">
                  <input
                    required
                    value={pair.promptText}
                    onChange={(e) => {
                      const copy = [...matchPairs];
                      copy[idx] = { ...copy[idx], promptText: e.target.value };
                      setMatchPairs(copy);
                    }}
                    placeholder={`Vế trái ${idx + 1}`}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  />
                  <input
                    required
                    value={pair.chipText}
                    onChange={(e) => {
                      const copy = [...matchPairs];
                      copy[idx] = { ...copy[idx], chipText: e.target.value };
                      setMatchPairs(copy);
                    }}
                    placeholder={`Đáp án khớp ${idx + 1}`}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  />
                  {matchPairs.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setMatchPairs(matchPairs.filter((_, i) => i !== idx))}
                      className="rounded-lg p-1.5 text-rose-500 hover:bg-rose-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              ))}
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Phương án nhiễu (mỗi dòng 1 thẻ, tuỳ chọn)
                </label>
                <textarea
                  rows={2}
                  value={matchDistractors}
                  onChange={(e) => setMatchDistractors(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
              </div>
            </div>
          )}

          {type === "DRAG_CATEGORIZE" && (
            <div className="space-y-3 rounded-xl bg-slate-50 p-4 dark:bg-slate-800/50">
              <div className="grid gap-3 sm:grid-cols-2">
                {catColumns.map((col, idx) => (
                  <div key={col.id} className="space-y-2">
                    <input
                      required
                      value={col.title}
                      onChange={(e) => {
                        const copy = [...catColumns];
                        copy[idx] = { ...copy[idx], title: e.target.value };
                        setCatColumns(copy);
                      }}
                      placeholder={`Tên cột ${idx + 1}`}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                    />
                    <textarea
                      required
                      rows={3}
                      value={col.itemsText}
                      onChange={(e) => {
                        const copy = [...catColumns];
                        copy[idx] = { ...copy[idx], itemsText: e.target.value };
                        setCatColumns(copy);
                      }}
                      placeholder="Mỗi dòng 1 thẻ thuộc cột này..."
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                    />
                  </div>
                ))}
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Thẻ gây nhiễu (mỗi dòng 1 thẻ, tuỳ chọn)
                </label>
                <textarea
                  rows={2}
                  value={catDistractors}
                  onChange={(e) => setCatDistractors(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
              </div>
            </div>
          )}

          {error && (
            <p className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">
              {error}
            </p>
          )}
        </div>

        <div className="mt-6 flex justify-end gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 dark:border-slate-700 dark:text-slate-300"
          >
            Huỷ
          </button>
          <button
            type="submit"
            disabled={saving}
            className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
          >
            {saving ? "Đang lưu..." : initial?.id ? "Cập nhật" : "Thêm câu hỏi"}
          </button>
        </div>
      </form>
    </div>
  );
}
