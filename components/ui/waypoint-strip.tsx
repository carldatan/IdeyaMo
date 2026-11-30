"use client";

import { useState } from "react";
import type { ProjectIdea } from "@/lib/types";

export function WaypointStrip({
  plan,
  runKey,
}: {
  plan: ProjectIdea["plan"];
  runKey: string;
}) {
  const [open, setOpen] = useState<number[]>([0]);

  function toggle(index: number) {
    setOpen((current) =>
      current.includes(index)
        ? current.filter((item) => item !== index)
        : [...current, index],
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <h3 className="font-display text-lg font-semibold uppercase tracking-wide text-ink">
        Waypoints
      </h3>
      <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4">
        {plan.map((phase, index) => {
          const expanded = open.includes(index);
          const panelId = `waypoint-${runKey}-${index}`;
          return (
            <div
              key={`${runKey}-${phase.phase}`}
              className={`waypoint-in flex flex-col gap-3 pb-4 ${
                index < plan.length - 1 ? "border-b border-rule md:border-b-0" : ""
              }`}
              style={{ animationDelay: `${index * 70}ms` }}
            >
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => toggle(index)}
                className="flex w-full items-start gap-3 text-left"
              >
                <span
                  className={`tabular flex h-10 w-10 shrink-0 items-center justify-center border text-sm font-bold ${
                    expanded
                      ? "border-route-deep bg-route-deep text-paper"
                      : "border-route bg-paper text-route-deep"
                  }`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0 pt-0.5">
                  <span className="block font-display text-sm font-semibold uppercase leading-tight tracking-wide text-ink">
                    {phase.phase}
                  </span>
                  {!expanded && phase.tasks[0] && (
                    <span className="mt-1 block truncate text-xs text-ink-soft">
                      {phase.tasks[0]}
                    </span>
                  )}
                </span>
              </button>
              {expanded && (
                <ul
                  id={panelId}
                  className="ml-[3.25rem] list-inside list-disc space-y-1 text-sm text-ink-soft"
                >
                  {phase.tasks.map((task) => (
                    <li key={task}>{task}</li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
