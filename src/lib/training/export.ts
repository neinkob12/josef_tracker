import type { Plan } from "./types";
import { getExerciseById } from "./store";

function downloadFile(filename: string, content: string, mime: string): void {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9äöüß]+/gi, "-")
    .replace(/^-+|-+$/g, "") || "plan";
}

export function exportPlanAsJson(plan: Plan): void {
  downloadFile(`${slugify(plan.name)}.json`, JSON.stringify(plan, null, 2), "application/json");
}

function csvEscape(value: string): string {
  if (/[",\n]/.test(value)) return `"${value.replace(/"/g, '""')}"`;
  return value;
}

export function exportPlanAsCsv(plan: Plan): void {
  const rows: string[][] = [
    ["Week", "Day", "Exercise", "PrimaryMuscle", "MovementPattern", "Plane", "Functions"],
  ];
  for (const week of plan.weeks) {
    for (const day of week.days) {
      for (const exId of day.exerciseIds) {
        const ex = getExerciseById(exId);
        if (!ex) continue;
        rows.push([
          String(week.weekIndex + 1),
          day.title,
          ex.name,
          ex.primaryMuscles.join(" / "),
          ex.movementPattern,
          ex.plane,
          ex.functions.join(" / "),
        ]);
      }
    }
  }
  const csv = rows.map((r) => r.map(csvEscape).join(",")).join("\n");
  downloadFile(`${slugify(plan.name)}.csv`, csv, "text/csv;charset=utf-8");
}
