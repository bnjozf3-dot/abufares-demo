/* Shared layout rules for all pages, including existing static pages. */
const layoutRules = document.createElement("style");
layoutRules.textContent = "section, section :is(h1,h2,h3,[id]){scroll-margin-top:76px} #h-breakdown[hidden], #calc-breakdown[hidden]{display:none}";
layoutRules.textContent += `
.num{font-weight:900;font-size:15px;color:#153cbb;background:#fff7d7;border-radius:7px;padding:1px 4px;white-space:nowrap;direction:ltr;unicode-bidi:isolate;display:inline-block}
.hcall .num{font-size:12px;padding:0;background:transparent}.callbar a{padding-inline:6px;gap:4px}.callbar .num,.wa2 .num{font-size:13px}.callbar .c1 .num{background:transparent}
.cstrip .secondary-contact{gap:4px}.cstrip .secondary-contact .num{font-size:13px}
.eml{display:inline-block;max-width:100%;vertical-align:middle}@media(max-width:760px){.cstrip .eml{grid-column:1/-1}.chips .eml{grid-column:1/-1;justify-self:center}}.eml .num{font-size:12.5px;white-space:normal;overflow-wrap:anywhere;line-height:1.4;text-align:center}
.office-closing{margin:0;background:#0c1730;padding:18px 18px 0}.office-closing img{max-width:680px;width:100%;height:auto;display:block;border-radius:18px;margin:auto}
body:has(.office-closing) .ftr{padding-bottom:30px}
@media(max-width:380px){.hcall .num{font-size:11px}.callbar .c2{font-size:12px}.cstrip .wa2{padding-inline:4px;gap:4px}.brand{gap:5px}}

:root{color-scheme:dark;--paper:#10275a;--muted:#d0ddf9}
body{color:#f5f8ff;background:#091e49}
.sec--blue,.sec--ink,.sec--paper,.sec--yellow,.prof-2{color:#f5f8ff}
.sec--blue{background:#102d68}.sec--ink,.office-closing{background:#0a224f}.sec--paper{background:#10275a}.sec--yellow{background:#142f69}.prof-2{background:#183579}
.phero{background:#1a408a}.phero:after{background:#294f9b}.identity-sign{border:2px solid #91b4ff;box-shadow:0 10px 28px #07163570}.identity-sign{max-width:760px}
@media(min-width:900px){.hero video,.hero .poster{object-position:50% 20%}.office-closing img{max-width:520px}}
.kick,.sec--blue .kick,.sec--ink .kick,.prof-2 .kick{background:#294d99;color:#f6f9ff;transform:none}
.card,.spine a,.calc{background:#204483!important;color:#f7faff!important;border-color:#4b73b3}
.card:before{background:#689bff}.card p,.spine span,.lead,.prof-2 .lead,.note{color:#dae5ff}
.card .n,.spine .no{color:#aacaff;opacity:1;-webkit-text-stroke:0}.chips a,.rail a{background:#21478b!important;border-color:#658ed0!important;color:#f7faff!important}.rail a b{color:#c3d8ff!important}
.fld input,.fld select,.fld textarea{background:#112e64;color:#fff;border-color:#678acf}.fld input::placeholder,.fld textarea::placeholder{color:#c9daf7}.fld input:focus,.fld select:focus,.fld textarea:focus{border-color:#a5c6ff;box-shadow:0 0 0 2px #a5c6ff55}.fld input.bad{border-color:#ffacac}
.brk td{border-color:#567db6}.brk tr.sum td,.brk tr.sum output{color:#fcfdff}.note a{text-decoration:underline}.err{color:#ffd0d0}.ok{background:#d9f1ee;color:#104d54}.total{background:#133068}.total output{color:#fff}.estimate-note{background:#cbdfff;color:#102b5b}
.ph{color:#d3e2ff;border-color:#91b4ff}.soon{opacity:1;color:#d4e0fb}.ftr{background:#102c65}.cstrip,.callbar{background:#0b2354}.callbar .c2,.cstrip .wa2{background:#2253ad;border-color:#648ddd}
#design-offer .wrap>div{background:#17376f!important;border:1px solid #ecd676}.hero .kicker{color:#fff;background:#153565dd;border-color:#8eafef}
.ftr a:has(.num),.chips a:has(.num){opacity:1}.callbar a:focus-visible,.chips a:focus-visible,.cstrip a:focus-visible{outline:2px solid #b7d3ff}
body:has(#identity){padding-bottom:86px}
@media(max-width:480px){.hdr-in{height:56px;gap:8px}.brand{flex:1 1 auto;min-width:0;gap:7px}.brand img{width:34px;height:34px}.brand small{display:none}.brand b{font-size:13px}
.hcall{font-size:0;padding:0;width:40px;height:40px;display:grid;place-items:center;flex:0 0 auto}.hcall .num{display:none}.hcall::before{content:"\u260E";font-size:19px}.burger{width:38px;height:38px;font-size:18px}}
.office-closing{background:#0a224f;padding:26px 0 30px}
.office-in{max-width:1120px;margin:0 auto;padding:0 18px;display:grid;gap:20px;align-items:center}
.office-in figure{margin:0}
.office-in img{width:100%;aspect-ratio:1/1;max-height:560px;object-fit:cover;object-position:50% 28%;border-radius:18px;display:block}
.office-line{font-size:clamp(1.05rem,3vw,1.55rem);font-weight:900;margin:12px 0 14px;color:#fff;line-height:1.45}
.office-sub{color:#d3e2ff;font-weight:800;margin:0 0 16px}
.hero .hero-headline,.hero p{text-shadow:0 2px 12px rgba(4,12,32,.8),0 1px 3px rgba(4,12,32,.65)}
.hero::after{background:linear-gradient(180deg,rgba(8,20,52,.05) 0%,rgba(8,20,52,.22) 24%,rgba(8,20,52,.70) 46%,rgba(8,20,52,.93) 100%)}
@media(min-width:820px){.office-in{grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:38px}.office-in img{aspect-ratio:4/3;max-height:none}}
@media(max-width:640px){.hero{min-height:430px}.hero video,.hero .poster{object-position:50% 32%}}
`;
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

