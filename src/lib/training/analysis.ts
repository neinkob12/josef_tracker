import type { Day, Exercise } from "./types";
import { PATTERN_CATEGORY, PATTERN_LABELS, PLANE_LABELS, patternLabel } from "./types";
import { getExerciseById } from "./store";

export interface Warning {
  severity: "info" | "warn";
  message: string;
}

const DOMINANCE_THRESHOLD = 0.7;

export function analyzeDay(day: Day): Warning[] {
  const exercises: Exercise[] = day.exerciseIds
    .map((id) => getExerciseById(id))
    .filter((ex): ex is Exercise => Boolean(ex));

  if (exercises.length < 2) return [];

  const total = exercises.length;
  const planeCounts: Record<string, number> = {};
  const patternCounts: Record<string, number> = {};
  const categoryCounts: Record<string, number> = {};

  for (const ex of exercises) {
    planeCounts[ex.plane] = (planeCounts[ex.plane] ?? 0) + 1;
    patternCounts[ex.movementPattern] = (patternCounts[ex.movementPattern] ?? 0) + 1;
    const cat = PATTERN_CATEGORY[ex.movementPattern] ?? "Sonstige";
    categoryCounts[cat] = (categoryCounts[cat] ?? 0) + 1;
  }

  const warnings: Warning[] = [];

  // Ebenen-Dominanz
  for (const [plane, count] of Object.entries(planeCounts)) {
    const ratio = count / total;
    if (ratio >= DOMINANCE_THRESHOLD && count >= 3) {
      warnings.push({
        severity: "warn",
        message: `Ebenen-Dominanz: ${Math.round(ratio * 100)}% der Übungen liegen in der ${PLANE_LABELS[plane]}-Ebene. Ergänze andere Ebenen für ausgewogene Belastung.`,
      });
    }
  }

  // Bewegungsmuster-Dominanz (einzelnes Pattern)
  for (const [pattern, count] of Object.entries(patternCounts)) {
    const ratio = count / total;
    if (ratio >= DOMINANCE_THRESHOLD && count >= 3) {
      warnings.push({
        severity: "warn",
        message: `Muster-Dominanz: ${Math.round(ratio * 100)}% sind „${patternLabel(pattern)}“.`,
      });
    }
  }

  // Kategorie-Dominanz (Drücken/Ziehen etc.)
  for (const [cat, count] of Object.entries(categoryCounts)) {
    const ratio = count / total;
    if (ratio >= DOMINANCE_THRESHOLD && count >= 3 && cat !== "Isolation") {
      warnings.push({
        severity: "warn",
        message: `Kategorie-Dominanz: ${Math.round(ratio * 100)}% der Übungen fallen in „${cat}“. Prüfe Balance zu Antagonisten.`,
      });
    }
  }

  // Wiederholtes exaktes Bewegungsmuster (>=3x gleiches Pattern)
  for (const [pattern, count] of Object.entries(patternCounts)) {
    if (count >= 3) {
      warnings.push({
        severity: "info",
        message: `„${PATTERN_LABELS[pattern] ?? pattern}“ ${count}× am selben Tag — mögliche Redundanz.`,
      });
    }
  }

  // Fehlender Antagonist: viel Drücken, kein Ziehen (und umgekehrt)
  const push = categoryCounts["Drücken"] ?? 0;
  const pull = categoryCounts["Ziehen"] ?? 0;
  if (push >= 2 && pull === 0) {
    warnings.push({
      severity: "warn",
      message: `${push}× Drücken ohne Zieh-Übung — Antagonist fehlt.`,
    });
  }
  if (pull >= 2 && push === 0) {
    warnings.push({
      severity: "warn",
      message: `${pull}× Ziehen ohne Drück-Übung — Antagonist fehlt.`,
    });
  }

  return warnings;
}

export interface MuscleReport {
  muscleId: string;
  primaryCount: number;
  secondaryCount: number;
  planes: Record<string, number>;
  patterns: Record<string, number>;
  functions: Record<string, number>;
  exercises: Exercise[];
}

export function analyzeMuscleInDay(day: Day, muscleId: string): MuscleReport {
  const exercises: Exercise[] = day.exerciseIds
    .map((id) => getExerciseById(id))
    .filter((ex): ex is Exercise => Boolean(ex));

  const relevant = exercises.filter(
    (ex) => ex.primaryMuscles.includes(muscleId) || ex.secondaryMuscles.includes(muscleId),
  );

  const planes: Record<string, number> = {};
  const patterns: Record<string, number> = {};
  const functions: Record<string, number> = {};

  let primaryCount = 0;
  let secondaryCount = 0;
  for (const ex of relevant) {
    if (ex.primaryMuscles.includes(muscleId)) primaryCount++;
    if (ex.secondaryMuscles.includes(muscleId)) secondaryCount++;
    planes[ex.plane] = (planes[ex.plane] ?? 0) + 1;
    patterns[ex.movementPattern] = (patterns[ex.movementPattern] ?? 0) + 1;
    for (const fn of ex.functions) functions[fn] = (functions[fn] ?? 0) + 1;
  }

  return {
    muscleId,
    primaryCount,
    secondaryCount,
    planes,
    patterns,
    functions,
    exercises: relevant,
  };
}
