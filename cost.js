/* ====== أسعار البنود الخمسة — كل رقم في مكان واحد فقط ======
   أي قيمة فارغة '' تعني أن السعر لم يُؤكَّد بعد: الصفحة لا تحسب ولا تعرض أي
   مجموع في هذه الحالة، وتقول بوضوح إن السعر قيد التأكيد مع خط التواصل مع المهندس.
   أسعار التصميم منقولة كما وردت من العميلة (13/12/2026) بلا تعديل ولا تقريب. */
const COST_RATES = {
  design: {
    rows: [
      { floors: '0', label: 'أرضي فقط', million: '3.2' },
      { floors: '1', label: 'أرضي + 1', million: '3.8' },
      { floors: '2', label: 'أرضي + 2', million: '5.4' },
      { floors: '3', label: 'أرضي + 3', million: '6.7' },
      { floors: '4', label: 'أرضي + 4', million: '7.8' },
      { floors: '5', label: 'أرضي + 5', million: '8.9' },
      { floors: '6', label: 'أرضي + 6', million: '10.9' },
      { floors: '7', label: 'أرضي + 7', million: '11.7' }
    ]
  },
  /* دراسة الجدوى وحساب الكميات — بالطابق، كما حدّده العميل (17/12/2026):
     الطابق الأرضي 350,000، وكل طابق إضافي +10% من قيمة الأرضي (35,000)، بحد أقصى 7 طوابق.
     الحساب جمعي لا تراكمي: 350,000 + (عدد الطوابق الإضافية × 35,000).
     والزيارة الميدانية داخل ولاية الخرطوم 350,000 منفصلة وغير مشمولة في سعر الدراسة. */
  feasibility: {
    ground: 350000,
    perExtraFloorPct: 10,
    maxFloors: 7,
    siteVisit: 350000,
    siteVisitArea: 'داخل ولاية الخرطوم'
  },
  /* القواعد والأعمدة القصيرة: السعر يُقرأ من لوحة الإدارة (/api/price) وهو المرجع.
     الأرقام هنا احتياطية فقط لو تعذّر الاتصال باللوحة، وهي نفس المعتمد فيها. */
  foundations: { perFoundation: 11000000, perColumn: 1800000, api: 'https://abufares-panel.pages.dev/api/price' },
  /* السقف: تسع قوائم كما حدّدها العميل (المعلق + سقف الأرضي + الطوابق 1..7).
     سعر المتر لكل نوع يُكتب هنا بمفتاحه. أي نوع ما له سعر يظل «قيد التأكيد».
     جدول اللوحة الحالي (المساحات 160..400) ليس أسعار أنواع، فلا يُستخدم هنا. */
  roofs: {
    /* اللوحة تعرف المساحة فقط، لا نوع السقف: تسع مساحات معتمدة ولكل واحدة سعرها.
       فالسعر يُقرأ من اللوحة حسب المساحة، وأي مساحة غير معتمدة تظل «قيد التأكيد».
       200 م² مستثناة بأمر أحمد حتى يراجعها (سعرها لا يوافق بقية الجدول). */
    api: 'https://abufares-panel.pages.dev/api/price',
    approvedAreas: [160, 230, 250, 280, 300, 350, 380, 400],
    byType: {
      suspended: '', f0: '', f1: '', f2: '', f3: '', f4: '', f5: '', f6: '', f7: ''
    }
  },
  /* الأعمدة الطويلة: التكلفة = عدد الأعمدة × عدد الأدوار × سعر العمود.
     سعر العمود يُقرأ من لوحة الإدارة (kind=cols&v=1) وهو المرجع، والاحتياطي هو نفس السعر المعتمد.
     مفيش أي سعر مربوط بالمسافة أو بالطول: العميل شاله تماماً (17/12/2026). */
  longColumns: { maxFloors: 7 }
};

