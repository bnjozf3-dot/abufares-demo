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
