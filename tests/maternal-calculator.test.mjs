import assert from "node:assert/strict";
import test from "node:test";
import { computeMaternalScreening } from "../src/components/home/sections/home-data.ts";

test("computeMaternalScreening classifies normal BMI and blood pressure as Edukasi Rutin with toFixed(1) BMI and milestone note", () => {
  const result = computeMaternalScreening({
    maternalStage: "Hamil",
    warningSymptom: "N",
    weight: "58",
    height: "160",
    gestationWindow: "t2",
    systolicBp: "<120",
  });

  assert.equal(result.badge, "Edukasi Rutin");
  assert.equal(result.bmi, "22.7");
  assert.ok(result.milestoneNote.includes("Trimester 2 (14–27 Minggu)"));
  assert.ok(result.actionNote.includes("kontrol kehamilan rutin minimal 6 kali"));
});

test("computeMaternalScreening classifies elevated BP (140-159), obese BMI (>=30), or underweight BMI (<18.5) as Anjuran Konsultasi Poli", () => {
  const highBp = computeMaternalScreening({
    maternalStage: "Hamil",
    warningSymptom: "N",
    weight: "58",
    height: "160",
    gestationWindow: "t1",
    systolicBp: "140-159",
  });
  assert.equal(highBp.badge, "Anjuran Konsultasi Poli");
  assert.equal(highBp.bmi, "22.7");
  assert.ok(highBp.milestoneNote.includes("Trimester 1 (1–13 Minggu)"));
  assert.ok(highBp.actionNote.includes("Tekanan darah perlu dipantau lebih dekat"));

  const obese = computeMaternalScreening({
    maternalStage: "Hamil",
    warningSymptom: "N",
    weight: "80",
    height: "160",
    gestationWindow: "t3_tdap",
    systolicBp: "120-139",
  });
  assert.equal(obese.badge, "Anjuran Konsultasi Poli");
  assert.equal(obese.bmi, "31.2");
  assert.ok(obese.milestoneNote.includes("Trimester 3 Awal (28–36 Minggu)"));

  const underweight = computeMaternalScreening({
    maternalStage: "PromilNifas",
    warningSymptom: "N",
    weight: "45",
    height: "160",
    gestationWindow: "promil",
    systolicBp: "<120",
  });
  assert.equal(underweight.badge, "Anjuran Konsultasi Poli");
  assert.equal(underweight.bmi, "17.6");
  assert.ok(underweight.milestoneNote.includes("Pra-Hamil"));
});

test("computeMaternalScreening flags warningSymptom='Y' or systolicBp='>=160' as Segera Evaluasi Medis / IGD", () => {
  const withWarning = computeMaternalScreening({
    maternalStage: "Hamil",
    warningSymptom: "Y",
    weight: "58",
    height: "160",
    gestationWindow: "t3_term",
    systolicBp: "<120",
  });
  assert.equal(withWarning.badge, "Segera Evaluasi Medis / IGD");
  assert.equal(withWarning.bmi, "22.7");
  assert.ok(withWarning.milestoneNote.includes("Trimester 3 Akhir (37–40+ Minggu)"));
  assert.ok(withWarning.actionNote.includes("IGD 24 Jam RSIA Melinda DHAI"));

  const severeBp = computeMaternalScreening({
    maternalStage: "PromilNifas",
    warningSymptom: "N",
    weight: "60",
    height: "160",
    gestationWindow: "nifas",
    systolicBp: ">=160",
  });
  assert.equal(severeBp.badge, "Segera Evaluasi Medis / IGD");
  assert.equal(severeBp.bmi, "23.4");
  assert.ok(severeBp.milestoneNote.includes("Masa Nifas & Menyusui"));
  assert.ok(severeBp.actionNote.includes("IGD 24 Jam RSIA Melinda DHAI"));
});

test("computeMaternalScreening falls back to Trimester 2 milestone note when gestationWindow is unknown", () => {
  const result = computeMaternalScreening({
    maternalStage: "Hamil",
    warningSymptom: "N",
    weight: "64",
    height: "160",
    gestationWindow: "unknown",
    systolicBp: "<120",
  });

  assert.equal(result.bmi, "25.0");
  assert.ok(result.milestoneNote.includes("Trimester 2 (14–27 Minggu)"));
});