(function () {
  const card = document.querySelector('[data-cost]');
  if (!card) return;
  const item = card.getAttribute('data-cost');
  const $ = id => document.getElementById(id);
  const num = el => (el && el.value !== '' && Number.isFinite(el.valueAsNumber) ? el.valueAsNumber : null);
  const fmt = n => new Intl.NumberFormat('en-US').format(Math.round(n));

  const API = COST_RATES.foundations.api;
  const apiCache = new Map();
  function apiPrice(kind, v, base) {
    const key = kind + ':' + v;
    if (apiCache.has(key)) return apiCache.get(key);
    const pr = fetch((base || API) + '?kind=' + encodeURIComponent(kind) + '&v=' + encodeURIComponent(v), { cache: 'no-store' })
      .then(r => r.json())
      .then(d => (d && d.ok && Number.isFinite(d.sdg)) ? d.sdg : null)
      .catch(() => null);
    apiCache.set(key, pr);
    return pr;
  }
  function breakLines(lines) {
    const box = $('cost-break');
    if (!box) return;
    box.innerHTML = lines.map(l => '<span class="brow"><span class="bl">' + l[0]
      + (l[2] ? '<em>' + l[2] + '</em>' : '') + '</span><span class="bv">' + l[1] + '</span></span>').join('');
    box.hidden = lines.length === 0;
  }

  let USD_RATE = null;
  const money = n => '<span class="sdg">' + fmt(n) + ' ج.س</span>'
    + (USD_RATE ? '<span class="usd">≈ $' + fmt(n / USD_RATE) + '</span>' : '');

  const out = $('cost-out'), outNum = $('cost-num'), outNote = $('cost-note');
  const pending = $('cost-pending'), hint = $('cost-hint');
  const pdfBtn = $('cost-pdf');

  function show(kind, total, note) {
    if (kind === 'total') {
      if (out) out.hidden = false;
      if (pending) pending.hidden = true;
      if (outNum) outNum.innerHTML = money(total);
      if (outNote) outNote.textContent = note || '';
      if (hint) hint.hidden = true;
    } else if (kind === 'pending') {
      if (out) out.hidden = true;
      if (pending) pending.hidden = false;
      if (hint) hint.hidden = true;
    } else { /* need more input */
      if (out) out.hidden = true;
      if (pending) pending.hidden = true;
      if (hint) { hint.hidden = false; hint.textContent = note; }
    }
  }

  function compute() {
    if (item === 'design') {
      const sel = $('c-floors'), area = num($('c-area'));
      const row = COST_RATES.design.rows.find(r => r.floors === sel.value);
      if (!row) return show('need', null, 'اختر عدد الطوابق.');
      const total = Math.round(parseFloat(row.million) * 1000000);
      return show('total', total, (area > 0 ? 'مساحة الأرض: ' + fmt(area) + ' م² — ' : '') + 'سعر التصميم حسب عدد الطوابق: ' + row.label + '.');
    }
    if (item === 'feasibility') {
      const r = COST_RATES.feasibility;
      const sel = $('c-floors');
      const floors = sel && sel.value !== '' ? Number(sel.value) : null;
      const extra = floors ? floors - 1 : 0;
      const step = Math.round(r.ground * r.perExtraFloorPct / 100);
      if (!(floors >= 1)) return show('need', null, 'اختر عدد الطوابق (من 1 إلى ' + r.maxFloors + ').');
      if (floors > r.maxFloors) return show('need', null, 'أقصى عدد طوابق للدراسة ' + r.maxFloors + '.');
      const total = r.ground + extra * step;
      const extraWord = extra === 0 ? 'لا طوابق إضافية'
        : extra === 1 ? 'طابق إضافي واحد'
        : extra === 2 ? 'طابقان إضافيان'
        : extra + ' طوابق إضافية';
      const floorsWord = floors === 1 ? 'طابق أرضي فقط' : floors === 2 ? 'طابقان' : floors + ' طوابق';
      breakLines([
        ['الطابق الأرضي', fmt(r.ground) + ' ج.س'],
        [extraWord + (extra > 0 ? ' ×\u00a0' + fmt(step) : ''), extra > 0 ? fmt(extra * step) + ' ج.س' : '—'],
        ['زيارة ميدانية ' + r.siteVisitArea + ' (منفصلة، غير مشمولة)', fmt(r.siteVisit) + ' ج.س']
      ]);
      return show('total', total, 'دراسة الجدوى وحساب الكميات — ' + floorsWord + ': الأرضي ' + fmt(r.ground) + (extra > 0 ? ' + ' + extra + ' ×\u00a0' + fmt(step) + ' (10% لكل طابق إضافي)' : '') + '.');
    }
    if (item === 'foundations') {
      const q = num($('c-count')), cols = num($('c-cols'));
      const r = COST_RATES.foundations;
      if (!(q > 0) && !(cols > 0)) { breakLines([]); return show('need', null, 'سجّل عدد القواعد أو عدد الأعمدة القصيرة.'); }
      Promise.all([
        q > 0 ? apiPrice('foundations', q) : Promise.resolve(0),
        cols > 0 ? apiPrice('cols', cols) : Promise.resolve(0)
      ]).then(([fs, cs]) => {
        const fUnit = COST_RATES.foundations.perFoundation, cUnit = COST_RATES.foundations.perColumn;
        const fTotal = fs !== null ? fs : (q > 0 ? q * fUnit : 0);
        const cTotal = cs !== null ? cs : (cols > 0 ? cols * cUnit : 0);
        const lines = [];
        if (q > 0) lines.push(['القواعد (' + fmt(q) + ')', fmt(fTotal) + ' ج.س', fmt(fUnit) + ' ج.س للقاعدة']);
        if (cols > 0) lines.push(['الأعمدة القصيرة (' + fmt(cols) + ')', fmt(cTotal) + ' ج.س', fmt(cUnit) + ' ج.س للعمود']);
        breakLines(lines);
        show('total', fTotal + cTotal, 'الأسعار معتمدة من الإدارة الهندسية، وتشمل المواد فقط.');
      });
      return;
    }
    if (item === 'roofs') {
      const area = num($('c-area'));
      const sel = $('c-type');
      const type = sel ? sel.value : '';
      if (!type) { breakLines([]); return show('need', null, 'اختر نوع السقف من القائمة.'); }
      if (!(area > 0)) { breakLines([]); return show('need', null, 'سجّل مساحة السقف بالمتر المسطح.'); }
      const R = COST_RATES.roofs;
      const label = sel.options[sel.selectedIndex].textContent.trim();
      const rate = R.byType[type];
      // سعر خاص بالنوع لو أُضيف لاحقاً
      if (rate !== '' && rate !== undefined) {
        const total = area * Number(rate);
        breakLines([[label, fmt(area) + ' م² × ' + fmt(Number(rate)) + ' ج.س/م²']]);
        return show('total', total, label + ' — مساحة السقف: ' + fmt(area) + ' م².');
      }
      // وإلا: السعر المعتمد في اللوحة لهذه المساحة، يُقرأ عند كل حساب
      if (R.approvedAreas.indexOf(Math.round(area)) === -1 || Math.round(area) !== area) {
        breakLines([]);
        return show('pending');
      }
      apiPrice('roofs', area, COST_RATES.roofs.api).then(sdg => {
        if (!sdg) { breakLines([]); return show('pending'); }
        breakLines([[label, fmt(area) + ' م²'], ['السعر المعتمد للمساحة', fmt(sdg) + ' ج.س']]);
        show('total', sdg, label + ' — مساحة السقف: ' + fmt(area) + ' م². السعر المعتمد للمساحة من الإدارة الهندسية، ويراجع المهندس تفاصيل النوع.');
      });
      return;
    }
    if (item === 'longColumns') {
      const r = COST_RATES.longColumns;
      const count = Math.round(num($('c-count')) || 0);
      const floors = Math.round(num($('c-floors')) || 0);
      if (!(count > 0)) { breakLines([]); return show('need', null, 'سجّل عدد الأعمدة الطويلة.'); }
      if (!(floors > 0)) { breakLines([]); return show('need', null, 'سجّل عدد الأدوار.'); }
      if (floors > r.maxFloors) { breakLines([]); return show('need', null, 'أقصى عدد أدوار في الحاسبة ' + r.maxFloors + '.'); }
      const units = count * floors;
      // سعر العمود الواحد من اللوحة عند كل حساب؛ لو تعذّر الاتصال يُستخدم نفس السعر المعتمد
      apiPrice('cols', 1).then(unit => {
        const rate = Number.isFinite(unit) && unit > 0 ? unit : COST_RATES.foundations.perColumn;
        breakLines([
          ['عدد الأعمدة × عدد الأدوار', fmt(units) + ' عمود', fmt(count) + ' × ' + fmt(floors) + ' دور'],
          ['سعر العمود المعتمد', fmt(rate) + ' ج.س', 'من الإدارة الهندسية']
        ]);
        show('total', units * rate, 'التكلفة = ' + fmt(count) + ' عمود × ' + fmt(floors) + ' دور × ' + fmt(rate) + ' ج.س.');
      });
      return;
    }
    show('pending');
  }

  card.addEventListener('input', compute);
  card.addEventListener('change', compute);
  compute();

  fetch('content/site.json', { cache: 'no-store' }).then(r => r.json()).then(d => {
    const v = d && d.money && Number(d.money.usdRate);
    if (v > 0) { USD_RATE = v; compute(); }
  }).catch(() => {});

  if (pdfBtn) pdfBtn.addEventListener('click', () => { document.body.classList.add('printing-cost'); window.print(); });
  window.addEventListener('afterprint', () => document.body.classList.remove('printing-cost'));
})();
