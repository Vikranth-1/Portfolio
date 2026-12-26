/* ==========================================================================
   VIKRANTH V — ULTRA-FAST ISOMETRIC MICRO-CUBE LATTICE (OFFSCREEN CACHED)
   1. Renders static resting lattice ONCE to an offscreen canvas.
   2. Only updates & redraws cubes inside the cursor's bounding box + active trail.
   3. Zero shadowBlur per frame — uses fast double-stroke bloom for locked 60fps.
   ========================================================================== */

(function () {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function getAccentRGB() {
    const raw = getComputedStyle(document.documentElement).getPropertyValue('--accent-rgb').trim();
    return raw || '59, 130, 246';
  }

  function isLightMode() {
    return document.documentElement.getAttribute('data-theme') === 'light';
  }

  function initIsometricLattice() {
    let canvas = document.getElementById('ambient-canvas');
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.id = 'ambient-canvas';
      canvas.setAttribute('aria-hidden', 'true');
      document.body.prepend(canvas);
    }

    const ctx = canvas.getContext('2d');
    const baseCanvas = document.createElement('canvas');
    const bctx = baseCanvas.getContext('2d');

    let w = 0, h = 0, dpr = 1;
    let cols = 0, rows = 0;
    let mouseX = -9999, mouseY = -9999;
    let accent = getAccentRGB();
    let light = isLightMode();

    // Active glowing cubes: key -> { row, col, cx, cy, val }
    const active = new Map();

    // Ultra-fine micro isometric cubes
    const R = window.innerWidth < 768 ? 10 : 12;
    const SQ3 = Math.sqrt(3);
    const DX = R * SQ3;
    const DY = R * 1.5;
    const halfW = DX / 2;
    const halfH = R * 0.5;
    const GLOW_RADIUS = window.innerWidth < 768 ? 78 : 118;

    function centerOf(row, col) {
      return {
        cx: col * DX + ((row & 1) ? halfW : 0),
        cy: row * DY
      };
    }

    function renderBaseLattice() {
      accent = getAccentRGB();
      light = isLightMode();
      bctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      bctx.clearRect(0, 0, w, h);

      // Batch ALL resting outer outlines into a single path
      bctx.beginPath();
      for (let r = -1; r < rows; r++) {
        const ox = (r & 1) ? halfW : 0;
        const cy = r * DY;
        for (let c = -1; c < cols; c++) {
          const cx = c * DX + ox;
          bctx.moveTo(cx, cy - R);
          bctx.lineTo(cx + halfW, cy - halfH);
          bctx.lineTo(cx + halfW, cy + halfH);
          bctx.lineTo(cx, cy + R);
          bctx.lineTo(cx - halfW, cy + halfH);
          bctx.lineTo(cx - halfW, cy - halfH);
          bctx.closePath();
        }
      }
      bctx.strokeStyle = light ? 'rgba(9, 9, 11, 0.045)' : 'rgba(255, 255, 255, 0.032)';
      bctx.lineWidth = 0.5;
      bctx.stroke();

      // Batch ALL resting inner Y-seams into a single path
      bctx.beginPath();
      for (let r = -1; r < rows; r++) {
        const ox = (r & 1) ? halfW : 0;
        const cy = r * DY;
        for (let c = -1; c < cols; c++) {
          const cx = c * DX + ox;
          bctx.moveTo(cx, cy);
          bctx.lineTo(cx - halfW, cy - halfH);
          bctx.moveTo(cx, cy);
          bctx.lineTo(cx + halfW, cy - halfH);
          bctx.moveTo(cx, cy);
          bctx.lineTo(cx, cy + R);
        }
      }
      bctx.strokeStyle = `rgba(${accent}, 0.08)`;
      bctx.lineWidth = 0.55;
      bctx.stroke();
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5); // cap DPR for speed on high-DPI laptops
      w = window.innerWidth;
      h = window.innerHeight;
      cols = Math.ceil(w / DX) + 2;
      rows = Math.ceil(h / DY) + 2;

      canvas.width = w * dpr;
      canvas.height = h * dpr;
      baseCanvas.width = w * dpr;
      baseCanvas.height = h * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      active.clear();
      renderBaseLattice();
      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(baseCanvas, 0, 0, w, h);
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });

    // Rebuild cached lattice only when theme or accent changes
    const observer = new MutationObserver(() => {
      renderBaseLattice();
      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(baseCanvas, 0, 0, w, h);
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme', 'data-accent']
    });

    function drawLitCube(cx, cy, glow) {
      const tx = cx,          ty = cy - R;
      const trx = cx + halfW, try_ = cy - halfH;
      const brx = cx + halfW, bry = cy + halfH;
      const bx = cx,          by = cy + R;
      const blx = cx - halfW, bly = cy + halfH;
      const tlx = cx - halfW, tly = cy - halfH;

      const faceBoost = glow * (light ? 0.16 : 0.22);

      // Top face
      ctx.fillStyle = light
        ? `rgba(${accent}, ${(faceBoost * 0.95).toFixed(3)})`
        : `rgba(255, 255, 255, ${(glow * 0.065).toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(trx, try_);
      ctx.lineTo(cx, cy);
      ctx.lineTo(tlx, tly);
      ctx.closePath();
      ctx.fill();

      // Left face
      ctx.fillStyle = `rgba(${accent}, ${(faceBoost * 0.65).toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(tlx, tly);
      ctx.lineTo(cx, cy);
      ctx.lineTo(bx, by);
      ctx.lineTo(blx, bly);
      ctx.closePath();
      ctx.fill();

      // Right face
      ctx.fillStyle = `rgba(${accent}, ${(faceBoost * 0.35).toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(trx, try_);
      ctx.lineTo(brx, bry);
      ctx.lineTo(bx, by);
      ctx.lineTo(cx, cy);
      ctx.closePath();
      ctx.fill();

      // Fast fake-bloom outer glow stroke (no shadowBlur!)
      if (glow > 0.2) {
        ctx.strokeStyle = `rgba(${accent}, ${(glow * 0.28).toFixed(3)})`;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(cx, cy); ctx.lineTo(tlx, tly);
        ctx.moveTo(cx, cy); ctx.lineTo(trx, try_);
        ctx.moveTo(cx, cy); ctx.lineTo(bx, by);
        ctx.stroke();
      }

      // Crisp bright inner Y-seam
      ctx.strokeStyle = `rgba(${accent}, ${(0.14 + glow * 0.86).toFixed(3)})`;
      ctx.lineWidth = 0.6 + glow * 0.7;
      ctx.beginPath();
      ctx.moveTo(cx, cy); ctx.lineTo(tlx, tly);
      ctx.moveTo(cx, cy); ctx.lineTo(trx, try_);
      ctx.moveTo(cx, cy); ctx.lineTo(bx, by);
      ctx.stroke();
    }

    let rafId = null;

    function startLoop() {
      if (rafId || prefersReduced) return;
      rafId = requestAnimationFrame(tick);
    }

    function tick() {
      rafId = null;

      // Only scan the tiny bounding box around the cursor (O(1), not O(all cubes)!)
      if (mouseX > -9000) {
        const rMin = Math.max(-1, Math.floor((mouseY - GLOW_RADIUS) / DY));
        const rMax = Math.min(rows - 1, Math.ceil((mouseY + GLOW_RADIUS) / DY));
        const cMin = Math.max(-1, Math.floor((mouseX - GLOW_RADIUS) / DX) - 1);
        const cMax = Math.min(cols - 1, Math.ceil((mouseX + GLOW_RADIUS) / DX) + 1);

        for (let r = rMin; r <= rMax; r++) {
          for (let c = cMin; c <= cMax; c++) {
            const { cx, cy } = centerOf(r, c);
            const dist = Math.hypot(cx - mouseX, cy - mouseY);
            if (dist < GLOW_RADIUS) {
              const target = Math.pow(1 - dist / GLOW_RADIUS, 1.6);
              const key = `${r}_${c}`;
              const entry = active.get(key);
              if (entry) {
                if (target > entry.val) {
                  entry.val += (target - entry.val) * 0.09; // smooth slow bloom
                }
                entry.hit = true;
              } else {
                active.set(key, { cx, cy, val: target * 0.09, hit: true });
              }
            }
          }
        }
      }

      // Draw cached static background in 1 single GPU blit
      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(baseCanvas, 0, 0, w, h);

      // Update & draw ONLY currently lit cubes
      for (const [key, entry] of active) {
        if (!entry.hit) {
          entry.val *= 0.972; // long graceful lingering trail
        }
        entry.hit = false;

        if (entry.val <= 0.008) {
          active.delete(key);
          continue;
        }
        drawLitCube(entry.cx, entry.cy, entry.val);
      }

      // Keep running only while trail is fading or cursor is active inside viewport
      if (active.size > 0) {
        rafId = requestAnimationFrame(tick);
      }
    }

    window.addEventListener('pointermove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      startLoop();
    }, { passive: true });

    window.addEventListener('pointerleave', () => {
      mouseX = -9999;
      mouseY = -9999;
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && active.size > 0) {
        startLoop();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', initIsometricLattice);
})();
