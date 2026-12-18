"use client";

import type { GraphSpec } from "@/data/dem231/types";

export function GraphDiagram({ graph }: { graph: GraphSpec }) {
  const width = graph.width ?? 360;
  const height = graph.height ?? 240;
  const nodeMap = new Map(graph.nodes.map((n) => [n.id, n]));
  const hasDirected = graph.edges.some((e) => e.directed);

  return (
    <div className="my-2 overflow-hidden rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-700 dark:bg-slate-800/50">
      {graph.title && (
        <div className="mb-2 text-center text-xs font-semibold text-slate-600 dark:text-slate-300">
          {graph.title}
        </div>
      )}
      <div className="flex justify-center">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-auto w-full max-w-[400px] select-none"
          role="img"
          aria-label={graph.title ?? "Minh họa đồ thị"}
        >
          {hasDirected && (
            <defs>
              <marker
                id="arrow-normal"
                viewBox="0 0 10 10"
                refX="22"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 0 L 10 5 L 0 10 z" className="fill-slate-400 dark:fill-slate-500" />
              </marker>
              <marker
                id="arrow-highlight"
                viewBox="0 0 10 10"
                refX="22"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 0 L 10 5 L 0 10 z" className="fill-emerald-600 dark:fill-emerald-400" />
              </marker>
            </defs>
          )}

          {/* Edges */}
          {graph.edges.map((edge, idx) => {
            const from = nodeMap.get(edge.from);
            const to = nodeMap.get(edge.to);
            if (!from || !to) return null;
            const midX = (from.x + to.x) / 2 + (edge.labelOffsetX ?? 0);
            const midY = (from.y + to.y) / 2 + (edge.labelOffsetY ?? 0);
            return (
              <g key={`${edge.from}-${edge.to}-${idx}`}>
                <line
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  strokeWidth={edge.highlight ? 3.5 : 2}
                  strokeLinecap="round"
                  markerEnd={
                    edge.directed
                      ? edge.highlight
                        ? "url(#arrow-highlight)"
                        : "url(#arrow-normal)"
                      : undefined
                  }
                  className={
                    edge.highlight
                      ? "stroke-emerald-500 dark:stroke-emerald-400"
                      : "stroke-slate-400 dark:stroke-slate-500"
                  }
                />
                {edge.weight !== undefined && (
                  <g transform={`translate(${midX}, ${midY})`}>
                    <rect
                      x={-11}
                      y={-10}
                      width={22}
                      height={19}
                      rx={6}
                      className={
                        edge.highlight
                          ? "fill-emerald-100 stroke-emerald-500 dark:fill-emerald-950 dark:stroke-emerald-400"
                          : "fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-600"
                      }
                      strokeWidth={1.2}
                    />
                    <text
                      x={0}
                      y={3.5}
                      textAnchor="middle"
                      className={
                        edge.highlight
                          ? "fill-emerald-800 text-[11px] font-bold dark:fill-emerald-200"
                          : "fill-slate-700 text-[11px] font-semibold dark:fill-slate-200"
                      }
                    >
                      {edge.weight}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Nodes */}
          {graph.nodes.map((node) => {
            const fillClass =
              node.highlight === "start"
                ? "fill-indigo-600 stroke-indigo-200 dark:fill-indigo-500 dark:stroke-indigo-900"
                : node.highlight === "end"
                ? "fill-rose-600 stroke-rose-200 dark:fill-rose-500 dark:stroke-rose-900"
                : node.highlight === "active"
                ? "fill-emerald-600 stroke-emerald-200 dark:fill-emerald-500 dark:stroke-emerald-900"
                : "fill-sky-600 stroke-white dark:fill-sky-500 dark:stroke-slate-900";

            return (
              <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
                <circle r={17} strokeWidth={2.5} className={fillClass} />
                <text
                  x={0}
                  y={4.5}
                  textAnchor="middle"
                  className="fill-white text-[13px] font-bold"
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
