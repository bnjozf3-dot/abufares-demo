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
  /* دراسة الجدوى وحساب الكميات: ضع الرقم المناسب. لو السعر لكل مشروع اكتب
     perProject، ولو لكل متر مسطح اكتب perM2. لا تكتب الاثنين معاً. */
  feasibility: { perProject: '', perM2: '' },
  /* القواعد والأعمدة القصيرة: سعر القاعدة الواحدة، أو سعر المتر المسطح. */
  foundations: { perFoundation: '', perM2: '' },
  /* السقف: سعر متر السقف المعلق وسعر متر السقف العادي، كل واحد على حدة. */
  roofs: { suspendedPerM2: '', ordinaryPerM2: '' },
  /* الأعمدة الطويلة: سعر العمود لكل دور، أو سعر العمود لكل متر ارتفاع. */
  longColumns: { perColumnPerFloor: '', perColumnPerMetre: '' }
};

(function () {
  const card = document.querySelector('[data-cost]');
  if (!card) return;
  const item = card.getAttribute('data-cost');
  const $ = id => document.getElementById(id);
  const num = el => (el && el.value !== '' && Number.isFinite(el.valueAsNumber) ? el.valueAsNumber : null);
  const fmt = n => new Intl.NumberFormat('en-US').format(Math.round(n));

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
      const area = num($('c-area'));
      const r = COST_RATES.feasibility;
      if (r.perM2 !== '' && area > 0) return show('total', area * Number(r.perM2), 'حساب الجدوى والكميات لمساحة ' + fmt(area) + ' م².');
      if (r.perProject !== '') return show('total', Number(r.perProject), area > 0 ? 'مساحة البناء: ' + fmt(area) + ' م².' : '');
      if (r.perM2 !== '' && !(area > 0)) return show('need', null, 'اكتب مساحة البناء بالمتر المسطح.');
      return show('pending');
    }
    if (item === 'foundations') {
      const count = num($('c-count')), area = num($('c-area'));
      const r = COST_RATES.foundations;
      if (r.perFoundation !== '' && count > 0) return show('total', count * Number(r.perFoundation), 'عدد القواعد: ' + fmt(count) + ' قاعدة.');
      if (r.perM2 !== '' && area > 0) return show('total', area * Number(r.perM2), 'مساحة البناء: ' + fmt(area) + ' م².');
      if ((r.perFoundation !== '' || r.perM2 !== '') && !(count > 0) && !(area > 0)) return show('need', null, 'سجّل عدد القواعد أو مساحة البناء.');
      return show('pending');
    }
    if (item === 'roofs') {
      const area = num($('c-area'));
      const type = document.querySelector('input[name="c-type"]:checked');
      const r = COST_RATES.roofs;
      const rate = type ? (type.value === 'suspended' ? r.suspendedPerM2 : r.ordinaryPerM2) : '';
      const label = type ? (type.value === 'suspended' ? 'السقف المعلق' : 'السقف العادي') : '';
      if (rate !== '' && area > 0) return show('total', area * Number(rate), label + ' — مساحة السقف: ' + fmt(area) + ' م².');
      if (rate !== '' && !(area > 0)) return show('need', null, 'سجّل مساحة السقف.');
      if (area > 0 && type && rate === '') return show('pending');
      if (area > 0 && !type) return show('need', null, 'اختر نوع السقف: معلق أم عادي.');
      return show('pending');
    }
    if (item === 'longColumns') {
      const count = num($('c-count')), height = num($('c-height')), floors = num($('c-floors'));
      const r = COST_RATES.longColumns;
      if (r.perColumnPerFloor !== '' && count > 0 && floors > 0) return show('total', count * floors * Number(r.perColumnPerFloor), 'عدد الأعمدة: ' + fmt(count) + ' — عدد الأدوار: ' + fmt(floors) + '.');
      if (r.perColumnPerMetre !== '' && count > 0 && height > 0) return show('total', count * height * Number(r.perColumnPerMetre), 'عدد الأعمدة: ' + fmt(count) + ' — ارتفاع العمود: ' + fmt(height) + ' م.');
      if ((r.perColumnPerFloor !== '' || r.perColumnPerMetre !== '') && !(count > 0)) return show('need', null, 'سجّل عدد الأعمدة الطويلة.');
      return show('pending');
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