/* Keep department navigation current on older copies of the shared shell. */
const serviceNav = [['dept-struct.html', 'أعمال البناء والتنفيذ'], ['dept-arch.html', 'التصميم المعماري والانشائي'], ['dept-renovation.html', 'ترميم وصيانة المنازل'], ['dept-interior.html', 'أعمال الديكور والواجهات'], ['dept-facilities.html', 'صيانة المباني والمرافق']];
function departmentLinks(root){
  for(const [href,label] of serviceNav){const a=document.createElement('a'); a.href=href; a.textContent=label; root.append(a);}
}
const drawerSection = [...document.querySelectorAll('.dpanel h4')].find(n=>n.textContent.trim()==='الأقسام');
if(drawerSection&&!drawerSection.hasAttribute('data-dept-nav')){
  const next = drawerSection.nextElementSibling;
  let node=next; while(node&&node.tagName==='A'){const after=node.nextElementSibling;node.remove();node=after;}
  const links=document.createDocumentFragment(); departmentLinks(links); drawerSection.after(links);
}
const footerNav=document.querySelector('.ftr .fnav');
if(footerNav&&!document.querySelector('[data-dept-footer]')){
  const nav=document.createElement('nav');nav.className='fnav';nav.setAttribute('aria-label','أقسام الشركة');departmentLinks(nav);footerNav.after(nav);
}

