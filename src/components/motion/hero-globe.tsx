"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Interactive particle globe behind the hero portrait (Three.js).
 *
 * - Decorative only: aria-hidden, no pointer capture, page works without it.
 * - Three.js is loaded on demand after the page has painted, so it never
 *   delays the first render or the portrait (LCP).
 * - Skipped with prefers-reduced-motion or when WebGL is unavailable; the CSS
 *   orbit rings remain as the fallback.
 * - Renders only while on screen and while the tab is visible.
 */
export function HeroGlobe({ className }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let disposed = false;
    let cleanup = () => {};

    const start = async () => {
      const THREE = await import("three");
      if (disposed) return;

      let renderer: import("three").WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          alpha: true,
          antialias: false,
          powerPreference: "low-power",
        });
      } catch {
        return; // No WebGL: keep the CSS fallback.
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
      renderer.setClearColor(0x000000, 0);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      renderer.domElement.style.display = "block";
      host.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
      camera.position.z = 6;

      // Soft round sprite for every particle.
      const sprite = document.createElement("canvas");
      sprite.width = sprite.height = 64;
      const ctx = sprite.getContext("2d")!;
      const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, "rgba(255,255,255,1)");
      grad.addColorStop(0.35, "rgba(255,255,255,0.65)");
      grad.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 64, 64);
      const texture = new THREE.CanvasTexture(sprite);

      const small = host.clientWidth < 360;
      const violet = new THREE.Color("#7f27ff");
      const lavender = new THREE.Color("#c9b2ff");

      // Shell: points spread evenly over a sphere (Fibonacci lattice).
      const shellCount = small ? 700 : 1100;
      const shellPos = new Float32Array(shellCount * 3);
      const shellCol = new Float32Array(shellCount * 3);
      const golden = Math.PI * (3 - Math.sqrt(5));
      const radius = 1.62;
      const c = new THREE.Color();
      for (let i = 0; i < shellCount; i++) {
        const y = 1 - (i / (shellCount - 1)) * 2;
        const r = Math.sqrt(1 - y * y);
        const t = golden * i;
        shellPos.set([Math.cos(t) * r * radius, y * radius, Math.sin(t) * r * radius], i * 3);
        c.copy(violet).lerp(lavender, (y + 1) / 2);
        shellCol.set([c.r, c.g, c.b], i * 3);
      }
      const shellGeo = new THREE.BufferGeometry();
      shellGeo.setAttribute("position", new THREE.BufferAttribute(shellPos, 3));
      shellGeo.setAttribute("color", new THREE.BufferAttribute(shellCol, 3));
      const shellMat = new THREE.PointsMaterial({
        size: 0.05,
        map: texture,
        vertexColors: true,
        transparent: true,
        opacity: 0.85,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const shell = new THREE.Points(shellGeo, shellMat);

      // Tilted ring of particles, like an orbit.
      const ringCount = small ? 260 : 420;
      const ringPos = new Float32Array(ringCount * 3);
      for (let i = 0; i < ringCount; i++) {
        const a = (i / ringCount) * Math.PI * 2;
        const jitter = 1.9 + (Math.random() - 0.5) * 0.12;
        ringPos.set(
          [Math.cos(a) * jitter, (Math.random() - 0.5) * 0.05, Math.sin(a) * jitter],
          i * 3,
        );
      }
      const ringGeo = new THREE.BufferGeometry();
      ringGeo.setAttribute("position", new THREE.BufferAttribute(ringPos, 3));
      const ringMat = new THREE.PointsMaterial({
        size: 0.045,
        map: texture,
        color: lavender,
        transparent: true,
        opacity: 0.7,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const ring = new THREE.Points(ringGeo, ringMat);
      ring.rotation.set(1.15, 0, 0.35);

      const group = new THREE.Group();
      group.add(shell, ring);
      scene.add(group);

      // Size to the host element.
      const resize = () => {
        const { clientWidth: w, clientHeight: h } = host;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(host);

      // Gentle tilt toward the mouse.
      const target = { x: 0, y: 0 };
      const onPointer = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        target.y = (e.clientX / window.innerWidth - 0.5) * 0.6;
        target.x = (e.clientY / window.innerHeight - 0.5) * 0.4;
      };
      window.addEventListener("pointermove", onPointer, { passive: true });

      // Render only while visible.
      let onScreen = true;
      let frame = 0;
      let last = performance.now();
      const tick = (now: number) => {
        frame = 0;
        const dt = Math.min((now - last) / 1000, 0.05);
        last = now;
        shell.rotation.y += dt * 0.12;
        ring.rotation.z += dt * 0.08;
        group.rotation.x += (target.x - group.rotation.x) * 0.04;
        group.rotation.y += (target.y - group.rotation.y) * 0.04;
        renderer.render(scene, camera);
        schedule();
      };
      const schedule = () => {
        if (!frame && onScreen && !document.hidden) {
          last = performance.now();
          frame = requestAnimationFrame(tick);
        }
      };
      const io = new IntersectionObserver(([entry]) => {
        onScreen = !!entry?.isIntersecting;
        schedule();
      });
      io.observe(host);
      const onVisibility = () => schedule();
      document.addEventListener("visibilitychange", onVisibility);

      renderer.render(scene, camera);
      schedule();
      setReady(true);

      cleanup = () => {
        cancelAnimationFrame(frame);
        io.disconnect();
        ro.disconnect();
        window.removeEventListener("pointermove", onPointer);
        document.removeEventListener("visibilitychange", onVisibility);
        shellGeo.dispose();
        ringGeo.dispose();
        shellMat.dispose();
        ringMat.dispose();
        texture.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    };

    // Wait until the browser is idle so the first paint is never delayed.
    // (Safari has no requestIdleCallback, so fall back to a short timeout.)
    const hasIdle = typeof window.requestIdleCallback === "function";
    const handle = hasIdle
      ? window.requestIdleCallback(() => void start(), { timeout: 1500 })
      : globalThis.setTimeout(() => void start(), 300);

    return () => {
      disposed = true;
      if (hasIdle) window.cancelIdleCallback(handle as number);
      else globalThis.clearTimeout(handle);
      cleanup();
    };
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      data-ready={ready || undefined}
      className={`pointer-events-none opacity-0 transition-opacity duration-1000 data-[ready]:opacity-100 ${className ?? ""}`}
    />
  );
}
