(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var touch = window.matchMedia("(hover: none)").matches;

  /* ---- preloader ---- */
  var pre = document.getElementById("preloader");
  function hidePre() { if (pre) pre.classList.add("hide"); }
  window.addEventListener("load", function () { setTimeout(hidePre, 350); });
  setTimeout(hidePre, 1200); // safety fallback

  /* ---- year ---- */
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  /* ---- header scrolled ---- */
  var header = document.querySelector(".site-header");
  function onScroll() { if (header) header.classList.toggle("scrolled", window.scrollY > 12); }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---- mobile menu ---- */
  var burger = document.getElementById("burger");
  var menu = document.getElementById("mobileMenu");
  var mmClose = document.getElementById("mmClose");
  function openMenu() {
    if (!menu) return;
    menu.hidden = false;
    requestAnimationFrame(function () { menu.classList.add("open"); });
    burger.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }
  function closeMenu() {
    if (!menu) return;
    menu.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    setTimeout(function () { menu.hidden = true; }, 360);
  }
  if (burger) burger.addEventListener("click", openMenu);
  if (mmClose) mmClose.addEventListener("click", closeMenu);
  if (menu) menu.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", closeMenu); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { closeMenu(); closeLightbox(); }
  });

  /* ---- scroll reveal ---- */
  var revealEls = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          var d = parseInt(en.target.getAttribute("data-delay") || "0", 10);
          en.target.style.transitionDelay = (d * 80) + "ms";
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -8% 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
    // safety: reveal all after 2.5s
    setTimeout(function () { revealEls.forEach(function (el) { el.classList.add("in"); }); }, 2500);
  }

  /* ---- count-up ---- */
  function runCount(el) {
    var target = parseFloat(el.getAttribute("data-target"));
    var dec = parseInt(el.getAttribute("data-decimals") || "0", 10);
    if (reduce) { el.textContent = target.toFixed(dec); return; }
    var start = null, dur = 1100;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toFixed(dec);
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = target.toFixed(dec);
    }
    requestAnimationFrame(step);
  }
  var counts = document.querySelectorAll(".count-up");
  if ("IntersectionObserver" in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { runCount(en.target); cio.unobserve(en.target); }
      });
    }, { threshold: 0.6 });
    counts.forEach(function (el) { cio.observe(el); });
  } else {
    counts.forEach(runCount);
  }

  /* ---- bubbles ---- */
  var bWrap = document.getElementById("bubbles");
  if (bWrap && !reduce) {
    for (var i = 0; i < 6; i++) {
      var b = document.createElement("span");
      b.className = "bubble";
      var size = 8 + Math.random() * 20;
      b.style.width = size + "px";
      b.style.height = size + "px";
      b.style.insetInlineStart = (8 + Math.random() * 84) + "%";
      b.style.animationDuration = (9 + Math.random() * 9) + "s";
      b.style.animationDelay = (Math.random() * 8) + "s";
      bWrap.appendChild(b);
    }
  }

  /* ---- hero parallax (pointer) ---- */
  var waveLayer = document.getElementById("waveLayer");
  var lemon = document.getElementById("lemon");
  if (!reduce && !touch) {
    window.addEventListener("pointermove", function (e) {
      var cx = (e.clientX / window.innerWidth - 0.5);
      var cy = (e.clientY / window.innerHeight - 0.5);
      if (waveLayer) waveLayer.style.transform = "translate(" + (cx * 12) + "px," + (cy * 6) + "px)";
      if (lemon) lemon.style.transform = "translate(" + (cx * -10) + "px," + (cy * -8) + "px)";
    }, { passive: true });
  }

  /* ---- magnetic buttons ---- */
  if (!reduce && !touch) {
    document.querySelectorAll(".magnetic").forEach(function (btn) {
      btn.addEventListener("pointermove", function (e) {
        var r = btn.getBoundingClientRect();
        var mx = e.clientX - r.left - r.width / 2;
        var my = e.clientY - r.top - r.height / 2;
        btn.style.transform = "translate(" + (mx * 0.18) + "px," + (my * 0.22) + "px)";
      });
      btn.addEventListener("pointerleave", function () { btn.style.transform = ""; });
    });
  }

  /* ---- lightbox ---- */
  var lb = document.getElementById("lightbox");
  var lbImg = document.getElementById("lbImg");
  var lbCap = document.getElementById("lbCap");
  var lbClose = document.getElementById("lbClose");
  function openLightbox(src, alt, cap) {
    if (!lb) return;
    lbImg.src = src; lbImg.alt = alt || cap || "";
    lbCap.textContent = cap || "";
    lb.hidden = false;
    requestAnimationFrame(function () { lb.classList.add("show"); });
  }
  function closeLightbox() {
    if (!lb || lb.hidden) return;
    lb.classList.remove("show");
    setTimeout(function () { lb.hidden = true; lbImg.src = ""; }, 300);
  }
  document.querySelectorAll(".gtile").forEach(function (t) {
    t.addEventListener("click", function () {
      var img = t.querySelector("img");
      openLightbox(t.getAttribute("data-full"), img ? img.alt : "", t.getAttribute("data-cap"));
    });
  });
  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lb) lb.addEventListener("click", function (e) { if (e.target === lb) closeLightbox(); });

  /* ---- toast ---- */
  var toast = document.getElementById("toast");
  var toastTimer;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    requestAnimationFrame(function () { toast.classList.add("show"); });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("show");
      setTimeout(function () { toast.hidden = true; }, 300);
    }, 4200);
  }

  /* ---- reservation form ---- */
  var form = document.getElementById("reserveForm");
  function setErr(id, msg) {
    var input = document.getElementById(id);
    var err = document.querySelector('.err[data-for="' + id + '"]');
    if (input) input.setAttribute("aria-invalid", msg ? "true" : "false");
    if (err) err.textContent = msg || "";
    return !msg;
  }
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.name.value.trim();
      var phone = form.phone.value.trim();
      var guests = form.guests.value.trim();
      var time = form.time.value.trim();
      var note = form.note.value.trim();
      var ok = true;
      ok = setErr("rName", name ? "" : "فضلًا اكتب الاسم") && ok;
      ok = setErr("rPhone", /^0?5\d{8}$/.test(phone.replace(/\s/g, "")) ? "" : "أدخل رقم جوال صحيح يبدأ بـ 05") && ok;
      ok = setErr("rGuests", (guests && +guests >= 1) ? "" : "أدخل عدد الأشخاص") && ok;
      ok = setErr("rTime", time ? "" : "حدّد الوقت المفضّل") && ok;
      if (!ok) {
        var firstBad = form.querySelector('[aria-invalid="true"]');
        if (firstBad) firstBad.focus();
        return;
      }
      var msg = "السلام عليكم، أرغب بحجز طاولة في بورتوفيش 🐟%0A" +
        "الاسم: " + encodeURIComponent(name) + "%0A" +
        "الجوال: " + encodeURIComponent(phone) + "%0A" +
        "عدد الأشخاص: " + encodeURIComponent(guests) + "%0A" +
        "الوقت المفضّل: " + encodeURIComponent(time) +
        (note ? "%0Aملاحظة: " + encodeURIComponent(note) : "");
      try {
        var saved = JSON.parse(localStorage.getItem("portofish_reservations") || "[]");
        saved.push({ name: name, phone: phone, guests: guests, time: time, note: note, at: Date.now() });
        localStorage.setItem("portofish_reservations", JSON.stringify(saved));
      } catch (err) {}
      showToast("تم تجهيز طلب الحجز، نكمل عبر واتساب ✓");
      window.open("https://wa.me/966556650922?text=" + msg, "_blank");
      form.reset();
    });
  }
})();