for(const a of document.querySelectorAll('.callbar .c2,.cstrip .wa2')){
  if(!a.querySelector('.num')){const n=document.createElement('span');n.className='num';n.dir='ltr';n.textContent='0922 390 460';a.append(n);}
}
/* ====== drawer ====== */
(function () {
  const b = document.getElementById("burger");
  const d = document.getElementById("drawer");
  const x = document.getElementById("dclose");
  if (b && d) b.addEventListener("click", () => d.classList.add("open"));
  if (x && d) x.addEventListener("click", () => d.classList.remove("open"));
  if (d) d.addEventListener("click", e => { if (e.target === d) d.classList.remove("open"); });
})();

/* ====== forms: prepare a WhatsApp draft, never claim it was sent ====== */
function wireForm(number, title, fields) {
  const f = document.getElementById("f" + number);
  if (!f) return;
  const err = document.getElementById("e" + number);
  const status = document.getElementById("o" + number);
  const reopen = status.querySelector("[data-wa-reopen]");
  // Older cached HTML has no WhatsApp confirmation: do not claim success there.
  f.addEventListener("submit", e => {
    e.preventDefault();
    if (!reopen) return;
    const lines = [title + " | شركة أبو فارس الهندسية"];
    let firstInvalid;
    for (const [id, label] of fields) {
      const el = document.getElementById(id);
      const value = el.value.trim();
      const digits = value.replace(/[^0-9٠-٩۰-۹]/g, "");
      const valid = value && el.validity.valid && (el.type !== "tel" || (digits.length >= 7 && digits.length <= 15 && /^[+0-9٠-٩۰-۹\s().-]+$/.test(value)));
      el.classList.toggle("bad", !valid);
      el.setAttribute("aria-invalid", String(!valid));
      if (!valid && !firstInvalid) firstInvalid = el;
      lines.push(label + ": " + value);
    }
    err.style.display = firstInvalid ? "block" : "none";
    status.hidden = Boolean(firstInvalid);
    status.style.display = firstInvalid ? "none" : "block";
    if (firstInvalid) { firstInvalid.focus(); return; }
    const url = "https://wa.me/249922390460?text=" + encodeURIComponent(lines.join("\n"));
    reopen.href = url;
    window.open(url, "_blank", "noopener,noreferrer");
    status.scrollIntoView({block:"center"});
  });
  if (reopen) f.querySelector('button[type="submit"]').disabled = false;
}
wireForm(1, "طلب مراسلات", [["n1", "الاسم"], ["p1", "رقم التليفون"], ["l1", "مكان الموقع"], ["w1", "الطلب"]]);
wireForm(2, "طلب تنفيذ", [["p2", "رقم التليفون / واتساب"], ["a2", "المساحة (م²)"], ["fl2", "عدد الطوابق"], ["c2", "عدد الأعمدة"]]);
wireForm(3, "طلب تشطيب", [["p3", "رقم التليفون"], ["ad3", "العنوان"], ["l3", "مكان الموقع"], ["s3", "النطاق"]]);

/* ====== hero video from base64 parts ====== */
(function () {
  const v = document.getElementById("heroVid");
  if (!v) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const begin = () => {
  const parts = Array.from({length:Number(v.dataset.parts || 4)}, (_,i)=>i+1);
  const clip = v.dataset.clip || "hero-vid";
  Promise.all(parts.map(n => fetch(clip + "-" + n + ".b64").then(r => r.text()).catch(() => "")))
    .then(txts => {
      const s = txts.join("");
      if (!s) return;
      const bin = atob(s);
      const buf = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) buf[i] = bin.charCodeAt(i);
      const url = URL.createObjectURL(new Blob([buf], { type: "video/mp4" }));
      v.src = url;
      v.addEventListener("canplay", () => { const playing=v.play(); if(playing) playing.then(()=>v.classList.add("ready")).catch(()=>{}); }, {once:true});
    })
    .catch(() => {});
  };
  if ("IntersectionObserver" in window) {
    const watcher=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){watcher.disconnect();begin();}}, {threshold:0.12});
    watcher.observe(v);
  } else begin();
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
