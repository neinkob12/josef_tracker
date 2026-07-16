import type { Exercise, Plan } from "./types";
import { EXERCISES } from "./exercises";

const PLANS_KEY = "tpd_plans";
const CUSTOM_EXERCISES_KEY = "tpd_custom_exercises";

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

// ── Pläne ──────────────────────────────────────────────────
export function loadPlans(): Plan[] {
  if (typeof window === "undefined") return [];
  return safeParse<Plan[]>(window.localStorage.getItem(PLANS_KEY), []);
}

export function savePlans(plans: Plan[]): void {
  window.localStorage.setItem(PLANS_KEY, JSON.stringify(plans));
}

export function upsertPlan(plan: Plan): void {
  const plans = loadPlans();
  const idx = plans.findIndex((p) => p.id === plan.id);
  if (idx >= 0) plans[idx] = plan;
  else plans.unshift(plan);
  savePlans(plans);
}

export function deletePlan(id: string): void {
  savePlans(loadPlans().filter((p) => p.id !== id));
}

export function duplicatePlan(id: string): Plan | null {
  const plans = loadPlans();
  const src = plans.find((p) => p.id === id);
  if (!src) return null;
  const copy: Plan = {
    ...structuredClone(src),
    id: crypto.randomUUID(),
    name: `${src.name} (Kopie)`,
    createdAt: new Date().toISOString(),
  };
  plans.unshift(copy);
  savePlans(plans);
  return copy;
}

export function createEmptyPlan(
  name: string,
  goal: Plan["goal"],
  durationWeeks: number,
  daysPerWeek: number,
): Plan {
  return {
    id: crypto.randomUUID(),
    name,
    goal,
    durationWeeks,
    createdAt: new Date().toISOString(),
    weeks: Array.from({ length: durationWeeks }, (_, w) => ({
      weekIndex: w,
      days: Array.from({ length: daysPerWeek }, (_, d) => ({
        dayIndex: d,
        title: `Tag ${d + 1}`,
        exerciseIds: [],
      })),
    })),
  };
}

// ── Übungen ────────────────────────────────────────────────
export function loadCustomExercises(): Exercise[] {
  if (typeof window === "undefined") return [];
  return safeParse<Exercise[]>(window.localStorage.getItem(CUSTOM_EXERCISES_KEY), []);
}

export function saveCustomExercises(list: Exercise[]): void {
  window.localStorage.setItem(CUSTOM_EXERCISES_KEY, JSON.stringify(list));
}

export function addCustomExercise(ex: Exercise): void {
  const list = loadCustomExercises();
  list.unshift({ ...ex, isCustom: true });
  saveCustomExercises(list);
}

export function deleteCustomExercise(id: string): void {
  saveCustomExercises(loadCustomExercises().filter((e) => e.id !== id));
}

export function getAllExercises(): Exercise[] {
  return [...EXERCISES, ...loadCustomExercises()];
}

export function getExerciseById(id: string): Exercise | undefined {
  return getAllExercises().find((e) => e.id === id);
}

// ── Tag / Woche duplizieren ────────────────────────────────
export function duplicateDayInPlan(planId: string, weekIndex: number, dayIndex: number): void {
  const plans = loadPlans();
  const plan = plans.find((p) => p.id === planId);
  if (!plan) return;
  const week = plan.weeks[weekIndex];
  if (!week) return;
  const src = week.days.find((d) => d.dayIndex === dayIndex);
  if (!src) return;
  const nextIndex = Math.max(...week.days.map((d) => d.dayIndex)) + 1;
  week.days.push({
    dayIndex: nextIndex,
    title: `${src.title} (Kopie)`,
    exerciseIds: [...src.exerciseIds],
    targetMuscles: src.targetMuscles ? [...src.targetMuscles] : undefined,
  });
  savePlans(plans);
}

export function duplicateWeekInPlan(planId: string, weekIndex: number): void {
  const plans = loadPlans();
  const plan = plans.find((p) => p.id === planId);
  if (!plan) return;
  const src = plan.weeks[weekIndex];
  if (!src) return;
  const copy = {
    weekIndex: plan.weeks.length,
    days: src.days.map((d) => ({
      dayIndex: d.dayIndex,
      title: d.title,
      exerciseIds: [...d.exerciseIds],
      targetMuscles: d.targetMuscles ? [...d.targetMuscles] : undefined,
    })),
  };
  plan.weeks.push(copy);
  plan.durationWeeks = plan.weeks.length;
  savePlans(plans);
}
