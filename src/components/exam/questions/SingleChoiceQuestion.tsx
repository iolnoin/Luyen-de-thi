"use client";

import type { SingleChoicePayload, SingleChoiceUserAnswer } from "@/lib/exam/types";
import { cn } from "@/lib/utils";

const LETTERS = ["A", "B", "C", "D", "E", "F"];

export function SingleChoiceQuestion({
  payload,
  value,
  onChange,
}: {
  payload: SingleChoicePayload;
  value: SingleChoiceUserAnswer | undefined;
  onChange: (next: SingleChoiceUserAnswer) => void;
}) {
  const selectedId = value?.selectedId ?? null;

  return (
    <div className="space-y-3">
      {payload.options.map((opt, idx) => {
        const isSelected = selectedId === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => onChange({ selectedId: opt.id })}
            className={cn(
              "flex w-full items-start gap-3.5 rounded-xl border p-4 text-left transition-all",
              isSelected
                ? "border-indigo-500 bg-indigo-50/70 ring-2 ring-indigo-500/20 dark:border-indigo-400 dark:bg-indigo-950/50"
                : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/80 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-slate-600 dark:hover:bg-slate-800/70"
            )}
          >
            <span
              className={cn(
                "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold transition-colors",
                isSelected
                  ? "bg-indigo-600 text-white"
                  : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
              )}
            >
              {LETTERS[idx] ?? opt.id}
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
