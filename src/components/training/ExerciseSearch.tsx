import { useMemo, useRef, useState } from "react";
import { Plus, Search } from "lucide-react";
import type { Exercise } from "@/lib/training/types";
import { muscleLabel, patternLabel, PLANE_LABELS } from "@/lib/training/types";

export function ExerciseSearch({
  exercises,
  onSelect,
}: {
  exercises: Exercise[];
  onSelect: (exerciseId: string) => void;
}) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return exercises
      .filter((ex) => {
        const haystack = [
          ex.name,
          ex.movementPattern,
          patternLabel(ex.movementPattern),
          ...ex.primaryMuscles,
          ...ex.primaryMuscles.map(muscleLabel),
          ...ex.secondaryMuscles.map(muscleLabel),
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(q);
      })
      .slice(0, 8);
  }, [query, exercises]);

  return (
    <div className="relative">
      <div className="flex items-center gap-2 rounded-xl bg-muted px-3 py-2">
        <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          placeholder="Übung suchen (Name, Muskel, Muster) …"
          className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        />
      </div>
      {open && results.length > 0 && (
        <ul className="absolute left-0 right-0 top-full z-30 mt-2 max-h-80 overflow-auto rounded-xl border border-border bg-popover p-1 shadow-card">
          {results.map((ex) => (
            <li key={ex.id}>
              <button
                type="button"
                onMouseDown={(e) => {
                  e.preventDefault();
                  onSelect(ex.id);
                  setQuery("");
                  setOpen(false);
                  inputRef.current?.focus();
                }}
                className="flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-accent"
              >
                <span>
                  <span className="block font-medium">{ex.name}</span>
                  <span className="block text-xs text-muted-foreground">
                    {ex.primaryMuscles.map(muscleLabel).join(", ")} · {patternLabel(ex.movementPattern)} ·{" "}
                    {PLANE_LABELS[ex.plane]}
                  </span>
                </span>
                <Plus className="h-4 w-4 shrink-0 text-primary" />
              </button>
            </li>
          ))}
        </ul>
      )}
      {open && query.trim() && results.length === 0 && (
        <div className="absolute left-0 right-0 top-full z-30 mt-2 rounded-xl border border-border bg-popover px-3 py-2 text-sm text-muted-foreground shadow-card">
          Keine Übung gefunden.
        </div>
      )}
    </div>
  );
}
