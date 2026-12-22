(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* =========================================================
     Toast Helper
     ========================================================= */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  document.querySelectorAll("[data-toast]").forEach((btn) => {
    btn.addEventListener("click", () => showToast(btn.getAttribute("data-toast")));
  });

  /* =========================================================
     Sticky Header & Active Nav Spy
     ========================================================= */
  const header = document.getElementById("site-header");
  const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);

  function onScroll() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 10);
    const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
    let current = sections[0]?.id;
    if (nearBottom && sections.length) {
      current = sections[sections.length - 1].id;
    } else {
      const y = window.scrollY + 120;
      for (const sec of sections) {
        if (sec.offsetTop <= y) current = sec.id;
      }
    }
    navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${current}`));
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* =========================================================
     Scroll Reveal
     ========================================================= */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  /* =========================================================
     Hero Background: Static Regular Point-Cloud Lattice
     Light gray by default -> Navy highlight on hover -> smooth fade back
     ========================================================= */
  (function initRegularGrid() {
    const canvas = document.getElementById("hero-pointcloud");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const hero = canvas.closest(".hero");
    if (!ctx || !hero) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let points = [];
    let pointer = { x: -9999, y: -9999, active: false };
    let rafId = null;

    function buildGrid() {
      points = [];
      const spacing = width < 640 ? 28 : 30;
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const offsetX = (width - (cols - 1) * spacing) * 0.5;
      const offsetY = (height - (rows - 1) * spacing) * 0.5;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = offsetX + c * spacing;
          const y = offsetY + r * spacing;
          points.push({ x, y, heat: 0 });
        }
      }
    }

    function resize() {
      const rect = hero.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildGrid();
      drawFrame(0.016);
    }

    hero.addEventListener(
      "pointermove",
      (e) => {
        const rect = hero.getBoundingClientRect();
        pointer.x = e.clientX - rect.left;
        pointer.y = e.clientY - rect.top;
        pointer.active = true;
      },
      { passive: true }
    );

    hero.addEventListener(
      "pointerleave",
      () => {
        pointer.active = false;
        pointer.x = -9999;
        pointer.y = -9999;
      },
      { passive: true }
    );

    let last = performance.now();

    function drawFrame(dt) {
      ctx.clearRect(0, 0, width, height);

      const radius = 152;
      const decayPerSec = 0.62; // ~1.6s smooth fade back to light gray

      for (let i = 0; i < points.length; i++) {
        const p = points[i];

        let target = 0;
        if (pointer.active) {
          const dist = Math.hypot(p.x - pointer.x, p.y - pointer.y);
          if (dist < radius) {
            target = Math.pow(1 - dist / radius, 0.82);
          }
        }

        if (target > p.heat) {
          p.heat += (target - p.heat) * Math.min(1, dt * 18);
        } else {
          p.heat = Math.max(0, p.heat - dt * decayPerSec);
        }

        const h = p.heat;
        // Static regular grid dots: #c7d1e0 (199,209,224) -> Deep Navy #081733 (8,23,51)
        const r = Math.round(199 + (8 - 199) * h);
        const g = Math.round(209 + (23 - 209) * h);
        const b = Math.round(224 + (51 - 224) * h);
        const alpha = 0.78 + (1.0 - 0.78) * h;
        const dotR = 2.2 + h * 2.5;

        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, dotR, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function loop(now) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      drawFrame(dt);
      rafId = requestAnimationFrame(loop);
    }

    resize();
    window.addEventListener("resize", resize);
    rafId = requestAnimationFrame(loop);
    window.addEventListener("pagehide", () => {
      if (rafId) cancelAnimationFrame(rafId);
    });
  })();

  /* =========================================================
     Interactive Real 3D Object Point Cloud Viewer (train/val only)
     ========================================================= */
  (function initRealPointCloudViewer() {
    const canvas = document.getElementById("real-pc-canvas");
    const data = window.EEAFFORD_DEMO_CLOUDS;
    if (!canvas || !data) return;
    const ctx = canvas.getContext("2d");

    const EE_COLORS = [
      { rgb: [0, 114, 178], name: "Gripper" },   // matches paper Figure 1/5 blue
      { rgb: [230, 159, 0], name: "Suction" },   // orange
      { rgb: [0, 158, 115], name: "Hook" },      // green
      { rgb: [204, 121, 167], name: "Dex. hand" } // magenta-purple
    ];

    const DEFAULT_VIEW = {
      suitcase: { yaw: 0.42, pitch: -0.18 },
      kettle: { yaw: 0.25, pitch: -0.16 },
      mug: { yaw: 0.35, pitch: -0.18 },
      scissors: { yaw: 0.18, pitch: -0.12 },
    };

    let currentObj = "suitcase";
    let currentEE = 0;
    let yaw = DEFAULT_VIEW.suitcase.yaw;
    let pitch = DEFAULT_VIEW.suitcase.pitch;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    function updateStatus() {
      const obj = data[currentObj];
      const statusEl = document.getElementById("viewer-status");
      if (!obj || !statusEl) return;
      const feas = obj.feasibility[currentEE] === 1;
      statusEl.textContent = feas ? "Feasible" : "Infeasible";
      statusEl.classList.toggle("infeasible", !feas);
    }

    function resize() {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      render();
    }

    function render() {
      const obj = data[currentObj];
      if (!obj) return;
      ctx.clearRect(0, 0, width, height);

      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);

      const scaleBase = Math.min(width, height) * 0.44;
      const cx = width * 0.5;
      const cy = height * 0.52;
      const fov = 3.2;

      const pts = obj.pts;
      const masks = obj.masks;
      const maskColor = EE_COLORS[currentEE].rgb;

      const projected = new Array(pts.length);
      for (let i = 0; i < pts.length; i++) {
        const [x0, y0, z0] = pts[i];
        // Rotate Y (yaw), then X (pitch)
        const x1 = x0 * cosY - z0 * sinY;
        const z1 = x0 * sinY + z0 * cosY;
        const y2 = y0 * cosP - z1 * sinP;
        const z2 = y0 * sinP + z1 * cosP;

        const persp = fov / (fov + z2 + 0.4);
        projected[i] = {
          sx: cx + x1 * scaleBase * persp,
          sy: cy - y2 * scaleBase * persp,
          z: z2,
          persp,
          on: masks[i][currentEE] === 1,
        };
      }

      projected.sort((a, b) => b.z - a.z);

      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        const shade = Math.max(0.45, Math.min(1.0, 0.86 - p.z * 0.25));
        if (p.on) {
          ctx.fillStyle = `rgba(${maskColor[0]}, ${maskColor[1]}, ${maskColor[2]}, ${(0.95 * shade).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, 2.75 * p.persp + 0.45, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(155, 169, 189, ${(0.72 * shade).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, 2.0 * p.persp, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    canvas.addEventListener("pointerdown", (e) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    });

    canvas.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      yaw += dx * 0.0085;
      pitch = Math.max(-1.25, Math.min(1.25, pitch + dy * 0.0085));
      render();
    });

    function stopDrag(e) {
      dragging = false;
      if (e && canvas.hasPointerCapture && canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
      }
    }

    canvas.addEventListener("pointerup", stopDrag);
    canvas.addEventListener("pointercancel", stopDrag);

    document.querySelectorAll(".pill[data-obj]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".pill[data-obj]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        currentObj = btn.getAttribute("data-obj");
        const v = DEFAULT_VIEW[currentObj] || { yaw: 0.3, pitch: -0.16 };
        yaw = v.yaw;
        pitch = v.pitch;
        updateStatus();
        render();
      });
    });

    document.querySelectorAll(".ee-btn[data-ee]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".ee-btn[data-ee]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        currentEE = Number(btn.getAttribute("data-ee"));
        updateStatus();
        render();
      });
    });

    updateStatus();
    resize();
    window.addEventListener("resize", resize);
  })();

  /* =========================================================
     Copy BibTeX
     ========================================================= */
  const bibBtn = document.getElementById("bibtex-copy-btn");
  if (bibBtn) {
    bibBtn.addEventListener("click", async () => {
      const text = document.getElementById("bibtex-text")?.innerText.trim();
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      const orig = bibBtn.textContent;
      bibBtn.textContent = "Copied ✓";
      showToast("BibTeX copied to clipboard");
      setTimeout(() => (bibBtn.textContent = orig), 1800);
    });
  }
})();
