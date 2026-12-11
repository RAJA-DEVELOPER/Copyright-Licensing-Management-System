/* ==========================================================================
   CopyRightX — Awwwards SOTD Interactive Engine (V3 Luxury)
   Aurora + Silk Canvas + Parallax Scrub + SplitType + Glass Dock + Tools
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.CRX_DATA || {};
  const WORKS = DATA.works || [];

  function qs(sel, root = document) { return root.querySelector(sel); }
  function qsa(sel, root = document) { return Array.from(root.querySelectorAll(sel)); }

  function escapeHtml(str) {
    return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function formatMoney(n) {
    return "$" + Number(n).toLocaleString("en-US", { maximumFractionDigits: 0 });
  }

  function triggerMorph(el) {
    if (!el) return;
    el.classList.remove("crx-morph-enter");
    void el.offsetWidth;
    el.classList.add("crx-morph-enter");
  }

  function lockScroll(locked) {
    const on = !!locked;
    document.documentElement.classList.toggle("crx-scroll-lock", on);
    document.body.classList.toggle("crx-scroll-lock", on);
    if (!on) {
      document.documentElement.style.removeProperty("overflow");
      document.body.style.removeProperty("overflow");
    }
    if (window.__crxLenis) {
      try { on ? window.__crxLenis.stop() : window.__crxLenis.start(); } catch (e) {}
    }
  }
  window.__crxLockScroll = lockScroll;

  async function computeSha256Hex(text) {
    try {
      if (window.crypto && window.crypto.subtle) {
        const enc = new TextEncoder().encode(text);
        const buf = await window.crypto.subtle.digest("SHA-256", enc);
        return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
      }
    } catch (e) {}
    let h1 = 0xdeadbeef ^ text.length, h2 = 0x41c6ce57 ^ text.length;
    for (let i = 0; i < text.length; i++) {
      const ch = text.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    const seg1 = (h1 >>> 0).toString(16).padStart(8, "0") + (h2 >>> 0).toString(16).padStart(8, "0");
    return (seg1 + seg1.split("").reverse().join("") + seg1 + seg1.split("").reverse().join("")).slice(0, 64);
  }

  /* ------------------------------------------------------------------------
     1. Lush Living Background (Aurora Orbs + Kinetic Silk Ribbons + Dust)
     ------------------------------------------------------------------------ */
  function initKineticBackgroundCanvas() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let canvas = qs(".crx-bg-canvas");
    if (!canvas) {
      canvas = document.createElement("canvas");
      canvas.className = "crx-bg-canvas";
      canvas.setAttribute("aria-hidden", "true");
      document.body.prepend(canvas);
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = window.innerWidth, h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    let pointerX = w * 0.5, pointerY = h * 0.4, smoothX = pointerX, smoothY = pointerY;
    window.addEventListener("pointermove", (e) => { pointerX = e.clientX; pointerY = e.clientY; }, { passive: true });

    const dust = Array.from({ length: 52 }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.38,
      vy: -0.18 - Math.random() * 0.35,
      r: 1.2 + Math.random() * 2.6,
      alpha: 0.25 + Math.random() * 0.55,
      gold: i % 2 === 0,
      cross: i % 8 === 0
    }));

    let time = 0;

    function drawFrame() {
      time += 0.011;
      smoothX += (pointerX - smoothX) * 0.055;
      smoothY += (pointerY - smoothY) * 0.055;

      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      const scrollNorm = (window.scrollY || 0) * 0.0012;
      const pxRatio = (smoothX / Math.max(w, 1) - 0.5) * 70;
      const pyRatio = (smoothY / Math.max(h, 1) - 0.5) * 70;

      ctx.clearRect(0, 0, w, h);

      // Luminous Pointer Halo
      const halo = ctx.createRadialGradient(smoothX, smoothY, 8, smoothX, smoothY, Math.max(w, h) * 0.38);
      if (isDark) {
        halo.addColorStop(0, "rgba(163, 230, 53, 0.11)");
        halo.addColorStop(0.45, "rgba(229, 185, 131, 0.08)");
        halo.addColorStop(1, "rgba(7, 11, 9, 0)");
      } else {
        halo.addColorStop(0, "rgba(228, 180, 125, 0.22)");
        halo.addColorStop(0.5, "rgba(127, 182, 133, 0.14)");
        halo.addColorStop(1, "rgba(243, 239, 228, 0)");
      }
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, w, h);

      // Lush Kinetic Botanical Silk Veil Ribbons (Translucent Fill + Crisp Crest Line)
      const ribbons = [
        {
          yBase: 0.28, amp: 68, freq: 0.0022, speed: 1.1,
          stroke: isDark ? "rgba(163, 230, 53, 0.24)" : "rgba(33, 61, 47, 0.18)",
          fillTop: isDark ? "rgba(163, 230, 53, 0.055)" : "rgba(127, 182, 133, 0.09)",
          lw: 1.6
        },
        {
          yBase: 0.48, amp: 84, freq: 0.0017, speed: -0.85,
          stroke: isDark ? "rgba(229, 185, 131, 0.28)" : "rgba(200, 138, 75, 0.28)",
          fillTop: isDark ? "rgba(229, 185, 131, 0.06)" : "rgba(228, 180, 125, 0.10)",
          lw: 1.5
        },
        {
          yBase: 0.68, amp: 58, freq: 0.0028, speed: 0.72,
          stroke: isDark ? "rgba(163, 201, 168, 0.18)" : "rgba(33, 61, 47, 0.14)",
          fillTop: isDark ? "rgba(32, 57, 43, 0.08)" : "rgba(163, 201, 168, 0.08)",
          lw: 1.25
        }
      ];

      ribbons.forEach((rb, idx) => {
        const pts = [];
        const step = 26;
        for (let x = -20; x <= w + step; x += step) {
          const wave =
            Math.sin(x * rb.freq + time * rb.speed + scrollNorm * (idx + 1.2)) * rb.amp +
            Math.cos(x * rb.freq * 0.52 - time * 0.65 + idx * 1.3) * (rb.amp * 0.48);
          const y = h * rb.yBase + wave + pyRatio * (0.3 + idx * 0.15);
          pts.push([x, y]);
        }

        // Translucent silk curtain body
        ctx.beginPath();
        pts.forEach(([x, y], pi) => (pi === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
        ctx.lineTo(w + 30, h + 20);
        ctx.lineTo(-20, h + 20);
        ctx.closePath();
        const sg = ctx.createLinearGradient(0, h * rb.yBase - rb.amp, 0, h * (rb.yBase + 0.35));
        sg.addColorStop(0, rb.fillTop);
        sg.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = sg;
        ctx.fill();

        // Crisp luminous silk crest edge
        ctx.beginPath();
        pts.forEach(([x, y], pi) => (pi === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
        ctx.strokeStyle = rb.stroke;
        ctx.lineWidth = rb.lw;
        ctx.stroke();
      });

      // Rotating Sacred Archival Astrolabe Rings
      ctx.save();
      ctx.translate(w * 0.82 + pxRatio * 0.25, h * 0.28 + pyRatio * 0.25);
      ctx.rotate(time * 0.16 + scrollNorm * 0.4);
      ctx.beginPath();
      ctx.arc(0, 0, Math.min(w, h) * 0.24, 0, Math.PI * 1.55);
      ctx.strokeStyle = isDark ? "rgba(229, 185, 131, 0.16)" : "rgba(200, 138, 75, 0.24)";
      ctx.lineWidth = 1.2;
      ctx.setLineDash([5, 9]);
      ctx.stroke();

      ctx.rotate(-time * 0.28);
      ctx.beginPath();
      ctx.arc(0, 0, Math.min(w, h) * 0.16, 0, Math.PI * 1.2);
      ctx.strokeStyle = isDark ? "rgba(163, 230, 53, 0.14)" : "rgba(33, 61, 47, 0.16)";
      ctx.setLineDash([2, 6]);
      ctx.stroke();
      ctx.restore();

      // Luminous Caramel & Matcha Embers + Micro-Constellations
      for (let i = 0; i < dust.length; i++) {
        const d = dust[i];
        d.x += d.vx;
        d.y += d.vy;

        // Gentle pointer repulsion swirl
        const mdx = d.x - smoothX, mdy = d.y - smoothY;
        const mdist = Math.hypot(mdx, mdy);
        if (mdist < 140 && mdist > 1) {
          d.x += (mdx / mdist) * 0.8;
          d.y += (mdy / mdist) * 0.8;
        }

        if (d.y < -20) { d.y = h + 20; d.x = Math.random() * w; }
        if (d.x < -20) d.x = w + 20;
        if (d.x > w + 20) d.x = -20;

        for (let j = i + 1; j < dust.length; j++) {
          const m = dust[j];
          const dist = Math.hypot(d.x - m.x, d.y - m.y);
          if (dist < 130) {
            const a = (1 - dist / 130) * (isDark ? 0.14 : 0.12);
            ctx.beginPath();
            ctx.moveTo(d.x, d.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = isDark ? `rgba(163, 230, 53, ${a})` : `rgba(33, 61, 47, ${a})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }

        if (d.cross) {
          ctx.strokeStyle = isDark ? `rgba(229, 185, 131, ${d.alpha * 0.6})` : `rgba(200, 138, 75, ${d.alpha * 0.65})`;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(d.x - 4.5, d.y);
          ctx.lineTo(d.x + 4.5, d.y);
          ctx.moveTo(d.x, d.y - 4.5);
          ctx.lineTo(d.x, d.y + 4.5);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
          ctx.fillStyle = d.gold
            ? (isDark ? `rgba(229, 185, 131, ${d.alpha * 0.55})` : `rgba(200, 138, 75, ${d.alpha * 0.55})`)
            : (isDark ? `rgba(163, 230, 53, ${d.alpha * 0.45})` : `rgba(33, 61, 47, ${d.alpha * 0.35})`);
          ctx.fill();
        }
      }

      requestAnimationFrame(drawFrame);
    }

    requestAnimationFrame(drawFrame);
  }

  /* ------------------------------------------------------------------------
     2. Shared Floating Layers + Aurora + Scroll Progress + Glass Dock
     ------------------------------------------------------------------------ */
  function injectSharedLayers() {
    if (!qs(".crx-aurora-stage")) {
      const stage = document.createElement("div");
      stage.className = "crx-aurora-stage";
      stage.setAttribute("aria-hidden", "true");
      stage.innerHTML = `
        <div class="crx-aurora-orb crx-aurora-orb--1"></div>
        <div class="crx-aurora-orb crx-aurora-orb--2"></div>
        <div class="crx-aurora-orb crx-aurora-orb--3"></div>
      `;
      document.body.prepend(stage);
    }
    if (!qs(".crx-grain-overlay")) {
      const grain = document.createElement("div");
      grain.className = "crx-grain-overlay";
      grain.setAttribute("aria-hidden", "true");
      document.body.prepend(grain);
    }
    if (!qs(".crx-shutter")) {
      const shutter = document.createElement("div");
      shutter.className = "crx-shutter";
      shutter.setAttribute("aria-hidden", "true");
      shutter.innerHTML = `
        <div class="crx-shutter-layer crx-shutter-layer--forest"></div>
        <div class="crx-shutter-layer crx-shutter-layer--mint"></div>
        <div class="crx-shutter-layer crx-shutter-layer--caramel">
          <div class="crx-shutter-crest">
            <svg width="46" height="46" viewBox="0 0 48 48" fill="none">
              <circle cx="24" cy="24" r="21" stroke="#151915" stroke-width="1.5" stroke-dasharray="3 3"/>
              <circle cx="24" cy="24" r="14" stroke="#151915" stroke-width="1.4"/>
              <path d="M24 12C28 17 28 31 24 36C20 31 20 17 24 12Z" stroke="#151915" stroke-width="1.3"/>
            </svg>
            <span>CRX · ARCHIVAL SEAL</span>
          </div>
        </div>
      `;
      document.body.appendChild(shutter);
    }
    if (!qs(".crx-cursor") && window.matchMedia("(pointer: fine)").matches) {
      const cursor = document.createElement("div");
      cursor.className = "crx-cursor";
      cursor.setAttribute("aria-hidden", "true");
      cursor.innerHTML = `<div class="crx-cursor-inner"><span class="crx-cursor-label"></span></div>`;
      document.body.appendChild(cursor);
    }
    if (!qs("#crx-work-modal")) {
      const modal = document.createElement("div");
      modal.id = "crx-work-modal";
      modal.className = "crx-modal-backdrop";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.setAttribute("aria-labelledby", "crx-modal-title");
      modal.innerHTML = `
        <div class="crx-modal-dialog" data-lenis-prevent>
          <button type="button" class="crx-modal-close" aria-label="Close modal">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
          </button>
          <div id="crx-modal-content"></div>
        </div>
      `;
      document.body.appendChild(modal);
    }
  }

  function upgradeNavbarArchitecture() {
    const nav = qs(".crx-nav");
    if (!nav) return;
    const brand = qs(".crx-brand", nav), linksUl = qs(".crx-nav-links", nav), actions = qs(".crx-nav-actions", nav);
    if (!brand || !linksUl || !actions) return;

    if (!brand.parentElement.classList.contains("crx-nav-capsule")) {
      const cap = document.createElement("div");
      cap.className = "crx-nav-capsule";
      nav.insertBefore(cap, brand);
      cap.appendChild(brand);
    }

    if (!linksUl.parentElement.classList.contains("crx-nav-rail")) {
      const rail = document.createElement("div");
      rail.className = "crx-nav-rail";
      nav.insertBefore(rail, linksUl);
      rail.appendChild(linksUl);
      const slider = document.createElement("span");
      slider.className = "crx-nav-slider";
      slider.setAttribute("aria-hidden", "true");
      linksUl.prepend(slider);
      const romans = ["i.", "ii.", "iii.", "iv.", "v.", "vi.", "vii.", "viii."];
      qsa(".crx-nav-link", linksUl).forEach((link, idx) => {
        if (!qs(".crx-nav-rom", link)) {
          const rom = document.createElement("span");
          rom.className = "crx-nav-rom";
          rom.textContent = romans[idx] || "";
          link.prepend(rom);
        }
      });
    }

    if (!qs(".crx-nav-utc", actions)) {
      const utc = document.createElement("span");
      utc.className = "crx-nav-utc";
      const updateUtc = () => {
        const now = new Date();
        utc.textContent = `GVA ${String(now.getUTCHours()).padStart(2, "0")}:${String(now.getUTCMinutes()).padStart(2, "0")} UTC`;
      };
      updateUtc();
      setInterval(updateUtc, 15000);
      actions.prepend(utc);
    }

    if (!qs(".crx-index-trigger", actions)) {
      const idxBtn = document.createElement("button");
      idxBtn.type = "button";
      idxBtn.className = "crx-index-trigger";
      idxBtn.setAttribute("data-cursor", "INDEX");
      idxBtn.innerHTML = `<span>FOLIO</span><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>`;
      actions.insertBefore(idxBtn, qs(".crx-theme-toggle", actions));
    }

    const links = qsa(".crx-nav-link", linksUl);
    const slider = qs(".crx-nav-slider", linksUl);
    const path = window.location.pathname.split("/").pop() || "index.html";
    let activeLink = links.find((l) => {
      const href = (l.getAttribute("href") || "").split("#")[0];
      return href === path || (path === "" && href === "index.html");
    });

    function moveSliderTo(target) {
      if (!slider || !target) return;
      slider.style.width = `${target.offsetWidth}px`;
      slider.style.transform = `translateX(${target.offsetLeft}px)`;
      slider.style.opacity = "1";
      links.forEach((l) => l.classList.remove("is-hover-pill"));
      target.classList.add("is-hover-pill");
    }

    if (activeLink) {
      activeLink.classList.add("is-active");
      setTimeout(() => moveSliderTo(activeLink), 80);
    }

    links.forEach((link) => link.addEventListener("mouseenter", () => moveSliderTo(link)));
    linksUl.addEventListener("mouseleave", () => {
      if (activeLink) moveSliderTo(activeLink);
      else if (slider) { slider.style.opacity = "0"; links.forEach((l) => l.classList.remove("is-hover-pill")); }
    });
    window.addEventListener("resize", () => { if (activeLink) moveSliderTo(activeLink); });

    // Top Scroll Progress + Nav scroll state
    const prog = qs(".crx-scroll-progress");
    window.addEventListener("scroll", () => {
      nav.classList.toggle("is-scrolled", window.scrollY > 32);
      if (prog) {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        prog.style.transform = `scaleX(${docH > 0 ? Math.min(1, window.scrollY / docH) : 0})`;
      }
    }, { passive: true });
  }

  function initFolioRailAndDrawer() {
    const folio = qs(".crx-folio-index-drawer"), trigger = qs(".crx-index-trigger"), closeBtn = qs(".crx-folio-close");
    if (folio && trigger) {
      if (!folio.hasAttribute("data-lenis-prevent")) folio.setAttribute("data-lenis-prevent", "");
      const closeFolio = () => { folio.classList.remove("is-open"); window.__crxLockScroll(false); };
      trigger.addEventListener("click", () => { folio.classList.add("is-open"); window.__crxLockScroll(true); });
      if (closeBtn) closeBtn.addEventListener("click", closeFolio);
      qsa("a", folio).forEach((a) => a.addEventListener("click", closeFolio));
    }

    const sections = qsa("main > section.crx-section");
    if (sections.length === 6 && !qs(".crx-folio-rail")) {
      const rail = document.createElement("nav");
      rail.className = "crx-folio-rail";
      rail.setAttribute("aria-label", "Page section progress");
      rail.innerHTML = sections.map((_, idx) => `<button type="button" class="crx-folio-dot${idx === 0 ? " is-current" : ""}" data-sec-idx="${idx}" aria-label="Scroll to section ${idx + 1}" title="Folio 0${idx + 1}"></button>`).join("");
      document.body.appendChild(rail);
      const dots = qsa(".crx-folio-dot", rail);
      dots.forEach((dot) => dot.addEventListener("click", () => {
        const target = sections[parseInt(dot.dataset.secIdx, 10)];
        if (!target) return;
        if (lenisInstance) lenisInstance.scrollTo(target, { offset: -20 });
        else target.scrollIntoView({ behavior: "smooth" });
      }));
      if ("IntersectionObserver" in window) {
        const obs = new IntersectionObserver((entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              const idx = sections.indexOf(en.target);
              if (idx >= 0) dots.forEach((d, di) => d.classList.toggle("is-current", di === idx));
            }
          });
        }, { rootMargin: "-35% 0px -45% 0px" });
        sections.forEach((s) => obs.observe(s));
      }
    }
  }

  /* ------------------------------------------------------------------------
     3. Theme Toggle & Mobile Drawer
     ------------------------------------------------------------------------ */
  function initThemeToggle() {
    const saved = localStorage.getItem("crx-theme") || "light";
    document.documentElement.setAttribute("data-theme", saved);
    qsa(".crx-theme-toggle").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const current = document.documentElement.getAttribute("data-theme") || "light";
        const next = current === "dark" ? "light" : "dark";
        const rect = btn.getBoundingClientRect();
        const x = e.clientX || rect.left + rect.width / 2, y = e.clientY || rect.top + rect.height / 2;
        const maxRadius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
        const applyTheme = () => { document.documentElement.setAttribute("data-theme", next); localStorage.setItem("crx-theme", next); };

        if (document.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          const transition = document.startViewTransition(applyTheme);
          transition.ready.then(() => {
            document.documentElement.animate(
              { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${maxRadius}px at ${x}px ${y}px)`] },
              { duration: 640, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" }
            );
          });
        } else {
          const wave = document.createElement("div");
          wave.className = "crx-theme-wave-fallback";
          wave.style.setProperty("--wave-x", `${x}px`);
          wave.style.setProperty("--wave-y", `${y}px`);
          wave.style.background = next === "dark" ? "#070B09" : "#F3EFE4";
          document.body.appendChild(wave);
          requestAnimationFrame(() => wave.classList.add("is-expanding"));
          setTimeout(() => { applyTheme(); wave.style.opacity = "0"; setTimeout(() => wave.remove(), 300); }, 360);
        }
      });
    });
  }

  function initMobileDrawer() {
    const burger = qs(".crx-burger"), drawer = qs(".crx-mobile-drawer"), closeBtn = qs(".crx-mobile-close");
    if (burger && drawer) {
      const links = qs(".crx-mobile-links", drawer);
      if (links && !qs(".crx-mobile-head", drawer)) {
        const head = document.createElement("div");
        head.className = "crx-mobile-head";
        head.innerHTML = `
          <span class="crx-mobile-head-crest" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 6c2.5 3.2 2.5 8.8 0 12-2.5-3.2-2.5-8.8 0-12Z"/></svg></span>
          <span class="crx-mobile-head-text"><strong>CopyRightX</strong><small>FOLIO INDEX</small></span>
        `;
        drawer.insertBefore(head, links);
      }
      if (links) {
        const here = (location.pathname.split("/").pop() || "index.html").toLowerCase();
        qsa("a", links).forEach((a) => {
          if ((a.getAttribute("href") || "").toLowerCase() === here) a.classList.add("is-current");
        });
      }
      if (!drawer.hasAttribute("data-lenis-prevent")) drawer.setAttribute("data-lenis-prevent", "");
      burger.addEventListener("click", () => { drawer.classList.add("is-open"); window.__crxLockScroll(true); });
      const closeDrawer = () => { drawer.classList.remove("is-open"); window.__crxLockScroll(false); };
      if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
      qsa("a", drawer).forEach((a) => a.addEventListener("click", closeDrawer));
      drawer.addEventListener("click", (e) => { if (e.target === drawer) closeDrawer(); });
      document.addEventListener("keydown", (e) => { if (e.key === "Escape" && drawer.classList.contains("is-open")) closeDrawer(); });
    }
  }

  /* ------------------------------------------------------------------------
     4. Botanical Silk Page-Turn Shutter Transition
     ------------------------------------------------------------------------ */
  function initPageShutter() {
    const shutter = qs(".crx-shutter");
    if (!shutter) return;
    const layers = qsa(".crx-shutter-layer", shutter);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const setFlag = (on) => { try { on ? sessionStorage.setItem("crx-shutter-active", "1") : sessionStorage.removeItem("crx-shutter-active"); } catch (e) {} };
    const hasFlag = () => { try { return sessionStorage.getItem("crx-shutter-active") === "1"; } catch (e) { return false; } };
    const resetShutterImmediate = () => {
      shutter.classList.remove("is-covering", "is-css-cover");
      layers.forEach((l) => { l.style.transform = "scaleY(0)"; l.style.transformOrigin = "top center"; });
    };

    if (hasFlag() && !reduced) {
      setFlag(false);
      if (window.gsap) {
        try {
          window.gsap.set(layers, { scaleY: 1, transformOrigin: "top center" });
          window.gsap.to([...layers].reverse(), { scaleY: 0, duration: 0.58, stagger: 0.06, ease: "power3.inOut", clearProps: "transform", onComplete: resetShutterImmediate });
        } catch (e) { resetShutterImmediate(); }
      } else resetShutterImmediate();
      setTimeout(resetShutterImmediate, 1400);
    } else {
      setFlag(false);
      resetShutterImmediate();
    }

    window.addEventListener("pageshow", (e) => { if (e.persisted) resetShutterImmediate(); });
    window.addEventListener("pagehide", resetShutterImmediate);
    setTimeout(() => { if (!shutter.classList.contains("is-covering")) layers.forEach((l) => (l.style.transform = "scaleY(0)")); }, 1200);

    document.addEventListener("click", (e) => {
      const anchor = e.target.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:") || anchor.target === "_blank" || anchor.hasAttribute("download") || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname && url.hash) return;
      e.preventDefault();
      if (reduced) { window.location.href = anchor.href; return; }
      setFlag(true);
      shutter.classList.add("is-covering");
      const target = anchor.href;
      let navigated = false;
      const go = () => { if (navigated) return; navigated = true; window.location.href = target; };
      try {
        if (window.gsap) {
          window.gsap.set(layers, { scaleY: 0, transformOrigin: "bottom center" });
          window.gsap.to(layers, { scaleY: 1, duration: 0.44, stagger: 0.065, ease: "power3.inOut", onComplete: go });
        } else {
          shutter.classList.add("is-css-cover");
          setTimeout(go, 480);
        }
      } catch (err) { go(); }
      setTimeout(go, 1600);
    });
  }

  /* ------------------------------------------------------------------------
     5. Lenis + Dual-Guaranteed Scroll Reveals + GSAP Parallax Scrub + Counters
     ------------------------------------------------------------------------ */
  let lenisInstance = null;

  function initScrollAndMotion() {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (window.Lenis && !reduced) {
      lenisInstance = new window.Lenis({
        lerp: 0.09,
        wheelMultiplier: 1.0,
        touchMultiplier: 1.35,
        smoothWheel: true
      });
      window.__crxLenis = lenisInstance;
      if (window.gsap && window.ScrollTrigger) {
        lenisInstance.on("scroll", window.ScrollTrigger.update);
        window.gsap.ticker.add((time) => lenisInstance.raf(time * 1000));
        window.gsap.ticker.lagSmoothing(0);
      } else {
        const raf = (time) => { lenisInstance.raf(time); requestAnimationFrame(raf); };
        requestAnimationFrame(raf);
      }
    } else if (!reduced) {
      document.documentElement.style.scrollBehavior = "smooth";
    }

    window.__crxScrollTo = (target, offset = -90) => {
      const el = typeof target === "string" ? qs(target) : target;
      if (!el) return;
      if (lenisInstance) lenisInstance.scrollTo(el, { offset });
      else el.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    document.addEventListener("click", (e) => {
      const hashAnchor = e.target.closest('a[href^="#"]');
      if (!hashAnchor) return;
      const hash = hashAnchor.getAttribute("href");
      if (hash && hash.length > 1 && qs(hash)) {
        e.preventDefault();
        window.__crxScrollTo(hash);
      }
    });

    // Automatic Stagger Indexes on Sibling Reveal Items
    qsa(".crx-grid-2, .crx-grid-3, .crx-grid-4, .crx-bento, .crx-quadrant-grid, .crx-ledger-strip, .crx-editorial-rows, .crx-staircase-grid, .crx-pedestal-grid").forEach((container) => {
      qsa("[data-reveal-up]", container).forEach((child, idx) => {
        child.style.setProperty("--stagger", `${idx * 75}ms`);
      });
    });

    // Reliable IntersectionObserver + rAF-coalesced Scroll Sweep (detaches once complete)
    const revealEls = qsa("[data-reveal-up], [data-clip-reveal], [data-hairline]");
    const pendingReveal = new Set(revealEls);
    let sweepQueued = false;
    const revealVisibleSweep = () => {
      sweepQueued = false;
      const vh = window.innerHeight || 900;
      pendingReveal.forEach((el) => {
        if (el.classList.contains("is-inview")) {
          pendingReveal.delete(el);
          return;
        }
        const r = el.getBoundingClientRect();
        if (r.top < vh + 90) {
          el.classList.add("is-inview");
          pendingReveal.delete(el);
        }
      });
      if (!pendingReveal.size) window.removeEventListener("scroll", onScrollReveal);
    };
    const onScrollReveal = () => {
      if (!sweepQueued && pendingReveal.size) {
        sweepQueued = true;
        requestAnimationFrame(revealVisibleSweep);
      }
    };

    if (reduced) {
      revealEls.forEach((el) => el.classList.add("is-inview"));
    } else if ("IntersectionObserver" in window) {
      const revObs = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("is-inview");
            pendingReveal.delete(en.target);
            revObs.unobserve(en.target);
          }
        });
        if (!pendingReveal.size) window.removeEventListener("scroll", onScrollReveal);
      }, { threshold: 0.01, rootMargin: "110px 0px 0px 0px" });
      revealEls.forEach((el) => revObs.observe(el));
      window.addEventListener("scroll", onScrollReveal, { passive: true });
      setTimeout(revealVisibleSweep, 120);
    } else {
      revealEls.forEach((el) => el.classList.add("is-inview"));
    }

    // GSAP SplitType Headlines & Parallax Scrubbing
    if (window.gsap && !reduced) {
      if (window.ScrollTrigger) window.gsap.registerPlugin(window.ScrollTrigger);

      if (window.SplitType) {
        let splitInitialized = false;
        const bindSplitHeadlines = () => {
          if (splitInitialized) return;
          splitInitialized = true;
          qsa("[data-reveal-line]").forEach((el) => {
            if (!el.dataset.origHtml) el.dataset.origHtml = el.innerHTML;
            try {
              const split = new window.SplitType(el, { types: "lines" });
              if (split.lines && split.lines.length) {
                split.lines.forEach((line) => {
                  const inner = document.createElement("span");
                  inner.className = "line-inner";
                  inner.innerHTML = line.innerHTML;
                  line.innerHTML = "";
                  line.appendChild(inner);
                });
                const inners = qsa(".line-inner", el);
                const isHero = !!el.closest(".crx-hero-section");
                if (isHero) {
                  window.gsap.fromTo(
                    inners,
                    { yPercent: 108, skewY: 2, opacity: 0 },
                    { yPercent: 0, skewY: 0, opacity: 1, duration: 0.92, stagger: 0.09, ease: "power3.out", delay: 0.06 }
                  );
                } else if (window.ScrollTrigger) {
                  window.gsap.fromTo(
                    inners,
                    { yPercent: 108, skewY: 1.8, opacity: 0 },
                    {
                      yPercent: 0, skewY: 0, opacity: 1,
                      duration: 0.85, stagger: 0.08, ease: "power3.out",
                      scrollTrigger: { trigger: el, start: "top 93%", once: true }
                    }
                  );
                }
              }
            } catch (err) {}
          });
          if (window.ScrollTrigger) window.ScrollTrigger.refresh();
        };

        if (document.fonts && document.fonts.ready) {
          Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 450))]).then(bindSplitHeadlines);
        } else {
          bindSplitHeadlines();
        }

        let lastW = window.innerWidth, resizeTimer;
        window.addEventListener("resize", () => {
          if (Math.abs(window.innerWidth - lastW) < 24) return;
          lastW = window.innerWidth;
          clearTimeout(resizeTimer);
          resizeTimer = setTimeout(() => {
            qsa("[data-reveal-line]").forEach((el) => {
              if (el.dataset.origHtml) el.innerHTML = el.dataset.origHtml;
            });
            if (window.ScrollTrigger) window.ScrollTrigger.refresh();
          }, 180);
        });
      }

      // Horizontal Ghost Typography Scrubbing & Parallax Layers
      if (window.ScrollTrigger) {
        qsa("[data-parallax-x]").forEach((el) => {
          const dist = parseFloat(el.dataset.parallaxX || "-120");
          window.gsap.to(el, {
            x: dist,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 1.2 }
          });
        });

        qsa("[data-parallax-y]").forEach((el) => {
          const dist = parseFloat(el.dataset.parallaxY || "-36");
          window.gsap.to(el, {
            y: dist,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 1 }
          });
        });
      }
    }

    initCounters();
  }

  function initCounters() {
    const counters = qsa("[data-count]");
    if (!counters.length) return;
    const animateCounter = (el) => {
      if (el.dataset.counted) return;
      el.dataset.counted = "1";
      const target = parseFloat(el.dataset.count || "0");
      const prefix = el.dataset.prefix || "", suffix = el.dataset.suffix || "";
      const decimals = parseInt(el.dataset.decimals || "0", 10);
      const start = performance.now(), dur = 1500;
      const step = (now) => {
        const p = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = target * eased;
        el.textContent = `${prefix}${decimals ? val.toFixed(decimals) : Math.round(val).toLocaleString("en-US")}${suffix}`;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((en) => { if (en.isIntersecting) { animateCounter(en.target); obs.unobserve(en.target); } });
      }, { threshold: 0.35 });
      counters.forEach((c) => obs.observe(c));
    } else counters.forEach(animateCounter);
  }

  /* ------------------------------------------------------------------------
     6. 3D Foil Physics & Magnetic Pill Cursor
     ------------------------------------------------------------------------ */
  function init3DFoilAndCursor() {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function bindFoil(el) {
      if (el.dataset.foilBound) return;
      el.dataset.foilBound = "1";
      el.addEventListener("pointermove", (e) => {
        if (reduced) return;
        const rect = el.getBoundingClientRect();
        const px = ((e.clientX - rect.left) / rect.width) * 100;
        const py = ((e.clientY - rect.top) / rect.height) * 100;
        const tiltY = ((px - 50) / 50) * 7.2;
        const tiltX = ((50 - py) / 50) * 7.2;
        el.style.setProperty("--mx", `${px.toFixed(1)}%`);
        el.style.setProperty("--my", `${py.toFixed(1)}%`);
        el.style.transform = `perspective(1100px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) translateZ(6px)`;
      });
      el.addEventListener("pointerleave", () => {
        el.style.transform = "perspective(1100px) rotateX(0deg) rotateY(0deg) translateZ(0px)";
      });
    }

    qsa(".crx-foil-3d, .crx-seal").forEach(bindFoil);
    window.__CRX_BIND_FOIL = () => qsa(".crx-foil-3d, .crx-seal").forEach(bindFoil);

    const cursor = qs(".crx-cursor");
    if (!cursor || reduced) return;
    const labelEl = qs(".crx-cursor-label", cursor);
    let cx = -100, cy = -100, tx = -100, ty = -100;

    document.addEventListener("pointermove", (e) => {
      tx = e.clientX; ty = e.clientY;
      cursor.classList.add("is-visible");
      const target = e.target.closest("[data-cursor]");
      if (target && target.getAttribute("data-cursor")) {
        labelEl.textContent = target.getAttribute("data-cursor");
        cursor.classList.add("is-pill");
      } else cursor.classList.remove("is-pill");
    });
    document.addEventListener("pointerleave", () => cursor.classList.remove("is-visible"));

    const tickCursor = () => {
      cx += (tx - cx) * 0.22; cy += (ty - cy) * 0.22;
      cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
      requestAnimationFrame(tickCursor);
    };
    requestAnimationFrame(tickCursor);

    qsa(".crx-magnetic").forEach((btn) => {
      btn.addEventListener("pointermove", (e) => {
        const r = btn.getBoundingClientRect();
        btn.style.transform = `translate(${(e.clientX - (r.left + r.width / 2)) * 0.24}px, ${(e.clientY - (r.top + r.height / 2)) * 0.24}px)`;
      });
      btn.addEventListener("pointerleave", () => (btn.style.transform = ""));
    });
  }

  /* ------------------------------------------------------------------------
     7. Loupe & Audio Equalizer
     ------------------------------------------------------------------------ */
  function initLoupes() {
    qsa(".crx-loupe-zone").forEach((zone) => {
      if (zone.dataset.loupeBound) return;
      zone.dataset.loupeBound = "1";
      const img = qs("img", zone);
      let lens = qs(".crx-loupe-lens", zone);
      if (!img) return;
      if (!lens) {
        lens = document.createElement("div");
        lens.className = "crx-loupe-lens";
        lens.innerHTML = `<div class="crx-loupe-reticle"><span class="crx-loupe-tag">CRX WATERMARK</span><span class="crx-loupe-tag crx-loupe-coords">2.2x ZOOM</span></div>`;
        zone.appendChild(lens);
      }
      const coordsEl = qs(".crx-loupe-coords", lens);
      const zoom = 2.25;
      zone.addEventListener("mousemove", (e) => {
        const rect = zone.getBoundingClientRect();
        const x = e.clientX - rect.left, y = e.clientY - rect.top;
        lens.style.left = `${x}px`; lens.style.top = `${y}px`;
        lens.style.backgroundImage = `url("${img.currentSrc || img.src}")`;
        lens.style.backgroundSize = `${rect.width * zoom}px ${rect.height * zoom}px`;
        lens.style.backgroundPosition = `${-(x * zoom - lens.offsetWidth / 2)}px ${-(y * zoom - lens.offsetHeight / 2)}px`;
        if (coordsEl) coordsEl.textContent = `${Math.round((x / rect.width) * 100)}%,${Math.round((y / rect.height) * 100)}%`;
        zone.classList.add("is-loupe-active");
      });
      zone.addEventListener("mouseleave", () => zone.classList.remove("is-loupe-active"));
    });
  }

  let audioCtx = null, activeAudioStop = null, activeButton = null;
  function stopActiveAudio() {
    if (activeAudioStop) { activeAudioStop(); activeAudioStop = null; }
    if (activeButton) {
      const overlay = activeButton.closest(".crx-audio-overlay");
      if (overlay) overlay.classList.remove("is-playing");
      activeButton.innerHTML = `<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>`;
      activeButton = null;
    }
  }

  function initAudioPlayers() {
    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".crx-audio-play-btn");
      if (!btn) return;
      e.stopPropagation();
      if (activeButton === btn) { stopActiveAudio(); return; }
      stopActiveAudio();
      activeButton = btn;
      const overlay = btn.closest(".crx-audio-overlay");
      if (overlay) overlay.classList.add("is-playing");
      btn.innerHTML = `<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>`;
      try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return;
        if (!audioCtx) audioCtx = new AudioContext();
        if (audioCtx.state === "suspended") audioCtx.resume();
        const freqs = (btn.dataset.freqs || "220,277.18,329.63,440").split(",").map(Number);
        const master = audioCtx.createGain();
        master.gain.setValueAtTime(0.001, audioCtx.currentTime);
        master.gain.exponentialRampToValueAtTime(0.06, audioCtx.currentTime + 0.6);
        master.connect(audioCtx.destination);
        const oscs = freqs.map((f, idx) => {
          const osc = audioCtx.createOscillator(), g = audioCtx.createGain();
          osc.type = idx % 2 === 0 ? "sine" : "triangle";
          osc.frequency.setValueAtTime(f, audioCtx.currentTime);
          g.gain.setValueAtTime(0.25 / freqs.length, audioCtx.currentTime);
          osc.connect(g); g.connect(master); osc.start();
          return osc;
        });
        const t = setTimeout(stopActiveAudio, 9000);
        activeAudioStop = () => {
          clearTimeout(t);
          try { master.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.35); setTimeout(() => oscs.forEach((o) => { try { o.stop(); } catch (err) {} }), 380); } catch (err) {}
        };
      } catch (err) {}
    });
  }

  /* ------------------------------------------------------------------------
     8. Shared Card Builder & Modal
     ------------------------------------------------------------------------ */
  function eqBarsSvg() {
    const heights = [38, 72, 54, 90, 42, 82, 60, 96, 48, 76, 65, 88, 40, 70, 52, 84, 46, 74];
    return `<svg class="crx-eq-svg" viewBox="0 0 176 24" preserveAspectRatio="none">${heights.map((h, i) => `<rect class="crx-eq-bar" x="${i * 10}" y="${24 - (h / 100) * 22}" width="5" height="${(h / 100) * 22}" rx="2.5"/>`).join("")}</svg>`;
  }

  function renderWorkCard(work, extraClass = "crx-work-card") {
    const badgeClass = work.status === "Available" ? "crx-badge-mint" : work.status === "Exclusively Licensed" ? "crx-badge-caramel" : "crx-badge-outline";
    const cursorLabel = work.audio ? "LISTEN" : work.loupe ? "MAGNIFY" : "INSPECT IP";
    const mediaClass = work.loupe ? "crx-work-media crx-loupe-zone" : "crx-work-media";
    const audioHtml = work.audio ? `<div class="crx-audio-overlay"><button type="button" class="crx-audio-play-btn" data-freqs="${(work.audioFreqs || []).join(",")}" aria-label="Play audio preview"><svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg></button>${eqBarsSvg()}<span class="crx-mono" style="font-size:0.65rem;color:#E2B887">${escapeHtml(work.duration || "03:45")}</span></div>` : "";

    return `
      <article class="${extraClass} crx-foil-3d" data-work-id="${escapeHtml(work.id)}" data-cursor="${cursorLabel}">
        <div class="${mediaClass}"><img src="${escapeHtml(work.image)}" alt="${escapeHtml(work.title)}" loading="lazy"/>${audioHtml}</div>
        <div class="crx-between"><span class="crx-mono" style="font-size:0.72rem;opacity:0.78">${escapeHtml(work.id)}</span><span class="crx-badge ${badgeClass}">${escapeHtml(work.status)}</span></div>
        <div><h3 class="crx-h3" style="font-size:1.42rem">${escapeHtml(work.title)}</h3><p class="crx-muted" style="font-size:0.88rem;margin-top:0.25rem">${escapeHtml(work.creator)} · ${escapeHtml(work.category)}</p></div>
        <div class="crx-between crx-divider-text" style="margin-top:auto"><span class="crx-mono" style="font-size:0.74rem;color:var(--accent-caramel)">ROYALTY: ${escapeHtml(work.royaltyRate)}</span><button type="button" class="crx-btn crx-btn-sm crx-btn-outline crx-open-work" data-work-id="${escapeHtml(work.id)}" data-cursor="INSPECT IP">Inspect Seal</button></div>
      </article>
    `;
  }

  function openWorkModal(workId) {
    const work = WORKS.find((w) => w.id === workId);
    const modal = qs("#crx-work-modal"), content = qs("#crx-modal-content");
    if (!work || !modal || !content) return;
    const badgeClass = work.status === "Available" ? "crx-badge-mint" : "crx-badge-caramel";
    content.innerHTML = `
      <div class="crx-stack-md crx-morph-enter">
        <div class="crx-between" style="padding-right:2.5rem;flex-wrap:wrap"><span class="crx-eyebrow">${escapeHtml(work.category)} · ARCHIVAL CERTIFICATE</span><span class="crx-badge ${badgeClass}">${escapeHtml(work.status)}</span></div>
        <div class="crx-grid-2" style="align-items:start">
          <div class="crx-work-media crx-loupe-zone" style="aspect-ratio:4/3"><img src="${escapeHtml(work.image)}" alt="${escapeHtml(work.title)}"/></div>
          <div class="crx-stack-sm">
            <h2 id="crx-modal-title" class="crx-h2" style="font-size:2.35rem">${escapeHtml(work.title)}</h2>
            <p class="crx-muted">${escapeHtml(work.summary)}</p>
            <div class="crx-certificate-inner" style="margin-top:0.5rem"><div class="crx-stack-sm" style="font-size:0.84rem">
              <div class="crx-between"><span class="crx-muted">Registration ID</span><strong class="crx-mono">${escapeHtml(work.id)}</strong></div>
              <div class="crx-between"><span class="crx-muted">Primary Author</span><strong>${escapeHtml(work.creator)}</strong></div>
              <div class="crx-between"><span class="crx-muted">${escapeHtml(work.identifierLabel)} Code</span><strong class="crx-mono">${escapeHtml(work.identifierCode)}</strong></div>
              <div class="crx-between"><span class="crx-muted">Filing Date</span><strong class="crx-mono">${escapeHtml(work.filedDate)}</strong></div>
              <div class="crx-between"><span class="crx-muted">Jurisdiction</span><strong>${escapeHtml(work.jurisdiction)}</strong></div>
              <div class="crx-between"><span class="crx-muted">License Model</span><strong>${escapeHtml(work.licenseType)}</strong></div>
              <div class="crx-between"><span class="crx-muted">Creator Royalty</span><strong class="crx-mono">${escapeHtml(work.royaltyRate)}</strong></div>
            </div></div>
            <div style="background:var(--bg-subtle);padding:0.75rem 1rem;border-radius:12px;border:1px solid var(--border-hairline)"><div class="crx-mono" style="font-size:0.66rem;color:var(--text-muted)">SHA-256 CRYPTOGRAPHIC FINGERPRINT</div><div class="crx-mono" style="font-size:0.72rem;word-break:break-all;margin-top:0.2rem">${escapeHtml(work.sha256)}</div></div>
            <div class="crx-row-wrap" style="margin-top:0.35rem"><a href="licensing.html?work=${encodeURIComponent(work.id)}" class="crx-btn crx-btn-primary crx-btn-sm" data-cursor="LICENSE">Request Commercial License</a><a href="rights.html?work=${encodeURIComponent(work.id)}" class="crx-btn crx-btn-outline crx-btn-sm" data-cursor="VERIFY SEAL">Verify Chain-of-Title</a></div>
          </div>
        </div>
      </div>`;
    modal.classList.add("is-open");
    window.__crxLockScroll(true);
    initLoupes();
  }

  function initModalSystem() {
    const modal = qs("#crx-work-modal");
    if (!modal) return;
    const closeBtn = qs(".crx-modal-close", modal);
    const close = () => { modal.classList.remove("is-open"); window.__crxLockScroll(false); };
    if (closeBtn) closeBtn.addEventListener("click", close);
    modal.addEventListener("click", (e) => { if (e.target === modal) close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && modal.classList.contains("is-open")) close(); });
    document.addEventListener("click", (e) => {
      const trigger = e.target.closest(".crx-open-work");
      if (trigger) { e.stopPropagation(); openWorkModal(trigger.getAttribute("data-work-id")); return; }
      const card = e.target.closest(".crx-catalog-item[data-work-id]");
      if (card && !e.target.closest("button, a")) openWorkModal(card.getAttribute("data-work-id"));
    });
  }

  /* ------------------------------------------------------------------------
     9. Page-Specific Controllers
     ------------------------------------------------------------------------ */
  function initHomePage() {
    const track = qs("#crx-home-gallery-track"), viewport = qs("#crx-home-gallery-viewport");
    if (track && WORKS.length) {
      track.innerHTML = WORKS.slice(0, 6).map((w) => renderWorkCard(w, "crx-work-card")).join("");
      window.__CRX_BIND_FOIL && window.__CRX_BIND_FOIL();
      initLoupes();
    }
    if (viewport) {
      const prevBtn = qs("#crx-gallery-prev"), nextBtn = qs("#crx-gallery-next");
      if (prevBtn) prevBtn.addEventListener("click", () => viewport.scrollBy({ left: -380, behavior: "smooth" }));
      if (nextBtn) nextBtn.addEventListener("click", () => viewport.scrollBy({ left: 380, behavior: "smooth" }));
      let isDown = false, startX = 0, scrollLeft = 0;
      viewport.addEventListener("mousedown", (e) => { if (e.target.closest("button, a")) return; isDown = true; startX = e.pageX - viewport.offsetLeft; scrollLeft = viewport.scrollLeft; });
      window.addEventListener("mouseup", () => (isDown = false));
      viewport.addEventListener("mousemove", (e) => { if (!isDown) return; e.preventDefault(); viewport.scrollLeft = scrollLeft - ((e.pageX - viewport.offsetLeft) - startX) * 1.4; });
    }
    const lookupForm = qs("#crx-hero-lookup-form"), lookupInput = qs("#crx-hero-lookup-input"), lookupResults = qs("#crx-hero-lookup-results");
    if (lookupInput && lookupResults) {
      const renderMatches = (val) => {
        const q = val.trim().toLowerCase();
        if (!q) { lookupResults.innerHTML = ""; return; }
        const hits = WORKS.filter((w) => w.id.toLowerCase().includes(q) || w.title.toLowerCase().includes(q) || w.creator.toLowerCase().includes(q) || w.category.toLowerCase().includes(q)).slice(0, 3);
        if (!hits.length) { lookupResults.innerHTML = `<div class="crx-muted" style="font-size:0.84rem;padding:0.5rem 0">No instant match for "${escapeHtml(val)}". <a href="catalog.html" style="text-decoration:underline">Browse catalog →</a></div>`; return; }
        lookupResults.innerHTML = hits.map((w) => `<div class="crx-between crx-morph-enter" style="padding:0.65rem 1rem;background:var(--bg-solid-surface);border:1px solid var(--border-hairline);border-radius:14px;margin-top:0.5rem"><div><span class="crx-mono" style="font-size:0.72rem;color:var(--accent-caramel)">${escapeHtml(w.id)}</span> <strong style="margin-left:0.5rem;font-size:0.9rem">${escapeHtml(w.title)}</strong></div><div class="crx-row-wrap" style="gap:0.4rem"><button type="button" class="crx-btn crx-btn-sm crx-btn-outline crx-open-work" data-work-id="${escapeHtml(w.id)}">Seal</button><a href="rights.html?work=${encodeURIComponent(w.id)}" class="crx-btn crx-btn-sm crx-btn-primary">Verify</a></div></div>`).join("");
      };
      lookupInput.addEventListener("input", () => renderMatches(lookupInput.value));
      if (lookupForm) lookupForm.addEventListener("submit", (e) => { e.preventDefault(); if (lookupInput.value.trim()) window.location.href = `catalog.html?q=${encodeURIComponent(lookupInput.value.trim())}`; });
    }
  }

  function initAboutTreatyTabs() {
    const tabs = qsa("[data-treaty-key]"), out = qs("#crx-treaty-dossier");
    if (!tabs.length || !out) return;
    const treaties = {
      berne: { code: "ART. 5 & 6bis", title: "Berne Convention for Literary & Artistic Works", jurisdictions: "181 Signatory Nations", standing: "Automatic Subsistence & Moral Rights", body: "Establishes international protection without mandatory governmental formality while shielding the author's right to claim attribution and oppose any derogatory distortion of the work." },
      wct: { code: "WCT / WIPO PROOF", title: "WIPO Copyright Treaty (Digital Custody)", jurisdictions: "115 Contracting Parties", standing: "Software, Databases & Electronic Transmission", body: "Extends classical copyright parity across UI kits, GLSL shaders, interactive media repositories, and encrypted streaming archives with cryptographic timestamp auditability." },
      dmca: { code: "17 U.S.C. §512", title: "Digital Millennium Copyright Act (Title 17)", jurisdictions: "United States & Global CDN Mirrors", standing: "Expedited Takedown & Statutory Filing", body: "Enables CopyRightX enforcement counsel to issue verified §512(c)(3) takedown notifications and anti-circumvention demands backed by prior cryptographic existence proofs." },
      eu: { code: "2019/790 ART. 4(3)", title: "EU Digital Single Market Copyright Directive", jurisdictions: "27 European Union Member States", standing: "Machine-Readable TDM & AI Training Opt-Out", body: "Embeds enforceable Text & Data Mining reservation metadata directly within archived headers, prohibiting unauthorized neural dataset harvesting." }
    };
    const renderTreaty = (key) => {
      const t = treaties[key] || treaties.berne;
      out.innerHTML = `<div class="crx-certificate-inner"><div class="crx-between" style="flex-wrap:wrap;margin-bottom:1rem"><span class="crx-mono" style="font-size:0.74rem;color:var(--accent-caramel)">${escapeHtml(t.code)}</span><span class="crx-badge crx-badge-mint">${escapeHtml(t.jurisdictions)}</span></div><h3 class="crx-h2" style="font-size:2.2rem">${escapeHtml(t.title)}</h3><p class="crx-lead" style="margin-top:0.75rem">${escapeHtml(t.body)}</p><div class="crx-between crx-divider-text" style="margin-top:1.25rem"><span class="crx-muted">Evidentiary Mechanism</span><strong class="crx-mono" style="font-size:0.8rem">${escapeHtml(t.standing)}</strong></div></div>`;
      triggerMorph(out);
    };
    tabs.forEach((tab) => tab.addEventListener("click", () => { tabs.forEach((t) => t.classList.remove("is-active")); tab.classList.add("is-active"); renderTreaty(tab.dataset.treatyKey); }));
    renderTreaty("berne");
  }

  function initRegisterPage() {
    const catBtns = qsa("[data-reg-category]"), form = qs("#crx-reg-form");
    if (!form) return;
    const titleIn = qs("#reg-title"), authorIn = qs("#reg-author"), coAuthorsIn = qs("#reg-coauthors"),
      dateIn = qs("#reg-date"), jurisIn = qs("#reg-jurisdiction"), licenseIn = qs("#reg-license"),
      catIn = qs("#reg-category-input"), fileIn = qs("#reg-file-digest");
    const prevTitle = qs("#cert-preview-title"), prevAuthor = qs("#cert-preview-author"),
      prevCo = qs("#cert-preview-coauthors"), prevCat = qs("#cert-preview-category"),
      prevDate = qs("#cert-preview-date"), prevJuris = qs("#cert-preview-jurisdiction"),
      prevId = qs("#cert-preview-id"), prevHash = qs("#cert-preview-hash"),
      prevLicense = qs("#cert-preview-license"), statusBox = qs("#reg-submit-status");
    const catImageMap = {
      "Literary / Books": "assets/images/work-book-solstice.jpg",
      "Musical Composition": "assets/images/work-music-vesper.jpg",
      "Visual Fine Art": "assets/images/work-art-matcha-oil.jpg",
      "Architectural Photography": "assets/images/work-photo-kyoto-arch.jpg",
      "Digital Software / Media": "assets/images/work-digital-spatial.jpg"
    };
    const prevImg = qs("#cert-preview-img");
    if (dateIn && !dateIn.value) dateIn.value = new Date().toISOString().slice(0, 10);
    let fileDigestSeed = "CRX-MASTER-FILE";
    if (fileIn) fileIn.addEventListener("change", () => { const f = fileIn.files && fileIn.files[0]; if (f) { fileDigestSeed = `${f.name}:${f.size}:${f.lastModified}`; updatePreview(); } });

    async function updatePreview() {
      const title = (titleIn && titleIn.value.trim()) || "Untitled Archival Monograph";
      const author = (authorIn && authorIn.value.trim()) || "Elena Vance";
      const co = (coAuthorsIn && coAuthorsIn.value.trim()) || "Sole Authorship (100%)";
      const date = (dateIn && dateIn.value) || "2026-12-11";
      const juris = (jurisIn && jurisIn.value) || "Berne Union · WIPO Geneva";
      const license = (licenseIn && licenseIn.value) || "Exclusive Commercial Reserved";
      const cat = (catIn && catIn.value) || "Literary / Books";
      if (prevTitle) prevTitle.textContent = title;
      if (prevAuthor) prevAuthor.textContent = author;
      if (prevCo) prevCo.textContent = co;
      if (prevCat) prevCat.textContent = cat.toUpperCase();
      if (prevDate) prevDate.textContent = date;
      if (prevJuris) prevJuris.textContent = juris;
      if (prevLicense) prevLicense.textContent = license;
      if (prevImg && catImageMap[cat]) { prevImg.src = catImageMap[cat]; prevImg.alt = cat; }
      const hash = await computeSha256Hex(`${title}|${author}|${cat}|${date}|${juris}|${fileDigestSeed}`);
      if (prevHash) prevHash.textContent = hash;
      if (prevId) prevId.textContent = `CRX-2026-${parseInt(hash.slice(0, 6), 16) % 90000 + 10000}`;
    }
    catBtns.forEach((btn) => btn.addEventListener("click", () => { catBtns.forEach((b) => b.classList.remove("is-active")); btn.classList.add("is-active"); if (catIn) catIn.value = btn.dataset.regCategory; updatePreview(); }));
    [titleIn, authorIn, coAuthorsIn, dateIn, jurisIn, licenseIn].forEach((el) => { if (el) { el.addEventListener("input", updatePreview); el.addEventListener("change", updatePreview); } });
    updatePreview();
    const printBtn = qs("#reg-print-cert");
    if (printBtn) printBtn.addEventListener("click", () => window.print());
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (statusBox) {
        statusBox.innerHTML = `<div class="crx-morph-enter" style="padding:1.15rem 1.35rem;border-radius:16px;background:var(--accent-mint-soft);border:1px solid var(--accent-mint)"><div class="crx-between" style="flex-wrap:wrap"><strong>Archival Deposit Prepared · ${escapeHtml(prevId ? prevId.textContent : "CRX-2026")}</strong><span class="crx-badge crx-badge-mint">SHA-256 SEALED</span></div><p class="crx-muted" style="font-size:0.88rem;margin-top:0.35rem">Your RFC-3161 cryptographic certificate preview has been notarized locally. Use Print / Save Proof to archive your proof.</p></div>`;
      }
    });
  }

  function initCatalogPage() {
    const grid = qs("#crx-catalog-grid"), searchInput = qs("#crx-catalog-search"),
      catTabs = qsa("[data-catalog-cat]"), statusSelect = qs("#crx-catalog-status"),
      countLabel = qs("#crx-catalog-count"), spotlightEl = qs("#crx-catalog-spotlight-preview"),
      tickerEl = qs("#crx-catalog-ticker"), tickerRevEl = qs("#crx-catalog-ticker-rev");
    if (!grid) return;
    const params = new URLSearchParams(window.location.search);
    let activeCat = "All", activeStatus = "All", query = params.get("q") || "";
    if (searchInput && query) searchInput.value = query;

    function renderGrid() {
      const q = query.trim().toLowerCase();
      const filtered = WORKS.filter((w) => (activeCat === "All" || w.category === activeCat) && (activeStatus === "All" || w.status === activeStatus) && (!q || w.title.toLowerCase().includes(q) || w.creator.toLowerCase().includes(q) || w.id.toLowerCase().includes(q) || w.category.toLowerCase().includes(q)));
      if (countLabel) countLabel.textContent = `SHOWING ${filtered.length} OF ${WORKS.length} VERIFIED ARCHIVE WORKS`;
      if (!filtered.length) {
        grid.innerHTML = `<div class="crx-card" style="grid-column:span 12;text-align:center;padding:3rem"><h3 class="crx-h3">No matching registered works</h3><p class="crx-muted" style="margin-top:0.5rem">Try clearing your filter or searching by CRX-2026.</p></div>`;
        return;
      }
      grid.innerHTML = filtered.map((w) => renderWorkCard(w, "crx-catalog-item")).join("");
      triggerMorph(grid);
      window.__CRX_BIND_FOIL && window.__CRX_BIND_FOIL();
      initLoupes();
    }
    catTabs.forEach((btn) => btn.addEventListener("click", () => { catTabs.forEach((b) => b.classList.remove("is-active")); btn.classList.add("is-active"); activeCat = btn.dataset.catalogCat; renderGrid(); }));
    if (searchInput) searchInput.addEventListener("input", () => { query = searchInput.value; renderGrid(); });
    if (statusSelect) statusSelect.addEventListener("change", () => { activeStatus = statusSelect.value; renderGrid(); });

    if (spotlightEl && WORKS[0]) {
      const renderSpotlight = (work) => {
        spotlightEl.innerHTML = `<div class="crx-grid-2" style="align-items:center"><div class="crx-work-media crx-loupe-zone" style="aspect-ratio:4/3"><img src="${escapeHtml(work.image)}" alt="${escapeHtml(work.title)}"/></div><div class="crx-stack-sm"><div class="crx-between"><span class="crx-mono" style="font-size:0.75rem;color:var(--accent-caramel)">${escapeHtml(work.id)}</span><span class="crx-badge crx-badge-mint">${escapeHtml(work.status)}</span></div><h3 class="crx-h2" style="font-size:2.15rem">${escapeHtml(work.title)}</h3><p class="crx-muted">${escapeHtml(work.summary)}</p><div class="crx-certificate-inner" style="margin-block:0.4rem"><div class="crx-stack-sm" style="font-size:0.86rem"><div class="crx-between"><span class="crx-muted">Author</span><strong>${escapeHtml(work.creator)}</strong></div><div class="crx-between"><span class="crx-muted">Filing Date</span><strong class="crx-mono">${escapeHtml(work.filedDate)}</strong></div><div class="crx-between"><span class="crx-muted">Royalty</span><strong class="crx-mono">${escapeHtml(work.royaltyRate)}</strong></div></div></div><div class="crx-row-wrap"><button type="button" class="crx-btn crx-btn-primary crx-btn-sm crx-open-work" data-work-id="${escapeHtml(work.id)}">Open Full Certificate Modal</button><a href="licensing.html?work=${encodeURIComponent(work.id)}" class="crx-btn crx-btn-outline crx-btn-sm">Quote License</a></div></div></div>`;
        triggerMorph(spotlightEl);
        initLoupes();
      };
      renderSpotlight(WORKS[0]);
      qsa("[data-spotlight-pick]").forEach((btn) => btn.addEventListener("click", () => { const w = WORKS.find((item) => item.id === btn.dataset.spotlightPick); if (w) renderSpotlight(w); }));
    }

    const renderTickerItems = (arr) => arr.map((w) => `<div class="crx-marquee-item"><span class="crx-dot-live"></span><span class="crx-mono" style="color:var(--accent-caramel)">${escapeHtml(w.id)}</span><strong>${escapeHtml(w.title)}</strong><span class="crx-muted">by ${escapeHtml(w.creator)}</span><span class="crx-mono crx-muted">[${escapeHtml(w.filedDate)}]</span></div>`).join("");
    if (tickerEl && WORKS.length) tickerEl.innerHTML = renderTickerItems([...WORKS, ...WORKS]);
    if (tickerRevEl && WORKS.length) tickerRevEl.innerHTML = renderTickerItems([...WORKS.slice().reverse(), ...WORKS.slice().reverse()]);
    renderGrid();
  }

  function initLicensingPage() {
    const matrixBody = qs("#crx-license-matrix-body"), workSel = qs("#quote-work"),
      tierSel = qs("#quote-tier"), terrSel = qs("#quote-territory"), durSel = qs("#quote-duration"),
      scopeSel = qs("#quote-scope"), totalOut = qs("#quote-total-output"), breakdownOut = qs("#quote-breakdown"),
      quoteForm = qs("#crx-quote-form"), quoteMsg = qs("#crx-quote-confirm");
    if (matrixBody && DATA.licensingTiers) {
      matrixBody.innerHTML = DATA.licensingTiers.map((t) => `<tr><td><strong>${escapeHtml(t.name)}</strong><div class="crx-muted" style="font-size:0.8rem">${escapeHtml(t.summary)}</div></td><td><span class="crx-badge crx-badge-${escapeHtml(t.badgeStyle)}">${escapeHtml(t.badge)}</span></td><td class="crx-mono">${escapeHtml(t.baseStarting)}</td><td>${escapeHtml(t.exclusivity)}</td><td>${escapeHtml(t.duration)}</td><td>${escapeHtml(t.aiTraining)}</td></tr>`).join("");
    }
    if (workSel && WORKS.length) {
      workSel.innerHTML = WORKS.map((w) => `<option value="${escapeHtml(w.id)}">${escapeHtml(w.title)} (${escapeHtml(w.id)})</option>`).join("");
      const pre = new URLSearchParams(window.location.search).get("work");
      if (pre && WORKS.some((w) => w.id === pre)) workSel.value = pre;
    }
    function computeQuote() {
      if (!workSel || !tierSel || !terrSel || !durSel || !scopeSel) return;
      const w = WORKS.find((item) => item.id === workSel.value) || WORKS[0];
      const base = w ? w.baseFee : 1400;
      const estimate = Math.round((base * parseFloat(tierSel.value) * parseFloat(terrSel.value) * parseFloat(durSel.value) * parseFloat(scopeSel.value)) / 10) * 10;
      if (totalOut) totalOut.textContent = formatMoney(estimate);
      if (breakdownOut) {
        breakdownOut.innerHTML = `<div class="crx-between"><span class="crx-muted">Work Base Valuation</span><strong class="crx-mono">${formatMoney(base)}</strong></div><div class="crx-between"><span class="crx-muted">License Tier</span><strong>${escapeHtml(tierSel.options[tierSel.selectedIndex].text)}</strong></div><div class="crx-between"><span class="crx-muted">Territory</span><strong>${escapeHtml(terrSel.options[terrSel.selectedIndex].text)}</strong></div><div class="crx-between"><span class="crx-muted">Term Duration</span><strong>${escapeHtml(durSel.options[durSel.selectedIndex].text)}</strong></div><div class="crx-between"><span class="crx-muted">Media Scope</span><strong>${escapeHtml(scopeSel.options[scopeSel.selectedIndex].text)}</strong></div><div class="crx-between crx-divider-text"><span class="crx-muted">Creator Royalty Pass-Through</span><strong class="crx-mono">${escapeHtml(w ? w.royaltyRate : "18.5%")}</strong></div>`;
      }
    }
    [workSel, tierSel, terrSel, durSel, scopeSel].forEach((el) => { if (el) el.addEventListener("change", computeQuote); });
    computeQuote();
    if (quoteForm && quoteMsg) {
      quoteForm.addEventListener("submit", (e) => {
        e.preventDefault();
        quoteMsg.innerHTML = `<div class="crx-morph-enter" style="margin-top:1rem;padding:1rem 1.2rem;border-radius:14px;background:var(--accent-mint-soft);border:1px solid var(--accent-mint)"><strong>License Term Sheet Reserved · <span class="crx-mono">QUO-${Math.floor(100000 + Math.random() * 900000)}</span></strong><p class="crx-muted" style="font-size:0.86rem;margin-top:0.25rem">Estimated fee ${escapeHtml(totalOut ? totalOut.textContent : "")} locked for 14 days.</p></div>`;
      });
    }
  }

  function initRightsPage() {
    const input = qs("#rights-search-input"), btn = qs("#rights-search-btn"),
      resultEl = qs("#rights-verifier-result"), boardBody = qs("#rights-status-board-body"),
      statusFilterTabs = qsa("[data-rights-filter]");
    if (!resultEl) return;
    function renderVerifier(work) {
      if (!work) { resultEl.innerHTML = `<p class="crx-muted">No record located. Try selecting CRX-2026-88491.</p>`; return; }
      const badgeClass = work.status === "Available" ? "crx-badge-mint" : work.status === "Exclusively Licensed" ? "crx-badge-caramel" : "crx-badge-outline";
      resultEl.innerHTML = `<div class="crx-certificate-inner"><div class="crx-between" style="flex-wrap:wrap;margin-bottom:1.25rem"><div><span class="crx-mono" style="font-size:0.74rem;color:var(--accent-caramel)">${escapeHtml(work.id)} · VERIFIED CHAIN OF TITLE</span><h3 class="crx-h2" style="font-size:2.1rem;margin-top:0.2rem">${escapeHtml(work.title)}</h3></div><span class="crx-badge ${badgeClass}">${escapeHtml(work.status)}</span></div><div class="crx-grid-2" style="margin-bottom:1.25rem;align-items:center"><div class="crx-work-media crx-loupe-zone" style="aspect-ratio:16/10"><img src="${escapeHtml(work.image)}" alt="${escapeHtml(work.title)}"/></div><div class="crx-stack-sm"><div class="crx-between"><span class="crx-muted">Legal Rightsholder</span><strong>${escapeHtml(work.creator)}</strong></div><div class="crx-between"><span class="crx-muted">Co-Author Splits</span><span>${escapeHtml((work.coCreators || []).join(" · "))}</span></div><div class="crx-between"><span class="crx-muted">Jurisdiction</span><strong>${escapeHtml(work.jurisdiction)}</strong></div><div class="crx-between"><span class="crx-muted">North America</span><strong>${escapeHtml(work.territories.northAmerica)}</strong></div><div class="crx-between"><span class="crx-muted">Europe &amp; UK</span><strong>${escapeHtml(work.territories.europe)}</strong></div><div class="crx-between"><span class="crx-muted">Asia-Pacific</span><strong>${escapeHtml(work.territories.apac)}</strong></div></div></div><div style="border-top:1px solid var(--border-hairline);padding-top:1rem"><div class="crx-mono" style="font-size:0.7rem;color:var(--text-muted);margin-bottom:0.65rem">PROVENANCE LEDGER TIMELINE</div><div class="crx-stack-sm">${(work.chainOfTitle || []).map((c) => `<div class="crx-between" style="font-size:0.86rem;flex-wrap:wrap"><span><strong class="crx-mono">${escapeHtml(c.date)}</strong> — ${escapeHtml(c.event)}</span><span class="crx-mono crx-muted">${escapeHtml(c.party)} · ${escapeHtml(c.hash)}</span></div>`).join("")}</div></div></div>`;
      triggerMorph(resultEl);
      initLoupes();
    }
    const paramWork = new URLSearchParams(window.location.search).get("work");
    renderVerifier((paramWork && WORKS.find((w) => w.id === paramWork)) || WORKS[0]);
    const handleSearch = () => {
      const q = (input ? input.value : "").trim().toLowerCase();
      if (!q) return renderVerifier(WORKS[0]);
      renderVerifier(WORKS.find((w) => w.id.toLowerCase().includes(q) || w.title.toLowerCase().includes(q) || w.creator.toLowerCase().includes(q)) || null);
    };
    if (btn) btn.addEventListener("click", handleSearch);
    if (input) input.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); handleSearch(); } });
    qsa("[data-rights-pick]").forEach((chip) => chip.addEventListener("click", () => {
      const w = WORKS.find((item) => item.id === chip.dataset.rightsPick);
      if (input && w) input.value = w.id;
      renderVerifier(w);
    }));
    function renderBoard(statusFilter = "All") {
      if (!boardBody) return;
      boardBody.innerHTML = WORKS.filter((w) => statusFilter === "All" || w.status === statusFilter).map((w) => {
        const badgeClass = w.status === "Available" ? "crx-badge-mint" : w.status === "Exclusively Licensed" ? "crx-badge-caramel" : "crx-badge-outline";
        return `<tr><td class="crx-mono">${escapeHtml(w.id)}</td><td><strong>${escapeHtml(w.title)}</strong><div class="crx-muted" style="font-size:0.8rem">${escapeHtml(w.creator)}</div></td><td>${escapeHtml(w.category)}</td><td><span class="crx-badge ${badgeClass}">${escapeHtml(w.status)}</span></td><td>${escapeHtml(w.territories.northAmerica)} / ${escapeHtml(w.territories.europe)}</td><td><button type="button" class="crx-btn crx-btn-sm crx-btn-outline crx-rights-inspect-btn" data-id="${escapeHtml(w.id)}">Verify</button></td></tr>`;
      }).join("");
      qsa(".crx-rights-inspect-btn", boardBody).forEach((b) => b.addEventListener("click", () => {
        const found = WORKS.find((w) => w.id === b.dataset.id);
        if (found) { renderVerifier(found); resultEl.scrollIntoView({ behavior: "smooth", block: "center" }); }
      }));
    }
    statusFilterTabs.forEach((tab) => tab.addEventListener("click", () => { statusFilterTabs.forEach((t) => t.classList.remove("is-active")); tab.classList.add("is-active"); renderBoard(tab.dataset.rightsFilter); }));
    renderBoard("All");
  }

  function initRoyaltiesPage() {
    const revInput = qs("#roy-revenue"), rateInput = qs("#roy-rate"), splitLead = qs("#roy-split-lead"), splitCollab = qs("#roy-split-collab"),
      revVal = qs("#roy-revenue-val"), rateVal = qs("#roy-rate-val"), leadVal = qs("#roy-lead-val"), collabVal = qs("#roy-collab-val"), estateVal = qs("#roy-estate-val"),
      outPool = qs("#roy-out-pool"), outLead = qs("#roy-out-lead"), outCollab = qs("#roy-out-collab"), outEstate = qs("#roy-out-estate"),
      segLead = qs("#donut-seg-lead"), segCollab = qs("#donut-seg-collab"), segEstate = qs("#donut-seg-estate");
    function updateRoyalties() {
      if (!revInput || !rateInput || !splitLead || !splitCollab) return;
      const rev = parseFloat(revInput.value) || 50000, rate = parseFloat(rateInput.value) || 20;
      let pLead = parseInt(splitLead.value, 10), pCollab = parseInt(splitCollab.value, 10);
      if (pLead + pCollab > 100) { pCollab = 100 - pLead; splitCollab.value = pCollab; }
      const pEstate = Math.max(0, 100 - pLead - pCollab), pool = rev * (rate / 100);
      if (revVal) revVal.textContent = formatMoney(rev);
      if (rateVal) rateVal.textContent = `${rate.toFixed(1)}%`;
      if (leadVal) leadVal.textContent = `${pLead}%`;
      if (collabVal) collabVal.textContent = `${pCollab}%`;
      if (estateVal) estateVal.textContent = `${pEstate}%`;
      if (outPool) outPool.textContent = formatMoney(pool);
      if (outLead) outLead.textContent = formatMoney(pool * (pLead / 100));
      if (outCollab) outCollab.textContent = formatMoney(pool * (pCollab / 100));
      if (outEstate) outEstate.textContent = formatMoney(pool * (pEstate / 100));
      const C = 439.82, lLen = (pLead / 100) * C, cLen = (pCollab / 100) * C, eLen = (pEstate / 100) * C;
      if (segLead) { segLead.setAttribute("stroke-dasharray", `${lLen} ${C}`); segLead.setAttribute("stroke-dashoffset", "0"); }
      if (segCollab) { segCollab.setAttribute("stroke-dasharray", `${cLen} ${C}`); segCollab.setAttribute("stroke-dashoffset", `${-lLen}`); }
      if (segEstate) { segEstate.setAttribute("stroke-dasharray", `${eLen} ${C}`); segEstate.setAttribute("stroke-dashoffset", `${-(lLen + cLen)}`); }
    }
    [revInput, rateInput, splitLead, splitCollab].forEach((el) => { if (el) el.addEventListener("input", updateRoyalties); });
    updateRoyalties();

    const clauseTabs = qsa("[data-clause-key]"), clauseTitle = qs("#clause-preview-title"), clauseCode = qs("#clause-preview-code"),
      clauseBody = qs("#clause-preview-text"), aiCheck = qs("#clause-opt-ai"), moralCheck = qs("#clause-opt-moral"),
      copyBtn = qs("#clause-copy-btn"), downloadBtn = qs("#clause-download-btn");
    let currentKey = "sync";
    function renderClause() {
      if (!DATA.clauses || !clauseBody) return;
      const item = DATA.clauses[currentKey] || DATA.clauses.sync;
      if (clauseTitle) clauseTitle.textContent = item.title;
      if (clauseCode) clauseCode.textContent = item.code;
      let text = item.text;
      if (aiCheck && aiCheck.checked) text += `\n\n[ADDENDUM X-1: AI & TDM RESERVATION]\nPursuant to Article 4(3) of EU Directive 2019/790, all machine learning ingestion, neural style extraction, and synthetic dataset mirroring are expressly opted out.`;
      if (moralCheck && moralCheck.checked) text += `\n\n[ADDENDUM M-2: MORAL ATTRIBUTION MANDATE]\nFull author credit and registration identifier [CRX-ID] must appear adjacent to every reproduction.`;
      clauseBody.textContent = text;
      triggerMorph(clauseBody);
    }
    clauseTabs.forEach((tab) => tab.addEventListener("click", () => { clauseTabs.forEach((t) => t.classList.remove("is-active")); tab.classList.add("is-active"); currentKey = tab.dataset.clauseKey; renderClause(); }));
    [aiCheck, moralCheck].forEach((c) => { if (c) c.addEventListener("change", renderClause); });
    if (copyBtn && clauseBody) copyBtn.addEventListener("click", async () => { try { await navigator.clipboard.writeText(clauseBody.textContent); copyBtn.textContent = "Copied Clause ✓"; setTimeout(() => (copyBtn.textContent = "Copy Agreement Text"), 1800); } catch (e) {} });
    if (downloadBtn && clauseBody) downloadBtn.addEventListener("click", () => {
      const blob = new Blob([`${clauseTitle ? clauseTitle.textContent : "CopyRightX"}\n\n${clauseBody.textContent}`], { type: "text/plain;charset=utf-8" });
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `CopyRightX-${currentKey}-agreement.txt`; a.click(); URL.revokeObjectURL(a.href);
    });
    renderClause();
  }

  function initContactPage() {
    const catTabs = qsa("[data-contact-cat]"), catInput = qs("#contact-category-input"), extraHint = qs("#contact-sla-hint"),
      extraFieldWrap = qs("#contact-work-id-wrap"), form = qs("#crx-contact-form"), confirmBox = qs("#crx-contact-confirm");
    const slaMap = {
      "New Registration": "Priority Archive Concierge · Target Response: 4 Business Hours",
      "Commercial Licensing": "Clearance & Valuation Desk · Target Response: Same Business Day",
      "Infringement / DMCA": "Urgent Enforcement Counsel · Target Response: Under 2 Hours",
      "Royalty Dispute": "Escrow Audit Officer · Target Response: 1 Business Day"
    };
    catTabs.forEach((tab) => tab.addEventListener("click", () => {
      catTabs.forEach((t) => t.classList.remove("is-active")); tab.classList.add("is-active");
      const val = tab.dataset.contactCat;
      if (catInput) catInput.value = val;
      if (extraHint) { extraHint.textContent = slaMap[val] || ""; triggerMorph(extraHint); }
      if (extraFieldWrap) extraFieldWrap.style.display = val === "New Registration" ? "none" : "block";
    }));
    if (form && confirmBox) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        confirmBox.innerHTML = `<div class="crx-morph-enter" style="margin-top:1rem;padding:1.1rem 1.3rem;border-radius:16px;background:var(--accent-mint-soft);border:1px solid var(--accent-mint)"><strong>Inquiry Routed to Legal Desk · <span class="crx-mono">CASE-${Math.floor(10000 + Math.random() * 89999)}</span></strong><p class="crx-muted" style="font-size:0.88rem;margin-top:0.25rem">Category: ${escapeHtml(catInput ? catInput.value : "Inquiry")}. Confirmation receipt dispatched.</p></div>`;
        form.reset();
      });
    }
    const clocks = qsa("[data-office-tz]");
    if (clocks.length) {
      const updateClocks = () => clocks.forEach((el) => { try { el.textContent = new Intl.DateTimeFormat("en-GB", { timeZone: el.dataset.officeTz, hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).format(new Date()) + " LOCAL"; } catch (err) {} });
      updateClocks(); setInterval(updateClocks, 1000);
    }
    qsa(".crx-faq-trigger").forEach((trigger) => trigger.addEventListener("click", () => {
      const item = trigger.closest(".crx-faq-item"), wasOpen = item.classList.contains("is-open");
      qsa(".crx-faq-item").forEach((other) => other.classList.remove("is-open"));
      if (!wasOpen) item.classList.add("is-open");
    }));
  }

  function init404Page() {
    const seal = qs(".crx-cracked-seal");
    if (seal) seal.addEventListener("click", () => seal.classList.toggle("is-split"));
    const searchIn = qs("#crx-404-search"), out = qs("#crx-404-results");
    if (searchIn && out) {
      searchIn.addEventListener("input", () => {
        const q = searchIn.value.trim().toLowerCase();
        if (!q) { out.innerHTML = ""; return; }
        const pageHits = (DATA.siteDirectory || []).filter((p) => p.title.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q));
        const workHits = WORKS.filter((w) => w.title.toLowerCase().includes(q) || w.id.toLowerCase().includes(q) || w.creator.toLowerCase().includes(q));
        const items = [
          ...pageHits.map((p) => `<a href="${escapeHtml(p.url)}" class="crx-between" style="padding:0.75rem 1rem;border:1px solid var(--border-hairline);border-radius:14px;background:var(--bg-solid-surface)"><span><strong>${escapeHtml(p.title)}</strong> · <span class="crx-muted">${escapeHtml(p.desc)}</span></span><span class="crx-mono" style="font-size:0.74rem;color:var(--accent-caramel)">PAGE →</span></a>`),
          ...workHits.map((w) => `<a href="catalog.html?q=${encodeURIComponent(w.id)}" class="crx-between" style="padding:0.75rem 1rem;border:1px solid var(--border-hairline);border-radius:14px;background:var(--bg-solid-surface)"><span><strong class="crx-mono">${escapeHtml(w.id)}</strong> · ${escapeHtml(w.title)}</span><span class="crx-badge crx-badge-mint">${escapeHtml(w.category)}</span></a>`)
        ];
        out.innerHTML = items.length ? `<div class="crx-stack-sm crx-morph-enter" style="margin-top:0.85rem">${items.slice(0, 5).join("")}</div>` : `<p class="crx-muted" style="margin-top:0.75rem">No archive entry matches "${escapeHtml(searchIn.value)}".</p>`;
      });
    }
  }

  function initMaintenancePage() {
    const timerEl = qs("#crx-maint-countdown");
    if (timerEl) {
      let remaining = 2 * 3600 + 18 * 60 + 44;
      const renderTimer = () => {
        const h = String(Math.floor(remaining / 3600)).padStart(2, "0"), m = String(Math.floor((remaining % 3600) / 60)).padStart(2, "0"), s = String(remaining % 60).padStart(2, "0");
        timerEl.textContent = `${h}:${m}:${s}`;
        if (remaining > 0) remaining -= 1;
      };
      renderTimer(); setInterval(renderTimer, 1000);
    }
    const alertForm = qs("#crx-maint-alert-form"), alertOut = qs("#crx-maint-alert-confirm");
    if (alertForm && alertOut) {
      alertForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const email = qs("input[type='email']", alertForm)?.value || "creator";
        alertOut.innerHTML = `<div class="crx-morph-enter" style="margin-top:0.85rem;padding:0.9rem 1.2rem;border-radius:14px;background:var(--accent-mint-soft);border:1px solid var(--accent-mint)"><strong>Status Dispatch Registered</strong> — We will notify <span class="crx-mono">${escapeHtml(email)}</span> the instant calibration concludes.</div>`;
        alertForm.reset();
      });
    }
  }

  /* ------------------------------------------------------------------------
     10. Bootstrap
     ------------------------------------------------------------------------ */
  window.addEventListener("pageshow", () => {
    document.querySelectorAll(".crx-mobile-drawer.is-open, .crx-folio-index-drawer.is-open, .crx-modal-backdrop.is-open").forEach((el) => el.classList.remove("is-open"));
    window.__crxLockScroll(false);
  });

  document.addEventListener("DOMContentLoaded", () => {
    injectSharedLayers();
    initMobileDrawer();
    initPageShutter();
    initModalSystem();
    initAudioPlayers();
    initScrollAndMotion();
    init3DFoilAndCursor();
    initLoupes();

    initHomePage();
    initAboutTreatyTabs();
    initRegisterPage();
    initCatalogPage();
    initLicensingPage();
    initRightsPage();
    initRoyaltiesPage();
    initContactPage();
    init404Page();
    initMaintenancePage();
  });
})();
