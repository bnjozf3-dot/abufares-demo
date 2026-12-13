/* ====== brand mark: the company emblem, cropped from her own signboard artwork ====== */
const BRAND_MARK = "data:image/jpeg;base64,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";
(function () {
  const applyBrand = () => {
    document.querySelectorAll(".brand img, .ftr img").forEach(img => {
      img.src = BRAND_MARK;
      img.style.width = "46px"; img.style.height = "46px";
      img.style.borderRadius = "50%"; img.style.objectFit = "cover";
    });
  };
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
