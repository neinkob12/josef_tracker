export interface Exercise {
  id: string;
  name: string;
  primaryMuscles: string[];
  secondaryMuscles: string[];
  movementPattern: string;
  plane: "sagittal" | "frontal" | "transverse";
  type: "compound" | "isolation";
  goalTags: ("strength" | "hypertrophy")[];
  functions: string[];
  isCustom?: boolean;
}

export interface Day {
  dayIndex: number;
  title: string;
  exerciseIds: string[];
  targetMuscles?: string[];
}

export interface Week {
  weekIndex: number;
  days: Day[];
}

export interface Plan {
  id: string;
  name: string;
  goal: "strength" | "hypertrophy";
  durationWeeks: number;
  createdAt: string;
  weeks: Week[];
}

export interface MuscleInfo {
  id: string;
  label: string;
  group: string;
}

export const MUSCLES: MuscleInfo[] = [
  { id: "pectoralis_major_clavicular", label: "Brust (oberer Kopf)", group: "Brust" },
  { id: "pectoralis_major_sternocostal", label: "Brust (unterer Kopf)", group: "Brust" },
  { id: "deltoid_anterior", label: "Vordere Schulter", group: "Schulter" },
  { id: "deltoid_middle", label: "Mittlere Schulter", group: "Schulter" },
  { id: "deltoid_posterior", label: "Hintere Schulter", group: "Schulter" },
  { id: "trapezius_upper", label: "Trapezius (oben)", group: "Trapezius" },
  { id: "trapezius_middle", label: "Trapezius (Mitte)", group: "Trapezius" },
  { id: "trapezius_lower", label: "Trapezius (unten)", group: "Trapezius" },
  { id: "latissimus_upper", label: "Latissimus (oben)", group: "Rücken" },
  { id: "latissimus_lower", label: "Latissimus (unten)", group: "Rücken" },
  { id: "rhomboids", label: "Rhomboiden", group: "Rücken" },
  { id: "teres_major", label: "Teres major", group: "Rücken" },
  { id: "erector_spinae", label: "Rückenstrecker", group: "Rückenstrecker" },
  { id: "biceps_brachii", label: "Bizeps", group: "Arme" },
  { id: "brachialis", label: "Brachialis", group: "Arme" },
  { id: "brachioradialis", label: "Brachioradialis", group: "Arme" },
  { id: "triceps_long_head", label: "Trizeps (langer Kopf)", group: "Arme" },
  { id: "triceps_lateral_head", label: "Trizeps (lateraler Kopf)", group: "Arme" },
  { id: "triceps_medial_head", label: "Trizeps (medialer Kopf)", group: "Arme" },
  { id: "forearm_flexors", label: "Unterarm-Beuger", group: "Unterarme" },
  { id: "forearm_extensors", label: "Unterarm-Strecker", group: "Unterarme" },
  { id: "rectus_abdominis", label: "Gerader Bauchmuskel", group: "Bauch" },
  { id: "obliques", label: "Schräge Bauchmuskeln", group: "Bauch" },
  { id: "gluteus_maximus", label: "Gluteus maximus", group: "Hüfte/Gesäß" },
  { id: "gluteus_medius", label: "Gluteus medius", group: "Hüfte/Gesäß" },
  { id: "hip_adductors", label: "Adduktoren", group: "Hüfte/Gesäß" },
  { id: "hip_flexors", label: "Hüftbeuger", group: "Hüfte/Gesäß" },
  { id: "quadriceps", label: "Quadrizeps", group: "Beine" },
  { id: "hamstrings", label: "Hamstrings", group: "Beine" },
  { id: "gastrocnemius", label: "Gastrocnemius (Wade)", group: "Beine" },
  { id: "soleus", label: "Soleus (Wade)", group: "Beine" },
];

export const PATTERN_LABELS: Record<string, string> = {
  squat: "Kniebeuge",
  hinge: "Hüftbeuge",
  lunge: "Ausfallschritt",
  horizontal_push: "Horizontales Drücken",
  vertical_push: "Vertikales Drücken",
  horizontal_pull: "Horizontales Ziehen",
  vertical_pull: "Vertikales Ziehen",
  carry: "Tragen",
  rotation: "Rotation",
  isolation: "Isolation",
};

/** Grobkategorien für Redundanzanalyse. */
export const PATTERN_CATEGORY: Record<string, string> = {
  squat: "Beine (knie-dominant)",
  hinge: "Beine (hüft-dominant)",
  lunge: "Beine (einseitig)",
  horizontal_push: "Drücken",
  vertical_push: "Drücken",
  horizontal_pull: "Ziehen",
  vertical_pull: "Ziehen",
  carry: "Tragen/Core",
  rotation: "Rotation/Core",
  isolation: "Isolation",
};

export const PLANE_LABELS: Record<string, string> = {
  sagittal: "Sagittal",
  frontal: "Frontal",
  transverse: "Transversal",
};

export const GOAL_LABELS: Record<string, string> = {
  strength: "Stärke",
  hypertrophy: "Hypertrophie",
};

export const FUNCTION_LABELS: Record<string, string> = {
  shoulder_flexion: "Schulterflexion",
  shoulder_extension: "Schulterextension",
  shoulder_adduction: "Schulteradduktion",
  shoulder_abduction: "Schulterabduktion",
  horizontal_adduction: "Horizontale Adduktion",
  horizontal_abduction: "Horizontale Abduktion",
  external_rotation: "Außenrotation",
  internal_rotation: "Innenrotation",
  elbow_flexion: "Ellenbogenflexion",
  elbow_extension: "Ellenbogenextension",
  forearm_supination: "Supination",
  forearm_pronation: "Pronation",
  wrist_flexion: "Handgelenkflexion",
  wrist_extension: "Handgelenkextension",
  scapular_elevation: "Schulterblatt-Hebung",
  scapular_depression: "Schulterblatt-Senkung",
  scapular_retraction: "Schulterblatt-Retraktion",
  scapular_upward_rotation: "Schulterblatt-Aufwärtsrotation",
  spinal_flexion: "Wirbelsäulenflexion",
  spinal_extension: "Wirbelsäulenextension",
  spinal_rotation: "Rumpfrotation",
  anti_rotation: "Anti-Rotation",
  anti_extension: "Anti-Extension",
  lateral_flexion: "Laterale Flexion",
  anti_lateral_flexion: "Anti-Lateralflexion",
  hip_extension: "Hüftextension",
  hip_flexion: "Hüftflexion",
  hip_abduction: "Hüftabduktion",
  hip_adduction: "Hüftadduktion",
  knee_extension: "Knieextension",
  knee_flexion: "Knieflexion",
  plantar_flexion: "Plantarflexion",
  grip_isometric: "Griffkraft (isometrisch)",
};

export function muscleLabel(id: string): string {
  return MUSCLES.find((m) => m.id === id)?.label ?? prettify(id);
}

export function functionLabel(id: string): string {
  return FUNCTION_LABELS[id] ?? prettify(id);
}

export function patternLabel(id: string): string {
  return PATTERN_LABELS[id] ?? prettify(id);
}

export function prettify(id: string): string {
  return id
    .split("_")
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join(" ");
}
