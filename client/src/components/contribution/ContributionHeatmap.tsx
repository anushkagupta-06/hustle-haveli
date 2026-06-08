// client/src/components/contribution/ContributionHeatmap.tsx
"use client";

import React from "react";

interface ContributionHeatmapProps {
  heatmap: Record<string, number> | Array<{ date: string; count: number }>;
}

export function ContributionHeatmap({ heatmap }: ContributionHeatmapProps) {
  const days = Array.isArray(heatmap)
    ? heatmap
    : Object.entries(heatmap ?? {}).map(([date, count]) => ({
        date,
        count,
      }));

  if (days.length === 0) {
    return (
      <div className="rounded-lg border border-slate-800 bg-slate-900/50 p-4">
        <p className="text-sm text-slate-500">No contribution data yet.</p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-slate-800 bg-slate-900/50 p-4">
      <div className="grid grid-rows-7 grid-flow-col gap-1">
        {days.map((d) => (
          <div
            key={d.date}
            title={`${d.date}: ${d.count} contributions`}
            className={`h-3 w-3 rounded-sm ${
              d.count === 0
                ? "bg-slate-800"
                : d.count === 1
                ? "bg-emerald-900"
                : d.count === 2
                ? "bg-emerald-700"
                : "bg-emerald-500"
            }`}
          />
        ))}
      </div>
    </div>
  );
}