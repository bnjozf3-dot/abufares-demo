/* ====== brand mark: the company emblem, clean crop on a white disc ====== */
const BRAND_MARK = "data:image/png;base64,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";
(function () {
  // header + footer mark: same emblem everywhere, 40px, perfectly round
  const applyBrand = () => {
    document.querySelectorAll(".brand img, .ftr img").forEach(img => {
      img.src = BRAND_MARK;
      img.style.width = "40px"; img.style.height = "40px";
      img.style.borderRadius = "50%"; img.style.objectFit = "cover";
      img.style.background = "#fff";
    });
  };
  // social links become named buttons, in the footer only
  const social = '.ftr a[href*="facebook.com"],.ftr a[href*="instagram.com"],.ftr a[href="https://wa.me/249922390460"]';
  const css = document.createElement("style");
  css.textContent = social + '{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:10px 16px;border-radius:12px;font-weight:800;font-size:13.5px;line-height:1;color:#fff;background:rgba(255,255,255,.10);border:1.5px solid rgba(255,255,255,.38)}'
    + social.replace(/,/g, ':hover,') + ':hover{background:rgba(255,255,255,.2)}';
  document.head.appendChild(css);
  // social links show the network logo inside a square button, with an accessible name
  const ICONS = {
    facebook: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M13.5 22v-8h2.7l.4-3.1h-3.1V8.9c0-.9.3-1.5 1.6-1.5h1.6V4.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.3H7.6V14h2.7v8h3.2z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5"/><circle cx="12" cy="12" r="4.1"/><circle cx="17.1" cy="6.9" r="1.1" fill="currentColor" stroke="none"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M12 2a9.9 9.9 0 0 0-8.5 15L2 22l5.2-1.4A9.9 9.9 0 1 0 12 2zm0 18.1c-1.5 0-3-.4-4.3-1.2l-.3-.2-3.1.8.8-3-.2-.3A8.1 8.1 0 1 1 12 20.1zm4.5-6c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-.7-.3-1.4-.7-2-1.3-.5-.5-.9-1.1-1.2-1.8-.1-.2 0-.4.1-.5l.4-.5c.1-.2.2-.3.3-.5v-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.6.6-.9 1.3-.9 2.1 0 1.2.9 2.4 1 2.6.1.2 1.7 2.7 4.2 3.7 1.5.6 2.1.7 2.9.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2z"/></svg>'
  };
  const SOCIAL_MAP = [[/facebook/i, 'facebook', 'فيسبوك'], [/instagram/i, 'instagram', 'إنستقرام'], [/wa\.me/i, 'whatsapp', 'واتساب']];
  document.querySelectorAll(social).forEach(a => {
    const hit = SOCIAL_MAP.find(m => m[0].test(a.getAttribute('href') || ''));
    if (!hit) return;
    a.innerHTML = ICONS[hit[1]];
    a.setAttribute('aria-label', hit[2]);
    a.setAttribute('title', hit[2]);
    a.style.width = '48px'; a.style.height = '48px'; a.style.padding = '0'; a.style.minHeight = '48px';
  });

  // the office section still holds a 1px placeholder image: hide the empty block until a real photo exists
  const hideEmptyOffice = () => {
    document.querySelectorAll(".office-closing").forEach(sec => {
      const img = sec.querySelector("img");
      if (!img) { sec.style.display = "none"; return; }
      if (img.complete && img.naturalWidth <= 2) { sec.style.display = "none"; return; }
      img.addEventListener("error", () => { sec.style.display = "none"; }, { once: true });
      img.addEventListener("load", () => { if (img.naturalWidth <= 2) sec.style.display = "none"; }, { once: true });
    });
  };
  const boot = () => { applyBrand(); hideEmptyOffice(); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();

/* ====== map target: the only place the Google Maps search is set ====== */
/* When the engineer sends the exact pin, change MAP_QUERY here and nowhere else. */
const MAP_QUERY = "مربع 8 كافوري الخرطوم بحري";
(function () {
  const applyMap = () => {
    const href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(MAP_QUERY);
    document.querySelectorAll("a[data-map]").forEach(a => { a.href = href; });
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", applyMap); else applyMap();
})();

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
/* ===== mobile pass (<=640px) ===== */
@media(max-width:640px){
  .wrap{padding-inline:20px}
  .sec{padding-top:44px;padding-bottom:44px}
  .sec--blue.sec--blue,.sec--paper.sec--paper,.sec--yellow.sec--yellow,.sec--ink.sec--ink{padding-top:44px;padding-bottom:44px}
  .sec>.wrap>.kick:first-child,.sec>.wrap>h2.t:first-child{margin-top:0}
  h1.t{font-size:1.72rem;line-height:1.45;margin:0 0 16px;letter-spacing:0}
  h2.t,.t{font-size:1.38rem;line-height:1.5;margin:0 0 14px;letter-spacing:0}
  p,.lead{font-size:1rem;line-height:1.85}
  p{margin-bottom:12px}
  .lead{margin-bottom:20px}
  .kick{font-size:12.5px;line-height:1.6;padding:6px 12px}
  .chips{gap:10px}
  .chips a{min-height:44px;display:inline-flex;align-items:center;padding:10px 14px;font-size:.95rem}
  .hero{min-height:0;padding-block:52px 40px}
  .hero-in{padding:0}
  .hero .hero-headline{font-size:1.85rem;line-height:1.55;letter-spacing:0;margin:18px 0 16px;max-width:none;text-wrap:pretty}
  .hero .hero-headline .swipe{padding:0 4px;border-radius:6px;-webkit-box-decoration-break:clone;box-decoration-break:clone}
  .hero p{font-size:1rem;line-height:1.85;max-width:none;margin:0 0 24px}
  .cta-row{gap:12px}
  .btn{min-height:52px;font-size:1rem;padding:15px 18px;border-radius:14px}
  .cta-row .btn{width:100%;justify-content:center}
  .grid.g2,.grid.g3{grid-template-columns:1fr;gap:16px}
  .card{padding:20px;border-radius:16px}
  .card p{font-size:.98rem;line-height:1.8}
  .spine a{padding:18px}
  .tiles{grid-template-columns:1fr 1fr;gap:12px}
  .tile{padding:14px;font-size:.95rem;line-height:1.5}
  .rail.rail-grid{grid-template-columns:1fr 1fr;gap:12px}
  .rail a{padding:14px;font-size:.95rem;line-height:1.5}
  .calc{padding:20px}
  .calc .fld{margin-bottom:16px}
  .fld label{font-size:.95rem;line-height:1.6;margin-bottom:6px;display:block}
  .fld input,.fld select,.fld textarea{min-height:50px;font-size:1rem;padding:12px 14px;border-radius:12px}
  .total{padding:16px;font-size:1rem;line-height:1.6}
  .brk{display:block;overflow-x:auto}
  .brk th,.brk td{padding:12px 10px;font-size:.92rem;line-height:1.5;white-space:nowrap}
  .cstrip{padding-block:36px}
  .cstrip .row{gap:12px;flex-direction:column}
  .cstrip .row a{width:100%;min-height:52px;justify-content:center}
  .callbar{gap:10px;padding:10px}
  .callbar a{min-height:48px}
  .ftr{padding-block:40px}
  .ftr .fnav{gap:12px}
  .office-closing{padding-block:40px}
}
@media(max-width:640px){
  .identity-sign{margin:6px 0 18px}
  .identity-date{margin:16px 0 8px;font-size:.95rem;letter-spacing:.04em}
  .sec>.wrap>h2.t+.chips{margin-top:14px}
  .sec .wrap>.kick{margin-bottom:12px}
  .hero .kicker{margin-bottom:4px}
  .spine{gap:14px}
  .tiles .tile h3,.tile b{line-height:1.5}
  .ftr{font-size:.95rem;line-height:1.8}
  .ftr h4{margin-top:24px}
  .phero{padding-block:84px 44px}
  .phero h1{font-size:1.6rem;line-height:1.5;max-width:none}
}
@media(max-width:640px){
  body{padding-bottom:118px}
  .callbar{padding:8px 10px calc(8px + env(safe-area-inset-bottom))}
}
@media(max-width:400px){
  .hdr-in{gap:8px;padding-inline:2px}
  .brand{gap:6px;min-width:0}
  .brand b{font-size:12.5px;line-height:1.25;letter-spacing:0}
  .brand img{width:30px;height:30px;flex:0 0 auto}
  .hbtn{gap:6px}
  .hcall{display:grid;place-items:center;width:36px;height:36px;padding:0;font-size:0;border-radius:10px}
  .hcall::before{content:"☎";font-size:17px;line-height:1}
  .hcall .num{display:none}
  .lang{height:34px;padding:0 9px;font-size:12px}
  .burger{width:34px;height:34px;font-size:16px}
  .wrap{padding-inline:16px}
}

@media(max-width:640px){
  .cstrip{display:none}
  body{padding-bottom:132px}
  .ftr{padding-bottom:24px}
}

`;
document.head.appendChild(layoutRules);
/* ====== colour themes (blue = current site, plus three reference palettes) ====== */
const THEME_SWITCHER = true; /* false = remove the colour review strip from every page */
const themeStyle = document.createElement("style");
themeStyle.id = "theme-rules";
themeStyle.textContent = `
:root[data-theme="blue"]{color-scheme:dark;--blue:#1e4fd8;--blue-d:#0e2f8f;--ink:#0c1730;--yellow:#ffe27a;--yellow-s:#fff4c9;--paper:#10275a;--muted:#d0ddf9}
:root[data-theme="blue"] body{background:#091e49;color:#f5f8ff}
:root[data-theme="blue"] .sec--blue{background:#102d68;color:#f5f8ff}
:root[data-theme="blue"] .sec--ink,:root[data-theme="blue"] .office-closing{background:#0a224f;color:#f5f8ff}
:root[data-theme="blue"] .sec--paper{background:#10275a;color:#f5f8ff}
:root[data-theme="blue"] .sec--yellow{background:#142f69;color:#f5f8ff}
:root[data-theme="blue"] .prof-2{background:#183579;color:#f5f8ff}
:root[data-theme="blue"] .phero{background:#1a408a;color:#fff}
:root[data-theme="blue"] .phero:after{background:#294f9b}
:root[data-theme="blue"] .identity-sign{border-color:#91b4ff;box-shadow:0 10px 28px #07163570}
:root[data-theme="blue"] .kick{background:#294d99;color:#f6f9ff}
:root[data-theme="blue"] .card,:root[data-theme="blue"] .spine a,:root[data-theme="blue"] .calc{background:#204483!important;color:#f7faff!important;border-color:#4b73b3}
:root[data-theme="blue"] .card:before{background:#689bff}
:root[data-theme="blue"] .card p,:root[data-theme="blue"] .spine span,:root[data-theme="blue"] .lead,:root[data-theme="blue"] .note{color:#dae5ff}
:root[data-theme="blue"] .card .n,:root[data-theme="blue"] .spine .no{color:#aacaff;-webkit-text-stroke:1.5px #689bff}
:root[data-theme="blue"] .chips a,:root[data-theme="blue"] .rail a{background:#21478b!important;border-color:#658ed0!important;color:#f7faff!important}
:root[data-theme="blue"] .rail a b{color:#c3d8ff!important}
:root[data-theme="blue"] .fld input,:root[data-theme="blue"] .fld select,:root[data-theme="blue"] .fld textarea{background:#112e64;color:#ffffff;border-color:#678acf}
:root[data-theme="blue"] .fld input::placeholder,:root[data-theme="blue"] .fld textarea::placeholder{color:#c9daf7}
:root[data-theme="blue"] .fld input:focus,:root[data-theme="blue"] .fld select:focus,:root[data-theme="blue"] .fld textarea:focus{border-color:#a5c6ff;box-shadow:0 0 0 2px #a5c6ff55}
:root[data-theme="blue"] .brk td{border-color:#567db6}
:root[data-theme="blue"] .brk tr.sum td,:root[data-theme="blue"] .brk tr.sum output{color:#fcfdff}
:root[data-theme="blue"] .total{background:#133068}
:root[data-theme="blue"] .total output{color:#fcfdff}
:root[data-theme="blue"] .ph{color:#d3e2ff;border-color:#91b4ff}
:root[data-theme="blue"] .soon{color:#d4e0fb}
:root[data-theme="blue"] .ftr{background:#102c65;color:#f5f8ff}
:root[data-theme="blue"] .cstrip,:root[data-theme="blue"] .callbar{background:#0b2354;color:#f5f8ff}
:root[data-theme="blue"] .callbar .c2,:root[data-theme="blue"] .cstrip .wa2{background:#2253ad;border-color:#648ddd}
:root[data-theme="blue"] .hero .kicker{background:#153565dd;border-color:#8eafef;color:#ffffff}
:root[data-theme="blue"] .callbar a:focus-visible,:root[data-theme="blue"] .chips a:focus-visible,:root[data-theme="blue"] .cstrip a:focus-visible{outline:2px solid #a5c6ff}
:root[data-theme="blue"] .office-line{color:#f5f8ff}
:root[data-theme="blue"] .office-sub{color:#d3e2ff}
:root[data-theme="blue"] .num{color:#153cbb;background:#fff7d7}
:root[data-theme="blue"] .hdr{background:#1e4fd8;color:#ffffff}
:root[data-theme="blue"] .dpanel{background:#0e2f8f;color:#ffffff}
:root[data-theme="blue"] .err{color:#ffd0d0}
:root[data-theme="blue"] .identity-date{color:#ffe27a}

:root[data-theme="blue"] .sec--ink :is(.lead,.note,.soon,.ph),:root[data-theme="blue"] .sec--blue :is(.lead,.note,.soon,.ph),:root[data-theme="blue"] .office-closing :is(.lead,.note,.soon,.ph),:root[data-theme="blue"] .phero :is(.lead),:root[data-theme="blue"] .cstrip :is(.lead,.note,.soon){color:#f5f8ff}
:root[data-theme="blue"] .card :is(.lead,.note,.soon,.ph),:root[data-theme="blue"] .calc :is(.lead,.note,.soon,.ph),:root[data-theme="blue"] .total :is(.lead,.note){color:#dae5ff}
:root[data-theme="blue"] #design-offer .wrap>div{background:#17376f!important;border:1px solid #ecd676;color:#f5f8ff}
:root[data-theme="blue"] #design-offer :is(h1,h2,h3,.t,p,.lead,li,b,strong){color:#f5f8ff!important}
:root[data-theme="blue"] .ftr :is(.soon,.ph,.lead,.note){color:#f5f8ff}

:root[data-theme="light"]{color-scheme:light;--blue:#0a1f56;--blue-d:#061538;--ink:#0b1a45;--yellow:#c8971f;--yellow-s:#f3e6c8;--paper:#faf8f3;--muted:#4a5a7a}
:root[data-theme="light"] body{background:#faf8f3;color:#14224a}
:root[data-theme="light"] .sec--blue{background:#0a1f56;color:#f6f3ea}
:root[data-theme="light"] .sec--ink,:root[data-theme="light"] .office-closing{background:#061538;color:#f6f3ea}
:root[data-theme="light"] .sec--paper{background:#fdfcf8;color:#14224a}
:root[data-theme="light"] .sec--yellow{background:#f6f0e2;color:#14224a}
:root[data-theme="light"] .prof-2{background:#f8f2e5;color:#14224a}
:root[data-theme="light"] .phero{background:#0a1f56;color:#f6f3ea}
:root[data-theme="light"] .phero:after{background:#12306e}
:root[data-theme="light"] .identity-sign{border-color:#d9c9a2;box-shadow:0 10px 28px #0b1a4533}
:root[data-theme="light"] .kick{background:#eadfc4;color:#4a3712}
:root[data-theme="light"] .card,:root[data-theme="light"] .spine a,:root[data-theme="light"] .calc{background:#ffffff!important;color:#14224a!important;border-color:#e4dbc6}
:root[data-theme="light"] .card:before{background:#b8892b}
:root[data-theme="light"] .card p,:root[data-theme="light"] .spine span,:root[data-theme="light"] .lead,:root[data-theme="light"] .note{color:#3f4f6d}
:root[data-theme="light"] .card .n,:root[data-theme="light"] .spine .no{color:#a2761f;-webkit-text-stroke:1.5px #b8892b}
:root[data-theme="light"] .chips a,:root[data-theme="light"] .rail a{background:#ffffff!important;border-color:#d9c9a2!important;color:#14224a!important}
:root[data-theme="light"] .rail a b{color:#6b5a2f!important}
:root[data-theme="light"] .fld input,:root[data-theme="light"] .fld select,:root[data-theme="light"] .fld textarea{background:#f8f2e6;color:#14224a;border-color:#b9a883}
:root[data-theme="light"] .fld input::placeholder,:root[data-theme="light"] .fld textarea::placeholder{color:#6a6456}
:root[data-theme="light"] .fld input:focus,:root[data-theme="light"] .fld select:focus,:root[data-theme="light"] .fld textarea:focus{border-color:#a97d20;box-shadow:0 0 0 2px #a97d2055}
:root[data-theme="light"] .brk td{border-color:#e4dbc6}
:root[data-theme="light"] .brk tr.sum td,:root[data-theme="light"] .brk tr.sum output{color:#f6f3ea}
:root[data-theme="light"] .total{background:#0a1f56}
:root[data-theme="light"] .total output{color:#f6f3ea}
:root[data-theme="light"] .ph{color:#8a7a55;border-color:#cbb98d}
:root[data-theme="light"] .soon{color:#4a5a7a}
:root[data-theme="light"] .ftr{background:#061538;color:#f2eee2}
:root[data-theme="light"] .cstrip,:root[data-theme="light"] .callbar{background:#0a1f56;color:#f2eee2}
:root[data-theme="light"] .callbar .c2,:root[data-theme="light"] .cstrip .wa2{background:#2f6b52;border-color:#3f8a6a}
:root[data-theme="light"] .hero .kicker{background:#12306edd;border-color:#6f8ecb;color:#ffffff}
:root[data-theme="light"] .callbar a:focus-visible,:root[data-theme="light"] .chips a:focus-visible,:root[data-theme="light"] .cstrip a:focus-visible{outline:2px solid #a97d20}
:root[data-theme="light"] .office-line{color:#f6f3ea}
:root[data-theme="light"] .office-sub{color:#cfd6e6}
:root[data-theme="light"] .num{color:#0a1f56;background:#f3e6c8}
:root[data-theme="light"] .hdr{background:#0a1f56;color:#f6f3ea}
:root[data-theme="light"] .dpanel{background:#061538;color:#f6f3ea}
:root[data-theme="light"] .err{color:#b42318}
:root[data-theme="light"] .identity-date{color:#e8c98a}

:root[data-theme="light"] .sec--ink :is(.lead,.note,.soon,.ph),:root[data-theme="light"] .sec--blue :is(.lead,.note,.soon,.ph),:root[data-theme="light"] .office-closing :is(.lead,.note,.soon,.ph),:root[data-theme="light"] .phero :is(.lead),:root[data-theme="light"] .cstrip :is(.lead,.note,.soon){color:#f6f3ea}
:root[data-theme="light"] .card :is(.lead,.note,.soon,.ph),:root[data-theme="light"] .calc :is(.lead,.note,.soon,.ph),:root[data-theme="light"] .total :is(.lead,.note){color:#3f4f6d}
:root[data-theme="light"] #design-offer .wrap>div{background:#fffdf7!important;border:1px solid #c8971f;color:#14224a}
:root[data-theme="light"] #design-offer :is(h1,h2,h3,.t,p,.lead,li,b,strong){color:#14224a!important}
:root[data-theme="light"] .ftr :is(.soon,.ph,.lead,.note){color:#f2eee2}

:root[data-theme="dark"]{color-scheme:dark;--blue:#04123f;--blue-d:#020c2b;--ink:#02102f;--yellow:#e8a72a;--yellow-s:#f7e2b8;--paper:#071a42;--muted:#c3cee4}
:root[data-theme="dark"] body{background:#051538;color:#f7f5ef}
:root[data-theme="dark"] .sec--blue{background:#0a2350;color:#f7f5ef}
:root[data-theme="dark"] .sec--ink,:root[data-theme="dark"] .office-closing{background:#03102f;color:#f7f5ef}
:root[data-theme="dark"] .sec--paper{background:#071a42;color:#f7f5ef}
:root[data-theme="dark"] .sec--yellow{background:#0a2450;color:#f7f5ef}
:root[data-theme="dark"] .prof-2{background:#0b2a5c;color:#f7f5ef}
:root[data-theme="dark"] .phero{background:#0a2350;color:#f7f5ef}
:root[data-theme="dark"] .phero:after{background:#12326b}
:root[data-theme="dark"] .identity-sign{border-color:#d9a53a;box-shadow:0 10px 28px #020a2040}
:root[data-theme="dark"] .kick{background:#123a72;color:#f7f5ef}
:root[data-theme="dark"] .card,:root[data-theme="dark"] .spine a,:root[data-theme="dark"] .calc{background:#0b2a5c!important;color:#f7f5ef!important;border-color:#2c4d86}
:root[data-theme="dark"] .card:before{background:#e8a72a}
:root[data-theme="dark"] .card p,:root[data-theme="dark"] .spine span,:root[data-theme="dark"] .lead,:root[data-theme="dark"] .note{color:#d3dcee}
:root[data-theme="dark"] .card .n,:root[data-theme="dark"] .spine .no{color:#f0bd57;-webkit-text-stroke:1.5px #e8a72a}
:root[data-theme="dark"] .chips a,:root[data-theme="dark"] .rail a{background:#0d2f63!important;border-color:#35578f!important;color:#f7f5ef!important}
:root[data-theme="dark"] .rail a b{color:#f0c56a!important}
:root[data-theme="dark"] .fld input,:root[data-theme="dark"] .fld select,:root[data-theme="dark"] .fld textarea{background:#08244f;color:#ffffff;border-color:#3a5c95}
:root[data-theme="dark"] .fld input::placeholder,:root[data-theme="dark"] .fld textarea::placeholder{color:#c9d3e6}
:root[data-theme="dark"] .fld input:focus,:root[data-theme="dark"] .fld select:focus,:root[data-theme="dark"] .fld textarea:focus{border-color:#f0bd57;box-shadow:0 0 0 2px #f0bd5755}
:root[data-theme="dark"] .brk td{border-color:#2c4d86}
:root[data-theme="dark"] .brk tr.sum td,:root[data-theme="dark"] .brk tr.sum output{color:#f7f5ef}
:root[data-theme="dark"] .total{background:#0a2350}
:root[data-theme="dark"] .total output{color:#f7f5ef}
:root[data-theme="dark"] .ph{color:#c9d3e6;border-color:#6f8ecb}
:root[data-theme="dark"] .soon{color:#c9d3e6}
:root[data-theme="dark"] .ftr{background:#03102f;color:#f2f0e6}
:root[data-theme="dark"] .cstrip,:root[data-theme="dark"] .callbar{background:#02102f;color:#f2f0e6}
:root[data-theme="dark"] .callbar .c2,:root[data-theme="dark"] .cstrip .wa2{background:#2f6b52;border-color:#3f8a6a}
:root[data-theme="dark"] .hero .kicker{background:#12326bdd;border-color:#6f8ecb;color:#ffffff}
:root[data-theme="dark"] .callbar a:focus-visible,:root[data-theme="dark"] .chips a:focus-visible,:root[data-theme="dark"] .cstrip a:focus-visible{outline:2px solid #f0bd57}
:root[data-theme="dark"] .office-line{color:#f7f5ef}
:root[data-theme="dark"] .office-sub{color:#c9d3e6}
:root[data-theme="dark"] .num{color:#1a1205;background:#f0bd57}
:root[data-theme="dark"] .hdr{background:#04123f;color:#f7f5ef}
:root[data-theme="dark"] .dpanel{background:#020c2b;color:#f7f5ef}
:root[data-theme="dark"] .err{color:#ffb4b4}
:root[data-theme="dark"] .identity-date{color:#f0bd57}

:root[data-theme="dark"] .sec--ink :is(.lead,.note,.soon,.ph),:root[data-theme="dark"] .sec--blue :is(.lead,.note,.soon,.ph),:root[data-theme="dark"] .office-closing :is(.lead,.note,.soon,.ph),:root[data-theme="dark"] .phero :is(.lead),:root[data-theme="dark"] .cstrip :is(.lead,.note,.soon){color:#f7f5ef}
:root[data-theme="dark"] .card :is(.lead,.note,.soon,.ph),:root[data-theme="dark"] .calc :is(.lead,.note,.soon,.ph),:root[data-theme="dark"] .total :is(.lead,.note){color:#d3dcee}
:root[data-theme="dark"] #design-offer .wrap>div{background:#0b2a5c!important;border:1px solid #e8a72a;color:#f7f5ef}
:root[data-theme="dark"] #design-offer :is(h1,h2,h3,.t,p,.lead,li,b,strong){color:#f7f5ef!important}
:root[data-theme="dark"] .ftr :is(.soon,.ph,.lead,.note){color:#f2f0e6}

:root[data-theme="gold"]{color-scheme:light;--blue:#0a1c4e;--blue-d:#061538;--ink:#14224a;--yellow:#c8971f;--yellow-s:#f0dfb6;--paper:#f8f1e2;--muted:#4f5a6b}
:root[data-theme="gold"] body{background:#f8f1e2;color:#1a2340}
:root[data-theme="gold"] .sec--blue{background:#0a1c4e;color:#f8f2e4}
:root[data-theme="gold"] .sec--ink,:root[data-theme="gold"] .office-closing{background:#061538;color:#f8f2e4}
:root[data-theme="gold"] .sec--paper{background:#f9f0d9;color:#1a2340}
:root[data-theme="gold"] .sec--yellow{background:#eeddb2;color:#2b2413}
:root[data-theme="gold"] .prof-2{background:#f2e4c2;color:#2b2413}
:root[data-theme="gold"] .phero{background:#0a1c4e;color:#f8f2e4}
:root[data-theme="gold"] .phero:after{background:#143273}
:root[data-theme="gold"] .identity-sign{border-color:#d3b06a;box-shadow:0 10px 28px #241a0540}
:root[data-theme="gold"] .kick{background:#0a1c4e;color:#f8f2e4}
:root[data-theme="gold"] .card,:root[data-theme="gold"] .spine a,:root[data-theme="gold"] .calc{background:#fffaf0!important;color:#1a2340!important;border-color:#e0cda3}
:root[data-theme="gold"] .card:before{background:#b8892b}
:root[data-theme="gold"] .card p,:root[data-theme="gold"] .spine span,:root[data-theme="gold"] .lead,:root[data-theme="gold"] .note{color:#4a4433}
:root[data-theme="gold"] .card .n,:root[data-theme="gold"] .spine .no{color:#a2761f;-webkit-text-stroke:1.5px #b8892b}
:root[data-theme="gold"] .chips a,:root[data-theme="gold"] .rail a{background:#fffaf0!important;border-color:#d8c194!important;color:#1a2340!important}
:root[data-theme="gold"] .rail a b{color:#6b5a2f!important}
:root[data-theme="gold"] .fld input,:root[data-theme="gold"] .fld select,:root[data-theme="gold"] .fld textarea{background:#f7eed8;color:#1a2340;border-color:#b99f6c}
:root[data-theme="gold"] .fld input::placeholder,:root[data-theme="gold"] .fld textarea::placeholder{color:#6a5f4a}
:root[data-theme="gold"] .fld input:focus,:root[data-theme="gold"] .fld select:focus,:root[data-theme="gold"] .fld textarea:focus{border-color:#a97d20;box-shadow:0 0 0 2px #a97d2055}
:root[data-theme="gold"] .brk td{border-color:#e0cda3}
:root[data-theme="gold"] .brk tr.sum td,:root[data-theme="gold"] .brk tr.sum output{color:#f8f2e4}
:root[data-theme="gold"] .total{background:#0a1c4e}
:root[data-theme="gold"] .total output{color:#f8f2e4}
:root[data-theme="gold"] .ph{color:#8a7a55;border-color:#c9b483}
:root[data-theme="gold"] .soon{color:#4f5a6b}
:root[data-theme="gold"] .ftr{background:#061538;color:#f4efe2}
:root[data-theme="gold"] .cstrip,:root[data-theme="gold"] .callbar{background:#0a1c4e;color:#f4efe2}
:root[data-theme="gold"] .callbar .c2,:root[data-theme="gold"] .cstrip .wa2{background:#2f6b52;border-color:#3f8a6a}
:root[data-theme="gold"] .hero .kicker{background:#143273dd;border-color:#6f8ecb;color:#ffffff}
:root[data-theme="gold"] .callbar a:focus-visible,:root[data-theme="gold"] .chips a:focus-visible,:root[data-theme="gold"] .cstrip a:focus-visible{outline:2px solid #a97d20}
:root[data-theme="gold"] .office-line{color:#f8f2e4}
:root[data-theme="gold"] .office-sub{color:#e2d6b8}
:root[data-theme="gold"] .num{color:#0a1c4e;background:#f0dfb6}
:root[data-theme="gold"] .hdr{background:#0a1c4e;color:#f8f2e4}
:root[data-theme="gold"] .dpanel{background:#061538;color:#f8f2e4}
:root[data-theme="gold"] .err{color:#b42318}
:root[data-theme="gold"] .identity-date{color:#e8c98a}

:root[data-theme="gold"] .sec--ink :is(.lead,.note,.soon,.ph),:root[data-theme="gold"] .sec--blue :is(.lead,.note,.soon,.ph),:root[data-theme="gold"] .office-closing :is(.lead,.note,.soon,.ph),:root[data-theme="gold"] .phero :is(.lead),:root[data-theme="gold"] .cstrip :is(.lead,.note,.soon){color:#f8f2e4}
:root[data-theme="gold"] .card :is(.lead,.note,.soon,.ph),:root[data-theme="gold"] .calc :is(.lead,.note,.soon,.ph),:root[data-theme="gold"] .total :is(.lead,.note){color:#4a4433}
:root[data-theme="gold"] #design-offer .wrap>div{background:#fffaf0!important;border:1px solid #b8892b;color:#1a2340}
:root[data-theme="gold"] #design-offer :is(h1,h2,h3,.t,p,.lead,li,b,strong){color:#1a2340!important}
:root[data-theme="gold"] .ftr :is(.soon,.ph,.lead,.note){color:#f4efe2}

.tsw{display:flex;align-items:center;gap:6px;justify-content:center;padding:6px 10px;background:var(--blue);color:#fff;font-size:11.5px;font-weight:800;flex-wrap:wrap}
.tsw-l{opacity:.7}
.tsw button{display:inline-flex;align-items:center;gap:5px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.2);color:inherit;font:inherit;padding:4px 9px;border-radius:999px;cursor:pointer}
.tsw button i{width:11px;height:11px;border-radius:50%;display:block;box-shadow:0 0 0 1px rgba(255,255,255,.45)}
.tsw button.on{background:#fff;color:#0b1220;border-color:#fff}
body.drawer-open .tsw{display:none}
@media(max-width:520px){.tsw{gap:5px;font-size:10.5px;padding:5px 8px}.tsw button{padding:3px 7px}.tsw button i{width:10px;height:10px}}
`;
document.head.appendChild(themeStyle);
(function(){
  const picks = () => document.querySelectorAll("[data-theme-pick]");
  const mark = t => { for (const b of picks()) b.classList.toggle("on", b.getAttribute("data-theme-pick") === t); };
  for (const b of picks()) {
    b.addEventListener("click", () => {
      const t = b.getAttribute("data-theme-pick");
      document.documentElement.setAttribute("data-theme", t);
      try { localStorage.setItem("af-theme", t); } catch (e) {}
      mark(t); b.blur();
    });
  }
  mark(document.documentElement.getAttribute("data-theme") || "light");
  if (!THEME_SWITCHER) for (const s of document.querySelectorAll(".tsw")) s.remove();
})();

/* ====== price table (demo values — replace with the company's real rates) ====== */
const PRICE = {
  currency: "ج.س",
  perM2: { 1: 95000, 2: 105000, 3: 115000, 4: 125000, 5: 135000, 6: 145000, 7: 155000 },
  perColumn: 180000,
  demo: true
};

const fmt = n => new Intl.NumberFormat("en-US").format(Math.round(n));
// سعر الدولار: بيتقرأ من content/site.json. لو مش متسجّل، الأسعار تظهر بالجنيه بس.
let USD_RATE = null;
const CUR = n => fmt(n) + " " + PRICE.currency + (USD_RATE ? " ≈ $" + fmt(n / USD_RATE) : "");

// إعدادات الأسعار من اللوحة: سعر المتر للأرضي + زيادة كل دور + سعر الدولار
function applyPriceConfig(d) {
  if (!d) return;
  const m = d.money && Number(d.money.usdRate);
  USD_RATE = m > 0 ? m : null;
  const c = d.calculator || {};
  const base = Number(c.perM2Base), step = Number(c.perFloorStep);
  if (base > 0) {
    const perM2 = {};
    for (let f = 1; f <= 7; f++) perM2[f] = Math.round(base + (f - 1) * (Number.isFinite(step) ? step : 0));
    PRICE.perM2 = perM2;
  }
  if (Number(c.perColumn) > 0) PRICE.perColumn = Number(c.perColumn);
  document.querySelectorAll("#rates").forEach(el => { delete el.dataset.done; });
  document.querySelectorAll("[id$='-area'], #area").forEach(el => el.dispatchEvent(new Event("input", { bubbles: true })));
}
fetch("content/site.json", { cache: "no-store" }).then(r => r.json()).then(applyPriceConfig).catch(() => {});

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
const serviceNavAr = [['dept-struct.html', 'أعمال البناء والتنفيذ'], ['dept-arch.html', 'التصميم المعماري والانشائي'], ['dept-renovation.html', 'ترميم وصيانة المنازل'], ['dept-interior.html', 'أعمال الديكور والواجهات'], ['dept-facilities.html', 'صيانة المباني والمرافق']];
const serviceNavEn = [['dept-struct-en.html', 'Construction & Execution'], ['dept-arch-en.html', 'Architectural & Structural Design'], ['dept-renovation-en.html', 'Home Renovation & Maintenance'], ['dept-interior-en.html', 'Decoration & Facades'], ['dept-facilities-en.html', 'Building & Facility Maintenance']];
const serviceNav = window.AF_EN ? serviceNavEn : serviceNavAr;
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
  if (b && d) b.addEventListener("click", () => { d.classList.add("open"); document.body.classList.add("drawer-open"); });
  if (x && d) x.addEventListener("click", () => { d.classList.remove("open"); document.body.classList.remove("drawer-open"); });
  if (d) d.addEventListener("click", e => { if (e.target === d) { d.classList.remove("open"); document.body.classList.remove("drawer-open"); } });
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
    const lines = [title + " | " + (window.AF_EN ? "Abu Faris Engineering Co." : "شركة أبو فارس الهندسية")];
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
if (window.AF_EN) {
  wireForm(1, "Contact request", [["n1", "Name"], ["p1", "Phone number"], ["l1", "Project location"], ["w1", "What you need"]]);
  wireForm(2, "Construction project request", [["nm2", "Name"], ["p2", "Phone / WhatsApp"], ["md2", "Project location"], ["a2", "Area (m²)"], ["fl2", "Floors"], ["c2", "Columns"]]);
  wireForm(3, "Finishing project request", [["nm3", "Name"], ["p3", "Phone number"], ["ad3", "Address"], ["l3", "Project location"], ["s3", "Scope"]]);
} else {
  wireForm(1, "طلب مراسلات", [["n1", "الاسم"], ["p1", "رقم التليفون"], ["l1", "مكان الموقع"], ["w1", "الطلب"]]);
  wireForm(2, "طلب تنفيذ", [["nm2", "الاسم"], ["p2", "رقم التليفون / واتساب"], ["md2", "مكان المشروع"], ["a2", "المساحة (م²)"], ["fl2", "عدد الطوابق"], ["c2", "عدد الأعمدة"]]);
  wireForm(3, "طلب تشطيب", [["nm3", "الاسم"], ["p3", "رقم التليفون"], ["ad3", "العنوان"], ["l3", "مكان الموقع"], ["s3", "النطاق"]]);
}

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
