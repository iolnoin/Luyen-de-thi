"use client";

import { Check } from "lucide-react";
import type { MultiChoicePayload, MultiChoiceUserAnswer } from "@/lib/exam/types";
import { cn } from "@/lib/utils";

const LETTERS = ["A", "B", "C", "D", "E", "F"];

export function MultiChoiceQuestion({
  payload,
  value,
  onChange,
}: {
  payload: MultiChoicePayload;
  value: MultiChoiceUserAnswer | undefined;
  onChange: (next: MultiChoiceUserAnswer) => void;
}) {
  const selectedIds = value?.selectedIds ?? [];

  const toggle = (id: string) => {
    const exists = selectedIds.includes(id);
    if (exists) {
      onChange({ selectedIds: selectedIds.filter((x) => x !== id) });
    } else {
      onChange({ selectedIds: [...selectedIds, id] });
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between rounded-xl bg-amber-50/90 px-3.5 py-2 text-xs font-semibold text-amber-800 dark:bg-amber-950/50 dark:text-amber-300">
        <span>Cần chọn đúng {payload.selectCount} đáp án</span>
        <span>
          Đã chọn: {selectedIds.length}/{payload.selectCount}
        </span>
      </div>

      {payload.options.map((opt, idx) => {
        const isSelected = selectedIds.includes(opt.id);
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => toggle(opt.id)}
            className={cn(
              "flex w-full items-start gap-3.5 rounded-xl border p-4 text-left transition-all",
              isSelected
                ? "border-indigo-500 bg-indigo-50/70 ring-2 ring-indigo-500/20 dark:border-indigo-400 dark:bg-indigo-950/50"
                : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/80 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-slate-600 dark:hover:bg-slate-800/70"
            )}
          >
            <span
              className={cn(
                "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-xs font-bold transition-colors",
                isSelected
                  ? "border-indigo-600 bg-indigo-600 text-white"
                  : "border-slate-300 bg-white text-slate-600 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300"
              )}
            >
              {isSelected ? <Check className="h-4 w-4" /> : LETTERS[idx] ?? opt.id}
            </span>
            <span className="pt-0.5 text-sm leading-relaxed text-slate-800 sm:text-base dark:text-slate-100">
              {opt.text}
            </span>
          </button>
        );
      })}
    </div>
  );
}
