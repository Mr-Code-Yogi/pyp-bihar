(() => {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const SITE_URL = "https://pypbihar.mrcodeyogi.in";

  /* ---------- Preloader ---------- */
  const hidePre = () => $("#preloader")?.classList.add("done");
  window.addEventListener("load", () => setTimeout(hidePre, 700));
  setTimeout(hidePre, 3000);

  /* ---------- Nav, progress, burger ---------- */
  const nav = $("#nav"), progress = $("#progress"), burger = $("#burger"), links = $("#links");
  const onScroll = () => {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle("scrolled", y > 40);
    progress.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
    fillTimeline();
  };
  addEventListener("scroll", onScroll, { passive: true });
  const setMenu = open => {
    burger.classList.toggle("open", open);
    links.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "मेनू बंद करें" : "मेनू खोलें");
  };
  burger.addEventListener("click", () => setMenu(!links.classList.contains("open")));
  $$("a", links).forEach(a => a.addEventListener("click", () => setMenu(false)));
  addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
  matchMedia("(min-width: 1200px)").addEventListener("change", e => { if (e.matches) setMenu(false); });

  /* ---------- Toast ---------- */
  const toast = msg => {
    const t = $("#toast");
    t.textContent = msg; t.classList.add("show");
    clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("show"), 2800);
  };

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      io.unobserve(e.target);
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal").forEach((el, i) => {
    el.style.transitionDelay = (i % 4) * 0.08 + "s";
    io.observe(el);
  });

  /* ---------- Counters (Indian number format) ---------- */
  const fmt = n => Math.round(n).toLocaleString("en-IN");
  const runCount = el => {
    const to = +el.dataset.to, plus = el.hasAttribute("data-plus");
    if (reduceMotion) { el.textContent = fmt(to) + (plus ? "+" : ""); return; }
    const dur = 2200, t0 = performance.now();
    const step = now => {
      const p = Math.min((now - t0) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 4);
      el.textContent = fmt(to * eased) + (plus && p === 1 ? "+" : "");
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const countIO = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { runCount(e.target); countIO.unobserve(e.target); }
  }), { threshold: 0.6 });
  $$(".count").forEach(el => countIO.observe(el));

  /* ---------- Live "since 22 Dec 1995" timer ---------- */
  const founded = new Date("1995-12-22T00:00:00+05:30").getTime();
  const tick = () => {
    let s = Math.floor((Date.now() - founded) / 1000);
    const d = Math.floor(s / 86400); s -= d * 86400;
    const h = Math.floor(s / 3600); s -= h * 3600;
    const m = Math.floor(s / 60); s -= m * 60;
    $("#s-days").textContent = fmt(d);
    $("#s-hours").textContent = String(h).padStart(2, "0");
    $("#s-mins").textContent = String(m).padStart(2, "0");
    $("#s-secs").textContent = String(s).padStart(2, "0");
  };
  tick(); setInterval(tick, 1000);

  /* ---------- Rising embers ---------- */
  function embers(canvas, density = 70) {
    if (!canvas || reduceMotion) return;
    const ctx = canvas.getContext("2d");
    let w, h, parts = [], visible = true;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const resize = () => {
      w = canvas.offsetWidth; h = canvas.offsetHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const spawn = (init) => ({
      x: Math.random() * w,
      y: init ? Math.random() * h : h + 10,
      r: Math.random() * 2.4 + 0.6,
      vy: Math.random() * 0.8 + 0.3,
      vx: (Math.random() - 0.5) * 0.4,
      a: Math.random() * 0.6 + 0.3,
      ph: Math.random() * Math.PI * 2
    });
    resize();
    const count = Math.round(density * Math.min(w / 1200, 1.3)) + 20;
    for (let i = 0; i < count; i++) parts.push(spawn(true));
    addEventListener("resize", resize);
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(canvas);
    const loop = () => {
      requestAnimationFrame(loop);
      if (!visible) return;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      parts.forEach((p, i) => {
        p.ph += 0.03; p.y -= p.vy; p.x += p.vx + Math.sin(p.ph) * 0.3;
        const fade = Math.min(1, p.y / (h * 0.6));
        if (p.y < -10) parts[i] = spawn(false);
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
        g.addColorStop(0, `rgba(255,220,140,${p.a * fade})`);
        g.addColorStop(0.4, `rgba(255,140,0,${p.a * 0.6 * fade})`);
        g.addColorStop(1, "rgba(255,80,0,0)");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2); ctx.fill();
      });
    };
    loop();
  }
  embers($("#embers"), 80);
  embers($("#embers2"), 50);

  /* ---------- 3D tilt on poster ---------- */
  const tilt = $("#tilt");
  if (tilt && !reduceMotion && matchMedia("(hover: hover)").matches) {
    tilt.addEventListener("mousemove", e => {
      const r = tilt.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      tilt.style.transform = `rotateY(${(x - 0.5) * 14}deg) rotateX(${(0.5 - y) * 14}deg) scale(1.02)`;
      tilt.style.setProperty("--mx", x * 100 + "%");
      tilt.style.setProperty("--my", y * 100 + "%");
    });
    tilt.addEventListener("mouseleave", () => { tilt.style.transform = ""; });
  }

  /* ---------- "4 से 4 लाख" dots visualisation ---------- */
  (function dots() {
    const host = $("#dots");
    if (!host) return;
    const c = document.createElement("canvas");
    host.appendChild(c);
    const ctx = c.getContext("2d");
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const N = 400; // 1 dot = 1,000 youth
    let w, h, pts = [], started = false, t0 = 0;
    const layout = () => {
      w = host.offsetWidth; h = host.offsetHeight;
      c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cols = Math.ceil(Math.sqrt(N * (w / h))), rows = Math.ceil(N / cols);
      const gx = w / cols, gy = (h - 24) / rows;
      pts = [];
      for (let i = 0; i < N; i++) {
        const cx = (i % cols) * gx + gx / 2, cy = Math.floor(i / cols) * gy + gy / 2;
        pts.push({ tx: cx, ty: cy, d: Math.hypot(cx - w / 2, cy - h / 2) });
      }
      pts.sort((a, b) => a.d - b.d);
    };
    layout();
    addEventListener("resize", layout);
    const maxD = () => pts[pts.length - 1].d;
    const draw = now => {
      const p = started ? Math.min((now - t0) / 3200, 1) : 0;
      ctx.clearRect(0, 0, w, h);
      const shown = p === 0 ? 4 : Math.max(4, Math.floor(4 + (N - 4) * (1 - Math.pow(1 - p, 3))));
      for (let i = 0; i < N; i++) {
        const q = pts[i];
        const on = i < shown;
        const r = i < 4 ? 4.5 : 2.6;
        ctx.beginPath();
        ctx.arc(q.tx, q.ty, r, 0, Math.PI * 2);
        if (i < 4) { ctx.fillStyle = "#fff2b8"; ctx.shadowColor = "#ffb000"; ctx.shadowBlur = 14; }
        else { ctx.fillStyle = on ? `rgba(255,${150 + (q.d / maxD()) * 70 | 0},40,.95)` : "rgba(255,255,255,.06)"; ctx.shadowBlur = 0; }
        ctx.fill();
      }
      ctx.shadowBlur = 0;
      ctx.fillStyle = "rgba(255,226,184,.8)";
      ctx.font = "600 13px Mukta, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("1 बिंदु = 1,000 युवा  ·  " + fmt(shown * 1000) + " युवा", w / 2, h - 4);
      if (started && p < 1) requestAnimationFrame(draw);
    };
    draw(0);
    new IntersectionObserver(([e], ob) => {
      if (!e.isIntersecting) return;
      ob.disconnect();
      setTimeout(() => { started = true; t0 = performance.now(); requestAnimationFrame(draw); }, reduceMotion ? 0 : 600);
    }, { threshold: 0.6 }).observe(host);
  })();

  /* ---------- Timeline glow fill ---------- */
  const tl = $("#timeline");
  function fillTimeline() {
    if (!tl) return;
    const r = tl.getBoundingClientRect();
    const p = Math.min(Math.max((innerHeight * 0.7 - r.top) / r.height, 0), 1);
    tl.style.setProperty("--fill", p * 100 + "%");
  }
  onScroll();

  /* ---------- Vyakti → Rashtra chain ---------- */
  const chain = $("#chain");
  if (chain) {
    new IntersectionObserver(([e], ob) => {
      if (!e.isIntersecting) return;
      ob.disconnect();
      [...chain.children].forEach((el, i) => setTimeout(() => el.classList.add("lit"), reduceMotion ? 0 : i * 380));
    }, { threshold: 0.5 }).observe(chain);
  }

  /* ---------- Flower shower ---------- */
  const flowers = ["🌼", "🌸", "🏵️", "🌺", "✨"];
  function petalShower(n = 60) {
    if (reduceMotion) n = 12;
    const host = $("#petals");
    for (let i = 0; i < n; i++) {
      const s = document.createElement("span");
      s.className = "petal";
      s.textContent = flowers[(Math.random() * flowers.length) | 0];
      s.style.left = Math.random() * 100 + "vw";
      s.style.fontSize = 1 + Math.random() * 1.4 + "rem";
      s.style.setProperty("--dx", (Math.random() - 0.5) * 200 + "px");
      s.style.setProperty("--r", (Math.random() - 0.5) * 720 + "deg");
      const dur = 4 + Math.random() * 4;
      s.style.animationDuration = dur + "s";
      s.style.animationDelay = Math.random() * 1.5 + "s";
      host.appendChild(s);
      setTimeout(() => s.remove(), (dur + 1.6) * 1000);
    }
  }

  /* ---------- Diya ---------- */
  const diya = $("#diya"), diyaMsg = $("#diyaMsg");
  const msgs = [
    "🪔 आपकी श्रद्धा का दीप प्रज्वलित हुआ। जय गुरुदेव!",
    "🙏 आदरणीय मनीष भैया को सादर नमन!",
    "🔥 व्यक्ति निर्माण से राष्ट्र निर्माण की साधना निरंतर चलती रहे।",
    "🌼 राष्ट्र निर्माण के लिए युवा निर्माण।"
  ];
  let mi = 0;
  diya?.addEventListener("click", () => {
    diya.classList.add("lit");
    diyaMsg.textContent = msgs[mi++ % msgs.length];
    petalShower();
    if (navigator.vibrate) navigator.vibrate(30);
  });

  /* ---------- Share ---------- */
  const shareText = "🙏 प्रांतीय युवा प्रकोष्ठ, बिहार के 32वें स्थापना दिवस की हार्दिक शुभकामनाएँ!\nचार युवाओं से चार लाख युवाओं तक – व्यक्ति निर्माण से राष्ट्र निर्माण की साधना।\nआदरणीय मनीष भैया को सादर नमन 🙏\n";
  async function sharePage() {
    const url = location.protocol.startsWith("http") ? location.origin + location.pathname : SITE_URL;
    if (navigator.share) {
      try { await navigator.share({ title: document.title, text: shareText, url }); } catch (_) { /* cancelled */ }
    } else {
      open("https://wa.me/?text=" + encodeURIComponent(shareText + url), "_blank", "noopener");
    }
  }
  $$("[data-share]").forEach(b => b.addEventListener("click", sharePage));

  /* ---------- Typing effect ---------- */
  const typing = $("#typing");
  if (typing) {
    const text = typing.dataset.text;
    const chars = [...new Intl.Segmenter("hi", { granularity: "grapheme" }).segment(text)].map(s => s.segment);
    new IntersectionObserver(([e], ob) => {
      if (!e.isIntersecting) return;
      ob.disconnect();
      if (reduceMotion) { typing.textContent = text; typing.classList.add("finished"); return; }
      let i = 0;
      const t = setInterval(() => {
        typing.textContent = chars.slice(0, ++i).join("");
        if (i >= chars.length) { clearInterval(t); setTimeout(() => typing.classList.add("finished"), 1500); }
      }, 70);
    }, { threshold: 0.6 }).observe(typing);
  }

  /* ---------- Greeting card generator ---------- */
  const canvas = $("#cardCanvas");
  const form = $("#genForm");
  const loadImg = src => new Promise(res => {
    const im = new Image();
    im.onload = () => res(im); im.onerror = () => res(null);
    im.src = src;
  });
  let assets = null;
  async function getAssets() {
    if (assets) return assets;
    await Promise.all([
      document.fonts.load('80px "Rozha One"'),
      document.fonts.load('40px "Tiro Devanagari Hindi"'),
      document.fonts.load('700 40px "Mukta"'),
      document.fonts.load('400 40px "Mukta"')
    ]).catch(() => {});
    const [logo, face] = await Promise.all([loadImg("assets/logo.webp"), loadImg("assets/manish-bhaiya-face.webp")]);
    return (assets = { logo, face });
  }

  function wrap(ctx, text, x, y, maxW, lh) {
    const words = text.split(" ");
    let line = "", lines = [];
    for (const w of words) {
      const test = line ? line + " " + w : w;
      if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = w; } else line = test;
    }
    lines.push(line);
    lines.forEach((l, i) => ctx.fillText(l, x, y + i * lh));
    return y + lines.length * lh;
  }

  async function drawCard(name, place) {
    const { logo, face } = await getAssets();
    const ctx = canvas.getContext("2d");
    const W = canvas.width, H = canvas.height, cx = W / 2;

    // Background
    const bg = ctx.createRadialGradient(cx, 380, 50, cx, 600, 1100);
    bg.addColorStop(0, "#d2560f"); bg.addColorStop(0.35, "#8a1a10"); bg.addColorStop(1, "#1e0404");
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

    // Sun rays
    ctx.save(); ctx.translate(cx, 470); ctx.globalAlpha = 0.09; ctx.fillStyle = "#ffd27a";
    for (let i = 0; i < 36; i++) {
      ctx.rotate(Math.PI * 2 / 36);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-30, -1000); ctx.lineTo(30, -1000); ctx.closePath(); ctx.fill();
    }
    ctx.restore();

    // Embers
    for (let i = 0; i < 90; i++) {
      const x = Math.random() * W, y = Math.random() * H, r = Math.random() * 3 + 1;
      ctx.fillStyle = `rgba(255,${180 + Math.random() * 60 | 0},80,${Math.random() * 0.5 + 0.2})`;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }

    // Border
    ctx.strokeStyle = "#f7c548"; ctx.lineWidth = 6; ctx.strokeRect(30, 30, W - 60, H - 60);
    ctx.strokeStyle = "rgba(247,197,72,.4)"; ctx.lineWidth = 2; ctx.strokeRect(48, 48, W - 96, H - 96);

    ctx.textAlign = "center";

    // Logo
    if (logo) {
      ctx.save(); ctx.beginPath(); ctx.arc(cx, 150, 90, 0, Math.PI * 2); ctx.fillStyle = "#fff6d0"; ctx.fill();
      ctx.clip(); ctx.drawImage(logo, cx - 95, 58, 190, 182); ctx.restore();
      ctx.beginPath(); ctx.arc(cx, 150, 90, 0, Math.PI * 2); ctx.strokeStyle = "#f7c548"; ctx.lineWidth = 5; ctx.stroke();
    }

    ctx.fillStyle = "#ffe9cf"; ctx.font = '700 44px "Mukta", sans-serif';
    ctx.fillText("प्रांतीय युवा प्रकोष्ठ, बिहार", cx, 300);

    // 32
    const gold = ctx.createLinearGradient(0, 330, 0, 520);
    gold.addColorStop(0, "#fff2b8"); gold.addColorStop(0.5, "#f7c548"); gold.addColorStop(1, "#c98a12");
    ctx.fillStyle = gold; ctx.shadowColor = "rgba(255,150,0,.6)"; ctx.shadowBlur = 30;
    ctx.font = '230px "Rozha One", serif';
    ctx.fillText("32", cx - 40, 510);
    ctx.font = '80px "Rozha One", serif'; ctx.textAlign = "left";
    ctx.fillText("वाँ", cx + 115, 405);
    ctx.shadowBlur = 0; ctx.textAlign = "center";

    ctx.fillStyle = "#fff"; ctx.font = '64px "Rozha One", serif';
    ctx.fillText("स्थापना दिवस", cx, 600);
    ctx.fillStyle = "#f7c548"; ctx.font = '600 34px "Mukta", sans-serif';
    ctx.fillText("— 22 दिसंबर 1995 —", cx, 652);

    // Face
    const fy = 790, fr = 105;
    if (face) {
      ctx.save(); ctx.beginPath(); ctx.arc(cx, fy, fr, 0, Math.PI * 2); ctx.clip();
      ctx.drawImage(face, cx - fr, fy - fr, fr * 2, fr * 2); ctx.restore();
      ctx.beginPath(); ctx.arc(cx, fy, fr + 4, 0, Math.PI * 2); ctx.strokeStyle = "#f7c548"; ctx.lineWidth = 7; ctx.stroke();
    }

    // Message
    ctx.fillStyle = "#ffe9cf"; ctx.font = '38px "Tiro Devanagari Hindi", serif';
    ctx.fillText("आदरणीय मनीष भैया के तप, संघर्ष एवं संकल्प को", cx, 960);
    ctx.fillText("कोटि-कोटि नमन 🙏", cx, 1014);
    let y = 1068;

    // Name
    ctx.fillStyle = "rgba(255,255,255,.12)";
    const plate = 110;
    ctx.beginPath(); ctx.roundRect(110, y + 10, W - 220, plate, 24); ctx.fill();
    ctx.fillStyle = "#f7c548"; ctx.font = '600 28px "Mukta", sans-serif';
    ctx.fillText("शुभकामनाओं सहित", cx, y + 48);
    ctx.fillStyle = "#fff"; ctx.font = '50px "Rozha One", serif';
    const who = name + (place ? ", " + place : "");
    let fs = 50; while (ctx.measureText(who).width > W - 280 && fs > 28) { fs -= 2; ctx.font = fs + 'px "Rozha One", serif'; }
    ctx.fillText(who, cx, y + 102);

    // Footer
    ctx.fillStyle = "#f7c548"; ctx.font = '700 32px "Mukta", sans-serif';
    ctx.fillText("व्यक्ति निर्माण से राष्ट्र निर्माण की साधना…", cx, H - 95);
    ctx.fillStyle = "rgba(255,233,207,.6)"; ctx.font = '400 24px "Mukta", sans-serif';
    ctx.fillText(SITE_URL.replace("https://", ""), cx, H - 60);
  }

  const cardBlob = () => new Promise(res => canvas.toBlob(res, "image/png"));
  const fileName = () => "PYP-Bihar-32-" + ($("#nameIn").value.trim().replace(/\s+/g, "-") || "shubhkamna") + ".png";

  if (canvas) {
    drawCard("आपका नाम", "");
    form.addEventListener("submit", async e => {
      e.preventDefault();
      const name = $("#nameIn").value.trim(), place = $("#placeIn").value.trim();
      if (!name) return;
      await drawCard(name, place);
      $("#genActions").hidden = false;
      petalShower(40);
      toast("✨ आपका शुभकामना कार्ड तैयार है!");
      canvas.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
    });

    $("#dlCard").addEventListener("click", async () => {
      try {
        const blob = await cardBlob();
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob); a.download = fileName(); a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      } catch (_) {
        toast("डाउनलोड के लिए साइट को वेब सर्वर से खोलें");
      }
    });

    $("#shareCard").addEventListener("click", async () => {
      try {
        const blob = await cardBlob();
        const file = new File([blob], fileName(), { type: "image/png" });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({ files: [file], text: shareText + SITE_URL });
        } else {
          $("#dlCard").click();
          toast("कार्ड डाउनलोड हुआ – अब इसे WhatsApp पर साझा करें 🙏");
        }
      } catch (_) { /* cancelled */ }
    });
  }

  /* ---------- Gallery filters ---------- */
  const gGrid = $("#gGrid");
  if (gGrid) {
    const chips = $$(".chip");
    chips.forEach(chip => chip.addEventListener("click", () => {
      const f = chip.dataset.filter;
      chips.forEach(c => c.setAttribute("aria-pressed", c === chip));
      $$(".g-item", gGrid).forEach(it => {
        const show = f === "all" || it.dataset.cat === f;
        it.classList.toggle("hide", !show);
        it.classList.remove("pop");
        if (show && !reduceMotion) { void it.offsetWidth; it.classList.add("pop"); }
      });
    }));
  }

  /* ---------- Lightbox (gallery + posters) ---------- */
  const lb = $("#lightbox");
  if (lb) {
    const lbImg = $("#lbImg"), lbTitle = $("#lbTitle"), lbSub = $("#lbSub"), lbCount = $("#lbCount");
    let list = [], idx = 0, lastFocus = null;
    const visible = group => group === "poster"
      ? $$("#posters .p-img")
      : $$(".g-item", gGrid).filter(el => !el.classList.contains("hide"));
    const show = i => {
      idx = (i + list.length) % list.length;
      const el = list[idx];
      lbImg.classList.add("loading");
      lbImg.onload = () => lbImg.classList.remove("loading");
      lbImg.src = el.getAttribute("href");
      lbImg.alt = $("img", el).alt;
      lbTitle.textContent = el.dataset.title || "";
      lbSub.textContent = el.dataset.sub || "";
      lbCount.textContent = (idx + 1) + " / " + list.length;
      // preload neighbours
      [idx + 1, idx - 1].forEach(n => { const nb = list[(n + list.length) % list.length]; if (nb) new Image().src = nb.getAttribute("href"); });
    };
    const open = (el, group) => {
      list = visible(group); lastFocus = el;
      lb.hidden = false; document.body.classList.add("menu-open");
      show(list.indexOf(el));
      $("#lbClose").focus();
    };
    const close = () => {
      lb.hidden = true; document.body.classList.remove("menu-open");
      lbImg.removeAttribute("src");
      lastFocus?.focus();
    };
    const bind = (sel, group) => $$(sel).forEach(el => el.addEventListener("click", e => { e.preventDefault(); open(el, group); }));
    bind(".g-item", "gallery");
    bind("#posters .p-img", "poster");
    $("#lbClose").addEventListener("click", close);
    $("#lbPrev").addEventListener("click", () => show(idx - 1));
    $("#lbNext").addEventListener("click", () => show(idx + 1));
    lb.addEventListener("click", e => { if (e.target === lb || e.target.classList.contains("lb-fig")) close(); });
    addEventListener("keydown", e => {
      if (lb.hidden) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") show(idx + 1);
      else if (e.key === "ArrowLeft") show(idx - 1);
      else if (e.key === "Tab") { // keep focus inside the viewer
        const f = $$(".lb-btn", lb), first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    // swipe on touch screens
    let sx = 0, sy = 0;
    lb.addEventListener("touchstart", e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    lb.addEventListener("touchend", e => {
      const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) show(idx + (dx < 0 ? 1 : -1));
      else if (dy > 90 && Math.abs(dy) > Math.abs(dx)) close();
    }, { passive: true });
  }

  /* ---------- Sunday seminar: next session countdown + calendar ---------- */
  const SESSIONS = [
    { key: "morning", label: "प्रातः सत्र", start: 8 * 60, end: 10 * 60, time: "सुबह 8:00 – 10:00" },
    { key: "evening", label: "सायं सत्र", start: 16 * 60, end: 18 * 60, time: "शाम 4:00 – 6:00" }
  ];
  const IST = 330 * 60000;                                   // UTC+5:30
  const VENUE = "Gayatri Shaktipeeth, Housing Board Colony, Kankarbagh, Patrakar Nagar, Patna, Bihar 800020";
  const istNow = () => new Date(Date.now() + IST);           // read with getUTC*()
  // UTC timestamp of a given IST day (yyyy, m, d) + minutes
  const istToUtc = (y, m, d, min) => Date.UTC(y, m, d, 0, min) - IST;

  function nextSessions() {
    const n = istNow(), out = [];
    for (let add = 0; add <= 7 && out.length < 2; add++) {
      const d = new Date(Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate() + add));
      if (d.getUTCDay() !== 0) continue;                     // Sunday only
      SESSIONS.forEach(s => {
        const st = istToUtc(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), s.start);
        const en = istToUtc(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), s.end);
        if (en > Date.now()) out.push({ ...s, st, en });
      });
    }
    return out;
  }

  const nextLive = $("#nextLive");
  if (nextLive) {
    const dateFmt = new Intl.DateTimeFormat("hi-IN", { weekday: "long", day: "numeric", month: "long", timeZone: "Asia/Kolkata" });
    const pad = v => String(v).padStart(2, "0");
    const tickNext = () => {
      const s = nextSessions()[0];
      if (!s) return;
      const now = Date.now();
      if (now >= s.st) {
        nextLive.classList.add("live");
        $("#nextLabel").textContent = "अभी चल रहा है:";
        $("#nextWhen").textContent = s.label + " (" + s.time + ")";
        $("#nextCd").textContent = "गायत्री शक्तिपीठ, कंकड़बाग";
      } else {
        nextLive.classList.remove("live");
        let t = Math.floor((s.st - now) / 1000);
        const d = Math.floor(t / 86400); t -= d * 86400;
        const h = Math.floor(t / 3600); t -= h * 3600;
        const m = Math.floor(t / 60), sec = t - m * 60;
        $("#nextLabel").textContent = "अगला सत्र:";
        $("#nextWhen").textContent = dateFmt.format(s.st) + ", " + s.time;
        $("#nextCd").textContent = (d ? d + " दिन " : "") + pad(h) + ":" + pad(m) + ":" + pad(sec);
      }
    };
    tickNext(); setInterval(tickNext, 1000);

    // Google Calendar links (weekly, every Sunday)
    const gcalStamp = ms => new Date(ms).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    const firstOf = key => nextSessions().concat(
      // fallback: compute from next week if today's sessions are done
      []).find(s => s.key === key) || nextSessions()[0];
    $$(".s-cal").forEach(a => {
      const s = firstOf(a.dataset.cal);
      if (!s) return;
      const q = new URLSearchParams({
        action: "TEMPLATE",
        text: "संडे मोटिवेशनल सेमिनार – PYP Bihar (" + s.label + ")",
        dates: gcalStamp(s.st) + "/" + gcalStamp(s.en),
        recur: "RRULE:FREQ=WEEKLY;BYDAY=SU",
        location: VENUE,
        details: "प्रांतीय युवा प्रकोष्ठ, बिहार – हर रविवार " + s.time + "\nhttps://pypbihar.mrcodeyogi.in/#sunday-seminar"
      });
      a.href = "https://calendar.google.com/calendar/render?" + q.toString();
    });

    // .ics with both weekly sessions (iPhone / Outlook)
    $("#icsBtn")?.addEventListener("click", () => {
      const stamp = ms => new Date(ms).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
      const ss = SESSIONS.map(k => firstOf(k.key)).filter(Boolean);
      const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//pypbihar.mrcodeyogi.in//Sunday Seminar//HI", "CALSCALE:GREGORIAN"];
      ss.forEach(s => lines.push(
        "BEGIN:VEVENT",
        "UID:pyp-sunday-" + s.key + "@pypbihar.mrcodeyogi.in",
        "DTSTAMP:" + stamp(Date.now()),
        "DTSTART:" + stamp(s.st),
        "DTEND:" + stamp(s.en),
        "RRULE:FREQ=WEEKLY;BYDAY=SU",
        "SUMMARY:संडे मोटिवेशनल सेमिनार – PYP Bihar (" + s.label + ")",
        "LOCATION:" + VENUE.replace(/,/g, "\\,"),
        "URL:https://pypbihar.mrcodeyogi.in/#sunday-seminar",
        "BEGIN:VALARM", "TRIGGER:-PT60M", "ACTION:DISPLAY", "DESCRIPTION:सेमिनार 1 घंटे में", "END:VALARM",
        "END:VEVENT"));
      lines.push("END:VCALENDAR");
      const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob); a.download = "PYP-Bihar-Sunday-Seminar.ics"; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      toast("📅 कैलेंडर फ़ाइल डाउनलोड हुई – खोलकर जोड़ें");
    });
  }
})();
