"use client";

import type { TrueFalsePayload, TrueFalseUserAnswer } from "@/lib/exam/types";
import { cn } from "@/lib/utils";

export function TrueFalseQuestion({
  payload,
  value,
  onChange,
}: {
  payload: TrueFalsePayload;
  value: TrueFalseUserAnswer | undefined;
  onChange: (next: TrueFalseUserAnswer) => void;
}) {
  const map = value?.map ?? {};

  const setStatement = (id: string, val: boolean) => {
    onChange({
      map: {
        ...map,
        [id]: val,
      },
    });
  };

  return (
    <div className="space-y-3">
      {payload.statements.map((st, idx) => {
        const current = map[st.id];
        return (
          <div
            key={st.id}
            className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center dark:border-slate-700 dark:bg-slate-900"
          >
            <div className="flex items-start gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-100 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                {idx + 1}
              </span>
              <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-100">
                {st.text}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2 self-end sm:self-center">
              <button
                type="button"
                onClick={() => setStatement(st.id, true)}
                className={cn(
                  "rounded-lg border px-4 py-1.5 text-xs font-bold transition-all",
                  current === true
                    ? "border-emerald-600 bg-emerald-600 text-white shadow-sm"
                    : "border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                )}
              >
                Đúng
              </button>
              <button
                type="button"
                onClick={() => setStatement(st.id, false)}
                className={cn(
                  "rounded-lg border px-4 py-1.5 text-xs font-bold transition-all",
                  current === false
                    ? "border-rose-600 bg-rose-600 text-white shadow-sm"
                    : "border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                )}
              >
                Sai
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
