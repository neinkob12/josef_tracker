import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Dumbbell, Flame } from "lucide-react";
import { createEmptyPlan, upsertPlan } from "@/lib/training/store";
import { AppLayout, Button } from "@/components/training/ui";

export const Route = createFileRoute("/plan/new")({
  head: () => ({
    meta: [
      { title: "Neuer Plan — Training Plan Designer" },
      { name: "description", content: "Erstelle einen neuen Kraftrainingsplan für Stärke oder Hypertrophie." },
    ],
  }),
  component: NewPlan,
});

function NewPlan() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [goal, setGoal] = useState<"strength" | "hypertrophy">("strength");
  const [weeks, setWeeks] = useState(4);
  const [daysPerWeek, setDaysPerWeek] = useState(6);
  const [errors, setErrors] = useState<{ name?: string; weeks?: string }>({});

  const handleCreate = () => {
    const errs: typeof errors = {};
    if (!name.trim()) errs.name = "Bitte gib einen Plannamen ein.";
    if (!Number.isFinite(weeks) || weeks < 1 || weeks > 52)
      errs.weeks = "Dauer muss zwischen 1 und 52 Wochen liegen.";
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const plan = createEmptyPlan(name.trim(), goal, weeks, daysPerWeek);
    upsertPlan(plan);
    navigate({ to: "/plan/$planId", params: { planId: plan.id } });
  };

  return (
    <AppLayout>
      <div className="mx-auto max-w-xl">
        <h1 className="text-3xl font-bold tracking-tight">Neuer Plan</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Lege Ziel, Dauer und Trainingsfrequenz fest.
        </p>

        <div className="mt-8 space-y-6 rounded-2xl bg-card p-6 shadow-card">
          <div>
            <label htmlFor="plan-name" className="mb-1.5 block text-sm font-medium">
              Planname
            </label>
            <input
              id="plan-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="z. B. Frühjahrsblock 2026"
              className="w-full rounded-xl bg-muted px-3 py-2.5 text-sm outline-none ring-ring transition-shadow placeholder:text-muted-foreground focus:ring-2"
            />
            {errors.name && <p className="mt-1.5 text-sm text-destructive">{errors.name}</p>}
          </div>

          <div>
            <span className="mb-1.5 block text-sm font-medium">Trainingsziel</span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setGoal("strength")}
                className={`flex flex-col items-start gap-1 rounded-xl border p-4 text-left transition-colors ${
                  goal === "strength"
                    ? "border-primary bg-primary/10"
                    : "border-border bg-muted/40 hover:bg-muted"
                }`}
              >
                <Dumbbell className={`h-5 w-5 ${goal === "strength" ? "text-primary" : "text-muted-foreground"}`} />
                <span className="text-sm font-semibold">Stärke</span>
                <span className="text-xs text-muted-foreground">
                  Bewegungsmuster-Fokus, Compounds, 4–8 Wdh.
                </span>
              </button>
              <button
                type="button"
                onClick={() => setGoal("hypertrophy")}
                className={`flex flex-col items-start gap-1 rounded-xl border p-4 text-left transition-colors ${
                  goal === "hypertrophy"
                    ? "border-primary bg-primary/10"
                    : "border-border bg-muted/40 hover:bg-muted"
                }`}
              >
                <Flame className={`h-5 w-5 ${goal === "hypertrophy" ? "text-primary" : "text-muted-foreground"}`} />
                <span className="text-sm font-semibold">Hypertrophie</span>
                <span className="text-xs text-muted-foreground">
                  Muskel + Funktion, mehr Isolation, 8–15 Wdh.
                </span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="plan-weeks" className="mb-1.5 block text-sm font-medium">
                Dauer (Wochen)
              </label>
              <input
                id="plan-weeks"
                type="number"
                min={1}
                max={52}
                value={weeks}
                onChange={(e) => setWeeks(Number(e.target.value))}
                className="w-full rounded-xl bg-muted px-3 py-2.5 text-sm outline-none ring-ring transition-shadow focus:ring-2"
              />
              {errors.weeks && <p className="mt-1.5 text-sm text-destructive">{errors.weeks}</p>}
            </div>
            <div>
              <label htmlFor="plan-days" className="mb-1.5 block text-sm font-medium">
                Trainingstage/Woche
              </label>
              <select
                id="plan-days"
                value={daysPerWeek}
                onChange={(e) => setDaysPerWeek(Number(e.target.value))}
                className="w-full rounded-xl bg-muted px-3 py-2.5 text-sm outline-none ring-ring transition-shadow focus:ring-2"
              >
                {[3, 4, 5, 6, 7].map((d) => (
                  <option key={d} value={d}>
                    {d} Tage
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex gap-2 pt-2">
            <Button onClick={handleCreate} className="flex-1">
              Plan erstellen
            </Button>
            <Button variant="secondary" onClick={() => navigate({ to: "/" })}>
              Abbrechen
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
