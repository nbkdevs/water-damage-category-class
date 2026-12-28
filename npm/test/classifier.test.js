"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { classifyWaterDamage } = require("../src/index");

test("lake/creek floodwater is Category 3 and not DIY-suitable", () => {
  const r = classifyWaterDamage({ source: "lake_creek_rain", hoursStanding: 10, wetSurfacePct: 55 });
  assert.equal(r.category, 3);
  assert.equal(r.lossClass, 3);
  assert.equal(r.diySuitable, false);
});

test("clean supply line sitting >48 hours escalates to Category 2", () => {
  const r = classifyWaterDamage({ source: "supply_line", hoursStanding: 52, wetSurfacePct: 10 });
  assert.equal(r.category, 2);
  assert.equal(r.categoryEscalatedByTime, true);
});

test("bound water materials after 12h trigger Class 4", () => {
  const r = classifyWaterDamage({ source: "supply_line", hoursStanding: 16, wetSurfacePct: 15, boundMaterials: ["hardwood"] });
  assert.equal(r.lossClass, 4);
});
