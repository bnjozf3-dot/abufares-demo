(function(){var els=document.querySelectorAll('img[data-b64]');for(var i=0;i<els.length;i++){(function(el){var f=el.getAttribute('data-b64');fetch(f).then(function(r){return r.text()}).then(function(t){el.src='data:image/jpeg;base64,'+t.replace(/\s/g,'')}).catch(function(){})})(els[i])}})();
/* Abu Fares demo site — interactions */
(function () {
  "use strict";

  /* header solid on scroll */
  var hdr = document.querySelector(".hdr");
  function onScroll() {
    if (!hdr) return;
    if (window.scrollY > 24) hdr.classList.add("solid");
    else hdr.classList.remove("solid");
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* mobile drawer */
  var burger = document.querySelector(".burger");
  var drawer = document.querySelector(".drawer");
  if (burger && drawer) {
    var open = function () {
      drawer.classList.add("open");
      document.body.style.overflow = "hidden";
      burger.setAttribute("aria-expanded", "true");
    };
    var close = function () {
      drawer.classList.remove("open");
      document.body.style.overflow = "";
      burger.setAttribute("aria-expanded", "false");
    };
    burger.addEventListener("click", open);
    drawer.querySelectorAll(".x, a").forEach(function (el) {
      el.addEventListener("click", close);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });
  }

  /* hero video (base64 -> blob, autoplay muted) */
  (function () {
    var v = document.querySelector(".hero .hero-video");
    var hero = document.querySelector(".hero");
    if (!v || !hero) return;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !window.fetch || !window.Blob || !window.URL || !URL.createObjectURL) return;
    Promise.all([1, 2, 3, 4].map(function (k) {
      return fetch("hero-vid-" + k + ".b64").then(function (r) { return r.ok ? r.text() : ""; });
    })).then(function (parts) {
      var t = parts.join("");
      t = (t || "").replace(/\s+/g, "");
      if (!t) return;
      var bin = atob(t), n = bin.length, u = new Uint8Array(n);
      for (var i = 0; i < n; i++) u[i] = bin.charCodeAt(i);
      var url = URL.createObjectURL(new Blob([u], { type: "video/mp4" }));
      v.addEventListener("playing", function () {
        v.classList.add("ready");
        hero.classList.add("playing");
      }, { once: true });
      v.src = url;
      var pr = v.play();
      if (pr && pr.catch) pr.catch(function () {});
    }).catch(function () {});
  })();

  /* hero slideshow */
  var slides = document.querySelectorAll(".hero .slides img");
  if (slides.length > 1 && !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
    var dots = document.querySelectorAll(".dots button");
    var i = 0;
    var timer = null;
    var show = function (n) {
      slides.forEach(function (img, k) {
        img.classList.toggle("on", k === n);
      });
      dots.forEach(function (d, k) {
        d.classList.toggle("on", k === n);
        d.setAttribute("aria-current", k === n ? "true" : "false");
      });
      i = n;
    };
    var start = function () {
      stop();
      timer = setInterval(function () {
        show((i + 1) % slides.length);
      }, 5200);
    };
    var stop = function () {
      if (timer) clearInterval(timer);
      timer = null;
    };
    show(0);
    start();
    dots.forEach(function (d, k) {
      d.addEventListener("click", function () {
        show(k);
        start();
      });
    });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stop();
      else start();
    });
    /* pause when hero scrolled away */
    var hero = document.querySelector(".hero");
    if (hero && "IntersectionObserver" in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) start();
          else stop();
        });
      }, { threshold: 0.12 }).observe(hero);
    }
  }

  /* ---------- estimator ---------- */
  var est = document.querySelector("[data-est]");
  if (est) {
    var state = { floors: 2, cols: 12 };
    var floorBtns = est.querySelectorAll("[data-floors] .chip");
    var colOut = est.querySelector("[data-col-out]");
    var bar = est.querySelector("[data-bar]");
    var tier = est.querySelector("[data-tier]");
    var totalOut = est.querySelector("[data-total]");
    var scoreOut = est.querySelector("[data-score]");
    var cta = est.querySelector("[data-est-cta]");
    var MAXC = 40;
    var MINC = 6;

    function tierFor(p) {
      if (p < 22) return "نطاق محدود — مبنى سكني بسيط";
      if (p < 45) return "نطاق متوسط — مبنى سكني متعدد الأدوار";
      if (p < 72) return "نطاق كثيف — هيكل متعدد الأدوار بأعمدة كثيرة";
      return "نطاق مكثّف — يحتاج جدولاً زمنياً للمراحل";
    }

    function paint() {
      var total = state.floors * state.cols;
      var pct = Math.round((total / (7 * MAXC)) * 100);
      if (colOut) colOut.textContent = state.cols;
      if (totalOut) totalOut.textContent = total;
      if (scoreOut) scoreOut.textContent = pct + "%";
      if (bar) bar.style.transform = "scaleX(" + Math.max(0.04, pct / 100) + ")";
      if (tier) tier.textContent = tierFor(pct);
      floorBtns.forEach(function (b) {
        b.setAttribute("aria-pressed", String(Number(b.dataset.f) === state.floors));
      });
      if (cta) {
        cta.href = "contact.html?floors=" + state.floors + "&cols=" + state.cols;
      }
    }

    floorBtns.forEach(function (b) {
      b.addEventListener("click", function () {
        state.floors = Number(b.dataset.f);
        paint();
      });
    });
    est.querySelectorAll("[data-step]").forEach(function (b) {
      b.addEventListener("click", function () {
        var d = Number(b.dataset.step);
        state.cols = Math.min(MAXC, Math.max(MINC, state.cols + d));
        paint();
      });
    });
    paint();

    /* prefill from query string (coming from contact CTA) */
    var q = new URLSearchParams(location.search);
    if (q.get("floors")) state.floors = Math.min(7, Math.max(1, Number(q.get("floors")) || 1));
    if (q.get("cols")) state.cols = Math.min(MAXC, Math.max(MINC, Number(q.get("cols")) || 12));
    paint();
  }

  /* ---------- forms ---------- */
  document.querySelectorAll("form[data-demo]").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = f.querySelector("[name=name]");
      var phone = f.querySelector("[name=phone]");
      if (name && !name.value.trim()) {
        name.focus();
        name.style.borderColor = "#c0392b";
        return;
      }
      if (phone && !phone.value.trim()) {
        phone.focus();
        phone.style.borderColor = "#c0392b";
        return;
      }
      var ok = f.parentNode.querySelector(".ok");
      if (ok) {
        var t = ok.querySelector("[data-ok-name]");
        if (t) t.textContent = name ? name.value.trim() : "";
        ok.classList.add("show");
        ok.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      f.reset();
    });
    f.addEventListener("input", function (e) {
      if (e.target.style) e.target.style.borderColor = "";
    });
  });

  /* prefilled estimator values into the contact form */
  var note = document.querySelector("[data-est-prefill]");
  if (note) {
    var p = new URLSearchParams(location.search);
    if (p.get("floors") && p.get("cols")) {
      note.textContent =
        "اختيارك من الحاسبة: " +
        p.get("floors") +
        " أدوار × " +
        p.get("cols") +
        " عموداً في الدور";
      note.hidden = false;
      var want = document.querySelector("[name=want]");
      if (want && !want.value) want.value = "مبنى كامل — تصميم وتنفيذ";
    }
  }

  /* year */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();

/* projects tabs */
(function(){
  document.querySelectorAll('[data-proj-tabs]').forEach(function(root){
    var tabs = root.querySelectorAll('.proj-tab');
    var cards = root.querySelectorAll('.proj-card');
    function show(k){
      tabs.forEach(function(t){ t.setAttribute('aria-selected', String(t.dataset.pt === k)); });
      cards.forEach(function(c){ c.classList.toggle('is-on', c.dataset.tab === k); });
    }
    tabs.forEach(function(t){ t.addEventListener('click', function(){ show(t.dataset.pt); }); });
    show('uc');
  });
})();
