import { jsPDF } from "jspdf";
import type { Plan } from "./types";
import { GOAL_LABELS, PLANE_LABELS, muscleLabel, patternLabel } from "./types";
import { getExerciseById } from "./store";

function slugify(name: string): string {
  return (
    name
      .toLowerCase()
      .replace(/[^a-z0-9äöüß]+/gi, "-")
      .replace(/^-+|-+$/g, "") || "plan"
  );
}

export function exportPlanAsPdf(plan: Plan): void {
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 40;
  let y = margin;

  const ensureSpace = (needed: number) => {
    if (y + needed > pageH - margin) {
      doc.addPage();
      y = margin;
    }
  };

  const writeLine = (text: string, size: number, bold = false, color: [number, number, number] = [20, 20, 20]) => {
    doc.setFont("helvetica", bold ? "bold" : "normal");
    doc.setFontSize(size);
    doc.setTextColor(color[0], color[1], color[2]);
    const lines = doc.splitTextToSize(text, pageW - margin * 2) as string[];
    for (const line of lines) {
      ensureSpace(size * 1.25);
      doc.text(line, margin, y);
      y += size * 1.25;
    }
  };

  // Header
  writeLine(plan.name, 20, true);
  writeLine(
    `${GOAL_LABELS[plan.goal]} · ${plan.durationWeeks} ${plan.durationWeeks === 1 ? "Woche" : "Wochen"} · Erstellt ${new Date(plan.createdAt).toLocaleDateString("de-DE")}`,
    10,
    false,
    [110, 110, 110],
  );
  y += 8;

  for (const week of plan.weeks) {
    ensureSpace(40);
    doc.setDrawColor(220, 220, 220);
    doc.line(margin, y, pageW - margin, y);
    y += 12;
    writeLine(`Woche ${week.weekIndex + 1}`, 15, true, [30, 90, 200]);
    y += 2;

    for (const day of week.days) {
      ensureSpace(50);
      writeLine(day.title, 12, true);
      if (day.targetMuscles && day.targetMuscles.length > 0) {
        writeLine(
          `Ziel-Muskeln: ${day.targetMuscles.map(muscleLabel).join(", ")}`,
          9,
          false,
          [120, 120, 120],
        );
      }
      if (day.exerciseIds.length === 0) {
        writeLine("— keine Übungen —", 10, false, [160, 160, 160]);
      } else {
        for (let i = 0; i < day.exerciseIds.length; i++) {
          const ex = getExerciseById(day.exerciseIds[i]);
          if (!ex) continue;
          writeLine(`${i + 1}. ${ex.name}`, 11);
          writeLine(
            `   ${ex.primaryMuscles.map(muscleLabel).join(", ")} · ${patternLabel(ex.movementPattern)} · ${PLANE_LABELS[ex.plane]}`,
            9,
            false,
            [110, 110, 110],
          );
        }
      }
      y += 6;
    }
  }

  doc.save(`${slugify(plan.name)}.pdf`);
}
