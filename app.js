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
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", applyBrand); else applyBrand();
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
