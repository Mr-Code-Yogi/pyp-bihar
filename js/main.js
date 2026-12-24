(() => {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const SITE_URL = "https://pypbihar.mrcodeyogi.in";
  const root = document.documentElement;
  const store = {
    get: k => { try { return localStorage.getItem(k); } catch (_) { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch (_) { /* private mode */ } }
  };

  /* ---------- Strings used by scripts (English primary, Hindi secondary) ---------- */
  const STR = {
    en: {
      title: "PYP Bihar – Prantiya Yuva Prakoshth Bihar | प्रांतीय युवा प्रकोष्ठ",
      menuOpen: "Open menu", menuClose: "Close menu",
      toDark: "Switch to dark theme", toLight: "Switch to light theme",
      langToast: "Reading in English", themeDark: "🌙 Dark theme on", themeLight: "☀️ Light theme on",
      dots: n => "1 dot = 1,000 youths  ·  " + n + " youths",
      diyaPrompt: "🙏 Tap the diya",
      diya: ["🪔 Your diya of devotion is lit. Jai Gurudev!", "🙏 Respectful salutations to Manish Bhaiya!", "🔥 May the sadhana of building individuals to build the nation go on.", "🌼 Building youth to build the nation."],
      share: "🙏 Heartfelt wishes on the 32nd Foundation Day of Prantiya Yuva Prakoshth, Bihar!\nFrom four youths to four lakh – building individuals to build the nation.\nSalutations to respected Manish Bhaiya 🙏\n",
      cardReady: "✨ Your greeting card is ready!", cardServe: "Open the site from a web server to download",
      cardShared: "Card downloaded – now share it on WhatsApp 🙏",
      card: { org: "Prantiya Yuva Prakoshth, Bihar", suf: "nd", day: "Foundation Day", date: "— 22 December 1995 —",
        m1: "Deep reverence to the penance, struggle", m2: "and resolve of respected Manish Bhaiya 🙏",
        wish: "With best wishes", you: "Your Name", foot: "Building individuals to build the nation…", font: '"Mukta", sans-serif' },
      morning: "Morning session", evening: "Evening session",
      next: "Next session:", live: "Happening now:", liveAt: "Gayatri Shaktipeeth, Kankarbagh",
      days: d => d + (d === 1 ? " day " : " days "),
      calTitle: s => "Sunday Motivational Seminar – PYP Bihar (" + s + ")",
      calDetails: tm => "Prantiya Yuva Prakoshth, Bihar – every Sunday, " + tm,
      alarm: "Seminar in 1 hour", icsToast: "📅 Calendar file downloaded – open it to add",
      winter: "winter, Oct–Mar", summer: "summer, Apr–Sep",
      locale: "en-IN"
    },
    hi: {
      title: "PYP Bihar – प्रांतीय युवा प्रकोष्ठ, बिहार | AWGP शांतिकुंज",
      menuOpen: "मेनू खोलें", menuClose: "मेनू बंद करें",
      toDark: "डार्क थीम चालू करें", toLight: "लाइट थीम चालू करें",
      langToast: "अब हिंदी में पढ़ें", themeDark: "🌙 डार्क थीम चालू", themeLight: "☀️ लाइट थीम चालू",
      dots: n => "1 बिंदु = 1,000 युवा  ·  " + n + " युवा",
      diyaPrompt: "🙏 दीये पर क्लिक करें",
      diya: ["🪔 आपकी श्रद्धा का दीप प्रज्वलित हुआ। जय गुरुदेव!", "🙏 आदरणीय मनीष भैया को सादर नमन!", "🔥 व्यक्ति निर्माण से राष्ट्र निर्माण की साधना निरंतर चलती रहे।", "🌼 राष्ट्र निर्माण के लिए युवा निर्माण।"],
      share: "🙏 प्रांतीय युवा प्रकोष्ठ, बिहार के 32वें स्थापना दिवस की हार्दिक शुभकामनाएँ!\nचार युवाओं से चार लाख युवाओं तक – व्यक्ति निर्माण से राष्ट्र निर्माण की साधना।\nआदरणीय मनीष भैया को सादर नमन 🙏\n",
      cardReady: "✨ आपका शुभकामना कार्ड तैयार है!", cardServe: "डाउनलोड के लिए साइट को वेब सर्वर से खोलें",
      cardShared: "कार्ड डाउनलोड हुआ – अब इसे WhatsApp पर साझा करें 🙏",
      card: { org: "प्रांतीय युवा प्रकोष्ठ, बिहार", suf: "वाँ", day: "स्थापना दिवस", date: "— 22 दिसंबर 1995 —",
        m1: "आदरणीय मनीष भैया के तप, संघर्ष एवं संकल्प को", m2: "कोटि-कोटि नमन 🙏",
        wish: "शुभकामनाओं सहित", you: "आपका नाम", foot: "व्यक्ति निर्माण से राष्ट्र निर्माण की साधना…", font: '"Tiro Devanagari Hindi", serif' },
      morning: "प्रातः सत्र", evening: "सायं सत्र",
      next: "अगला सत्र:", live: "अभी चल रहा है:", liveAt: "गायत्री शक्तिपीठ, कंकड़बाग",
      days: d => d + " दिन ",
      calTitle: s => "संडे मोटिवेशनल सेमिनार – PYP Bihar (" + s + ")",
      calDetails: tm => "प्रांतीय युवा प्रकोष्ठ, बिहार – हर रविवार " + tm,
      alarm: "सेमिनार 1 घंटे में", icsToast: "📅 कैलेंडर फ़ाइल डाउनलोड हुई – खोलकर जोड़ें",
      winter: "सर्दी, अक्टूबर–मार्च", summer: "गर्मी, अप्रैल–सितंबर",
      locale: "hi-IN"
    }
  };
  let lang = root.lang === "hi" ? "hi" : "en";
  const t = k => STR[lang][k];
  const langHooks = [];          // re-render script-written text after a language switch

  /* ---------- Language switch: English in the HTML, Hindi in data-hi / data-hi-* ---------- */
  const textEls = $$("[data-hi]");
  const attrEls = $$("*").filter(el => [...el.attributes].some(a => a.name.startsWith("data-hi-")));
  function applyLang(l) {
    lang = l;
    root.lang = l;
    textEls.forEach(el => {
      if (el._en === undefined) el._en = el.innerHTML;
      el.innerHTML = l === "hi" ? el.dataset.hi : el._en;
    });
    attrEls.forEach(el => {
      el._enA = el._enA || {};
      [...el.attributes].filter(a => a.name.startsWith("data-hi-")).forEach(a => {
        const real = a.name.slice(8);
        if (!(real in el._enA)) el._enA[real] = el.getAttribute(real);
        el.setAttribute(real, l === "hi" ? a.value : el._enA[real]);
      });
    });
    document.title = t("title");
    langHooks.forEach(f => f());
  }
  if (lang === "hi") applyLang("hi");
  $("#langBtn")?.addEventListener("click", () => {
    const l = lang === "hi" ? "en" : "hi";
    applyLang(l); store.set("pyp-lang", l); toast(t("langToast"));
  });

  /* ---------- Theme switch (light / dark) ---------- */
  const themeBtn = $("#themeBtn"), themeMeta = $('meta[name="theme-color"]');
  const setTheme = (th, save) => {
    root.dataset.theme = th;
    themeMeta?.setAttribute("content", th === "dark" ? "#140303" : "#5a0e0e");
    if (themeBtn) {
      themeBtn.setAttribute("aria-pressed", th === "dark");
      themeBtn.setAttribute("aria-label", t(th === "dark" ? "toLight" : "toDark"));
    }
    if (save) store.set("pyp-theme", th);
  };
  setTheme(root.dataset.theme === "dark" ? "dark" : "light");
  themeBtn?.addEventListener("click", () => {
    const th = root.dataset.theme === "dark" ? "light" : "dark";
    setTheme(th, true); toast(t(th === "dark" ? "themeDark" : "themeLight"));
  });
  matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", e => {
    if (!store.get("pyp-theme")) setTheme(e.matches ? "dark" : "light");
  });
  langHooks.push(() => setTheme(root.dataset.theme));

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
    burger.setAttribute("aria-label", t(open ? "menuClose" : "menuOpen"));
  };
  langHooks.push(() => burger.setAttribute("aria-label", t(links.classList.contains("open") ? "menuClose" : "menuOpen")));
  burger.addEventListener("click", () => setMenu(!links.classList.contains("open")));
  $$("a", links).forEach(a => a.addEventListener("click", () => setMenu(false)));
  addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
  matchMedia("(min-width: 1200px)").addEventListener("change", e => { if (e.matches) setMenu(false); });

  /* ---------- Toast ---------- */
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg; t.classList.add("show");
    clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("show"), 2800);
  }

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
      ctx.fillText(t("dots")(fmt(shown * 1000)), w / 2, h - 4);
      if (started && p < 1) requestAnimationFrame(draw);
    };
    draw(0);
    langHooks.push(() => { if (!started || performance.now() - t0 > 3200) draw(performance.now()); });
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
  let mi = -1;
  const diyaText = () => { if (diyaMsg) diyaMsg.textContent = mi < 0 ? t("diyaPrompt") : t("diya")[mi % 4]; };
  diyaText(); langHooks.push(diyaText);
  diya?.addEventListener("click", () => {
    diya.classList.add("lit");
    mi++; diyaText();
    petalShower();
    if (navigator.vibrate) navigator.vibrate(30);
  });

  /* ---------- Share ---------- */
  async function sharePage() {
    const url = location.protocol.startsWith("http") ? location.origin + location.pathname : SITE_URL;
    if (navigator.share) {
      try { await navigator.share({ title: document.title, text: t("share"), url }); } catch (_) { /* cancelled */ }
    } else {
      open("https://wa.me/?text=" + encodeURIComponent(t("share") + url), "_blank", "noopener");
    }
  }
  $$("[data-share]").forEach(b => b.addEventListener("click", sharePage));

  /* ---------- Typing effect ---------- */
  const typing = $("#typing");
  if (typing) {
    let timer = 0, begun = false;
    const run = () => {
      const text = typing.dataset.text;
      clearInterval(timer); typing.classList.remove("finished");
      if (reduceMotion) { typing.textContent = text; typing.classList.add("finished"); return; }
      const chars = typeof Intl.Segmenter === "function"
        ? [...new Intl.Segmenter(lang, { granularity: "grapheme" }).segment(text)].map(s => s.segment)
        : [...text];
      let i = 0;
      timer = setInterval(() => {
        typing.textContent = chars.slice(0, ++i).join("");
        if (i >= chars.length) { clearInterval(timer); setTimeout(() => typing.classList.add("finished"), 1500); }
      }, 70);
    };
    new IntersectionObserver(([e], ob) => {
      if (!e.isIntersecting) return;
      ob.disconnect(); begun = true; run();
    }, { threshold: 0.6 }).observe(typing);
    langHooks.push(() => { if (begun) run(); });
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

  let lastCard = null;
  async function drawCard(name, place) {
    lastCard = [name, place];
    const C = t("card");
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
    ctx.fillText(C.org, cx, 300);

    // 32
    const gold = ctx.createLinearGradient(0, 330, 0, 520);
    gold.addColorStop(0, "#fff2b8"); gold.addColorStop(0.5, "#f7c548"); gold.addColorStop(1, "#c98a12");
    ctx.fillStyle = gold; ctx.shadowColor = "rgba(255,150,0,.6)"; ctx.shadowBlur = 30;
    ctx.font = '230px "Rozha One", serif';
    ctx.fillText("32", cx - 40, 510);
    ctx.font = '80px "Rozha One", serif'; ctx.textAlign = "left";
    ctx.fillText(C.suf, cx + 115, 405);
    ctx.shadowBlur = 0; ctx.textAlign = "center";

    ctx.fillStyle = "#fff"; ctx.font = '64px "Rozha One", serif';
    ctx.fillText(C.day, cx, 600);
    ctx.fillStyle = "#f7c548"; ctx.font = '600 34px "Mukta", sans-serif';
    ctx.fillText(C.date, cx, 652);

    // Face
    const fy = 790, fr = 105;
    if (face) {
      ctx.save(); ctx.beginPath(); ctx.arc(cx, fy, fr, 0, Math.PI * 2); ctx.clip();
      ctx.drawImage(face, cx - fr, fy - fr, fr * 2, fr * 2); ctx.restore();
      ctx.beginPath(); ctx.arc(cx, fy, fr + 4, 0, Math.PI * 2); ctx.strokeStyle = "#f7c548"; ctx.lineWidth = 7; ctx.stroke();
    }

    // Message
    ctx.fillStyle = "#ffe9cf"; ctx.font = "38px " + C.font;
    ctx.fillText(C.m1, cx, 960);
    ctx.fillText(C.m2, cx, 1014);
    let y = 1068;

    // Name
    ctx.fillStyle = "rgba(255,255,255,.12)";
    const plate = 110;
    ctx.beginPath(); ctx.roundRect(110, y + 10, W - 220, plate, 24); ctx.fill();
    ctx.fillStyle = "#f7c548"; ctx.font = '600 28px "Mukta", sans-serif';
    ctx.fillText(C.wish, cx, y + 48);
    ctx.fillStyle = "#fff"; ctx.font = '50px "Rozha One", serif';
    const who = (name || C.you) + (place ? ", " + place : "");
    let fs = 50; while (ctx.measureText(who).width > W - 280 && fs > 28) { fs -= 2; ctx.font = fs + 'px "Rozha One", serif'; }
    ctx.fillText(who, cx, y + 102);

    // Footer
    ctx.fillStyle = "#f7c548"; ctx.font = '700 32px "Mukta", sans-serif';
    ctx.fillText(C.foot, cx, H - 95);
    ctx.fillStyle = "rgba(255,233,207,.6)"; ctx.font = '400 24px "Mukta", sans-serif';
    ctx.fillText(SITE_URL.replace("https://", ""), cx, H - 60);
  }

  const cardBlob = () => new Promise(res => canvas.toBlob(res, "image/png"));
  const fileName = () => "PYP-Bihar-32-" + ($("#nameIn").value.trim().replace(/\s+/g, "-") || "shubhkamna") + ".png";

  if (canvas) {
    drawCard("", "");
    langHooks.push(() => lastCard && drawCard(...lastCard));
    form.addEventListener("submit", async e => {
      e.preventDefault();
      const name = $("#nameIn").value.trim(), place = $("#placeIn").value.trim();
      if (!name) return;
      await drawCard(name, place);
      $("#genActions").hidden = false;
      petalShower(40);
      toast(t("cardReady"));
      canvas.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
    });

    $("#dlCard").addEventListener("click", async () => {
      try {
        const blob = await cardBlob();
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob); a.download = fileName(); a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      } catch (_) {
        toast(t("cardServe"));
      }
    });

    $("#shareCard").addEventListener("click", async () => {
      try {
        const blob = await cardBlob();
        const file = new File([blob], fileName(), { type: "image/png" });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({ files: [file], text: t("share") + SITE_URL });
        } else {
          $("#dlCard").click();
          toast(t("cardShared"));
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

  /* ---------- Sunday seminar: seasonal timings, next-session countdown, calendar ---------- */
  // Evening session moves with the season. Change SUMMER_MONTHS if the official schedule changes.
  const SUMMER_MONTHS = [4, 5, 6, 7, 8, 9];                  // April–September → 5:00–7:00 PM
  const WINTER_MONTHS = [10, 11, 12, 1, 2, 3];               // October–March  → 4:00–6:00 PM
  const IST = 330 * 60000;                                   // UTC+5:30
  const VENUE = "Gayatri Shaktipeeth, Housing Board Colony, Kankarbagh, Patrakar Nagar, Patna, Bihar 800020";
  const istNow = () => new Date(Date.now() + IST);           // read with getUTC*()
  const istToUtc = (y, m, d, min) => Date.UTC(y, m, d, 0, min) - IST;
  const isSummer = m0 => SUMMER_MONTHS.includes(m0 + 1);     // m0 = 0-based month
  const sessionsOn = (y, m0, d) => {
    const sum = isSummer(m0);
    return [
      { key: "morning", start: 8 * 60, end: 10 * 60 },
      { key: "evening", start: (sum ? 17 : 16) * 60, end: (sum ? 19 : 18) * 60, summer: sum }
    ].map(s => ({ ...s, st: istToUtc(y, m0, d, s.start), en: istToUtc(y, m0, d, s.end) }));
  };
  const pad = v => String(v).padStart(2, "0");
  const h12 = min => ((Math.floor(min / 60) + 11) % 12 + 1) + ":" + pad(min % 60);
  const timeText = s => lang === "hi"
    ? (s.start < 720 ? "सुबह " : "शाम ") + h12(s.start) + " – " + h12(s.end)
    : h12(s.start) + " – " + h12(s.end) + (s.end <= 720 ? " AM" : " PM");
  const label = s => t(s.key);

  // upcoming Sunday sessions (ends in the future), searching `days` ahead
  function upcoming(days = 7, filter = () => true) {
    const n = istNow(), out = [];
    for (let add = 0; add <= days; add++) {
      const d = new Date(Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate() + add));
      if (d.getUTCDay() !== 0) continue;                     // Sunday only
      sessionsOn(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate())
        .forEach(s => { if (s.en > Date.now() && filter(s)) out.push(s); });
    }
    return out;
  }
  const nextSessions = () => upcoming(7);

  const nextLive = $("#nextLive");
  if (nextLive) {
    let dateFmt;
    const setFmt = () => { dateFmt = new Intl.DateTimeFormat(t("locale"), { weekday: "long", day: "numeric", month: "long", timeZone: "Asia/Kolkata" }); };
    setFmt();
    const tickNext = () => {
      const s = nextSessions()[0];
      if (!s) return;
      const now = Date.now();
      if (now >= s.st) {
        nextLive.classList.add("live");
        $("#nextLabel").textContent = t("live");
        $("#nextWhen").textContent = label(s) + " (" + timeText(s) + ")";
        $("#nextCd").textContent = t("liveAt");
      } else {
        nextLive.classList.remove("live");
        let sec = Math.floor((s.st - now) / 1000);
        const d = Math.floor(sec / 86400); sec -= d * 86400;
        const h = Math.floor(sec / 3600); sec -= h * 3600;
        const m = Math.floor(sec / 60); sec -= m * 60;
        $("#nextLabel").textContent = t("next");
        $("#nextWhen").textContent = dateFmt.format(s.st) + ", " + timeText(s);
        $("#nextCd").textContent = (d ? t("days")(d) : "") + pad(h) + ":" + pad(m) + ":" + pad(sec);
      }
    };
    tickNext(); setInterval(tickNext, 1000);

    // evening card shows this season's time
    const eve = () => upcoming(7, s => s.key === "evening")[0];
    const eveTime = $("#eveTime");
    const showEve = () => { const s = eve(); if (eveTime && s) eveTime.textContent = timeText(s); };

    // Google Calendar links: weekly on Sunday; evening limited to the current season's months
    const stamp = ms => new Date(ms).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    const rule = s => "RRULE:FREQ=WEEKLY;BYDAY=SU" + (s.key === "evening" ? ";BYMONTH=" + (s.summer ? SUMMER_MONTHS : WINTER_MONTHS).join(",") : "");
    const calLinks = () => $$(".s-cal").forEach(a => {
      const s = upcoming(7, x => x.key === a.dataset.cal)[0];
      if (!s) return;
      const q = new URLSearchParams({
        action: "TEMPLATE",
        text: t("calTitle")(label(s)),
        dates: stamp(s.st) + "/" + stamp(s.en),
        recur: rule(s),
        location: VENUE,
        details: t("calDetails")(timeText(s)) + "\n" + SITE_URL + "/#sunday-seminar"
      });
      a.href = "https://calendar.google.com/calendar/render?" + q.toString();
    });
    const refresh = () => { setFmt(); tickNext(); showEve(); calLinks(); };
    refresh(); langHooks.push(refresh);

    // .ics with morning + both seasonal evening sessions (iPhone / Outlook)
    $("#icsBtn")?.addEventListener("click", () => {
      const evs = [
        upcoming(7, s => s.key === "morning")[0],
        upcoming(370, s => s.key === "evening" && !s.summer)[0],
        upcoming(370, s => s.key === "evening" && s.summer)[0]
      ].filter(Boolean);
      const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//pypbihar.mrcodeyogi.in//Sunday Seminar//EN", "CALSCALE:GREGORIAN"];
      evs.forEach(s => {
        const name = label(s) + (s.key === "evening" ? ", " + t(s.summer ? "summer" : "winter") : "");
        lines.push(
          "BEGIN:VEVENT",
          "UID:pyp-sunday-" + s.key + (s.key === "evening" ? (s.summer ? "-summer" : "-winter") : "") + "@pypbihar.mrcodeyogi.in",
          "DTSTAMP:" + stamp(Date.now()),
          "DTSTART:" + stamp(s.st),
          "DTEND:" + stamp(s.en),
          rule(s),
          "SUMMARY:" + t("calTitle")(name),
          "LOCATION:" + VENUE.replace(/,/g, "\\,"),
          "URL:" + SITE_URL + "/#sunday-seminar",
          "BEGIN:VALARM", "TRIGGER:-PT60M", "ACTION:DISPLAY", "DESCRIPTION:" + t("alarm"), "END:VALARM",
          "END:VEVENT");
      });
      lines.push("END:VCALENDAR");
      const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob); a.download = "PYP-Bihar-Sunday-Seminar.ics"; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      toast(t("icsToast"));
    });
  }

  /* ---------- Distinguished guests: category filter + show more ---------- */
  const gsGrid = $("#gsGrid");
  if (gsGrid) {
    const cards = $$(".gs", gsGrid), chips = $$(".gs-chip"), more = $("#gsToggle");
    const LIMIT = 8;
    let cat = "all", open = false;
    const hi = () => document.documentElement.lang === "hi";
    const label = () => {
      const n = cards.filter(c => cat === "all" || c.dataset.cat === cat).length;
      more.textContent = open ? (hi() ? "कम दिखाएँ" : "Show fewer")
                              : (hi() ? `सभी ${n} अतिथि देखें` : `Show all ${n} guests`);
    };
    const render = (user) => {
      let i = 0;
      cards.forEach(c => {
        const match = cat === "all" || c.dataset.cat === cat;
        const show = match && (open || i < LIMIT);
        if (match) i++;
        c.classList.toggle("is-off", !show);
        if (show && user) c.classList.add("in");
      });
      more.hidden = i <= LIMIT;
      label();
    };
    chips.forEach(b => b.addEventListener("click", () => {
      cat = b.dataset.f; open = false;
      chips.forEach(x => { const on = x === b; x.classList.toggle("on", on); x.setAttribute("aria-pressed", on); });
      render(true);
    }));
    more.addEventListener("click", () => {
      open = !open; render(true);
      if (!open) gsGrid.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    });
    render(); langHooks.push(label);
  }

  /* ---------- Video hub tabs (WAI-ARIA tabs pattern) ---------- */
  const vtabs = $$(".vtab");
  if (vtabs.length) {
    const select = (tab, focus) => {
      vtabs.forEach(t => {
        const on = t === tab;
        t.classList.toggle("on", on); t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1;
        $("#" + t.getAttribute("aria-controls")).classList.toggle("on", on);
      });
      if (focus) { tab.focus(); tab.scrollIntoView({ block: "nearest", inline: "nearest" }); }
    };
    vtabs.forEach((t, i) => {
      t.addEventListener("click", () => select(t));
      t.addEventListener("keydown", e => {
        const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (k) { e.preventDefault(); select(vtabs[(i + k + vtabs.length) % vtabs.length], true); }
        else if (e.key === "Home") { e.preventDefault(); select(vtabs[0], true); }
        else if (e.key === "End") { e.preventDefault(); select(vtabs[vtabs.length - 1], true); }
      });
    });
  }
})();
