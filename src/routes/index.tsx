import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { CalendarDays, Copy, Plus, Target, Trash2 } from "lucide-react";
import type { Plan } from "@/lib/training/types";
import { GOAL_LABELS } from "@/lib/training/types";
import { deletePlan, duplicatePlan, loadPlans } from "@/lib/training/store";
import { AppLayout, Badge, Button } from "@/components/training/ui";

export const Route = createFileRoute("/")({
  component: Dashboard,
});

function Dashboard() {
  const navigate = useNavigate();
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setPlans(loadPlans());
    setLoaded(true);
  }, []);

  const handleDelete = (id: string) => {
    if (!window.confirm("Diesen Plan wirklich löschen?")) return;
    deletePlan(id);
    setPlans(loadPlans());
  };

  const handleDuplicate = (id: string) => {
    duplicatePlan(id);
    setPlans(loadPlans());
  };

  return (
    <AppLayout>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Deine Trainingspläne</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Wissenschaftlich fundierte Kraftplan-Programmierung für Stärke und Hypertrophie.
          </p>
        </div>
        <Button onClick={() => navigate({ to: "/plan/new" })}>
          <Plus className="h-4 w-4" /> Neuer Plan
        </Button>
      </div>

      {loaded && plans.length === 0 && (
        <div className="rounded-2xl border border-dashed border-border p-12 text-center">
          <p className="text-lg font-medium">Noch keine Pläne</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Erstelle deinen ersten Plan und wähle zwischen Stärke- und Hypertrophie-Programmierung.
          </p>
          <div className="mt-5">
            <Button onClick={() => navigate({ to: "/plan/new" })}>
              <Plus className="h-4 w-4" /> Ersten Plan erstellen
            </Button>
          </div>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {plans.map((plan) => (
          <div key={plan.id} className="flex flex-col rounded-2xl bg-card p-5 shadow-card">
            <div className="mb-3 flex items-start justify-between gap-2">
              <h2 className="text-lg font-semibold leading-tight">{plan.name}</h2>
              <Badge variant={plan.goal === "strength" ? "primary" : "success"}>
                <Target className="mr-1 h-3 w-3" />
                {GOAL_LABELS[plan.goal]}
              </Badge>
            </div>
            <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <CalendarDays className="h-4 w-4" />
              {plan.durationWeeks} {plan.durationWeeks === 1 ? "Woche" : "Wochen"} ·{" "}
              {plan.weeks[0]?.days.length ?? 0} Tage/Woche
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Erstellt am {new Date(plan.createdAt).toLocaleDateString("de-DE")}
            </p>
            <div className="mt-4 flex flex-wrap gap-2 border-t border-border pt-4">
              <Link
                to="/plan/$planId"
                params={{ planId: plan.id }}
                className="inline-flex items-center justify-center rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Öffnen
              </Link>
              <Button variant="secondary" onClick={() => handleDuplicate(plan.id)}>
                <Copy className="h-4 w-4" /> Duplizieren
              </Button>
              <Button variant="destructive" onClick={() => handleDelete(plan.id)}>
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </AppLayout>
  );
}
