/* ==========================================================================
   CopyRightX — Split-Wing Prism Dock Navbar, Split-Text Flip & Sitemap
   ========================================================================== */

(function () {
  "use strict";

  const PAGE_META = {
    "index.html": { badge: "§ 01 HOME", hint: "Editorial IP Vault & 3D Embossed Seal", img: "assets/images/work-photo-kyoto-arch.jpg" },
    "catalog.html": { badge: "§ 03 CATALOG", hint: "8 Verified Books, Vinyls, Paintings & 3D Plates", img: "assets/images/work-art-matcha-oil.jpg" },
    "register.html": { badge: "§ 04 REGISTER", hint: "Live SHA-256 Certificate Studio & Deposit", img: "assets/images/work-book-solstice.jpg" },
    "licensing.html": { badge: "§ 05 LICENSING", hint: "Custom Territory & Sync Quote Valuation", img: "assets/images/work-music-vesper.jpg" },
    "rights.html": { badge: "§ 06 RIGHTS", hint: "Chain-of-Title Verifier & DMCA Counsel", img: "assets/images/work-photo-atelier.jpg" },
    "royalties.html": { badge: "§ 07 ROYALTIES", hint: "Co-Creator Split Calculator & Legal Clauses", img: "assets/images/work-music-vinyl-stack.jpg" },
    "about.html": { badge: "§ 02 ABOUT", hint: "Berne Treaties & Forensic Fingerprinting", img: "assets/images/work-digital-spatial.jpg" },
    "contact.html": { badge: "§ 08 CONCIERGE", hint: "Global IP Chambers & Urgent DMCA Desk", img: "assets/images/work-digital-uikit.jpg" },
    "404.html": { badge: "§ 404 INDEX", hint: "Unregistered Territory & Archive Search", img: "assets/images/work-book-solstice.jpg" },
    "maintenance.html": { badge: "§ STATUS", hint: "Node Geneva-01 Merkle Snapshot Calibration", img: "assets/images/work-digital-spatial.jpg" }
  };

  function qs(sel, root = document) { return root.querySelector(sel); }
  function qsa(sel, root = document) { return Array.from(root.querySelectorAll(sel)); }

  function escapeHtml(str) {
    return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function initSplitWingNavbar() {
    const nav = qs(".crx-nav");
    if (!nav) return;

    const currentFile = window.location.pathname.split("/").pop() || "index.html";
    const meta = PAGE_META[currentFile] || PAGE_META["index.html"];

    // 1. Left Wing: Brand + Dynamic Active Page Pill
    const brand = qs(".crx-brand", nav);
    if (brand && !brand.parentElement.classList.contains("crx-wing-brand")) {
      const wingLeft = document.createElement("div");
      wingLeft.className = "crx-wing-brand";
      nav.insertBefore(wingLeft, brand);
      wingLeft.appendChild(brand);

      const pagePill = document.createElement("span");
      pagePill.className = "crx-wing-page-pill";
      pagePill.textContent = meta.badge;
      wingLeft.appendChild(pagePill);
    }

    // 2. Centerpiece: Prism Dock with Split-Text Vertical Flip + Glow Bar + Preview Card
    const linksUl = qs(".crx-nav-links", nav);
    if (linksUl && !linksUl.parentElement.classList.contains("crx-prism-dock")) {
      const dock = document.createElement("div");
      dock.className = "crx-prism-dock";
      nav.insertBefore(dock, linksUl);
      dock.appendChild(linksUl);
      linksUl.className = "crx-dock-list";

      const glow = document.createElement("span");
      glow.className = "crx-dock-glow";
      glow.setAttribute("aria-hidden", "true");
      linksUl.prepend(glow);

      const preview = document.createElement("div");
      preview.className = "crx-dock-preview";
      preview.setAttribute("aria-hidden", "true");
      preview.innerHTML = `
        <div>
          <div class="crx-mono" style="font-size:0.62rem;color:var(--accent-caramel)" data-prev-badge>§ 01</div>
          <div style="font-size:0.84rem;font-weight:600;margin-top:0.15rem" data-prev-hint>Archival Vault</div>
        </div>
        <span class="crx-mono" style="font-size:0.65rem;opacity:0.75">OPEN ↗</span>
      `;
      dock.appendChild(preview);

      const links = qsa("a", linksUl);
      links.forEach((link) => {
        link.classList.remove("crx-nav-link");
        link.classList.add("crx-dock-link");
        const text = link.textContent.trim();
        link.innerHTML = `
          <span class="crx-flip-wrap">
            <span class="crx-flip-top">${escapeHtml(text)}</span>
            <span class="crx-flip-bottom">${escapeHtml(text)}</span>
          </span>
        `;
      });

      let activeLink = links.find((l) => {
        const h = (l.getAttribute("href") || "").split("#")[0];
        return h === currentFile || (currentFile === "" && h === "index.html");
      });

      const moveGlowTo = (el) => {
        if (!el) return;
        glow.style.width = `${el.offsetWidth}px`;
        glow.style.transform = `translateX(${el.offsetLeft}px)`;
        glow.style.opacity = "1";
        links.forEach((l) => l.classList.remove("is-hover-pill"));
        el.classList.add("is-hover-pill");
      };

      if (activeLink) {
        activeLink.classList.add("is-active");
        setTimeout(() => moveGlowTo(activeLink), 90);
      }

      const prevBadge = qs("[data-prev-badge]", preview);
      const prevHint = qs("[data-prev-hint]", preview);

      links.forEach((link) => {
        link.addEventListener("mouseenter", () => {
          moveGlowTo(link);
          const href = (link.getAttribute("href") || "").split("#")[0];
          const itemMeta = PAGE_META[href];
          if (itemMeta) {
            if (prevBadge) prevBadge.textContent = itemMeta.badge;
            if (prevHint) prevHint.textContent = itemMeta.hint;
            preview.classList.add("is-visible");
          }
        });
      });

      dock.addEventListener("mouseleave", () => {
        preview.classList.remove("is-visible");
        if (activeLink) moveGlowTo(activeLink);
        else {
          glow.style.opacity = "0";
          links.forEach((l) => l.classList.remove("is-hover-pill"));
        }
      });

      window.addEventListener("resize", () => {
        if (activeLink) moveGlowTo(activeLink);
      });
    }

    // 3. Right Wing: Segmented OAT/NOIR Theme Pill + FOLIO Sitemap + Shimmer CTA
    const actions = qs(".crx-nav-actions", nav);
    if (actions) {
      actions.className = "crx-wing-controls";

      // Replace simple icon button with bespoke Segmented Liquid Theme Toggle (OAT / NOIR)
      const oldToggle = qs(".crx-theme-toggle", actions);
      if (oldToggle) {
        const seg = document.createElement("button");
        seg.type = "button";
        seg.className = "crx-theme-segmented crx-theme-toggle";
        seg.setAttribute("aria-label", "Toggle light or dark theme");
        seg.setAttribute("data-cursor", "THEME");
        seg.innerHTML = `
          <span class="crx-theme-seg-thumb" aria-hidden="true"></span>
          <span class="crx-theme-seg-label crx-theme-seg-label--oat" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg></span>
          <span class="crx-theme-seg-label crx-theme-seg-label--noir" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg></span>
        `;
        oldToggle.replaceWith(seg);
      }

      if (!qs(".crx-index-trigger", actions)) {
        const idxBtn = document.createElement("button");
        idxBtn.type = "button";
        idxBtn.className = "crx-index-trigger";
        idxBtn.setAttribute("data-cursor", "INDEX");
        idxBtn.innerHTML = `<span>FOLIO</span><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>`;
        actions.prepend(idxBtn);
      }

      const oldCta = qs(".crx-nav-cta", actions);
      if (oldCta) {
        oldCta.className = "crx-nav-seal-cta crx-nav-cta crx-magnetic";
        oldCta.innerHTML = `<span>Seal Work</span><span aria-hidden="true">✦</span>`;
      }
    }

    // Top Scroll Progress Bar (cached scroll bounds, zero reflow on scroll)
    let prog = qs(".crx-scroll-progress");
    if (!prog) {
      prog = document.createElement("div");
      prog.className = "crx-scroll-progress";
      prog.setAttribute("aria-hidden", "true");
      document.body.prepend(prog);
    }

    let docScrollMax = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    const syncMaxScroll = () => {
      docScrollMax = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    };
    window.addEventListener("resize", syncMaxScroll, { passive: true });
    if ("ResizeObserver" in window && document.body) {
      try { new ResizeObserver(syncMaxScroll).observe(document.body); } catch (e) {}
    }

    let scrollRafPending = false;
    const paintScrollProgress = () => {
      scrollRafPending = false;
      const y = window.scrollY || 0;
      nav.classList.toggle("is-scrolled", y > 32);
      prog.style.transform = `scaleX(${Math.min(1, y / docScrollMax)})`;
    };
    window.addEventListener(
      "scroll",
      () => {
        if (!scrollRafPending) {
          scrollRafPending = true;
          requestAnimationFrame(paintScrollProgress);
        }
      },
      { passive: true }
    );
  }

  function initThemeSegmentedToggle() {
    const saved = localStorage.getItem("crx-theme") || "light";
    document.documentElement.setAttribute("data-theme", saved);

    qsa(".crx-theme-toggle").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const current = document.documentElement.getAttribute("data-theme") || "light";
        const next = current === "dark" ? "light" : "dark";
        const rect = btn.getBoundingClientRect();
        const x = e.clientX || rect.left + rect.width / 2;
        const y = e.clientY || rect.top + rect.height / 2;
        const maxRadius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

        const applyTheme = () => {
          document.documentElement.setAttribute("data-theme", next);
          localStorage.setItem("crx-theme", next);
        };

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
          setTimeout(() => {
            applyTheme();
            wave.style.opacity = "0";
            setTimeout(() => wave.remove(), 300);
          }, 360);
        }
      });
    });
  }

  function initFolioSitemapDrawer() {
    const DATA = window.CRX_DATA || {};
    let folio = qs(".crx-folio-index-drawer");
    if (!folio) {
      folio = document.createElement("div");
      folio.className = "crx-folio-index-drawer";
      folio.setAttribute("aria-label", "Vault Directory Index");
      const dirLinks = (DATA.siteDirectory || [])
        .map(
          (item, i) => `
          <li>
            <a href="${escapeHtml(item.url)}" data-folio-url="${escapeHtml(item.url)}">
              ${escapeHtml(item.title)}
              <span>${String(i + 1).padStart(2, "0")}</span>
            </a>
          </li>`
        )
        .join("");

      folio.innerHTML = `
        <button type="button" class="crx-folio-close" aria-label="Close vault index">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
        </button>
        <div class="crx-stack-md" style="align-self:center">
          <span class="crx-eyebrow">COMPLETE VAULT FOLIO · 10 PAGES</span>
          <ul class="crx-folio-list">${dirLinks}</ul>
        </div>
        <div class="crx-card crx-foil-3d" style="align-self:center;padding:2rem">
          <span id="crx-folio-prev-badge" class="crx-mono" style="font-size:0.7rem;color:var(--accent-caramel)">§ 01 HOME</span>
          <div class="crx-work-media" style="margin-block:1rem;aspect-ratio:4/3">
            <img id="crx-folio-prev-img" class="crx-folio-preview-img" src="assets/images/work-photo-kyoto-arch.jpg" alt="Folio Plate Preview"/>
          </div>
          <h3 id="crx-folio-prev-title" class="crx-h3">CopyRightX Archival Vault</h3>
          <p id="crx-folio-prev-desc" class="crx-muted" style="font-size:0.88rem;margin-top:0.35rem">Editorial IP Vault &amp; 3D Embossed Seal across Geneva, London, Kyoto &amp; New York.</p>
          <div class="crx-row-wrap" style="margin-top:1.1rem">
            <a href="register.html" class="crx-btn crx-btn-sm crx-btn-primary">Register New Work</a>
            <a href="catalog.html" class="crx-btn crx-btn-sm crx-btn-outline">Explore Catalog</a>
          </div>
        </div>
      `;
      document.body.appendChild(folio);
    }

    const trigger = qs(".crx-index-trigger");
    const closeBtn = qs(".crx-folio-close", folio);
    const prevImg = qs("#crx-folio-prev-img", folio);
    const prevBadge = qs("#crx-folio-prev-badge", folio);
    const prevTitle = qs("#crx-folio-prev-title", folio);
    const prevDesc = qs("#crx-folio-prev-desc", folio);

    if (trigger) {
      if (!folio.hasAttribute("data-lenis-prevent")) folio.setAttribute("data-lenis-prevent", "");
      const setLock = (locked) => {
        if (typeof window.__crxLockScroll === "function") return window.__crxLockScroll(locked);
        document.documentElement.classList.toggle("crx-scroll-lock", locked);
        document.body.classList.toggle("crx-scroll-lock", locked);
      };
      const closeFolio = () => { folio.classList.remove("is-open"); setLock(false); };
      trigger.addEventListener("click", () => { folio.classList.add("is-open"); setLock(true); });
      if (closeBtn) closeBtn.addEventListener("click", closeFolio);
      qsa("a", folio).forEach((a) => a.addEventListener("click", closeFolio));
      folio.addEventListener("click", (e) => { if (e.target === folio) closeFolio(); });
      document.addEventListener("keydown", (e) => { if (e.key === "Escape" && folio.classList.contains("is-open")) closeFolio(); });
    }

    // Dynamic Hover Artwork Preview inside Sitemap
    qsa("[data-folio-url]", folio).forEach((link) => {
      link.addEventListener("mouseenter", () => {
        const url = link.dataset.folioUrl;
        const m = PAGE_META[url];
        if (!m) return;
        if (prevBadge) prevBadge.textContent = m.badge;
        if (prevDesc) prevDesc.textContent = m.hint;
        if (prevTitle) prevTitle.textContent = link.childNodes[0].textContent.trim();
        if (prevImg && prevImg.getAttribute("src") !== m.img) {
          prevImg.style.opacity = "0.2";
          setTimeout(() => {
            prevImg.src = m.img;
            prevImg.style.opacity = "1";
          }, 120);
        }
      });
    });

    // Right-Edge 6-Section Folio Progress Dots
    const sections = qsa("main > section.crx-section");
    if (sections.length === 6 && !qs(".crx-folio-rail")) {
      const rail = document.createElement("nav");
      rail.className = "crx-folio-rail";
      rail.setAttribute("aria-label", "Page section progress");
      rail.innerHTML = sections
        .map((_, idx) => `<button type="button" class="crx-folio-dot${idx === 0 ? " is-current" : ""}" data-sec-idx="${idx}" aria-label="Scroll to section ${idx + 1}" title="Folio 0${idx + 1}"></button>`)
        .join("");
      document.body.appendChild(rail);

      const dots = qsa(".crx-folio-dot", rail);
      dots.forEach((dot) =>
        dot.addEventListener("click", () => {
          const target = sections[parseInt(dot.dataset.secIdx, 10)];
          if (!target) return;
          if (window.__crxScrollTo) window.__crxScrollTo(target, -24);
          else target.scrollIntoView({ behavior: "smooth" });
        })
      );

      if ("IntersectionObserver" in window) {
        const obs = new IntersectionObserver(
          (entries) => {
            entries.forEach((en) => {
              if (en.isIntersecting) {
                const idx = sections.indexOf(en.target);
                if (idx >= 0) dots.forEach((d, di) => d.classList.toggle("is-current", di === idx));
              }
            });
          },
          { rootMargin: "-35% 0px -45% 0px" }
        );
        sections.forEach((s) => obs.observe(s));
      }
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initSplitWingNavbar();
    initThemeSegmentedToggle();
    initFolioSitemapDrawer();
  });
})();
