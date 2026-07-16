import { useState } from "react";
import { Copy, X } from "lucide-react";
import type { Day, Exercise } from "@/lib/training/types";
import { muscleLabel, patternLabel, PLANE_LABELS } from "@/lib/training/types";
import { getExerciseById } from "@/lib/training/store";
import { ExerciseSearch } from "./ExerciseSearch";
import { MusclePicker } from "./MusclePicker";
import { MuscleTargetOverview, RedundancyWarnings } from "./DayInsights";
import { Badge, Button } from "./ui";

export function DayCard({
  day,
  allExercises,
  onTitleChange,
  onAddExercise,
  onRemoveExercise,
  onTargetMusclesChange,
  onDuplicate,
}: {
  day: Day;
  allExercises: Exercise[];
  onTitleChange: (title: string) => void;
  onAddExercise: (exerciseId: string) => void;
  onRemoveExercise: (index: number) => void;
  onTargetMusclesChange: (ids: string[]) => void;
  onDuplicate: () => void;
}) {
  const [title, setTitle] = useState(day.title);
  const exercises = day.exerciseIds
    .map((id) => getExerciseById(id))
    .filter((ex): ex is Exercise => Boolean(ex));

  const planeCounts: Record<string, number> = {};
  const patternCounts: Record<string, number> = {};
  for (const ex of exercises) {
    planeCounts[ex.plane] = (planeCounts[ex.plane] ?? 0) + 1;
    patternCounts[ex.movementPattern] = (patternCounts[ex.movementPattern] ?? 0) + 1;
  }

  return (
    <div className="rounded-2xl bg-card p-5 shadow-card">
      <div className="mb-4 flex items-center gap-2">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onBlur={() => {
            const t = title.trim() || `Tag ${day.dayIndex + 1}`;
            setTitle(t);
            onTitleChange(t);
          }}
          aria-label="Titel des Trainingstags"
          className="w-full rounded-lg bg-transparent text-lg font-semibold tracking-tight outline-none transition-colors focus:bg-muted focus:px-2 focus:py-1"
        />
        <button
          type="button"
          onClick={onDuplicate}
          aria-label="Tag duplizieren"
          title="Tag duplizieren"
          className="shrink-0 rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        >
          <Copy className="h-4 w-4" />
        </button>
      </div>

      <div className="mb-4">
        <MusclePicker
          selected={day.targetMuscles ?? []}
          onChange={onTargetMusclesChange}
        />
      </div>

      {exercises.length === 0 ? (
        <p className="mb-4 text-sm text-muted-foreground">
          Noch keine Übungen — füge unten welche über die Suche hinzu.
        </p>
      ) : (
        <ul className="mb-4 space-y-2">
          {exercises.map((ex, i) => (
            <li
              key={`${ex.id}-${i}`}
              className="flex items-start justify-between gap-2 rounded-xl bg-muted/60 px-3 py-2.5"
            >
              <div className="min-w-0">
                <p className="text-sm font-medium">{ex.name}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {ex.primaryMuscles.map(muscleLabel).join(", ")} · {patternLabel(ex.movementPattern)} ·{" "}
                  {PLANE_LABELS[ex.plane]}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onRemoveExercise(i)}
                aria-label={`${ex.name} entfernen`}
                className="mt-0.5 shrink-0 rounded-full p-1 text-muted-foreground transition-colors hover:bg-destructive/15 hover:text-destructive"
              >
                <X className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      )}

      <ExerciseSearch exercises={allExercises} onSelect={onAddExercise} />

      {exercises.length > 0 && (
        <div className="mt-4 rounded-xl border border-border p-3">
          <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Ebenen-Verteilung
          </p>
          <div className="flex flex-wrap gap-1.5">
            {(["sagittal", "frontal", "transverse"] as const).map((p) => (
              <Badge key={p} variant={planeCounts[p] ? "primary" : "muted"}>
                {PLANE_LABELS[p]}: {planeCounts[p] ?? 0}
              </Badge>
            ))}
          </div>
          <p className="mb-2 mt-3 text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Bewegungsmuster
          </p>
          <div className="flex flex-wrap gap-1.5">
            {Object.entries(patternCounts).map(([pattern, count]) => (
              <Badge key={pattern} variant="neutral">
                {patternLabel(pattern)}: {count}
              </Badge>
            ))}
          </div>
        </div>
      )}

      <RedundancyWarnings day={day} />
      <MuscleTargetOverview day={day} />
    </div>
  );
}

/** Kleines Utility für Duplizieren-Buttons oberhalb (Woche). */
export function DuplicateWeekButton({ onClick }: { onClick: () => void }) {
  return (
    <Button variant="secondary" onClick={onClick}>
      <Copy className="h-4 w-4" /> Woche duplizieren
    </Button>
  );
}
