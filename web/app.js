const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function run() {
  const out = $("results");
  let r;
  try {
    r = ToolA.classifyWaterDamage({
      source: $("src").value,
      hoursStanding: Number($("hrs").value),
      wetSurfacePct: Number($("pct").value),
      wickingHeightInches: Number($("wick").value),
      boundMaterials: [...document.querySelectorAll(".bm:checked")].map((c) => c.value),
    });
  } catch (e) {
    out.innerHTML = '<div class="err">' + esc(e.message) + "</div>";
    return;
  }
  const catCls = r.category === 1 ? "low" : r.category === 2 ? "moderate" : "critical";
  out.innerHTML =
    '<div class="result-head"><div><div class="lbl">Contamination category</div><div class="big" style="font-size:24px">' + esc(r.categoryLabel) + "</div>" +
    (r.categoryEscalatedByTime ? '<div style="font-size:13px;color:#9a3412;margin-top:4px">Raised one category because water stood 48 hours or more.</div>' : "") +
    '</div><span class="badge ' + catCls + '">Category ' + r.category + "</span></div>" +
    '<div class="metrics">' +
      '<div class="metric"><strong>Class ' + r.lossClass + '</strong><span>' + esc(["Least water, slow absorption", "Floor + lower walls wet", "Walls / ceiling / subfloor saturated", "Bound water in dense materials"][r.lossClass - 1]) + '</span></div>' +
      '<div class="metric"><strong>' + (r.diySuitable ? "Possible" : "Not advised") + '</strong><span>Small DIY cleanup</span></div>' +
      '<div class="metric"><strong>' + r.recommendedPpe.length + '</strong><span>Protective items suggested</span></div>' +
    "</div>" +
    '<h3 class="sec">Protective gear</h3><ul class="list">' + r.recommendedPpe.map((x) => "<li>" + esc(x) + "</li>").join("") + "</ul>" +
    '<h3 class="sec">Next steps</h3><ul class="list">' + r.nextSteps.map((x) => "<li>" + esc(x) + "</li>").join("") + "</ul>" +
    '<p class="disc">' + esc(r.disclaimer) + "</p>";
}
["src", "hrs", "pct", "wick"].forEach((id) => { $(id).addEventListener("input", run); $(id).addEventListener("change", run); });
document.querySelectorAll(".bm").forEach((c) => c.addEventListener("change", run));
run();
