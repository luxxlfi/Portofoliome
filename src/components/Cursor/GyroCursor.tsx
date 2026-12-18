import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

/**
 * Kursor panah yang berputar mengikuti arah gerak (spring), memanjang saat
 * bergerak cepat, membesar di atas link/tombol, mengecil saat ditekan, dan
 * memancarkan ring ripple saat klik. Di layar sentuh panahnya tidak dirender,
 * hanya ripple di titik tap. Nonaktif total bila prefers-reduced-motion aktif.
 */

const CONFIG = {
  color: "#ffffff",
  outlineColor: "#111111",
  outlineWidth: 2,
  size: 26, // panjang panah dari ujung ke sayap (px)
  restAngle: -45, // sudut diam, derajat searah jarum jam dari arah atas
  settle: 0.6, // detik mempertahankan arah setelah berhenti
  stiffness: 90, // kekakuan spring rotasi (lebih kecil = belok lebih pelan)
  damping: 17, // redaman spring (mendekati kritis agar hampir tanpa goyang)
  directionSmoothing: 0.18, // 0-1, makin kecil makin halus arah geraknya
  minMoveDistance: 3, // px, gerakan lebih kecil dari ini diabaikan
  maxStretch: 0.25,
  hoverScale: 1.35,
  pressScale: 0.8,
  rippleSize: 56,
};

const HOVER_SELECTOR =
  'a, button, [role="button"], input[type="submit"], [data-cursor-hover]';

function shortestAngleDiff(from: number, to: number) {
  return ((((to - from) % 360) + 540) % 360) - 180;
}

type CursorMode = "off" | "touch" | "pointer";

function detectMode(): CursorMode {
  if (typeof window === "undefined") return "off";
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return "off";
  }
  return window.matchMedia("(pointer: fine)").matches ? "pointer" : "touch";
}

