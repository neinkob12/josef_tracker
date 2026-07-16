import { AlertTriangle, Info } from "lucide-react";
import type { Day } from "@/lib/training/types";
import { PLANE_LABELS, functionLabel, muscleLabel, patternLabel } from "@/lib/training/types";
import { analyzeMuscleInDay } from "@/lib/training/analysis";
import { analyzeDay } from "@/lib/training/analysis";
import { Badge } from "./ui";

export function RedundancyWarnings({ day }: { day: Day }) {
  const warnings = analyzeDay(day);
  if (warnings.length === 0) return null;
  return (
    <div className="mt-4 space-y-1.5 rounded-xl border border-amber-500/30 bg-amber-500/5 p-3">
      <p className="text-xs font-medium uppercase tracking-wide text-amber-500">
        Redundanz-Analyse
      </p>
      <ul className="space-y-1">
        {warnings.map((w, i) => (
          <li key={i} className="flex items-start gap-1.5 text-xs">
            {w.severity === "warn" ? (
              <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
            ) : (
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground" />
            )}
            <span className={w.severity === "warn" ? "text-foreground" : "text-muted-foreground"}>
              {w.message}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function MuscleTargetOverview({ day }: { day: Day }) {
  const targets = day.targetMuscles ?? [];
  if (targets.length === 0) return null;

  return (
    <div className="mt-4 rounded-xl border border-border p-3">
      <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
        Ziel-Muskel-Abdeckung
      </p>
      <ul className="space-y-3">
        {targets.map((muscleId) => {
          const rep = analyzeMuscleInDay(day, muscleId);
          const total = rep.exercises.length;
          const covered = total > 0;
          return (
            <li
              key={muscleId}
              className={`rounded-lg p-2.5 ${
                covered ? "bg-muted/60" : "border border-dashed border-amber-500/40 bg-amber-500/5"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-medium">{muscleLabel(muscleId)}</p>
                <div className="flex flex-wrap gap-1">
                  <Badge variant={rep.primaryCount > 0 ? "primary" : "muted"}>
                    primär: {rep.primaryCount}
                  </Badge>
                  <Badge variant="muted">sekundär: {rep.secondaryCount}</Badge>
                </div>
              </div>
              {!covered ? (
                <p className="mt-1 text-xs text-amber-500">
                  Keine Übung an diesem Tag trifft diesen Muskel.
                </p>
              ) : (
                <div className="mt-2 space-y-1.5 text-xs">
                  <div className="flex flex-wrap gap-1">
                    {Object.entries(rep.planes).map(([p, c]) => (
                      <Badge key={p} variant="neutral">
                        {PLANE_LABELS[p]}: {c}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {Object.entries(rep.patterns).map(([p, c]) => (
                      <Badge key={p} variant="muted">
                        {patternLabel(p)}: {c}
                      </Badge>
                    ))}
                  </div>
                  {Object.keys(rep.functions).length > 0 && (
                    <p className="text-muted-foreground">
                      Funktionen:{" "}
                      {Object.entries(rep.functions)
                        .map(([fn, c]) => `${functionLabel(fn)} (${c})`)
                        .join(", ")}
                    </p>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
