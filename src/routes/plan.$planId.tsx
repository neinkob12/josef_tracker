import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, Copy, FileDown, FileJson, FileText } from "lucide-react";
import type { Plan } from "@/lib/training/types";
import { GOAL_LABELS } from "@/lib/training/types";
import {
  duplicateDayInPlan,
  duplicateWeekInPlan,
  getAllExercises,
  loadPlans,
  upsertPlan,
} from "@/lib/training/store";
import { exportPlanAsCsv, exportPlanAsJson } from "@/lib/training/export";
import { exportPlanAsPdf } from "@/lib/training/pdf";
import { AppLayout, Badge, Button } from "@/components/training/ui";
import { DayCard } from "@/components/training/DayCard";

export const Route = createFileRoute("/plan/$planId")({
  head: () => ({
    meta: [
      { title: "Plan-Editor — Training Plan Designer" },
      { name: "description", content: "Bearbeite deinen Trainingsplan Woche für Woche." },
    ],
  }),
  component: PlanEditor,
});

function PlanEditor() {
  const { planId } = Route.useParams();
  const [plan, setPlan] = useState<Plan | null | undefined>(undefined);
  const [weekIndex, setWeekIndex] = useState(0);
  const allExercises = useMemo(() => getAllExercises(), []);

  useEffect(() => {
    const found = loadPlans().find((p) => p.id === planId) ?? null;
    setPlan(found);
    setWeekIndex(0);
  }, [planId]);

  const refresh = () => {
    const found = loadPlans().find((p) => p.id === planId) ?? null;
    setPlan(found);
  };

  const updatePlan = (updater: (prev: Plan) => Plan) => {
    setPlan((prev) => {
      if (!prev) return prev;
      const next = updater(prev);
      upsertPlan(next);
      return next;
    });
  };

  const updateDay = (
    dayIndex: number,
    updater: (day: Plan["weeks"][0]["days"][0]) => Plan["weeks"][0]["days"][0],
  ) => {
    updatePlan((prev) => ({
      ...prev,
      weeks: prev.weeks.map((w) =>
        w.weekIndex === weekIndex
          ? { ...w, days: w.days.map((d) => (d.dayIndex === dayIndex ? updater(d) : d)) }
          : w,
      ),
    }));
  };

  if (plan === undefined) {
    return (
      <AppLayout>
        <p className="text-sm text-muted-foreground">Plan wird geladen …</p>
      </AppLayout>
    );
  }

  if (plan === null) {
    return (
      <AppLayout>
        <div className="rounded-2xl border border-dashed border-border p-12 text-center">
          <p className="text-lg font-medium">Plan nicht gefunden</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Dieser Plan existiert nicht (mehr) in deinem Browser-Speicher.
          </p>
          <div className="mt-5">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <ArrowLeft className="h-4 w-4" /> Zur Übersicht
            </Link>
          </div>
        </div>
      </AppLayout>
    );
  }

  const currentWeek = plan.weeks[weekIndex];

  const handleDuplicateDay = (dayIndex: number) => {
    duplicateDayInPlan(plan.id, weekIndex, dayIndex);
    refresh();
  };

  const handleDuplicateWeek = () => {
    duplicateWeekInPlan(plan.id, weekIndex);
    refresh();
  };

  return (
    <AppLayout>
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <Link
            to="/"
            className="mb-2 inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" /> Alle Pläne
          </Link>
          <h1 className="flex flex-wrap items-center gap-3 text-3xl font-bold tracking-tight">
            {plan.name}
            <Badge variant={plan.goal === "strength" ? "primary" : "success"}>
              {GOAL_LABELS[plan.goal]}
            </Badge>
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {plan.durationWeeks} {plan.durationWeeks === 1 ? "Woche" : "Wochen"} ·{" "}
            {currentWeek?.days.length ?? 0} Trainingstage pro Woche
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" onClick={() => exportPlanAsPdf(plan)}>
            <FileText className="h-4 w-4" /> PDF
          </Button>
          <Button variant="secondary" onClick={() => exportPlanAsJson(plan)}>
            <FileJson className="h-4 w-4" /> JSON
          </Button>
          <Button variant="secondary" onClick={() => exportPlanAsCsv(plan)}>
            <FileDown className="h-4 w-4" /> CSV
          </Button>
        </div>
      </div>

      <div className="mb-6 flex flex-wrap items-center gap-2">
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {plan.weeks.map((w) => (
            <button
              key={w.weekIndex}
              type="button"
              onClick={() => setWeekIndex(w.weekIndex)}
              className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                w.weekIndex === weekIndex
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              Woche {w.weekIndex + 1}
            </button>
          ))}
        </div>
        <Button variant="secondary" onClick={handleDuplicateWeek}>
          <Copy className="h-4 w-4" /> Woche duplizieren
        </Button>
      </div>

      {currentWeek && (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {currentWeek.days.map((day) => (
            <DayCard
              key={`${weekIndex}-${day.dayIndex}`}
              day={day}
              allExercises={allExercises}
              onTitleChange={(title) => updateDay(day.dayIndex, (d) => ({ ...d, title }))}
              onAddExercise={(exId) =>
                updateDay(day.dayIndex, (d) => ({ ...d, exerciseIds: [...d.exerciseIds, exId] }))
              }
              onRemoveExercise={(index) =>
                updateDay(day.dayIndex, (d) => ({
                  ...d,
                  exerciseIds: d.exerciseIds.filter((_, i) => i !== index),
                }))
              }
              onTargetMusclesChange={(ids) =>
                updateDay(day.dayIndex, (d) => ({ ...d, targetMuscles: ids }))
              }
              onDuplicate={() => handleDuplicateDay(day.dayIndex)}
            />
          ))}
        </div>
      )}
    </AppLayout>
  );
}
