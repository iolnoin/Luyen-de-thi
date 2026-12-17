"use client";

import { useState } from "react";
import { GripVertical, X } from "lucide-react";
import type { DragCategorizePayload, DragCategorizeUserAnswer } from "@/lib/exam/types";
import { cn } from "@/lib/utils";

export function DragCategorizeQuestion({
  payload,
  value,
  onChange,
}: {
  payload: DragCategorizePayload;
  value: DragCategorizeUserAnswer | undefined;
  onChange: (next: DragCategorizeUserAnswer) => void;
}) {
  const [selectedChipId, setSelectedChipId] = useState<string | null>(null);
  const columnMap: Record<string, string[]> = value?.columnMap ?? {};

  const chipById = new Map(payload.chips.map((c) => [c.id, c]));
  const placedIds = new Set(Object.values(columnMap).flat());
  const availableChips = payload.chips.filter((c) => !placedIds.has(c.id));

  const placeChipInColumn = (chipId: string, targetColId: string) => {
    const nextMap: Record<string, string[]> = {};
    for (const col of payload.columns) {
      const existing = (columnMap[col.id] ?? []).filter((id) => id !== chipId);
      nextMap[col.id] = col.id === targetColId ? [...existing, chipId] : existing;
    }
    onChange({ columnMap: nextMap });
    setSelectedChipId(null);
  };

  const removeChip = (chipId: string) => {
    const nextMap: Record<string, string[]> = {};
    for (const col of payload.columns) {
      nextMap[col.id] = (columnMap[col.id] ?? []).filter((id) => id !== chipId);
    }
    onChange({ columnMap: nextMap });
  };

  return (
    <div className="space-y-4">
      <p className="rounded-xl bg-slate-100 px-3.5 py-2 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">
        Mẹo: Bạn có thể <strong>kéo thả thẻ</strong> vào cột tương ứng hoặc{" "}
        <strong>bấm chọn thẻ</strong> rồi bấm vào cột đích.
      </p>

      {/* Chip Tray */}
      <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/80 p-4 dark:border-slate-700 dark:bg-slate-800/40">
        <div className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Kho phương án ({availableChips.length} thẻ chưa xếp)
        </div>
        {availableChips.length === 0 ? (
          <p className="text-xs italic text-slate-400">Tất cả thẻ đã được phân loại vào các cột.</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {availableChips.map((chip) => {
              const isSelected = selectedChipId === chip.id;
              return (
                <button
                  key={chip.id}
                  type="button"
                  draggable
                  onDragStart={(e) => {
                    e.dataTransfer.setData("text/plain", chip.id);
                    setSelectedChipId(chip.id);
                  }}
                  onClick={() => setSelectedChipId(isSelected ? null : chip.id)}
                  className={cn(
                    "inline-flex cursor-grab items-center gap-1.5 rounded-lg border px-3 py-2 text-left text-xs font-medium transition-all active:cursor-grabbing sm:text-sm",
                    isSelected
                      ? "border-indigo-500 bg-indigo-600 text-white shadow-sm"
                      : "border-slate-200 bg-white text-slate-800 hover:border-indigo-300 hover:bg-indigo-50/40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  )}
                >
                  <GripVertical className="h-3.5 w-3.5 shrink-0 opacity-60" />
                  <span>{chip.text}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Target Columns */}
      <div className="grid gap-4 md:grid-cols-2">
        {payload.columns.map((col) => {
          const items = columnMap[col.id] ?? [];
          return (
            <div
              key={col.id}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const chipId = e.dataTransfer.getData("text/plain") || selectedChipId;
                if (chipId) placeChipInColumn(chipId, col.id);
              }}
              onClick={() => {
                if (selectedChipId) placeChipInColumn(selectedChipId, col.id);
              }}
              className={cn(
                "flex min-h-40 flex-col rounded-xl border-2 p-4 transition-colors",
                selectedChipId
                  ? "cursor-pointer border-indigo-300 bg-indigo-50/30 hover:border-indigo-500 dark:border-indigo-700 dark:bg-indigo-950/20"
                  : "border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900"
              )}
            >
              <h4 className="mb-3 border-b border-slate-100 pb-2 text-sm font-bold text-slate-900 dark:border-slate-800 dark:text-white">
                {col.title}
              </h4>

              <div className="flex flex-1 flex-col gap-2">
                {items.length === 0 ? (
                  <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed border-slate-200 p-3 text-center text-xs text-slate-400 dark:border-slate-800">
                    {selectedChipId ? "Bấm vào đây để thả thẻ" : "Kéo thẻ vào cột này"}
                  </div>
                ) : (
                  items.map((chipId) => {
                    const chip = chipById.get(chipId);
                    if (!chip) return null;
                    return (
                      <div
                        key={chip.id}
                        draggable
                        onDragStart={(e) => e.dataTransfer.setData("text/plain", chip.id)}
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-start justify-between gap-2 rounded-lg border border-indigo-200 bg-indigo-50/70 px-3 py-2 text-xs font-medium text-indigo-950 sm:text-sm dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-100"
                      >
                        <span>{chip.text}</span>
                        <button
                          type="button"
                          onClick={() => removeChip(chip.id)}
                          aria-label="Gỡ thẻ"
                          className="shrink-0 rounded p-0.5 text-indigo-500 hover:bg-indigo-200/60 hover:text-indigo-800 dark:hover:bg-indigo-900"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
