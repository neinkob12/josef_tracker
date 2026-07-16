import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Check } from "lucide-react";
import type { Exercise } from "@/lib/training/types";
import {
  FUNCTION_LABELS,
  GOAL_LABELS,
  MUSCLES,
  PATTERN_LABELS,
  PLANE_LABELS,
} from "@/lib/training/types";
import { addCustomExercise } from "@/lib/training/store";
import { AppLayout, Button } from "@/components/training/ui";

export const Route = createFileRoute("/library/new")({
  head: () => ({
    meta: [
      { title: "Eigene Übung anlegen — Training Plan Designer" },
      { name: "description", content: "Erstelle eine eigene Kraftübung mit Muskeln, Muster, Ebene und Funktionen." },
    ],
  }),
  component: NewExercise,
});

type FormState = {
  name: string;
  primary: string[];
  secondary: string[];
  pattern: string;
  plane: Exercise["plane"];
  type: Exercise["type"];
  goals: ("strength" | "hypertrophy")[];
  functions: string[];
};

const EMPTY: FormState = {
  name: "",
  primary: [],
  secondary: [],
  pattern: "isolation",
  plane: "sagittal",
  type: "isolation",
  goals: ["hypertrophy"],
  functions: [],
};

function NewExercise() {
  const navigate = useNavigate();
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const toggle = <T,>(list: T[], value: T): T[] =>
    list.includes(value) ? list.filter((v) => v !== value) : [...list, value];

  const handleSave = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim() || form.name.trim().length < 3)
      errs.name = "Bitte mindestens 3 Zeichen.";
    if (form.name.trim().length > 80) errs.name = "Maximal 80 Zeichen.";
    if (form.primary.length === 0) errs.primary = "Mindestens ein primärer Muskel.";
    if (form.goals.length === 0) errs.goals = "Mindestens ein Ziel wählen.";
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const id = `custom-${crypto.randomUUID().slice(0, 8)}`;
    const ex: Exercise = {
      id,
      name: form.name.trim(),
      primaryMuscles: form.primary,
      secondaryMuscles: form.secondary.filter((s) => !form.primary.includes(s)),
      movementPattern: form.pattern,
      plane: form.plane,
      type: form.type,
      goalTags: form.goals,
      functions: form.functions,
      isCustom: true,
    };
    addCustomExercise(ex);
    navigate({ to: "/library" });
  };

  const chip = (active: boolean) =>
    `inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium transition-colors ${
      active ? "bg-primary/15 text-primary" : "bg-muted text-muted-foreground hover:bg-secondary"
    }`;

  const groups = Array.from(new Set(MUSCLES.map((m) => m.group)));

  return (
    <AppLayout>
      <div className="mx-auto max-w-2xl">
        <button
          type="button"
          onClick={() => navigate({ to: "/library" })}
          className="mb-2 inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Zurück zur Bibliothek
        </button>
        <h1 className="text-3xl font-bold tracking-tight">Eigene Übung anlegen</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Wird in deinem Browser gespeichert und sofort in Suche & Bibliothek verfügbar.
        </p>

        <div className="mt-6 space-y-6 rounded-2xl bg-card p-6 shadow-card">
          <div>
            <label htmlFor="ex-name" className="mb-1.5 block text-sm font-medium">
              Name
            </label>
            <input
              id="ex-name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="z. B. Kabel-Crossover (hoch nach tief)"
              maxLength={80}
              className="w-full rounded-xl bg-muted px-3 py-2.5 text-sm outline-none ring-ring focus:ring-2"
            />
            {errors.name && <p className="mt-1.5 text-sm text-destructive">{errors.name}</p>}
          </div>

          <div>
            <span className="mb-1.5 block text-sm font-medium">Primäre Muskeln</span>
            {groups.map((group) => (
              <div key={group} className="mb-2">
                <p className="mb-1 text-xs uppercase tracking-wide text-muted-foreground">{group}</p>
                <div className="flex flex-wrap gap-1.5">
                  {MUSCLES.filter((m) => m.group === group).map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setForm({ ...form, primary: toggle(form.primary, m.id) })}
                      className={chip(form.primary.includes(m.id))}
                    >
                      {form.primary.includes(m.id) && <Check className="h-3 w-3" />}
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}
            {errors.primary && <p className="mt-1 text-sm text-destructive">{errors.primary}</p>}
          </div>

          <div>
            <span className="mb-1.5 block text-sm font-medium">
              Sekundäre Muskeln <span className="text-muted-foreground">(optional)</span>
            </span>
            <div className="flex flex-wrap gap-1.5">
              {MUSCLES.filter((m) => !form.primary.includes(m.id)).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setForm({ ...form, secondary: toggle(form.secondary, m.id) })}
                  className={chip(form.secondary.includes(m.id))}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="ex-pattern" className="mb-1.5 block text-sm font-medium">
                Bewegungsmuster
              </label>
              <select
                id="ex-pattern"
                value={form.pattern}
                onChange={(e) => setForm({ ...form, pattern: e.target.value })}
                className="w-full rounded-xl bg-muted px-3 py-2.5 text-sm outline-none ring-ring focus:ring-2"
              >
                {Object.entries(PATTERN_LABELS).map(([id, label]) => (
                  <option key={id} value={id}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="ex-plane" className="mb-1.5 block text-sm font-medium">
                Ebene
              </label>
              <select
                id="ex-plane"
                value={form.plane}
                onChange={(e) => setForm({ ...form, plane: e.target.value as Exercise["plane"] })}
                className="w-full rounded-xl bg-muted px-3 py-2.5 text-sm outline-none ring-ring focus:ring-2"
              >
                {Object.entries(PLANE_LABELS).map(([id, label]) => (
                  <option key={id} value={id}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="ex-type" className="mb-1.5 block text-sm font-medium">
                Typ
              </label>
              <select
                id="ex-type"
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value as Exercise["type"] })}
                className="w-full rounded-xl bg-muted px-3 py-2.5 text-sm outline-none ring-ring focus:ring-2"
              >
                <option value="compound">Compound</option>
                <option value="isolation">Isolation</option>
              </select>
            </div>
          </div>

          <div>
            <span className="mb-1.5 block text-sm font-medium">Trainingsziele</span>
            <div className="flex flex-wrap gap-1.5">
              {(["strength", "hypertrophy"] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setForm({ ...form, goals: toggle(form.goals, g) })}
                  className={chip(form.goals.includes(g))}
                >
                  {GOAL_LABELS[g]}
                </button>
              ))}
            </div>
            {errors.goals && <p className="mt-1 text-sm text-destructive">{errors.goals}</p>}
          </div>

          <div>
            <span className="mb-1.5 block text-sm font-medium">
              Funktionen <span className="text-muted-foreground">(optional)</span>
            </span>
            <div className="flex flex-wrap gap-1.5">
              {Object.entries(FUNCTION_LABELS).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setForm({ ...form, functions: toggle(form.functions, id) })}
                  className={chip(form.functions.includes(id))}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-2 pt-2">
            <Button onClick={handleSave} className="flex-1">
              Übung speichern
            </Button>
            <Button variant="secondary" onClick={() => navigate({ to: "/library" })}>
              Abbrechen
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
