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

:root[data-theme="navy"]{color-scheme:dark;--blue:#1b3a5c;--blue-d:#0f2540;--ink:#0a1a2a;--yellow:#cfd8e2;--yellow-s:#e6ecf2;--paper:#102436;--muted:#c9d7e4}
:root[data-theme="navy"] body{background:#0b1a28;color:#eef3f8}
:root[data-theme="navy"] .sec--blue{background:#12283a;color:#eef3f8}
:root[data-theme="navy"] .sec--ink,:root[data-theme="navy"] .office-closing{background:#0d1f2e;color:#eef3f8}
:root[data-theme="navy"] .sec--paper{background:#102436;color:#eef3f8}
:root[data-theme="navy"] .sec--yellow{background:#152c40;color:#eef3f8}
:root[data-theme="navy"] .prof-2{background:#183349;color:#eef3f8}
:root[data-theme="navy"] .phero{background:#1b3a55;color:#f4f8fb}
:root[data-theme="navy"] .phero:after{background:#2a4d6b}
:root[data-theme="navy"] .identity-sign{border-color:#7fa0bd;box-shadow:0 10px 28px #05121e70}
:root[data-theme="navy"] .kick{background:#2a4d6d;color:#f2f7fb}
:root[data-theme="navy"] .card,:root[data-theme="navy"] .spine a,:root[data-theme="navy"] .calc{background:#1d3d59!important;color:#eef4fa!important;border-color:#3d6183}
:root[data-theme="navy"] .card:before{background:#8fb0cc}
:root[data-theme="navy"] .card p,:root[data-theme="navy"] .spine span,:root[data-theme="navy"] .lead,:root[data-theme="navy"] .note{color:#d6e2ec}
:root[data-theme="navy"] .card .n,:root[data-theme="navy"] .spine .no{color:#a9c4da;-webkit-text-stroke:1.5px #8fb0cc}
:root[data-theme="navy"] .chips a,:root[data-theme="navy"] .rail a{background:#1f4260!important;border-color:#4d7699!important;color:#eef4fa!important}
:root[data-theme="navy"] .rail a b{color:#c6d8e6!important}
:root[data-theme="navy"] .fld input,:root[data-theme="navy"] .fld select,:root[data-theme="navy"] .fld textarea{background:#123049;color:#ffffff;border-color:#4a6d8c}
:root[data-theme="navy"] .fld input::placeholder,:root[data-theme="navy"] .fld textarea::placeholder{color:#c3d5e4}
:root[data-theme="navy"] .fld input:focus,:root[data-theme="navy"] .fld select:focus,:root[data-theme="navy"] .fld textarea:focus{border-color:#9fbcd4;box-shadow:0 0 0 2px #9fbcd455}
:root[data-theme="navy"] .brk td{border-color:#3f5f7d}
:root[data-theme="navy"] .brk tr.sum td,:root[data-theme="navy"] .brk tr.sum output{color:#f4f9fd}
:root[data-theme="navy"] .total{background:#14314c}
:root[data-theme="navy"] .total output{color:#f4f9fd}
:root[data-theme="navy"] .ph{color:#cfe0ee;border-color:#7fa0bd}
:root[data-theme="navy"] .soon{color:#cfdcea}
:root[data-theme="navy"] .ftr{background:#0f2537;color:#eef3f8}
:root[data-theme="navy"] .cstrip,:root[data-theme="navy"] .callbar{background:#0a1c2b;color:#eef3f8}
:root[data-theme="navy"] .callbar .c2,:root[data-theme="navy"] .cstrip .wa2{background:#2f5f86;border-color:#4a7ea6}
:root[data-theme="navy"] .hero .kicker{background:#16344cdd;border-color:#7fa0bd;color:#ffffff}
:root[data-theme="navy"] .callbar a:focus-visible,:root[data-theme="navy"] .chips a:focus-visible,:root[data-theme="navy"] .cstrip a:focus-visible{outline:2px solid #9fbcd4}
:root[data-theme="navy"] .office-line{color:#eef3f8}
:root[data-theme="navy"] .office-sub{color:#c6d6e4}
:root[data-theme="navy"] .num{color:#10263c;background:#e9eef4}
:root[data-theme="navy"] .hdr{background:#1b3a5c;color:#ffffff}
:root[data-theme="navy"] .dpanel{background:#0f2540;color:#ffffff}
:root[data-theme="navy"] .err{color:#ffd0d0}
:root[data-theme="navy"] .identity-date{color:#cfd8e2}

:root[data-theme="navy"] .sec--ink :is(.lead,.note,.soon,.ph),:root[data-theme="navy"] .sec--blue :is(.lead,.note,.soon,.ph),:root[data-theme="navy"] .office-closing :is(.lead,.note,.soon,.ph),:root[data-theme="navy"] .phero :is(.lead),:root[data-theme="navy"] .cstrip :is(.lead,.note,.soon){color:#eef3f8}
:root[data-theme="navy"] .card :is(.lead,.note,.soon,.ph),:root[data-theme="navy"] .calc :is(.lead,.note,.soon,.ph),:root[data-theme="navy"] .total :is(.lead,.note){color:#d6e2ec}
:root[data-theme="navy"] #design-offer .wrap>div{background:#1a3a56!important;border:1px solid #b9c6d2;color:#eef3f8}
:root[data-theme="navy"] #design-offer :is(h1,h2,h3,.t,p,.lead,li,b,strong){color:#eef3f8!important}
:root[data-theme="navy"] .ftr :is(.soon,.ph,.lead,.note){color:#eef3f8}

:root[data-theme="charcoal"]{color-scheme:dark;--blue:#23262a;--blue-d:#14161a;--ink:#101215;--yellow:#ffd200;--yellow-s:#fff0b8;--paper:#1a1e22;--muted:#ccd3d9}
:root[data-theme="charcoal"] body{background:#14171a;color:#f2f4f6}
:root[data-theme="charcoal"] .sec--blue{background:#1c2024;color:#f2f4f6}
:root[data-theme="charcoal"] .sec--ink,:root[data-theme="charcoal"] .office-closing{background:#16191d;color:#f2f4f6}
:root[data-theme="charcoal"] .sec--paper{background:#1a1e22;color:#f2f4f6}
:root[data-theme="charcoal"] .sec--yellow{background:#202529;color:#f2f4f6}
:root[data-theme="charcoal"] .prof-2{background:#242a30;color:#f2f4f6}
:root[data-theme="charcoal"] .phero{background:#2a3036;color:#f6f8fa}
:root[data-theme="charcoal"] .phero:after{background:#3a424a}
:root[data-theme="charcoal"] .identity-sign{border-color:#6a747d;box-shadow:0 10px 28px #0a0c0e80}
:root[data-theme="charcoal"] .kick{background:#333a42;color:#f6f8fa}
:root[data-theme="charcoal"] .card,:root[data-theme="charcoal"] .spine a,:root[data-theme="charcoal"] .calc{background:#242a30!important;color:#f4f6f8!important;border-color:#454d55}
:root[data-theme="charcoal"] .card:before{background:#ffd200}
:root[data-theme="charcoal"] .card p,:root[data-theme="charcoal"] .spine span,:root[data-theme="charcoal"] .lead,:root[data-theme="charcoal"] .note{color:#d5dbe1}
:root[data-theme="charcoal"] .card .n,:root[data-theme="charcoal"] .spine .no{color:#cfd6dc;-webkit-text-stroke:1.5px #ffd200}
:root[data-theme="charcoal"] .chips a,:root[data-theme="charcoal"] .rail a{background:#262d34!important;border-color:#4d565f!important;color:#f4f6f8!important}
:root[data-theme="charcoal"] .rail a b{color:#e2e7eb!important}
:root[data-theme="charcoal"] .fld input,:root[data-theme="charcoal"] .fld select,:root[data-theme="charcoal"] .fld textarea{background:#1b2026;color:#ffffff;border-color:#4a535b}
:root[data-theme="charcoal"] .fld input::placeholder,:root[data-theme="charcoal"] .fld textarea::placeholder{color:#c2c9cf}
:root[data-theme="charcoal"] .fld input:focus,:root[data-theme="charcoal"] .fld select:focus,:root[data-theme="charcoal"] .fld textarea:focus{border-color:#ffd200;box-shadow:0 0 0 2px #ffd20055}
:root[data-theme="charcoal"] .brk td{border-color:#454d55}
:root[data-theme="charcoal"] .brk tr.sum td,:root[data-theme="charcoal"] .brk tr.sum output{color:#f8fafb}
:root[data-theme="charcoal"] .total{background:#1f242a}
:root[data-theme="charcoal"] .total output{color:#f8fafb}
:root[data-theme="charcoal"] .ph{color:#cfd5db;border-color:#6a747d}
:root[data-theme="charcoal"] .soon{color:#cdd3d9}
:root[data-theme="charcoal"] .ftr{background:#191d21;color:#f2f4f6}
:root[data-theme="charcoal"] .cstrip,:root[data-theme="charcoal"] .callbar{background:#101315;color:#f2f4f6}
:root[data-theme="charcoal"] .callbar .c2,:root[data-theme="charcoal"] .cstrip .wa2{background:#3a4149;border-color:#59626b}
:root[data-theme="charcoal"] .hero .kicker{background:#1d2226dd;border-color:#6a747d;color:#ffffff}
:root[data-theme="charcoal"] .callbar a:focus-visible,:root[data-theme="charcoal"] .chips a:focus-visible,:root[data-theme="charcoal"] .cstrip a:focus-visible{outline:2px solid #ffd200}
:root[data-theme="charcoal"] .office-line{color:#f2f4f6}
:root[data-theme="charcoal"] .office-sub{color:#cfd5db}
:root[data-theme="charcoal"] .num{color:#14171a;background:#e8eaec}
:root[data-theme="charcoal"] .hdr{background:#23262a;color:#ffffff}
:root[data-theme="charcoal"] .dpanel{background:#14161a;color:#ffffff}
:root[data-theme="charcoal"] .err{color:#ffb4b4}
:root[data-theme="charcoal"] .identity-date{color:#ffd200}

:root[data-theme="charcoal"] .sec--ink :is(.lead,.note,.soon,.ph),:root[data-theme="charcoal"] .sec--blue :is(.lead,.note,.soon,.ph),:root[data-theme="charcoal"] .office-closing :is(.lead,.note,.soon,.ph),:root[data-theme="charcoal"] .phero :is(.lead),:root[data-theme="charcoal"] .cstrip :is(.lead,.note,.soon){color:#f2f4f6}
:root[data-theme="charcoal"] .card :is(.lead,.note,.soon,.ph),:root[data-theme="charcoal"] .calc :is(.lead,.note,.soon,.ph),:root[data-theme="charcoal"] .total :is(.lead,.note){color:#d5dbe1}
:root[data-theme="charcoal"] #design-offer .wrap>div{background:#23282e!important;border:1px solid #ffd200;color:#f2f4f6}
:root[data-theme="charcoal"] #design-offer :is(h1,h2,h3,.t,p,.lead,li,b,strong){color:#f2f4f6!important}
:root[data-theme="charcoal"] .ftr :is(.soon,.ph,.lead,.note){color:#f2f4f6}

:root[data-theme="sand"]{color-scheme:light;--blue:#1f3a2d;--blue-d:#172b22;--ink:#1e2a24;--yellow:#c08a4a;--yellow-s:#f0e3cc;--paper:#faf6ee;--muted:#4b5b52}
:root[data-theme="sand"] body{background:#faf6ee;color:#1e2a24}
:root[data-theme="sand"] .sec--blue{background:#1f3a2d;color:#f3f6f2}
:root[data-theme="sand"] .sec--ink,:root[data-theme="sand"] .office-closing{background:#172b22;color:#eef3ee}
:root[data-theme="sand"] .sec--paper{background:#fbf8f2;color:#1e2a24}
:root[data-theme="sand"] .sec--yellow{background:#f4ecdd;color:#1e2a24}
:root[data-theme="sand"] .prof-2{background:#efe6d5;color:#1e2a24}
:root[data-theme="sand"] .phero{background:#1f3a2d;color:#f3f6f2}
:root[data-theme="sand"] .phero:after{background:#2d5142}
:root[data-theme="sand"] .identity-sign{border-color:#cbb593;box-shadow:0 10px 28px #2a241c33}
:root[data-theme="sand"] .kick{background:#e8dcc6;color:#4a3a26}
:root[data-theme="sand"] .card,:root[data-theme="sand"] .spine a,:root[data-theme="sand"] .calc{background:#ffffff!important;color:#1e2a24!important;border-color:#dccfb8}
:root[data-theme="sand"] .card:before{background:#a9762f}
:root[data-theme="sand"] .card p,:root[data-theme="sand"] .spine span,:root[data-theme="sand"] .lead,:root[data-theme="sand"] .note{color:#4b5b52}
:root[data-theme="sand"] .card .n,:root[data-theme="sand"] .spine .no{color:#8a6a3c;-webkit-text-stroke:1.5px #a9762f}
:root[data-theme="sand"] .chips a,:root[data-theme="sand"] .rail a{background:#ffffff!important;border-color:#cbb593!important;color:#1e2a24!important}
:root[data-theme="sand"] .rail a b{color:#6b5a3f!important}
:root[data-theme="sand"] .fld input,:root[data-theme="sand"] .fld select,:root[data-theme="sand"] .fld textarea{background:#ffffff;color:#1e2a24;border-color:#c9b795}
:root[data-theme="sand"] .fld input::placeholder,:root[data-theme="sand"] .fld textarea::placeholder{color:#7d8a80}
:root[data-theme="sand"] .fld input:focus,:root[data-theme="sand"] .fld select:focus,:root[data-theme="sand"] .fld textarea:focus{border-color:#a9762f;box-shadow:0 0 0 2px #a9762f55}
:root[data-theme="sand"] .brk td{border-color:#dccfb8}
:root[data-theme="sand"] .brk tr.sum td,:root[data-theme="sand"] .brk tr.sum output{color:#f3f6f2}
:root[data-theme="sand"] .total{background:#1f3a2d}
:root[data-theme="sand"] .total output{color:#f3f6f2}
:root[data-theme="sand"] .ph{color:#8a7a5f;border-color:#b9a684}
:root[data-theme="sand"] .soon{color:#4b5b52}
:root[data-theme="sand"] .ftr{background:#1f3a2d;color:#eef3ee}
:root[data-theme="sand"] .cstrip,:root[data-theme="sand"] .callbar{background:#172b22;color:#eef3ee}
:root[data-theme="sand"] .callbar .c2,:root[data-theme="sand"] .cstrip .wa2{background:#2f6b52;border-color:#3f8a6a}
:root[data-theme="sand"] .hero .kicker{background:#2d5142dd;border-color:#4d7a63;color:#ffffff}
:root[data-theme="sand"] .callbar a:focus-visible,:root[data-theme="sand"] .chips a:focus-visible,:root[data-theme="sand"] .cstrip a:focus-visible{outline:2px solid #a9762f}
:root[data-theme="sand"] .office-line{color:#eef3ee}
:root[data-theme="sand"] .office-sub{color:#d6e2d9}
:root[data-theme="sand"] .num{color:#1f3a2d;background:#f0e6d3}
:root[data-theme="sand"] .hdr{background:#1f3a2d;color:#f3f6f2}
:root[data-theme="sand"] .dpanel{background:#172b22;color:#f3f6f2}
:root[data-theme="sand"] .err{color:#b42318}
:root[data-theme="sand"] .identity-date{color:#e6bd85}

:root[data-theme="sand"] .sec--ink :is(.lead,.note,.soon,.ph),:root[data-theme="sand"] .sec--blue :is(.lead,.note,.soon,.ph),:root[data-theme="sand"] .office-closing :is(.lead,.note,.soon,.ph),:root[data-theme="sand"] .phero :is(.lead),:root[data-theme="sand"] .cstrip :is(.lead,.note,.soon){color:#eef3ee}
:root[data-theme="sand"] .card :is(.lead,.note,.soon,.ph),:root[data-theme="sand"] .calc :is(.lead,.note,.soon,.ph),:root[data-theme="sand"] .total :is(.lead,.note){color:#4b5b52}
:root[data-theme="sand"] #design-offer .wrap>div{background:#fffdf8!important;border:1px solid #a9762f;color:#1e2a24}
:root[data-theme="sand"] #design-offer :is(h1,h2,h3,.t,p,.lead,li,b,strong){color:#1e2a24!important}
:root[data-theme="sand"] .ftr :is(.soon,.ph,.lead,.note){color:#eef3ee}

.tsw{display:flex;align-items:center;gap:6px;justify-content:center;padding:6px 10px;background:#0b1220;color:#dfe7f2;font-size:11.5px;font-weight:800;flex-wrap:wrap}
.tsw-l{opacity:.7}
.tsw button{display:inline-flex;align-items:center;gap:5px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.2);color:inherit;font:inherit;padding:4px 9px;border-radius:999px;cursor:pointer}
.tsw button i{width:11px;height:11px;border-radius:50%;display:block;box-shadow:0 0 0 1px rgba(255,255,255,.45)}
.tsw button.on{background:#fff;color:#0b1220;border-color:#fff}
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
  mark(document.documentElement.getAttribute("data-theme") || "blue");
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
