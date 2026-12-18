"use client";

import type { ReactNode } from "react";
import { AlertTriangle, Lightbulb, Sparkles } from "lucide-react";
import type { ContentBlock } from "@/data/dem231/types";
import { GraphDiagram } from "./GraphDiagram";
import { cn } from "@/lib/utils";

function renderInlineCode(text: string): ReactNode {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, i) => {
    if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
      return (
        <code
          key={i}
          className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[0.9em] font-semibold text-indigo-700 dark:bg-slate-800 dark:text-indigo-300"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

export function RichContent({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="space-y-3">
      {blocks.map((block, idx) => {
        switch (block.type) {
          case "text":
            return (
              <p
                key={idx}
                className="whitespace-pre-line text-sm leading-relaxed text-slate-700 dark:text-slate-200"
              >
                {renderInlineCode(block.text)}
              </p>
            );

          case "list":
            return (
              <div key={idx} className="space-y-1.5">
                {block.title && (
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">
                    {block.title}
                  </div>
                )}
                <ul className="space-y-1.5 pl-4 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  {block.items.map((item, i) => (
                    <li key={i} className="list-disc whitespace-pre-line">
                      {renderInlineCode(item)}
                    </li>
                  ))}
                </ul>
              </div>
            );

          case "formula": {
            const heading = block.title ?? block.label;
            return (
              <div
                key={idx}
                className="overflow-x-auto rounded-xl border border-indigo-200/80 bg-indigo-50/70 px-4 py-3 dark:border-indigo-900/70 dark:bg-indigo-950/35"
              >
                {heading && (
                  <div className="mb-1.5 text-xs font-bold uppercase tracking-wide text-indigo-700 dark:text-indigo-300">
                    {heading}
                  </div>
                )}
                <div className="space-y-1 font-mono text-xs leading-relaxed text-slate-900 sm:text-[13px] dark:text-slate-100">
                  {block.lines.map((line, i) => (
                    <div key={i} className={cn("whitespace-pre", line === "" ? "h-2" : "")}>
                      {line}
                    </div>
                  ))}
                </div>
              </div>
            );
          }

          case "code": {
            const lines = block.code.split("\n");
            return (
              <div
                key={idx}
                className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950 text-slate-100 shadow-sm"
              >
                {block.title && (
                  <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900/90 px-3.5 py-2 text-xs font-semibold text-slate-300">
                    <span>{block.title}</span>
                    <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] uppercase text-slate-400">
                      {block.language ?? "c"}
                    </span>
                  </div>
                )}
                <div className="overflow-x-auto p-3.5 font-mono text-xs leading-relaxed">
                  {lines.map((ln, i) => (
                    <div key={i} className="flex gap-3">
                      <span className="w-5 shrink-0 select-none text-right text-slate-500">
                        {i + 1}
                      </span>
                      <span className="whitespace-pre text-slate-100">{ln}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          }

          case "matrix":
            return (
              <div key={idx} className="my-2 overflow-x-auto">
                {block.matrix.title && (
                  <div className="mb-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
                    {block.matrix.title}
                  </div>
                )}
                <div className="inline-block rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
                  <table className="border-collapse text-center font-mono text-xs sm:text-sm">
                    <thead>
                      <tr>
                        <th className="w-8 pb-1.5 text-slate-400"></th>
                        {block.matrix.headers.map((h, i) => (
                          <th
                            key={i}
                            className="w-9 pb-1.5 font-bold text-indigo-600 dark:text-indigo-400"
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {block.matrix.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          <td className="pr-2 font-bold text-indigo-600 dark:text-indigo-400">
                            {block.matrix.headers[rIdx] ?? rIdx + 1}
                          </td>
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={cn(
                                "h-8 w-9 border border-slate-200 font-semibold dark:border-slate-700",
                                rIdx === cIdx
                                  ? "bg-slate-50 text-slate-400 dark:bg-slate-800/70"
                                  : cell !== 0 && cell !== "∞"
                                  ? "bg-emerald-50/50 text-slate-900 dark:bg-emerald-950/20 dark:text-slate-100"
                                  : "text-slate-600 dark:text-slate-300"
                              )}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            );

          case "table": {
            const title = block.title ?? block.table?.title;
            const headers = block.table?.headers ?? block.headers ?? [];
            const rows = block.table?.rows ?? block.rows ?? [];
            return (
              <div key={idx} className="my-2 overflow-x-auto">
                {title && (
                  <div className="mb-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
                    {title}
                  </div>
                )}
                <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
                  <table className="w-full border-collapse text-left text-xs sm:text-sm">
                    <thead className="bg-slate-100 dark:bg-slate-800">
                      <tr>
                        {headers.map((h, i) => (
                          <th
                            key={i}
                            className="border-b border-slate-200 px-3 py-2 font-bold text-slate-800 dark:border-slate-700 dark:text-slate-100"
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white dark:divide-slate-800 dark:bg-slate-900">
                      {rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className="whitespace-pre-line px-3 py-2 align-top text-slate-700 dark:text-slate-200"
                            >
                              {renderInlineCode(cell)}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            );
          }

          case "graph":
            return <GraphDiagram key={idx} graph={block.graph} />;

          case "callout": {
            const styles =
              block.tone === "essence"
                ? "border-emerald-200 bg-emerald-50/80 text-emerald-950 dark:border-emerald-900/70 dark:bg-emerald-950/35 dark:text-emerald-100"
                : block.tone === "warning"
                ? "border-amber-200 bg-amber-50/80 text-amber-950 dark:border-amber-900/70 dark:bg-amber-950/35 dark:text-amber-100"
                : "border-sky-200 bg-sky-50/80 text-sky-950 dark:border-sky-900/70 dark:bg-sky-950/35 dark:text-sky-100";

            const Icon =
              block.tone === "essence"
                ? Sparkles
                : block.tone === "warning"
                ? AlertTriangle
                : Lightbulb;

            return (
              <div key={idx} className={cn("rounded-xl border px-4 py-3 text-sm", styles)}>
                <div className="mb-1 flex items-center gap-1.5 font-bold">
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{block.title}</span>
                </div>
                <p className="whitespace-pre-line leading-relaxed opacity-95">
                  {renderInlineCode(block.text)}
                </p>
              </div>
            );
          }
        }
      })}
    </div>
  );
}
