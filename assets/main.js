(function () {
  const C = window.CONTENT;
  const ids = ["story", "services", "work", "skills", "journey", "contact"];
  const get = (o, path) => path.split(".").reduce((a, k) => (a ? a[k] : ""), o);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  let lang = localStorage.getItem("os-lang") || "en";

  let render = function () {
    const T = C[lang];
    document.documentElement.lang = T.lang;
    document.documentElement.dir = T.dir;
    document.getElementById("langBtn").textContent = T.toggle;
    document.querySelectorAll("[data-k]").forEach(el => (el.textContent = get(T, el.dataset.k)));
    document.getElementById("nav").innerHTML = T.nav.map((n, i) => `<a href="#${ids[i]}">${esc(n)}</a>`).join("");
    document.getElementById("heroLines").innerHTML = T.hero.lines.map(l => `<span>${esc(l)}</span>`).join("");
    document.getElementById("chapters").innerHTML = T.chapters.map(c =>
      `<article class="chap reveal"><div class="n">${c.n}</div><h3>${esc(c.t)}</h3><div class="k">${esc(c.k)}</div><p>${esc(c.p)}</p></article>`).join("");
    document.getElementById("traits").innerHTML = T.traits.map(t => `<li>${esc(t)}</li>`).join("");
    document.getElementById("servicesList").innerHTML = T.services.map((s, i) =>
      `<div class="svc reveal"><span class="i">0${i + 1}</span><div><h3>${esc(s.t)}</h3><p>${esc(s.p)}</p></div></div>`).join("");
    document.getElementById("workList").innerHTML = T.projects.map((w, idx) => {
      const href = C.links[w.link];
      const items = C.media[w.id] || [];
      const tiles = items.map((m, k) => m.v
        ? `<button class="tile vid ${m.tall ? "tall" : ""} ${k === 0 || m.span ? "lead" : ""}" data-src="${(typeof m.full === "string" && m.full) || m.full2 || m.v}"><video muted loop playsinline preload="none" poster="${m.p}" src="${m.v}"></video><span class="pl">▶</span></button>`
        : `<button class="tile img ${m.wide ? "wide" : ""} ${m.full ? "full" : ""}" data-img="${m.i}"><img loading="lazy" src="${m.i}" alt=""></button>`).join("");
      const btn = href ? `<a class="btn ghost sm" href="${href}" target="_blank" rel="noopener">${esc(w.cta)} ↗</a>`
        : (w.cta && items.find(m => typeof m.full === "string") ? `<button class="btn ghost sm" data-src="${items.find(m => typeof m.full === "string").full}">${esc(w.cta)} ▶</button>` : "");
      return `<article class="proj reveal ${items.length ? "" : "solo"} p-${w.id}">
        <div class="ptext"><span class="pn">${String(idx + 1).padStart(2, "0")}</span><div class="tag">${esc(w.tag)}</div>
          <h3>${esc(w.t)}</h3><p>${esc(w.p)}</p>${btn}</div>
        ${items.length ? `<div class="pmedia m-${w.id}">${tiles}</div>` : `<div class="pmedia solo-art"><span>${esc(w.t)}</span></div>`}
      </article>`;
    }).join("");
    document.getElementById("skillsList").innerHTML = T.skills.map(s =>
      `<div class="sk reveal"><h3>${esc(s.g)}</h3><ul>${s.items.map(i => `<li>${esc(i)}</li>`).join("")}</ul></div>`).join("");
    document.getElementById("journeyList").innerHTML = T.journey.map(j =>
      `<li class="reveal"><h3>${esc(j.t)}</h3><div class="k">${esc(j.k)}</div><p>${esc(j.p)}</p></li>`).join("");
    document.querySelectorAll(".wa").forEach(a => (a.href = `https://wa.me/${C.contact.whatsapp}`));
    document.querySelectorAll(".num").forEach(n => (n.textContent = C.contact.whatsappPretty));
    document.title = `${T.name} — ${T.role}`;
    observe();
    marks();
  };

  let io;
  function observe() {
    io && io.disconnect();
    io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add("in")), { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(el => io.observe(el));
  }

  // editor-style timeline at the bottom: progress + section markers
  const fill = document.querySelector(".scrub-fill"), head = document.querySelector(".scrub-head");
  function marks() {
    const max = document.documentElement.scrollHeight - innerHeight;
    document.getElementById("marks").innerHTML = ids.map(id => {
      const el = document.getElementById(id);
      const p = Math.min(1, el.offsetTop / max) * 100;
      return `<span style="${lang === "ar" ? "right" : "left"}:${p}%"></span>`;
    }).join("");
  }
  function onScroll() {
    const max = document.documentElement.scrollHeight - innerHeight;
    const p = max > 0 ? scrollY / max : 0;
    fill.style.width = p * 100 + "%";
    head.style.left = lang === "ar" ? `calc(${(1 - p) * 100}% - 2px)` : `calc(${p * 100}% - 2px)`;
  }
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", () => { marks(); onScroll(); });

  // running timecode in the hero frame
  const tc = document.getElementById("tc"), t0 = performance.now();
  setInterval(() => {
    const f = Math.floor((performance.now() - t0) / (1000 / 24));
    const p = n => String(n).padStart(2, "0");
    tc.textContent = `${p(Math.floor(f / 86400))}:${p(Math.floor(f / 1440) % 60)}:${p(Math.floor(f / 24) % 60)}:${p(f % 24)}`;
  }, 42);

  document.getElementById("langBtn").addEventListener("click", () => {
    lang = lang === "en" ? "ar" : "en";
    localStorage.setItem("os-lang", lang);
    render(); onScroll();
  });

  // quiet cinematic background: drifting light particles, mouse parallax
  const cv = document.getElementById("bg"), ctx = cv.getContext("2d");
  let W, H, pts = [], mx = 0, my = 0;
  function size() { W = cv.width = innerWidth; H = cv.height = innerHeight;
    pts = Array.from({ length: Math.min(90, Math.floor(W / 16)) }, () => ({
      x: Math.random() * W, y: Math.random() * H, z: Math.random() * 0.8 + 0.2,
      c: Math.random() < 0.25 ? "255,90,31" : "77,227,255" })); }
  addEventListener("resize", size); size();
  addEventListener("mousemove", e => { mx = e.clientX / W - 0.5; my = e.clientY / H - 0.5; });
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  (function draw() {
    ctx.clearRect(0, 0, W, H);
    for (const p of pts) {
      if (!still) { p.y -= p.z * 0.25; if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; } }
      const x = p.x + mx * 40 * p.z, y = p.y + my * 40 * p.z;
      ctx.beginPath(); ctx.arc(x, y, p.z * 1.6, 0, 7);
      ctx.fillStyle = `rgba(${p.c},${0.15 + p.z * 0.35})`; ctx.fill();
    }
    requestAnimationFrame(draw);
  })();

  // hover-to-play tiles, autoplay lead videos in view, lightbox with sound
  const lb = document.createElement("div"); lb.className = "lb"; lb.innerHTML = '<button class="x">✕</button><div class="lbin"></div>';
  document.body.appendChild(lb);
  const close = () => { lb.classList.remove("on"); lb.querySelector(".lbin").innerHTML = ""; };
  lb.addEventListener("click", e => { if (e.target === lb || e.target.classList.contains("x")) close(); });
  addEventListener("keydown", e => e.key === "Escape" && close());
  document.addEventListener("click", e => {
    const t = e.target.closest("[data-src],[data-img]"); if (!t) return;
    const inn = lb.querySelector(".lbin");
    inn.innerHTML = t.dataset.src ? `<video src="${t.dataset.src}" controls autoplay playsinline></video>` : `<img src="${t.dataset.img}" alt="">`;
    lb.classList.add("on");
  });
  document.addEventListener("mouseover", e => { const v = e.target.closest(".tile.vid"); if (v) v.querySelector("video").play().catch(() => {}); });
  document.addEventListener("mouseout", e => { const v = e.target.closest(".tile.vid:not(.lead)"); if (v && !v.contains(e.relatedTarget)) v.querySelector("video").pause(); });
  const vio = new IntersectionObserver(es => es.forEach(e => { const v = e.target.querySelector("video"); e.isIntersecting ? v.play().catch(() => {}) : v.pause(); }), { threshold: 0.5 });
  const watchLeads = () => document.querySelectorAll(".tile.lead").forEach(t => vio.observe(t));
  const _render = render; render = function () { _render(); watchLeads(); };

  render(); onScroll();
})();
