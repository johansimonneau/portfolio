/* ==========================================================================
   Johan Simonneau — Portfolio
   tarifs-en.js — English version of the interactive day-rate simulator on
   /en-tarifs. Same logic and figures as tarifs.js (base rate, discount cap),
   only the result strings are in English. No backend: the calculation runs
   client-side from the discount grid shown on the page (engagement length,
   day volume, combined levers), capped at -25% total. Indicative result,
   the final rate is confirmed at the quote stage.
   ========================================================================== */

(function () {
  "use strict";

  var root = document.getElementById("tjmSim");
  if (!root) return;

  var BASE = 550;
  var CAP = 25;
  var state = { duree: 0, volume: 0, leviers: 0 };

  var valueEl = document.getElementById("tjmSimValue");
  var detailEl = document.getElementById("tjmSimDetail");

  function update() {
    var total = state.duree + state.volume + state.leviers;
    var applied = Math.min(total, CAP);
    var price = Math.round(BASE * (1 - applied / 100));
    valueEl.textContent = price;

    if (applied === 0) {
      detailEl.textContent = "Reference rate — no discount applied.";
      return;
    }

    var saved = BASE - price;
    var cappedNote = total > CAP ? " (capped at -" + CAP + "%)" : "";
    detailEl.textContent = "-" + applied + "% discount" + cappedNote + ", or €" + saved + " less than the reference rate.";
  }

  root.querySelectorAll("[data-sim-group]").forEach(function (group) {
    var key = group.getAttribute("data-sim-group");
    group.querySelectorAll("button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        group.querySelectorAll("button").forEach(function (b) {
          b.classList.remove("is-selected");
        });
        btn.classList.add("is-selected");
        state[key] = parseInt(btn.getAttribute("data-value"), 10);
        update();
      });
    });
  });

  update();
})();
