/* Shared layout rules for all pages, including existing static pages. */
const layoutRules = document.createElement("style");
layoutRules.textContent = "section, section :is(h1,h2,h3,[id]){scroll-margin-top:76px} #h-breakdown[hidden], #calc-breakdown[hidden]{display:none}";
document.head.appendChild(layoutRules);

/* ====== price table (demo values — replace with the company's real rates) ====== */
const PRICE = {
  currency: "ج.س",
  perM2: { 1: 95000, 2: 105000, 3: 115000, 4: 125000, 5: 135000, 6: 145000, 7: 155000 },
  perColumn: 180000,
  demo: true
};

const fmt = n => new Intl.NumberFormat("en-US").format(Math.round(n));
const CUR = n => fmt(n) + " " + PRICE.currency;

function calc(area, floors, cols) {
  if (!(area > 0) || !(floors >= 1)) return null;
  let build = 0;
  for (let f = 1; f <= floors; f++) build += area * (PRICE.perM2[f] || PRICE.perM2[7]);
  const columns = (cols > 0 ? cols : 0) * PRICE.perColumn * floors;
  return { areaTotal: area * floors, build, columns, total: build + columns, floors };
}

function wire(ids) {
  const a = document.getElementById(ids.area);
  const f = document.getElementById(ids.floors);
  const c = document.getElementById(ids.cols);
  const out = document.getElementById(ids.out);
  if (!a || !f || !out) return;
  const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  const prompt = document.getElementById(ids.prompt);
  const breakdown = document.getElementById(ids.breakdown);
  const run = () => {
    const area = a.valueAsNumber, floors = Number(f.value), cols = c && c.value ? c.valueAsNumber : 0;
    const r = Number.isFinite(area) && Number.isInteger(floors) && floors >= 1 && floors <= 7 && Number.isInteger(cols) && cols >= 0 ? calc(area, floors, cols) : null;
    const ready = r && Number.isFinite(r.total);
    if (breakdown) breakdown.hidden = !ready;
    if (prompt) prompt.hidden = !!ready;
    if (!ready) { out.textContent = breakdown ? "" : "—"; return; }
    out.textContent = CUR(r.total);
    set("b-area", fmt(r.areaTotal) + " م²");
    set("b-build", CUR(r.build));
    set("b-cols", CUR(r.columns));
    set("b-floors", r.floors + (r.floors === 1 ? " دور" : " أدوار"));
  };
  [a, f, c].forEach(el => el && el.addEventListener("input", run));
  f && f.addEventListener("change", run);
  run();

  const rates = document.getElementById("rates");
  if (rates && !rates.dataset.done) {
    rates.dataset.done = "1";
    rates.innerHTML = Object.keys(PRICE.perM2)
      .map(k => '<tr><td>الدور ' + k + "</td><td>" + CUR(PRICE.perM2[k]) + " / م²</td></tr>")
      .join("") + '<tr><td>العمود (لكل دور)</td><td>' + CUR(PRICE.perColumn) + "</td></tr>";
  }
}
wire({ area: "h-area", floors: "h-floors", cols: "h-cols", out: "h-out", prompt: "h-prompt", breakdown: "h-breakdown" });
wire({ area: "area", floors: "floors", cols: "cols", out: "out", prompt: "calc-prompt", breakdown: "calc-breakdown" });

/* ====== drawer ====== */
(function () {
  const b = document.getElementById("burger");
  const d = document.getElementById("drawer");
  const x = document.getElementById("dclose");
  if (b && d) b.addEventListener("click", () => d.classList.add("open"));
  if (x && d) x.addEventListener("click", () => d.classList.remove("open"));
  if (d) d.addEventListener("click", e => { if (e.target === d) d.classList.remove("open"); });
})();

/* ====== forms (client-side only, saved locally for the demo) ====== */
function wireForm(id, errId, okId, fields, kind) {
  const f = document.getElementById(id);
  if (!f) return;
  f.addEventListener("submit", e => {
    e.preventDefault();
    const data = {};
    let bad = false;
    fields.forEach(k => {
      const el = document.getElementById(k);
      const v = el ? el.value.trim() : "";
      data[k] = v;
      if (!v) { bad = true; el && el.classList.add("bad"); }
      else el && el.classList.remove("bad");
    });
    const err = document.getElementById(errId);
    const ok = document.getElementById(okId);
    if (bad) { err.style.display = "block"; ok.style.display = "none"; return; }
    err.style.display = "none";
    const all = JSON.parse(localStorage.getItem("abufaris_forms") || "[]");
    all.push({ kind, at: new Date().toISOString(), data });
    localStorage.setItem("abufaris_forms", JSON.stringify(all));
    f.querySelectorAll("input,textarea").forEach(el => { el.value = ""; });
    ok.style.display = "block";
    ok.textContent = "تم استلام الطلب — محفوظ في هذه النسخة التجريبية (" + all.length + " طلب).";
  });
}
wireForm("f1", "e1", "o1", ["n1", "p1", "l1", "w1"], "contact");
wireForm("f2", "e2", "o2", ["p2", "a2", "c2"], "exec");
wireForm("f3", "e3", "o3", ["p3", "ad3", "l3"], "finish");

/* ====== hero video from base64 parts ====== */
(function () {
  const v = document.getElementById("heroVid");
  if (!v) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const parts = [1, 2, 3, 4];
  Promise.all(parts.map(n => fetch("hero-vid-" + n + ".b64").then(r => r.text()).catch(() => "")))
    .then(txts => {
      const s = txts.join("");
      if (!s) return;
      const bin = atob(s);
      const buf = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) buf[i] = bin.charCodeAt(i);
      const url = URL.createObjectURL(new Blob([buf], { type: "video/mp4" }));
      v.src = url;
      v.addEventListener("canplay", () => { v.classList.add("ready"); const p = v.play(); if (p) p.catch(() => {}); });
    })
    .catch(() => {});
})();

/* ====== hydrate base64 images ====== */
(function () {
  document.querySelectorAll('img[data-b64]').forEach(function (img) {
    var f = img.getAttribute('data-b64');
    fetch(f).then(function (r) { return r.text(); }).then(function (t) {
      img.src = 'data:image/jpeg;base64,' + t.trim();
      img.removeAttribute('data-b64');
    }).catch(function () {});
  });
})();
