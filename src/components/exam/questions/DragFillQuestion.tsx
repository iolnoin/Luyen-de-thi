"use client";

import { X } from "lucide-react";
import type { DragFillPayload, DragFillUserAnswer } from "@/lib/exam/types";
import { cn } from "@/lib/utils";

export function DragFillQuestion({
  payload,
  value,
  onChange,
}: {
  payload: DragFillPayload;
  value: DragFillUserAnswer | undefined;
  onChange: (next: DragFillUserAnswer) => void;
}) {
  const selectedChipId = value?.selectedChipId ?? null;
  const selectedChip = payload.chips.find((c) => c.id === selectedChipId) ?? null;

  return (
    <div className="space-y-4">
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          const chipId = e.dataTransfer.getData("text/plain");
          if (chipId) onChange({ selectedChipId: chipId });
        }}
        className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 text-base leading-loose text-slate-800 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-100"
      >
        <span>{payload.textBefore}</span>
        <span
          className={cn(
            "mx-1.5 inline-flex min-w-32 items-center justify-center gap-1.5 rounded-lg border-2 px-3 py-0.5 align-middle text-sm font-bold transition-colors",
            selectedChip
              ? "border-indigo-500 bg-indigo-600 text-white shadow-sm"
              : "border-dashed border-indigo-400 bg-white text-indigo-400 dark:bg-slate-900"
          )}
        >
          {selectedChip ? (
            <>
              <span>{selectedChip.text}</span>
              <button
                type="button"
                onClick={() => onChange({ selectedChipId: null })}
                aria-label="Xóa từ đã điền"
                className="rounded p-0.5 hover:bg-indigo-700"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </>
          ) : (
            <span>[ Chỗ trống ]</span>
          )}
        </span>
        <span>{payload.textAfter}</span>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
        <div className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Chọn hoặc kéo từ điền vào chỗ trống
        </div>
        <div className="flex flex-wrap gap-2">
          {payload.chips.map((chip) => {
            const isSelected = selectedChipId === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                draggable
                onDragStart={(e) => e.dataTransfer.setData("text/plain", chip.id)}
                onClick={() =>
                  onChange({ selectedChipId: isSelected ? null : chip.id })
                }
                className={cn(
                  "rounded-lg border px-3.5 py-2 text-sm font-medium transition-all",
                  isSelected
                    ? "border-indigo-500 bg-indigo-50 text-indigo-700 ring-2 ring-indigo-500/20 dark:border-indigo-400 dark:bg-indigo-950/60 dark:text-indigo-200"
                    : "border-slate-200 bg-slate-50 text-slate-800 hover:border-indigo-300 hover:bg-indigo-50/40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                )}
              >
                {chip.text}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
