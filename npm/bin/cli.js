#!/usr/bin/env node
"use strict";
const { classifyWaterDamage } = require("../src/index");
const args = {};
for (let i = 2; i < process.argv.length; i++) {
  if (process.argv[i].startsWith("--") && i + 1 < process.argv.length) args[process.argv[i].slice(2)] = process.argv[++i];
}
if (!args.source || process.argv.includes("--help")) {
  console.log("Usage: water-damage-category-class --source supply_line|appliance_drain|lake_creek_rain|sewage_backup|groundwater_seepage [--hours 6] [--wet-pct 25] [--wicking 12] [--bound-materials hardwood,subfloor]");
  process.exit(args.source ? 0 : 1);
}
console.log(JSON.stringify(classifyWaterDamage({
  source: args.source,
  hoursStanding: Number(args.hours || 6),
  wetSurfacePct: Number(args["wet-pct"] || 20),
  wickingHeightInches: Number(args.wicking || 6),
  boundMaterials: args["bound-materials"] ? args["bound-materials"].split(",") : []
}), null, 2));
