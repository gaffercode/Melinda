import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { computeMaternalScreening } from "../src/components/home/sections/home-data.ts";

test("computeMaternalScreening classifies normal BMI and blood pressure as Edukasi Rutin with toFixed(1) BMI and milestone note", () => {
  const result = computeMaternalScreening({
    maternalStage: "Hamil",
    warningSymptom: "N",
    weight: "58",
    height: "160",
    gestationWindow: "t2",
    systolicBp: "<120",
    diastolicBp: "<80",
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
    diastolicBp: "<80",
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
    diastolicBp: "<80",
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
    diastolicBp: "<80",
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
    diastolicBp: "<80",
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
    diastolicBp: "<80",
  });
  assert.equal(severeBp.badge, "Segera Evaluasi Medis / IGD");
  assert.equal(severeBp.bmi, "23.4");
  assert.ok(severeBp.milestoneNote.includes("Masa Nifas & Menyusui"));
  assert.ok(severeBp.actionNote.includes("IGD 24 Jam RSIA Melinda DHAI"));
});

const BASE_INPUT = {
  maternalStage: "Hamil",
  warningSymptom: "N",
  weight: "58",
  height: "160",
  gestationWindow: "t2",
  systolicBp: "<120",
  diastolicBp: "<80",
};

test("computeMaternalScreening returns null for an unknown gestationWindow instead of a hidden Trimester 2 default", () => {
  assert.equal(computeMaternalScreening({ ...BASE_INPUT, gestationWindow: "unknown" }), null);
});

test("computeMaternalScreening flags diastolicBp='90-109' as Anjuran Konsultasi Poli with a blood-pressure note", () => {
  const result = computeMaternalScreening({ ...BASE_INPUT, diastolicBp: "90-109" });
  assert.ok(result);
  assert.equal(result.badge, "Anjuran Konsultasi Poli");
  assert.ok(result.actionNote.includes("Tekanan darah perlu dipantau"));
});

test("computeMaternalScreening flags diastolicBp='>=110' as Segera Evaluasi Medis / IGD", () => {
  const result = computeMaternalScreening({ ...BASE_INPUT, diastolicBp: ">=110" });
  assert.ok(result);
  assert.equal(result.badge, "Segera Evaluasi Medis / IGD");
});

test("computeMaternalScreening returns null when weight is empty or height is not positive", () => {
  assert.equal(computeMaternalScreening({ ...BASE_INPUT, weight: "" }), null);
  assert.equal(computeMaternalScreening({ ...BASE_INPUT, height: "0" }), null);
});

test("computeMaternalScreening returns null when a required blood-pressure or warning field is empty", () => {
  assert.equal(computeMaternalScreening({ ...BASE_INPUT, diastolicBp: "" }), null);
  assert.equal(computeMaternalScreening({ ...BASE_INPUT, systolicBp: "" }), null);
  assert.equal(computeMaternalScreening({ ...BASE_INPUT, warningSymptom: "" }), null);
});

test("computeMaternalScreening keeps diastolicBp='80-89' with normal systolic and BMI as Edukasi Rutin", () => {
  const result = computeMaternalScreening({ ...BASE_INPUT, diastolicBp: "80-89" });
  assert.ok(result);
  assert.equal(result.badge, "Edukasi Rutin");
});

test("computeMaternalScreening lets warningSymptom='Y' outrank diastolicBp='90-109'", () => {
  const result = computeMaternalScreening({
    ...BASE_INPUT,
    warningSymptom: "Y",
    diastolicBp: "90-109",
  });
  assert.ok(result);
  assert.equal(result.badge, "Segera Evaluasi Medis / IGD");
});

test("computeMaternalScreening points diastolicBp='>=110' to the IGD in its actionNote", () => {
  const result = computeMaternalScreening({ ...BASE_INPUT, diastolicBp: ">=110" });
  assert.ok(result);
  assert.ok(result.actionNote.includes("IGD 24 Jam RSIA Melinda DHAI"));
});

test("computeMaternalScreening returns null for malformed weight, blank height, and inherited-property gestationWindow", () => {
  assert.equal(computeMaternalScreening({ ...BASE_INPUT, weight: "60abc" }), null);
  assert.equal(computeMaternalScreening({ ...BASE_INPUT, weight: "-5" }), null);
  assert.equal(computeMaternalScreening({ ...BASE_INPUT, height: "  " }), null);
  assert.equal(computeMaternalScreening({ ...BASE_INPUT, gestationWindow: "toString" }), null);
});

test("computeMaternalScreening returns null outside the input range (weight 30-200 kg, height 120-210 cm)", () => {
  assert.equal(computeMaternalScreening({ ...BASE_INPUT, weight: "25" }), null);
  assert.equal(computeMaternalScreening({ ...BASE_INPUT, weight: "201" }), null);
  assert.equal(computeMaternalScreening({ ...BASE_INPUT, height: "119" }), null);
  assert.equal(computeMaternalScreening({ ...BASE_INPUT, height: "211" }), null);
});

test("computeMaternalScreening accepts the range boundaries", () => {
  assert.ok(computeMaternalScreening({ ...BASE_INPUT, weight: "30", height: "120" }));
  assert.ok(computeMaternalScreening({ ...BASE_INPUT, weight: "200", height: "210" }));
});

test("computeMaternalScreening keeps IGD guidance when weight or height is invalid, without a BMI", () => {
  const cases = [
    { ...BASE_INPUT, height: "119", warningSymptom: "Y" },
    { ...BASE_INPUT, weight: "25", systolicBp: ">=160" },
    { ...BASE_INPUT, weight: "60abc", diastolicBp: ">=110" },
  ];
  for (const input of cases) {
    const result = computeMaternalScreening(input);
    assert.ok(result, `expected an urgent result for ${JSON.stringify(input)}`);
    assert.equal(result.badge, "Segera Evaluasi Medis / IGD");
    assert.equal(result.bmi, null);
    assert.match(result.actionNote, /IGD 24 Jam/);
  }
});

test("MaternalCalculatorSection asks Promil/Nifas visitors for current weight and hides a missing BMI", () => {
  const source = readFileSync(
    new URL("../src/components/home/sections/MaternalCalculatorSection.tsx", import.meta.url),
    "utf8",
  );
  assert.match(source, /maternalStage === "PromilNifas"\s*\?\s*"Berat Badan Saat Ini \(kg\)"\s*:\s*"Berat Badan Sebelum Hamil \(kg\)"/);
  assert.match(source, /calcResult\.bmi !== null/);
});
