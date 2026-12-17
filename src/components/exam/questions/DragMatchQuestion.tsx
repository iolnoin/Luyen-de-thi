"use client";

import { useState } from "react";
import { GripVertical, X } from "lucide-react";
import type { DragMatchPayload, DragMatchUserAnswer } from "@/lib/exam/types";
import { cn } from "@/lib/utils";

export function DragMatchQuestion({
  payload,
  value,
  onChange,
}: {
  payload: DragMatchPayload;
  value: DragMatchUserAnswer | undefined;
  onChange: (next: DragMatchUserAnswer) => void;
}) {
  const [selectedChipId, setSelectedChipId] = useState<string | null>(null);
  const matchMap: Record<string, string | null> = value?.matchMap ?? {};

  const chipById = new Map(payload.chips.map((c) => [c.id, c]));
  const usedChipIds = new Set(
    Object.values(matchMap).filter((id): id is string => Boolean(id))
  );
  const availableChips = payload.chips.filter((c) => !usedChipIds.has(c.id));

  const assignChip = (promptId: string, chipId: string) => {
    const nextMap: Record<string, string | null> = { ...matchMap };
    // Ensure chip is only used in one prompt slot at a time
    for (const key of Object.keys(nextMap)) {
      if (nextMap[key] === chipId) nextMap[key] = null;
    }
    nextMap[promptId] = chipId;
    onChange({ matchMap: nextMap });
    setSelectedChipId(null);
  };

  const clearPrompt = (promptId: string) => {
    onChange({
      matchMap: {
        ...matchMap,
        [promptId]: null,
      },
    });
  };

  return (
    <div className="space-y-4">
      <p className="rounded-xl bg-slate-100 px-3.5 py-2 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">
        Mẹo: Kéo thả thẻ đáp án vào ô tương ứng bên phải, hoặc bấm chọn thẻ rồi bấm vào ô cần ghép.
      </p>

      {/* Chip tray */}
      <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/80 p-4 dark:border-slate-700 dark:bg-slate-800/40">
        <div className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Các thẻ đáp án ({availableChips.length} chưa ghép)
        </div>
        {availableChips.length === 0 ? (
          <p className="text-xs italic text-slate-400">Không còn thẻ trống trong khay.</p>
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
                    "inline-flex cursor-grab items-center gap-1.5 rounded-lg border px-3 py-2 text-left text-xs font-medium transition-all sm:text-sm",
                    isSelected
                      ? "border-indigo-500 bg-indigo-600 text-white shadow-sm"
                      : "border-slate-200 bg-white text-slate-800 hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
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

      {/* Matching rows */}
      <div className="space-y-2.5">
        {payload.prompts.map((pr, idx) => {
          const placedChipId = matchMap[pr.id] ?? null;
          const placedChip = placedChipId ? chipById.get(placedChipId) : null;

          return (
            <div
              key={pr.id}
              className="grid gap-3 rounded-xl border border-slate-200 bg-white p-3.5 md:grid-cols-2 md:items-center dark:border-slate-700 dark:bg-slate-900"
            >
              <div className="flex items-start gap-2.5">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-100 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  {idx + 1}
                </span>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-100">
                  {pr.text}
                </p>
              </div>

              <div
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const chipId = e.dataTransfer.getData("text/plain") || selectedChipId;
                  if (chipId) assignChip(pr.id, chipId);
                }}
                onClick={() => {
                  if (selectedChipId) assignChip(pr.id, selectedChipId);
                }}
                className={cn(
                  "flex min-h-12 items-center justify-between gap-2 rounded-lg border-2 px-3 py-2 transition-colors",
                  placedChip
                    ? "border-indigo-300 bg-indigo-50/70 dark:border-indigo-700 dark:bg-indigo-950/50"
                    : selectedChipId
                    ? "cursor-pointer border-dashed border-indigo-400 bg-indigo-50/30 dark:border-indigo-600"
                    : "border-dashed border-slate-200 bg-slate-50/60 dark:border-slate-700 dark:bg-slate-800/40"
                )}
              >
                {placedChip ? (
                  <>
                    <span className="text-xs font-semibold text-indigo-950 sm:text-sm dark:text-indigo-100">
                      {placedChip.text}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        clearPrompt(pr.id);
                      }}
                      aria-label="Gỡ ghép cặp"
                      className="shrink-0 rounded p-1 text-indigo-500 hover:bg-indigo-200/60 dark:hover:bg-indigo-900"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </>
                ) : (
                  <span className="text-xs text-slate-400">
                    {selectedChipId ? "Bấm để đặt thẻ vào đây" : "Thả đáp án khớp vào đây"}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
