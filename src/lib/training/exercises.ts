import type { Exercise } from "./types";

type Plane = Exercise["plane"];
type ExType = Exercise["type"];
type Goal = "strength" | "hypertrophy";

function e(
  id: string,
  name: string,
  primaryMuscles: string[],
  secondaryMuscles: string[],
  movementPattern: string,
  plane: Plane,
  type: ExType,
  goalTags: Goal[],
  functions: string[],
): Exercise {
  return { id, name, primaryMuscles, secondaryMuscles, movementPattern, plane, type, goalTags, functions };
}

export const EXERCISES: Exercise[] = [
  // ── Brust ────────────────────────────────────────────────
  e("bench-press", "Bankdrücken (Langhantel)", ["pectoralis_major_sternocostal"], ["deltoid_anterior", "triceps_lateral_head"], "horizontal_push", "transverse", "compound", ["strength", "hypertrophy"], ["horizontal_adduction", "elbow_extension"]),
  e("incline-bench-press", "Schrägbankdrücken (Langhantel)", ["pectoralis_major_clavicular"], ["deltoid_anterior", "triceps_lateral_head"], "horizontal_push", "transverse", "compound", ["strength", "hypertrophy"], ["shoulder_flexion", "horizontal_adduction"]),
  e("db-bench-press", "Kurzhantel-Bankdrücken", ["pectoralis_major_sternocostal"], ["deltoid_anterior", "triceps_medial_head"], "horizontal_push", "transverse", "compound", ["strength", "hypertrophy"], ["horizontal_adduction", "elbow_extension"]),
  e("db-incline-press", "Schrägbank-Kurzhanteldrücken", ["pectoralis_major_clavicular"], ["deltoid_anterior", "triceps_medial_head"], "horizontal_push", "transverse", "compound", ["hypertrophy"], ["shoulder_flexion", "horizontal_adduction"]),
  e("chest-dips", "Dips (vorgelehnt)", ["pectoralis_major_sternocostal"], ["triceps_long_head", "deltoid_anterior"], "vertical_push", "sagittal", "compound", ["strength", "hypertrophy"], ["shoulder_extension", "elbow_extension"]),
  e("cable-fly", "Kabel-Fly (flach)", ["pectoralis_major_sternocostal"], ["deltoid_anterior"], "horizontal_push", "transverse", "isolation", ["hypertrophy"], ["horizontal_adduction"]),
  e("low-to-high-fly", "Kabel-Fly (tief nach hoch)", ["pectoralis_major_clavicular"], ["deltoid_anterior"], "horizontal_push", "transverse", "isolation", ["hypertrophy"], ["horizontal_adduction", "shoulder_flexion"]),
  e("push-up", "Liegestütze", ["pectoralis_major_sternocostal"], ["deltoid_anterior", "triceps_lateral_head", "rectus_abdominis"], "horizontal_push", "transverse", "compound", ["hypertrophy"], ["horizontal_adduction", "elbow_extension", "anti_extension"]),
  e("machine-chest-press", "Brustpresse (Maschine)", ["pectoralis_major_sternocostal"], ["deltoid_anterior", "triceps_medial_head"], "horizontal_push", "transverse", "compound", ["hypertrophy"], ["horizontal_adduction", "elbow_extension"]),
  e("pec-deck", "Butterfly / Pec Deck", ["pectoralis_major_sternocostal"], [], "horizontal_push", "transverse", "isolation", ["hypertrophy"], ["horizontal_adduction"]),
  e("db-pullover", "Kurzhantel-Pullover", ["pectoralis_major_sternocostal", "latissimus_lower"], ["triceps_long_head"], "isolation", "sagittal", "isolation", ["hypertrophy"], ["shoulder_extension"]),

  // ── Schulter ─────────────────────────────────────────────
  e("ohp", "Schulterdrücken (Langhantel, stehend)", ["deltoid_anterior"], ["deltoid_middle", "triceps_long_head", "trapezius_upper"], "vertical_push", "sagittal", "compound", ["strength"], ["shoulder_flexion", "elbow_extension", "scapular_upward_rotation"]),
  e("db-shoulder-press", "Kurzhantel-Schulterdrücken", ["deltoid_anterior", "deltoid_middle"], ["triceps_lateral_head"], "vertical_push", "frontal", "compound", ["strength", "hypertrophy"], ["shoulder_abduction", "elbow_extension"]),
  e("push-press", "Push Press", ["deltoid_anterior"], ["triceps_long_head", "quadriceps"], "vertical_push", "sagittal", "compound", ["strength"], ["shoulder_flexion", "elbow_extension"]),
  e("arnold-press", "Arnold Press", ["deltoid_anterior", "deltoid_middle"], ["triceps_medial_head"], "vertical_push", "frontal", "compound", ["hypertrophy"], ["shoulder_abduction", "external_rotation"]),
  e("machine-shoulder-press", "Schulterpresse (Maschine)", ["deltoid_anterior"], ["deltoid_middle", "triceps_lateral_head"], "vertical_push", "frontal", "compound", ["hypertrophy"], ["shoulder_abduction", "elbow_extension"]),
  e("landmine-press", "Landmine Press", ["deltoid_anterior", "pectoralis_major_clavicular"], ["triceps_long_head", "obliques"], "vertical_push", "sagittal", "compound", ["strength", "hypertrophy"], ["shoulder_flexion", "elbow_extension"]),
  e("db-lateral-raise", "Seitheben (Kurzhantel)", ["deltoid_middle"], ["trapezius_upper"], "isolation", "frontal", "isolation", ["hypertrophy"], ["shoulder_abduction"]),
  e("cable-lateral-raise", "Seitheben am Kabel", ["deltoid_middle"], [], "isolation", "frontal", "isolation", ["hypertrophy"], ["shoulder_abduction"]),
  e("db-front-raise", "Frontheben", ["deltoid_anterior"], ["pectoralis_major_clavicular"], "isolation", "sagittal", "isolation", ["hypertrophy"], ["shoulder_flexion"]),
  e("reverse-fly-db", "Reverse Fly (Kurzhantel)", ["deltoid_posterior"], ["rhomboids", "trapezius_middle"], "isolation", "transverse", "isolation", ["hypertrophy"], ["horizontal_abduction"]),
  e("face-pull", "Face Pulls (Kabel)", ["deltoid_posterior", "trapezius_middle"], ["rhomboids"], "horizontal_pull", "transverse", "isolation", ["hypertrophy"], ["horizontal_abduction", "external_rotation", "scapular_retraction"]),
  e("cable-rear-delt-fly", "Reverse Fly (Kabel, überkreuz)", ["deltoid_posterior"], ["rhomboids"], "isolation", "transverse", "isolation", ["hypertrophy"], ["horizontal_abduction"]),

  // ── Trapezius ────────────────────────────────────────────
  e("bb-shrug", "Shrugs (Langhantel)", ["trapezius_upper"], ["forearm_flexors"], "isolation", "frontal", "isolation", ["strength", "hypertrophy"], ["scapular_elevation"]),
  e("db-shrug", "Shrugs (Kurzhantel)", ["trapezius_upper"], ["forearm_flexors"], "isolation", "frontal", "isolation", ["hypertrophy"], ["scapular_elevation"]),
  e("rack-pull", "Rack Pulls", ["trapezius_upper", "erector_spinae"], ["gluteus_maximus", "forearm_flexors"], "hinge", "sagittal", "compound", ["strength"], ["hip_extension", "scapular_elevation", "grip_isometric"]),
  e("wide-cable-row", "Kabelrudern (breit)", ["trapezius_middle", "rhomboids"], ["deltoid_posterior", "biceps_brachii"], "horizontal_pull", "transverse", "compound", ["hypertrophy"], ["scapular_retraction", "horizontal_abduction"]),
  e("y-raise", "Y-Raises (Schrägbank)", ["trapezius_lower"], ["deltoid_posterior"], "isolation", "frontal", "isolation", ["hypertrophy"], ["scapular_upward_rotation", "shoulder_abduction"]),
  e("prone-trap-raise", "Prone Trap Raise", ["trapezius_lower", "trapezius_middle"], ["deltoid_posterior"], "isolation", "sagittal", "isolation", ["hypertrophy"], ["scapular_upward_rotation", "scapular_retraction"]),

  // ── Rücken / Lat ─────────────────────────────────────────
  e("pull-up-wide", "Klimmzüge (breit)", ["latissimus_upper", "teres_major"], ["biceps_brachii", "rhomboids"], "vertical_pull", "frontal", "compound", ["strength", "hypertrophy"], ["shoulder_adduction", "scapular_depression", "elbow_flexion"]),
  e("chin-up", "Klimmzüge (eng, Untergriff)", ["latissimus_lower", "biceps_brachii"], ["brachialis", "teres_major"], "vertical_pull", "sagittal", "compound", ["strength", "hypertrophy"], ["shoulder_extension", "elbow_flexion", "forearm_supination"]),
  e("lat-pulldown-wide", "Latzug (breit)", ["latissimus_upper", "teres_major"], ["biceps_brachii"], "vertical_pull", "frontal", "compound", ["hypertrophy"], ["shoulder_adduction", "scapular_depression"]),
  e("lat-pulldown-neutral", "Latzug (eng, neutral)", ["latissimus_lower"], ["biceps_brachii", "brachialis"], "vertical_pull", "sagittal", "compound", ["hypertrophy"], ["shoulder_extension", "elbow_flexion"]),
  e("barbell-row", "Langhantelrudern", ["latissimus_lower", "trapezius_middle"], ["rhomboids", "erector_spinae", "biceps_brachii"], "horizontal_pull", "sagittal", "compound", ["strength", "hypertrophy"], ["shoulder_extension", "scapular_retraction"]),
  e("db-row", "Kurzhantelrudern (einarmig)", ["latissimus_lower"], ["trapezius_middle", "biceps_brachii", "obliques"], "horizontal_pull", "sagittal", "compound", ["strength", "hypertrophy"], ["shoulder_extension", "scapular_retraction", "anti_rotation"]),
  e("t-bar-row", "T-Bar Rudern", ["latissimus_lower", "trapezius_middle"], ["rhomboids", "biceps_brachii"], "horizontal_pull", "transverse", "compound", ["strength", "hypertrophy"], ["shoulder_extension", "horizontal_abduction"]),
  e("seated-cable-row", "Sitzendes Kabelrudern (eng)", ["latissimus_lower", "trapezius_middle"], ["biceps_brachii", "erector_spinae"], "horizontal_pull", "sagittal", "compound", ["hypertrophy"], ["shoulder_extension", "scapular_retraction"]),
  e("chest-supported-row", "Chest-Supported Row", ["trapezius_middle", "rhomboids"], ["latissimus_lower", "deltoid_posterior"], "horizontal_pull", "transverse", "compound", ["hypertrophy"], ["scapular_retraction", "horizontal_abduction"]),
  e("meadows-row", "Meadows Row (Landmine)", ["latissimus_upper"], ["trapezius_middle", "biceps_brachii"], "horizontal_pull", "transverse", "compound", ["hypertrophy"], ["shoulder_extension", "horizontal_abduction"]),
  e("straight-arm-pulldown", "Straight-Arm Pulldown", ["latissimus_lower"], ["teres_major", "triceps_long_head"], "isolation", "sagittal", "isolation", ["hypertrophy"], ["shoulder_extension"]),
  e("machine-reverse-fly", "Reverse Butterfly (Maschine)", ["rhomboids", "deltoid_posterior"], ["trapezius_middle"], "isolation", "transverse", "isolation", ["hypertrophy"], ["horizontal_abduction", "scapular_retraction"]),

  // ── Rückenstrecker / Hinge ───────────────────────────────
  e("deadlift", "Kreuzheben (konventionell)", ["erector_spinae", "gluteus_maximus"], ["hamstrings", "trapezius_upper", "forearm_flexors"], "hinge", "sagittal", "compound", ["strength"], ["hip_extension", "spinal_extension", "grip_isometric"]),
  e("trap-bar-deadlift", "Trap-Bar Kreuzheben", ["gluteus_maximus", "quadriceps"], ["erector_spinae", "trapezius_upper"], "hinge", "sagittal", "compound", ["strength"], ["hip_extension", "knee_extension"]),
  e("romanian-deadlift", "Rumänisches Kreuzheben", ["hamstrings", "gluteus_maximus"], ["erector_spinae"], "hinge", "sagittal", "compound", ["strength", "hypertrophy"], ["hip_extension"]),
  e("good-morning", "Good Mornings", ["hamstrings", "erector_spinae"], ["gluteus_maximus"], "hinge", "sagittal", "compound", ["strength"], ["hip_extension", "spinal_extension"]),
  e("back-extension", "Rückenstrecken (Hyperextension)", ["erector_spinae"], ["gluteus_maximus", "hamstrings"], "hinge", "sagittal", "isolation", ["hypertrophy"], ["spinal_extension", "hip_extension"]),
  e("kettlebell-swing", "Kettlebell Swing", ["gluteus_maximus", "hamstrings"], ["erector_spinae"], "hinge", "sagittal", "compound", ["strength", "hypertrophy"], ["hip_extension"]),

  // ── Bizeps / Unterarm-Beugerseite ────────────────────────
  e("bb-curl", "Langhantel-Curls", ["biceps_brachii"], ["brachialis", "forearm_flexors"], "isolation", "sagittal", "isolation", ["hypertrophy"], ["elbow_flexion", "forearm_supination"]),
  e("incline-db-curl", "Schrägbank-Curls", ["biceps_brachii"], ["brachialis"], "isolation", "sagittal", "isolation", ["hypertrophy"], ["elbow_flexion", "shoulder_extension"]),
  e("hammer-curl", "Hammer-Curls", ["brachialis", "brachioradialis"], ["biceps_brachii"], "isolation", "sagittal", "isolation", ["hypertrophy"], ["elbow_flexion"]),
  e("preacher-curl", "Preacher Curls (Scott-Bank)", ["brachialis", "biceps_brachii"], [], "isolation", "sagittal", "isolation", ["hypertrophy"], ["elbow_flexion"]),
  e("cable-curl", "Kabel-Curls", ["biceps_brachii"], ["brachialis"], "isolation", "sagittal", "isolation", ["hypertrophy"], ["elbow_flexion"]),
  e("reverse-curl", "Reverse Curls", ["brachioradialis"], ["forearm_extensors", "biceps_brachii"], "isolation", "sagittal", "isolation", ["hypertrophy"], ["elbow_flexion", "forearm_pronation"]),
  e("bayesian-curl", "Bayesian Curl (Kabel, hinter Körper)", ["biceps_brachii"], ["brachialis"], "isolation", "sagittal", "isolation", ["hypertrophy"], ["elbow_flexion", "shoulder_extension"]),

  // ── Trizeps ──────────────────────────────────────────────
  e("close-grip-bench", "Enges Bankdrücken", ["triceps_lateral_head", "triceps_medial_head"], ["pectoralis_major_sternocostal", "deltoid_anterior"], "horizontal_push", "transverse", "compound", ["strength"], ["elbow_extension", "horizontal_adduction"]),
  e("cable-pushdown", "Trizepsdrücken am Kabel", ["triceps_lateral_head", "triceps_medial_head"], [], "isolation", "sagittal", "isolation", ["hypertrophy"], ["elbow_extension"]),
  e("overhead-triceps-ext", "Überkopf-Trizepsstrecken", ["triceps_long_head"], ["triceps_medial_head"], "isolation", "sagittal", "isolation", ["hypertrophy"], ["elbow_extension", "shoulder_flexion"]),
  e("skullcrusher", "French Press (Skullcrusher)", ["triceps_long_head", "triceps_lateral_head"], [], "isolation", "sagittal", "isolation", ["hypertrophy"], ["elbow_extension"]),
  e("bench-dips", "Dips zwischen Bänken", ["triceps_medial_head", "triceps_lateral_head"], ["deltoid_anterior", "pectoralis_major_sternocostal"], "vertical_push", "sagittal", "compound", ["hypertrophy"], ["elbow_extension", "shoulder_extension"]),
  e("triceps-kickback", "Trizeps-Kickbacks", ["triceps_lateral_head", "triceps_medial_head"], [], "isolation", "sagittal", "isolation", ["hypertrophy"], ["elbow_extension", "shoulder_extension"]),

  // ── Unterarme / Carry ────────────────────────────────────
  e("wrist-curl", "Handgelenk-Curls", ["forearm_flexors"], [], "isolation", "sagittal", "isolation", ["hypertrophy"], ["wrist_flexion"]),
  e("reverse-wrist-curl", "Reverse Handgelenk-Curls", ["forearm_extensors"], [], "isolation", "sagittal", "isolation", ["hypertrophy"], ["wrist_extension"]),
  e("farmers-walk", "Farmer's Walk", ["forearm_flexors", "trapezius_upper"], ["erector_spinae", "obliques"], "carry", "sagittal", "compound", ["strength"], ["grip_isometric", "scapular_elevation", "anti_lateral_flexion"]),
  e("suitcase-carry", "Suitcase Carry (einseitig)", ["obliques", "forearm_flexors"], ["gluteus_medius", "trapezius_upper"], "carry", "frontal", "compound", ["strength", "hypertrophy"], ["anti_lateral_flexion", "grip_isometric"]),
  e("overhead-carry", "Overhead Carry", ["deltoid_anterior", "trapezius_upper"], ["obliques", "erector_spinae"], "carry", "sagittal", "compound", ["strength"], ["shoulder_flexion", "anti_extension", "grip_isometric"]),

  // ── Bauch / Core ─────────────────────────────────────────
  e("cable-crunch", "Crunches am Kabel", ["rectus_abdominis"], ["obliques"], "isolation", "sagittal", "isolation", ["hypertrophy"], ["spinal_flexion"]),
  e("hanging-leg-raise", "Hängendes Beinheben", ["rectus_abdominis", "hip_flexors"], ["obliques", "forearm_flexors"], "isolation", "sagittal", "compound", ["hypertrophy"], ["spinal_flexion", "hip_flexion"]),
  e("plank", "Plank (Unterarmstütz)", ["rectus_abdominis"], ["obliques", "deltoid_anterior"], "isolation", "sagittal", "isolation", ["hypertrophy"], ["anti_extension"]),
  e("ab-wheel", "Ab-Wheel Rollout", ["rectus_abdominis"], ["latissimus_lower", "hip_flexors"], "isolation", "sagittal", "compound", ["strength", "hypertrophy"], ["anti_extension", "shoulder_extension"]),
  e("russian-twist", "Russian Twist", ["obliques"], ["rectus_abdominis", "hip_flexors"], "rotation", "transverse", "isolation", ["hypertrophy"], ["spinal_rotation"]),
  e("cable-woodchopper", "Kabel-Woodchopper", ["obliques"], ["rectus_abdominis", "deltoid_anterior"], "rotation", "transverse", "compound", ["strength", "hypertrophy"], ["spinal_rotation"]),
  e("pallof-press", "Pallof Press", ["obliques"], ["rectus_abdominis"], "rotation", "transverse", "isolation", ["strength", "hypertrophy"], ["anti_rotation"]),
  e("landmine-rotation", "Landmine Rotation", ["obliques"], ["deltoid_anterior", "rectus_abdominis"], "rotation", "transverse", "compound", ["strength"], ["spinal_rotation"]),
  e("side-plank", "Side Plank", ["obliques"], ["gluteus_medius"], "isolation", "frontal", "isolation", ["hypertrophy"], ["anti_lateral_flexion"]),
  e("side-bend", "Seitbeugen mit Kurzhantel", ["obliques"], ["forearm_flexors"], "isolation", "frontal", "isolation", ["hypertrophy"], ["lateral_flexion"]),

  // ── Hüfte / Gesäß ────────────────────────────────────────
  e("hip-thrust", "Hip Thrust (Langhantel)", ["gluteus_maximus"], ["hamstrings", "quadriceps"], "hinge", "sagittal", "compound", ["strength", "hypertrophy"], ["hip_extension"]),
  e("single-leg-hip-thrust", "Einbeiniger Hip Thrust", ["gluteus_maximus"], ["hamstrings", "gluteus_medius"], "hinge", "sagittal", "compound", ["hypertrophy"], ["hip_extension"]),
  e("cable-glute-kickback", "Glute Kickback (Kabel)", ["gluteus_maximus"], ["hamstrings"], "isolation", "sagittal", "isolation", ["hypertrophy"], ["hip_extension"]),
  e("hip-abduction-machine", "Abduktion (Maschine)", ["gluteus_medius"], ["gluteus_maximus"], "isolation", "frontal", "isolation", ["hypertrophy"], ["hip_abduction"]),
  e("cable-hip-abduction", "Hüftabduktion am Kabel", ["gluteus_medius"], [], "isolation", "frontal", "isolation", ["hypertrophy"], ["hip_abduction"]),
  e("side-lying-leg-raise", "Seitliches Beinheben (liegend)", ["gluteus_medius"], [], "isolation", "frontal", "isolation", ["hypertrophy"], ["hip_abduction"]),
  e("hip-adduction-machine", "Adduktion (Maschine)", ["hip_adductors"], [], "isolation", "frontal", "isolation", ["hypertrophy"], ["hip_adduction"]),
  e("copenhagen-plank", "Copenhagen Plank", ["hip_adductors"], ["obliques"], "isolation", "frontal", "isolation", ["hypertrophy"], ["hip_adduction", "anti_lateral_flexion"]),
  e("sumo-deadlift", "Sumo-Kreuzheben", ["gluteus_maximus", "hip_adductors"], ["quadriceps", "erector_spinae", "trapezius_upper"], "hinge", "sagittal", "compound", ["strength"], ["hip_extension", "hip_adduction"]),
  e("cable-hip-flexion", "Hüftbeugen am Kabel", ["hip_flexors"], ["rectus_abdominis"], "isolation", "sagittal", "isolation", ["hypertrophy"], ["hip_flexion"]),
  e("cossack-squat", "Kossakhocke (Cossack Squat)", ["hip_adductors", "quadriceps"], ["gluteus_medius", "gluteus_maximus"], "lunge", "frontal", "compound", ["hypertrophy"], ["hip_adduction", "knee_extension"]),

  // ── Beine ────────────────────────────────────────────────
  e("back-squat", "Kniebeuge (Langhantel)", ["quadriceps", "gluteus_maximus"], ["erector_spinae", "hip_adductors"], "squat", "sagittal", "compound", ["strength"], ["knee_extension", "hip_extension"]),
  e("front-squat", "Frontkniebeuge", ["quadriceps"], ["gluteus_maximus", "erector_spinae", "rectus_abdominis"], "squat", "sagittal", "compound", ["strength"], ["knee_extension", "hip_extension", "anti_extension"]),
  e("goblet-squat", "Goblet Squat", ["quadriceps"], ["gluteus_maximus", "rectus_abdominis"], "squat", "sagittal", "compound", ["hypertrophy"], ["knee_extension", "hip_extension"]),
  e("leg-press", "Beinpresse", ["quadriceps", "gluteus_maximus"], ["hip_adductors"], "squat", "sagittal", "compound", ["strength", "hypertrophy"], ["knee_extension", "hip_extension"]),
  e("hack-squat", "Hackenschmidt-Kniebeuge", ["quadriceps"], ["gluteus_maximus"], "squat", "sagittal", "compound", ["strength", "hypertrophy"], ["knee_extension"]),
  e("sissy-squat", "Sissy Squat", ["quadriceps"], ["hip_flexors"], "squat", "sagittal", "isolation", ["hypertrophy"], ["knee_extension"]),
  e("bulgarian-split-squat", "Bulgarian Split Squats", ["quadriceps", "gluteus_maximus"], ["gluteus_medius", "hip_adductors"], "lunge", "sagittal", "compound", ["hypertrophy"], ["knee_extension", "hip_extension"]),
  e("walking-lunge", "Ausfallschritte (gehend)", ["quadriceps", "gluteus_maximus"], ["hamstrings", "gluteus_medius"], "lunge", "sagittal", "compound", ["hypertrophy"], ["knee_extension", "hip_extension"]),
  e("side-lunge", "Side Lunge (seitlicher Ausfallschritt)", ["hip_adductors", "quadriceps"], ["gluteus_medius"], "lunge", "frontal", "compound", ["hypertrophy"], ["hip_adduction", "knee_extension"]),
  e("step-up", "Step-Ups", ["quadriceps", "gluteus_maximus"], ["gluteus_medius"], "lunge", "sagittal", "compound", ["hypertrophy"], ["knee_extension", "hip_extension"]),
  e("leg-extension", "Beinstrecker (Maschine)", ["quadriceps"], [], "isolation", "sagittal", "isolation", ["hypertrophy"], ["knee_extension"]),
  e("lying-leg-curl", "Beinbeugen liegend", ["hamstrings"], ["gastrocnemius"], "isolation", "sagittal", "isolation", ["hypertrophy"], ["knee_flexion"]),
  e("seated-leg-curl", "Beinbeugen sitzend", ["hamstrings"], [], "isolation", "sagittal", "isolation", ["hypertrophy"], ["knee_flexion"]),
  e("nordic-curl", "Nordic Hamstring Curls", ["hamstrings"], ["gluteus_maximus", "erector_spinae"], "isolation", "sagittal", "isolation", ["strength", "hypertrophy"], ["knee_flexion"]),
  e("glute-ham-raise", "Glute-Ham Raise", ["hamstrings", "gluteus_maximus"], ["erector_spinae", "gastrocnemius"], "hinge", "sagittal", "compound", ["strength", "hypertrophy"], ["knee_flexion", "hip_extension"]),
  e("standing-calf-raise", "Wadenheben stehend", ["gastrocnemius"], ["soleus"], "isolation", "sagittal", "isolation", ["hypertrophy"], ["plantar_flexion"]),
  e("seated-calf-raise", "Wadenheben sitzend", ["soleus"], ["gastrocnemius"], "isolation", "sagittal", "isolation", ["hypertrophy"], ["plantar_flexion"]),
  e("calf-press-leg-press", "Wadendrücken an der Beinpresse", ["gastrocnemius", "soleus"], [], "isolation", "sagittal", "isolation", ["strength", "hypertrophy"], ["plantar_flexion"]),
];
