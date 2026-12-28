"use strict";

const SOURCE_BASE_CATEGORY = {
  supply_line: 1,
  rain_roof_clean: 1,
  appliance_drain: 2,
  sump_overflow: 2,
  toilet_urine: 2,
  lake_creek_rain: 3,
  sewage_backup: 3,
  groundwater_seepage: 3
};

const BOUND_WATER_MATERIALS = new Set([
  "hardwood",
  "plaster",
  "concrete",
  "subfloor",
  "crawlspace_soil",
  "masonry"
]);

function classifyWaterDamage(input) {
  const {
    source = "supply_line",
    hoursStanding = 6,
    wetSurfacePct = 20,
    wickingHeightInches = 6,
    boundMaterials = []
  } = input || {};

  if (!(source in SOURCE_BASE_CATEGORY)) {
    throw new RangeError(`Unsupported water source: ${source}`);
  }
  if (typeof hoursStanding !== "number" || hoursStanding < 0) {
    throw new RangeError("hoursStanding must be >= 0");
  }
  if (typeof wetSurfacePct !== "number" || wetSurfacePct < 0 || wetSurfacePct > 100) {
    throw new RangeError("wetSurfacePct must be between 0 and 100");
  }

  let category = SOURCE_BASE_CATEGORY[source];
  let escalated = false;
  if (category === 1 && hoursStanding >= 48) {
    category = 2;
    escalated = true;
  } else if (category === 2 && hoursStanding >= 48) {
    category = 3;
    escalated = true;
  }

  const hasBound = Array.isArray(boundMaterials) && boundMaterials.some((m) => BOUND_WATER_MATERIALS.has(m));
  let lossClass = 1;
  if (hasBound && hoursStanding >= 12) {
    lossClass = 4;
  } else if (wetSurfacePct > 40 || wickingHeightInches >= 24) {
    lossClass = 3;
  } else if (wetSurfacePct >= 5 || wickingHeightInches >= 12) {
    lossClass = 2;
  }

  const categoryLabels = {
    1: "Category 1 (Clean Water)",
    2: "Category 2 (Gray / Significantly Contaminated)",
    3: "Category 3 (Black / Grossly Contaminated)"
  };

  const classLabels = {
    1: "Class 1 (Least amount of water, slow absorption)",
    2: "Class 2 (Fast evaporation, entire room floor + lower wall wicking)",
    3: "Class 3 (Fastest evaporation, overhead/walls/subfloor saturated)",
    4: "Class 4 (Specialty drying for low-permeance / bound-water materials)"
  };

  const diySafe = category === 1 && lossClass === 1 && hoursStanding < 24;
  const ppe = category === 3
    ? ["N95/P100 respirator", "Splash goggles", "Waterproof nitrile/rubber gloves", "Waterproof boots", "Disposable coveralls"]
    : category === 2
      ? ["Waterproof gloves", "Eye protection", "N95 mask during demolition"]
      : ["Standard work gloves", "Slip-resistant footwear"];

  const nextSteps = [];
  if (category === 3) {
    nextSteps.push("Keep children and pets out; treat creek, lake, groundwater, and sewage intrusion as grossly contaminated.");
    nextSteps.push("Plan to bag and discard soaked carpet pad, insulation, and porous soft goods.");
  } else if (category === 2) {
    nextSteps.push("Avoid skin/eye contact, wash hard surfaces before disinfecting, and pull soaked carpet pad.");
  } else {
    nextSteps.push("Extract standing water immediately and start dehumidification inside the EPA 24–48 hour window.");
  }
  if (lossClass === 4) {
    nextSteps.push("Bound-water materials (hardwood, subfloor, concrete, crawl space soil) usually require LGR or desiccant drying and daily meter logs.");
  }

  return {
    category,
    categoryLabel: categoryLabels[category],
    categoryEscalatedByTime: escalated,
    lossClass,
    lossClassLabel: classLabels[lossClass],
    diySuitable: diySafe,
    recommendedPpe: ppe,
    nextSteps,
    disclaimer: "General classification estimate based on IICRC S500-style definitions. Not a substitute for an on-site professional inspection."
  };
}

if (typeof module !== "undefined") module.exports = { classifyWaterDamage, SOURCE_BASE_CATEGORY, BOUND_WATER_MATERIALS };

// Browser: expose the same API used by the npm package.
if (typeof module === "undefined") { globalThis.ToolA = { classifyWaterDamage, SOURCE_BASE_CATEGORY, BOUND_WATER_MATERIALS }; }
