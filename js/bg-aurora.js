/* ==========================================================================
   CopyRightX — WebGL2 FBM Liquid Silk Shader & Sacred Compass Overlay
   Pure Vanilla WebGL2 + 2D Vector Layer (Zero External Shader Dependencies)
   ========================================================================== */

(function () {
  "use strict";

  let cachedScrollY = window.scrollY || 0;
  let cachedMaxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);

  function refreshScrollMetrics() {
    cachedScrollY = window.scrollY || 0;
    cachedMaxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
  }

  window.addEventListener("scroll", () => { cachedScrollY = window.scrollY || 0; }, { passive: true });
  window.addEventListener("resize", refreshScrollMetrics, { passive: true });
  if ("ResizeObserver" in window && document.body) {
    try { new ResizeObserver(refreshScrollMetrics).observe(document.body); } catch (e) {}
  }

  function initWebGLSilkShader() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;

    let canvas = document.querySelector(".crx-webgl-bg");
    if (!canvas) {
      canvas = document.createElement("canvas");
      canvas.className = "crx-webgl-bg";
      canvas.setAttribute("aria-hidden", "true");
      document.body.prepend(canvas);
    }

    const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, powerPreference: "low-power" })
      || canvas.getContext("webgl", { alpha: false, antialias: false });
    if (!gl) return false;

    const vsSource = `
      attribute vec2 a_pos;
      void main() {
        gl_Position = vec4(a_pos, 0.0, 1.0);
      }
    `;

    const fsSource = `
      precision highp float;
      uniform vec2 u_res;
      uniform float u_time;
      uniform vec2 u_mouse;
      uniform float u_scroll;
      uniform float u_dark;

      float hash(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        float a = hash(i);
        float b = hash(i + vec2(1.0, 0.0));
        float c = hash(i + vec2(0.0, 1.0));
        float d = hash(i + vec2(1.0, 1.0));
        return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
        for (int i = 0; i < 3; i++) {
          v += a * noise(p);
          p = rot * p * 2.02;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec2 uv = gl_FragCoord.xy / u_res.xy;
        float aspect = u_res.x / max(u_res.y, 1.0);
        vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);
        vec2 m = vec2((u_mouse.x - 0.5) * aspect, (1.0 - u_mouse.y) - 0.5);

        float t = u_time * 0.28;
        float distMouse = length(p - m);
        vec2 ripple = normalize(p - m + 0.0001) * exp(-distMouse * 3.6) * 0.14;

        vec2 coord = p * 1.85 + vec2(0.0, -u_scroll * 0.42) + ripple;

        vec2 q = vec2(
          fbm(coord + vec2(0.0, t * 0.65)),
          fbm(coord + vec2(5.2, -t * 0.5))
        );

        vec2 r = vec2(
          fbm(coord + 2.4 * q + vec2(1.7, 9.2) + 0.18 * t),
          fbm(coord + 2.4 * q + vec2(8.3, 2.8) - 0.15 * t)
        );

        float f = fbm(coord + 2.1 * r);
        float ridge = smoothstep(0.28, 0.82, f);
        float sheen = pow(clamp(dot(q, r), 0.0, 1.0), 1.6);
        float contourPhase = fract(f * 5.2 - u_time * 0.07);
        float contourLine = 1.0 - smoothstep(0.0, 0.036, abs(contourPhase - 0.5));

        // Light Palette: Warm Oat Parchment + Botanical Pistachio + Caramel Silk Foil
        vec3 lBase = vec3(0.953, 0.937, 0.894);     // #F3EFE4
        vec3 lSage = vec3(0.715, 0.840, 0.742);     // Soft Pistachio Veil
        vec3 lCaramel = vec3(0.870, 0.655, 0.435);  // Warm Caramel Silk
        vec3 lCream = vec3(0.992, 0.980, 0.952);    // Highlight Cream

        vec3 colLight = mix(lBase, lSage, smoothstep(0.22, 0.74, ridge) * 0.65);
        colLight = mix(colLight, lCaramel, smoothstep(0.40, 0.95, sheen) * 0.52);
        colLight = mix(colLight, lCream, smoothstep(0.62, 0.95, f) * 0.42);
        colLight = mix(colLight, lCaramel * 0.96, contourLine * 0.16);

        // Dark Palette: Obsidian Forest + Emerald Mist + Luminous Pistachio + Champagne Caramel
        vec3 dBase = vec3(0.027, 0.043, 0.035);     // #070B09
        vec3 dEmerald = vec3(0.086, 0.190, 0.140);  // Deep Forest Jade
        vec3 dPistachio = vec3(0.55, 0.85, 0.24);   // Luminous Pistachio
        vec3 dChampagne = vec3(0.898, 0.725, 0.514);// Champagne Gold

        vec3 colDark = mix(dBase, dEmerald, smoothstep(0.20, 0.76, ridge) * 0.85);
        colDark = mix(colDark, dPistachio, smoothstep(0.55, 0.95, sheen) * 0.24);
        colDark = mix(colDark, dChampagne, smoothstep(0.58, 0.95, r.x * r.y * 2.2) * 0.28);
        colDark += mix(dPistachio * 0.07, dChampagne * 0.08, ridge) * contourLine;

        // Soft pointer illumination glow
        float pointerGlow = exp(-distMouse * 3.8);
        colLight += vec3(0.09, 0.068, 0.035) * pointerGlow;
        colDark += vec3(0.08, 0.11, 0.055) * pointerGlow;

        vec3 finalCol = mix(colLight, colDark, u_dark);
        gl_FragColor = vec4(finalCol, 1.0);
      }
    `;

    function compile(type, src) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        gl.deleteShader(s);
        return null;
      }
      return s;
    }

    const vs = compile(gl.VERTEX_SHADER, vsSource);
    const fs = compile(gl.FRAGMENT_SHADER, fsSource);
    if (!vs || !fs) return false;

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false;

    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);

    const locPos = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(locPos);
    gl.vertexAttribPointer(locPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "u_res");
    const uTime = gl.getUniformLocation(prog, "u_time");
    const uMouse = gl.getUniformLocation(prog, "u_mouse");
    const uScroll = gl.getUniformLocation(prog, "u_scroll");
    const uDark = gl.getUniformLocation(prog, "u_dark");

    function resize() {
      const scale = Math.min(window.devicePixelRatio || 1, 1.25);
      canvas.width = Math.max(320, Math.floor(window.innerWidth * scale * 0.42));
      canvas.height = Math.max(200, Math.floor(window.innerHeight * scale * 0.42));
      gl.viewport(0, 0, canvas.width, canvas.height);
    }
    resize();
    window.addEventListener("resize", resize);

    let mx = 0.5, my = 0.4, smx = 0.5, smy = 0.4;
    let darkLerp = document.documentElement.getAttribute("data-theme") === "dark" ? 1 : 0;

    window.addEventListener(
      "pointermove",
      (e) => {
        mx = e.clientX / Math.max(window.innerWidth, 1);
        my = e.clientY / Math.max(window.innerHeight, 1);
      },
      { passive: true }
    );

    const startTime = performance.now();

    function render(now) {
      if (!document.hidden) {
        const t = (now - startTime) * 0.001;
        smx += (mx - smx) * 0.06;
        smy += (my - smy) * 0.06;
        const targetDark = document.documentElement.getAttribute("data-theme") === "dark" ? 1 : 0;
        darkLerp += (targetDark - darkLerp) * 0.08;

        const scrollRatio = cachedScrollY / cachedMaxScroll;

        gl.uniform2f(uRes, canvas.width, canvas.height);
        gl.uniform1f(uTime, t);
        gl.uniform2f(uMouse, smx, smy);
        gl.uniform1f(uScroll, scrollRatio);
        gl.uniform1f(uDark, darkLerp);

        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }
      requestAnimationFrame(render);
    }

    requestAnimationFrame(render);
    return true;
  }

  function initSacredCompassOverlay() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let canvas = document.querySelector(".crx-bg-canvas");
    if (!canvas) {
      canvas = document.createElement("canvas");
      canvas.className = "crx-bg-canvas";
      canvas.setAttribute("aria-hidden", "true");
      document.body.prepend(canvas);
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = window.innerWidth, h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.35);

    function resize() {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    let px = w * 0.5, py = h * 0.4, spx = px, spy = py;
    window.addEventListener("pointermove", (e) => { px = e.clientX; py = e.clientY; }, { passive: true });

    const embers = Array.from({ length: 28 }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.32,
      vy: -0.22 - Math.random() * 0.36,
      r: 1.2 + Math.random() * 2.4,
      gold: i % 2 === 0,
      cross: i % 6 === 0,
      a: 0.28 + Math.random() * 0.5
    }));

    const ribbonConfigs = [
      { yBase: 0.24, amp: 56, freq: 0.0021, speed: 1.05 },
      { yBase: 0.50, amp: 70, freq: 0.0016, speed: -0.85 },
      { yBase: 0.76, amp: 50, freq: 0.0025, speed: 0.72 }
    ];
    let ptBuf = new Float32Array(256);

    let tick = 0;

    function loop() {
      if (document.hidden) { requestAnimationFrame(loop); return; }
      tick += 0.015;
      spx += (px - spx) * 0.06;
      spy += (py - spy) * 0.06;

      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      const scrollNorm = cachedScrollY * 0.0014;
      const pyOffset = (spy / Math.max(h, 1) - 0.5) * 44;

      ctx.clearRect(0, 0, w, h);

      // Luminous Pointer Silk Halo
      const halo = ctx.createRadialGradient(spx, spy, 6, spx, spy, Math.max(w, h) * 0.34);
      if (isDark) {
        halo.addColorStop(0, "rgba(163, 230, 53, 0.11)");
        halo.addColorStop(0.45, "rgba(229, 185, 131, 0.075)");
        halo.addColorStop(1, "rgba(7, 11, 9, 0)");
      } else {
        halo.addColorStop(0, "rgba(228, 180, 125, 0.22)");
        halo.addColorStop(0.48, "rgba(127, 182, 133, 0.14)");
        halo.addColorStop(1, "rgba(243, 239, 228, 0)");
      }
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, w, h);

      // Flowing Multi-Layered Botanical Silk Veil Ribbons (Zero-Allocation Buffer)
      const step = 36;
      const count = Math.ceil((w + 64) / step) + 1;
      if (ptBuf.length < count * 2) ptBuf = new Float32Array(count * 2);

      for (let idx = 0; idx < ribbonConfigs.length; idx++) {
        const rb = ribbonConfigs[idx];
        const stroke =
          idx === 0
            ? (isDark ? "rgba(163, 230, 53, 0.24)" : "rgba(33, 61, 47, 0.17)")
            : idx === 1
              ? (isDark ? "rgba(229, 185, 131, 0.28)" : "rgba(200, 138, 75, 0.25)")
              : (isDark ? "rgba(163, 201, 168, 0.20)" : "rgba(33, 61, 47, 0.13)");
        const fillTop =
          idx === 0
            ? (isDark ? "rgba(163, 230, 53, 0.05)" : "rgba(127, 182, 133, 0.08)")
            : idx === 1
              ? (isDark ? "rgba(229, 185, 131, 0.055)" : "rgba(228, 180, 125, 0.08)")
              : (isDark ? "rgba(32, 57, 43, 0.06)" : "rgba(163, 201, 168, 0.06)");

        let n = 0;
        for (let x = -24; x <= w + step; x += step) {
          const wave =
            Math.sin(x * rb.freq + tick * rb.speed + scrollNorm * (idx + 1.15)) * rb.amp +
            Math.cos(x * rb.freq * 0.55 - tick * 0.65 + idx * 1.4) * (rb.amp * 0.45);
          ptBuf[n++] = x;
          ptBuf[n++] = h * rb.yBase + wave + pyOffset * (0.28 + idx * 0.12);
        }

        ctx.beginPath();
        ctx.moveTo(ptBuf[0], ptBuf[1]);
        for (let k = 2; k < n; k += 2) ctx.lineTo(ptBuf[k], ptBuf[k + 1]);
        ctx.lineTo(w + 32, h + 24);
        ctx.lineTo(-24, h + 24);
        ctx.closePath();
        ctx.fillStyle = fillTop;
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(ptBuf[0], ptBuf[1]);
        for (let k = 2; k < n; k += 2) ctx.lineTo(ptBuf[k], ptBuf[k + 1]);
        ctx.strokeStyle = stroke;
        ctx.lineWidth = 1.35;
        ctx.stroke();
      }

      // Primary Architectural Compass (Upper-Right)
      const ox = w * 0.84 + (spx / Math.max(w, 1) - 0.5) * 36;
      const oy = h * 0.27 + (spy / Math.max(h, 1) - 0.5) * 36;
      const rad = Math.min(w, h) * 0.26;

      ctx.save();
      ctx.translate(ox, oy);
      ctx.rotate(tick * 0.16 + scrollNorm * 0.55);

      ctx.beginPath();
      ctx.arc(0, 0, rad, 0, Math.PI * 1.65);
      ctx.strokeStyle = isDark ? "rgba(229, 185, 131, 0.25)" : "rgba(200, 138, 75, 0.28)";
      ctx.lineWidth = 1.25;
      ctx.setLineDash([4, 9]);
      ctx.stroke();

      ctx.setLineDash([]);
      for (let d = 0; d < 24; d++) {
        const ang = (d / 24) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(ang) * (rad - 6), Math.sin(ang) * (rad - 6));
        ctx.lineTo(Math.cos(ang) * (rad + 5), Math.sin(ang) * (rad + 5));
        ctx.strokeStyle = isDark ? "rgba(163, 230, 53, 0.24)" : "rgba(33, 61, 47, 0.20)";
        ctx.lineWidth = d % 3 === 0 ? 1.45 : 0.75;
        ctx.stroke();
      }

      ctx.rotate(-tick * 0.30);
      ctx.beginPath();
      ctx.arc(0, 0, rad * 0.68, 0, Math.PI * 1.35);
      ctx.strokeStyle = isDark ? "rgba(163, 230, 53, 0.22)" : "rgba(33, 61, 47, 0.20)";
      ctx.lineWidth = 1.1;
      ctx.setLineDash([2, 6]);
      ctx.stroke();
      ctx.restore();

      // Counter-Balance Meridian Ring (Lower-Left)
      const lx = w * 0.14 - (spx / Math.max(w, 1) - 0.5) * 24;
      const ly = h * 0.78 - (spy / Math.max(h, 1) - 0.5) * 24;
      const lRad = Math.min(w, h) * 0.18;
      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate(-tick * 0.14 - scrollNorm * 0.42);
      ctx.beginPath();
      ctx.arc(0, 0, lRad, 0, Math.PI * 1.4);
      ctx.strokeStyle = isDark ? "rgba(229, 185, 131, 0.18)" : "rgba(200, 138, 75, 0.22)";
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 8]);
      ctx.stroke();
      ctx.restore();

      // Luminous Silk Filaments & Embers
      for (let i = 0; i < embers.length; i++) {
        const e = embers[i];
        e.x += e.vx;
        e.y += e.vy;
        const dx = e.x - spx, dy = e.y - spy, md = Math.hypot(dx, dy);
        if (md < 140 && md > 1) {
          e.x += (dx / md) * 0.85;
          e.y += (dy / md) * 0.85;
        }
        if (e.y < -20) { e.y = h + 20; e.x = Math.random() * w; }
        if (e.x < -20) e.x = w + 20;
        if (e.x > w + 20) e.x = -20;

        const twinkle = 0.72 + Math.sin(tick * 2.2 + i) * 0.28;

        for (let j = i + 1; j < embers.length; j++) {
          const n = embers[j];
          const dist = Math.hypot(e.x - n.x, e.y - n.y);
          if (dist < 145) {
            const alpha = (1 - dist / 145) * (isDark ? 0.18 : 0.15) * twinkle;
            ctx.beginPath();
            ctx.moveTo(e.x, e.y);
            ctx.lineTo(n.x, n.y);
            ctx.strokeStyle = isDark ? `rgba(163, 230, 53, ${alpha})` : `rgba(33, 61, 47, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        if (e.cross) {
          ctx.strokeStyle = isDark ? `rgba(229, 185, 131, ${e.a * 0.75 * twinkle})` : `rgba(200, 138, 75, ${e.a * 0.78 * twinkle})`;
          ctx.lineWidth = 1.15;
          ctx.beginPath();
          ctx.moveTo(e.x - 4.5, e.y); ctx.lineTo(e.x + 4.5, e.y);
          ctx.moveTo(e.x, e.y - 4.5); ctx.lineTo(e.x, e.y + 4.5);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
          ctx.fillStyle = e.gold
            ? (isDark ? `rgba(229, 185, 131, ${e.a * 0.72 * twinkle})` : `rgba(200, 138, 75, ${e.a * 0.72 * twinkle})`)
            : (isDark ? `rgba(163, 230, 53, ${e.a * 0.62 * twinkle})` : `rgba(33, 61, 47, ${e.a * 0.48 * twinkle})`);
          ctx.fill();
        }
      }

      requestAnimationFrame(loop);
    }

    requestAnimationFrame(loop);
  }

  document.addEventListener("DOMContentLoaded", () => {
    refreshScrollMetrics();
    initWebGLSilkShader();
    initSacredCompassOverlay();
  });
})();
