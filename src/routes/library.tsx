import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Plus, Search, Trash2 } from "lucide-react";
import type { Exercise } from "@/lib/training/types";
import {
  GOAL_LABELS,
  MUSCLES,
  PATTERN_LABELS,
  PLANE_LABELS,
  functionLabel,
  muscleLabel,
  patternLabel,
} from "@/lib/training/types";
import { deleteCustomExercise, getAllExercises } from "@/lib/training/store";
import { AppLayout, Badge } from "@/components/training/ui";

export const Route = createFileRoute("/library")({
  head: () => ({
    meta: [
      { title: "Übungs-Bibliothek — Training Plan Designer" },
      {
        name: "description",
        content: "Über 90 Kraftübungen mit Muskeln, Bewegungsmustern, Ebenen und Funktionen durchsuchen und filtern.",
      },
      { property: "og:title", content: "Übungs-Bibliothek — Training Plan Designer" },
      { property: "og:description", content: "Kraftübungen nach Muskel, Bewegungsmuster und Ebene filtern." },
    ],
  }),
  component: Library,
});

const ALL = "all";

function Library() {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [query, setQuery] = useState("");
  const [muscle, setMuscle] = useState(ALL);
  const [pattern, setPattern] = useState(ALL);
  const [plane, setPlane] = useState(ALL);
  const [type, setType] = useState(ALL);
  const [goal, setGoal] = useState(ALL);

  useEffect(() => {
    setExercises(getAllExercises());
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return exercises.filter((ex) => {
      if (q) {
        const haystack = [
          ex.name,
          patternLabel(ex.movementPattern),
          ...ex.primaryMuscles.map(muscleLabel),
          ...ex.secondaryMuscles.map(muscleLabel),
          ...ex.functions.map(functionLabel),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      if (muscle !== ALL && !ex.primaryMuscles.includes(muscle) && !ex.secondaryMuscles.includes(muscle))
        return false;
      if (pattern !== ALL && ex.movementPattern !== pattern) return false;
      if (plane !== ALL && ex.plane !== plane) return false;
      if (type !== ALL && ex.type !== type) return false;
      if (goal !== ALL && !ex.goalTags.includes(goal as "strength" | "hypertrophy")) return false;
      return true;
    });
  }, [exercises, query, muscle, pattern, plane, type, goal]);

  const selectClass =
    "rounded-xl bg-muted px-3 py-2 text-sm outline-none ring-ring transition-shadow focus:ring-2";

  return (
    <AppLayout>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Übungs-Bibliothek</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {exercises.length} Übungen — filterbar nach Muskel, Bewegungsmuster, Ebene, Typ und Ziel.
          </p>
        </div>
        <Link
          to="/library/new"
          className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <Plus className="h-4 w-4" /> Eigene Übung
        </Link>
      </div>

      <div className="mt-6 space-y-3">
        <div className="flex items-center gap-2 rounded-xl bg-muted px-3 py-2.5">
          <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Freitextsuche (Name, Muskel, Funktion) …"
            className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <select value={muscle} onChange={(e) => setMuscle(e.target.value)} className={selectClass} aria-label="Muskel-Filter">
            <option value={ALL}>Alle Muskeln</option>
            {MUSCLES.map((m) => (
              <option key={m.id} value={m.id}>
                {m.group}: {m.label}
              </option>
            ))}
          </select>
          <select value={pattern} onChange={(e) => setPattern(e.target.value)} className={selectClass} aria-label="Bewegungsmuster-Filter">
            <option value={ALL}>Alle Bewegungsmuster</option>
            {Object.entries(PATTERN_LABELS).map(([id, label]) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </select>
          <select value={plane} onChange={(e) => setPlane(e.target.value)} className={selectClass} aria-label="Ebenen-Filter">
            <option value={ALL}>Alle Ebenen</option>
            {Object.entries(PLANE_LABELS).map(([id, label]) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </select>
          <select value={type} onChange={(e) => setType(e.target.value)} className={selectClass} aria-label="Typ-Filter">
            <option value={ALL}>Compound & Isolation</option>
            <option value="compound">Compound</option>
            <option value="isolation">Isolation</option>
          </select>
          <select value={goal} onChange={(e) => setGoal(e.target.value)} className={selectClass} aria-label="Ziel-Filter">
            <option value={ALL}>Beide Ziele</option>
            <option value="strength">Stärke</option>
            <option value="hypertrophy">Hypertrophie</option>
          </select>
        </div>
      </div>

      <p className="mt-6 text-sm text-muted-foreground">
        {filtered.length} {filtered.length === 1 ? "Treffer" : "Treffer"}
      </p>

      <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((ex) => (
          <div key={ex.id} className="rounded-2xl bg-card p-5 shadow-card">
            <div className="flex items-start justify-between gap-2">
              <h2 className="text-base font-semibold leading-snug">{ex.name}</h2>
              <div className="flex items-center gap-1.5">
                {ex.isCustom && <Badge variant="success">eigene Übung</Badge>}
                {ex.isCustom && (
                  <button
                    type="button"
                    onClick={() => {
                      if (!window.confirm(`„${ex.name}“ löschen?`)) return;
                      deleteCustomExercise(ex.id);
                      setExercises(getAllExercises());
                    }}
                    aria-label={`${ex.name} löschen`}
                    className="rounded-full p-1 text-muted-foreground transition-colors hover:bg-destructive/15 hover:text-destructive"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <Badge variant="primary">{patternLabel(ex.movementPattern)}</Badge>
              <Badge variant="neutral">{PLANE_LABELS[ex.plane]}</Badge>
              <Badge variant="muted">{ex.type === "compound" ? "Compound" : "Isolation"}</Badge>
              {ex.goalTags.map((g) => (
                <Badge key={g} variant="muted">
                  {GOAL_LABELS[g]}
                </Badge>
              ))}
            </div>
            <dl className="mt-3 space-y-1.5 text-sm">
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Primär</dt>
                <dd>{ex.primaryMuscles.map(muscleLabel).join(", ")}</dd>
              </div>
              {ex.secondaryMuscles.length > 0 && (
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Sekundär</dt>
                  <dd className="text-muted-foreground">{ex.secondaryMuscles.map(muscleLabel).join(", ")}</dd>
                </div>
              )}
              {ex.functions.length > 0 && (
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Funktionen</dt>
                  <dd className="text-muted-foreground">{ex.functions.map(functionLabel).join(", ")}</dd>
                </div>
              )}
            </dl>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="mt-4 rounded-2xl border border-dashed border-border p-10 text-center text-sm text-muted-foreground">
          Keine Übungen für diese Filterkombination gefunden.
        </div>
      )}
    </AppLayout>
  );
}