export default function GyroCursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const arrowRef = useRef<HTMLDivElement>(null);
  // Ditentukan sekali saat mount, sehingga DOM panah sudah ada ketika effect jalan.
  const [mode] = useState<CursorMode>(detectMode);

  useEffect(() => {
    if (mode === "off") return;
    const finePointer = mode === "pointer";

    const spawnRipple = (x: number, y: number) => {
      const ring = document.createElement("div");
      ring.className = "gyro-ripple";
      ring.style.left = `${x}px`;
      ring.style.top = `${y}px`;
      ring.style.width = `${CONFIG.rippleSize}px`;
      ring.style.height = `${CONFIG.rippleSize}px`;
      ring.style.borderColor = CONFIG.color;
      document.body.appendChild(ring);
      gsap.fromTo(
        ring,
        { scale: 0.15, opacity: 0.9 },
        {
          scale: 1,
          opacity: 0,
          duration: 0.55,
          ease: "power2.out",
          onComplete: () => ring.remove(),
        },
      );
    };

    // --- Perangkat sentuh saja: ripple di titik tap, tanpa panah ---
    if (!finePointer) {
      const onTouchDown = (e: PointerEvent) => {
        if (e.pointerType === "touch") spawnRipple(e.clientX, e.clientY);
      };
      window.addEventListener("pointerdown", onTouchDown, { capture: true });
      return () => {
        window.removeEventListener("pointerdown", onTouchDown, {
          capture: true,
        });
      };
    }

    // --- Mouse / trackpad: kursor panah ---
    const root = rootRef.current;
    const arrow = arrowRef.current;
    if (!root || !arrow) return;
    document.documentElement.classList.add("custom-cursor");

    const state = {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
      lastX: 0,
      lastY: 0,
      lastMoveTime: 0,
      speed: 0,
      dirX: 0,
      dirY: -1,
      headingTarget: CONFIG.restAngle,
      angle: CONFIG.restAngle,
      angleVel: 0,
      stretch: 0,
      scale: 1,
      scaleTarget: 1,
      hovering: false,
      pressing: false,
      visible: false,
      touchActive: false,
    };

    const setVisible = (v: boolean) => {
      if (state.visible === v) return;
      state.visible = v;
      gsap.to(root, { opacity: v ? 1 : 0, duration: 0.18, overwrite: true });
    };

    const updateScaleTarget = () => {
      state.scaleTarget = state.pressing
        ? CONFIG.pressScale
        : state.hovering
          ? CONFIG.hoverScale
          : 1;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        state.touchActive = true;
        setVisible(false);
        return;
      }
      state.touchActive = false;

      const now = performance.now();
      const dx = e.clientX - state.lastX;
      const dy = e.clientY - state.lastY;
      const dt = Math.max(now - state.lastMoveTime, 1) / 1000;
      const dist = Math.hypot(dx, dy);

      if (state.lastMoveTime > 0 && dist > CONFIG.minMoveDistance) {
        // Haluskan vektor arah agar getaran kecil tangan tidak memutar panah.
        const k = CONFIG.directionSmoothing;
        state.dirX += (dx / dist - state.dirX) * k;
        state.dirY += (dy / dist - state.dirY) * k;
        state.headingTarget =
          (Math.atan2(state.dirX, -state.dirY) * 180) / Math.PI;
        state.speed = dist / dt;
      }

      state.x = e.clientX;
      state.y = e.clientY;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
      state.lastMoveTime = now;

      const target = e.target as Element | null;
      state.hovering = !!target?.closest?.(HOVER_SELECTOR);
      updateScaleTarget();
      setVisible(true);
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        spawnRipple(e.clientX, e.clientY);
        return;
      }
      state.pressing = true;
      updateScaleTarget();
    };

    const onUp = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      state.pressing = false;
      updateScaleTarget();
      spawnRipple(e.clientX, e.clientY);
    };

    const onLeaveWindow = (e: MouseEvent) => {
      if (!e.relatedTarget) setVisible(false);
    };
    const onBlur = () => setVisible(false);

    const tick = () => {
      const dt = Math.min(gsap.ticker.deltaRatio(60) / 60, 0.05);
      const now = performance.now();

      // Setelah berhenti sejenak, kembali ke sudut diam.
      if (now - state.lastMoveTime > CONFIG.settle * 1000) {
        state.headingTarget = CONFIG.restAngle;
        state.speed = 0;
        const rest = (CONFIG.restAngle * Math.PI) / 180;
        state.dirX = Math.sin(rest);
        state.dirY = -Math.cos(rest);
      }

      // Spring rotasi dengan jalur sudut terpendek.
      const diff = shortestAngleDiff(state.angle, state.headingTarget);
      state.angleVel +=
        (diff * CONFIG.stiffness - state.angleVel * CONFIG.damping) * dt;
      state.angle += state.angleVel * dt;

      // Stretch mengikuti kecepatan, dihaluskan.
      const stretchTarget = Math.min(state.speed / 3200, CONFIG.maxStretch);
      state.stretch += (stretchTarget - state.stretch) * Math.min(dt * 10, 1);
      state.speed *= 0.88;

      // Skala hover/press, dihaluskan.
      state.scale += (state.scaleTarget - state.scale) * Math.min(dt * 16, 1);

      const sy = state.scale * (1 + state.stretch);
      const sx = state.scale * (1 - state.stretch * 0.45);

      root.style.transform = `translate3d(${state.x}px, ${state.y}px, 0)`;
      arrow.style.transform = `rotate(${state.angle}deg) scale(${sx}, ${sy})`;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { capture: true });
    window.addEventListener("pointerup", onUp, { capture: true });
    document.addEventListener("mouseout", onLeaveWindow);
    window.addEventListener("blur", onBlur);
    gsap.ticker.add(tick);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown, { capture: true });
      window.removeEventListener("pointerup", onUp, { capture: true });
      document.removeEventListener("mouseout", onLeaveWindow);
      window.removeEventListener("blur", onBlur);
      gsap.ticker.remove(tick);
      document.documentElement.classList.remove("custom-cursor");
    };
  }, [mode]);

  if (mode !== "pointer") return null;

  const w = CONFIG.size;
  const h = CONFIG.size * 1.15;

  return (
    <div ref={rootRef} className="gyro-cursor" aria-hidden="true">
      <div ref={arrowRef} className="gyro-cursor__arrow">
        {/* Ujung panah tepat di (0,0) = posisi pointer. */}
        <svg
          width={w}
          height={h}
          viewBox="-12 -2 24 28"
          style={{
            position: "absolute",
            left: -w / 2,
            top: (-2 / 28) * h,
            overflow: "visible",
          }}
        >
          <path
            d="M0 0 L9 22 L0 16.5 L-9 22 Z"
            fill={CONFIG.color}
            stroke={CONFIG.outlineColor}
            strokeWidth={CONFIG.outlineWidth}
            strokeLinejoin="round"
            paintOrder="stroke"
          />
        </svg>
      </div>
    </div>
  );
}
