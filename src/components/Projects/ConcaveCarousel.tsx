import {
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type Ref,
} from "react";
import gsap from "gsap";

/**
 * Galeri melengkung: panel gambar tersusun di permukaan silinder yang
 * mengelilingi penonton. Panel tengah aktif, sisi kiri-kanan meredup.
 * Dirender dengan CSS 3D transform (tanpa canvas), animasi dengan GSAP.
 */

export interface ConcaveItem {
  src: string;
  alt: string;
}

export interface ConcaveCarouselHandle {
  next: () => void;
  prev: () => void;
  goTo: (index: number) => void;
}

interface ConcaveCarouselProps {
  items: ConcaveItem[];
  ref?: Ref<ConcaveCarouselHandle>;
  startIndex?: number;
  /** Lebar / tinggi panel. */
  aspect?: number;
  /** 0 = strip datar, 1 = drum rapat. */
  curvature?: number;
  /** Seberapa redup panel di pinggir, 0-1. */
  dim?: number;
  /** Kecepatan drift otomatis dalam panel per detik. 0 = mati. */
  autoplaySpeed?: number;
  /** Seberapa jauh flick membawa galeri, 0-1. */
  inertia?: number;
  onIndexChange?: (index: number) => void;
  className?: string;
}

const GAP = 18;
const MAX_VISIBLE_OFFSET = 2.6;

function wrapOffset(offset: number, n: number) {
  let o = ((offset % n) + n) % n;
  if (o > n / 2) o -= n;
  return o;
}

export default function ConcaveCarousel({
  items,
  ref,
  startIndex = 0,
  aspect = 4 / 3,
  curvature = 0.72,
  dim = 0.45,
  autoplaySpeed = 0.1,
  inertia = 0.5,
  onIndexChange,
  className = "",
}: ConcaveCarouselProps) {
  const n = items.length;
  const containerRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<Array<HTMLDivElement | null>>([]);
  const onIndexChangeRef = useRef(onIndexChange);
  onIndexChangeRef.current = onIndexChange;

  const [panelW, setPanelW] = useState(320);
  const panelH = panelW / aspect;

  const reduceMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const s = useRef({
    pos: startIndex,
    lastIndex: startIndex,
    dragging: false,
    moved: false,
    interacted: false,
    hovered: false,
    dragStartX: 0,
    dragStartPos: 0,
    dragTarget: 0,
    lastX: 0,
    lastT: 0,
    velocity: 0, // panel per detik
    panelW: 320,
    tween: null as gsap.core.Tween | null,
  }).current;

  // Geometri silinder
  const anglePer = 16 + curvature * 28; // derajat antar panel
  const step = panelW + GAP;
  const radius = step / (2 * Math.sin((anglePer * Math.PI) / 360));

  // Ukur lebar container
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const cw = entry.contentRect.width;
      // Desktop: panel tengah ~40% lebar supaya dua panel samping ikut terlihat.
      // Mobile: ~68% supaya panel samping hanya mengintip di tepi.
      const w =
        cw >= 768
          ? Math.round(Math.min(Math.max(cw * 0.4, 320), 560))
          : Math.round(Math.min(Math.max(cw * 0.68, 220), 400));
      s.panelW = w;
      setPanelW(w);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [s]);

  const animateTo = (target: number) => {
    s.tween?.kill();
    const dist = Math.abs(target - s.pos);
    s.tween = gsap.to(s, {
      pos: target,
      duration: reduceMotion ? 0 : Math.min(0.7 + dist * 0.25, 1.5),
      ease: "expo.out",
      onComplete: () => {
        s.tween = null;
        s.pos = ((s.pos % n) + n) % n;
      },
    });
  };

  const snapTo = (target: number) => {
    s.interacted = true;
    animateTo(target);
  };

  const goTo = (index: number) => {
    const off = wrapOffset(index - s.pos, n);
    snapTo(s.pos + off);
  };
  const next = () => snapTo(Math.round(s.pos) + 1);
  const prev = () => snapTo(Math.round(s.pos) - 1);

  useImperativeHandle(ref, () => ({ next, prev, goTo }));

  // Loop render
  useEffect(() => {
    const layout = () => {
      const pw = s.panelW;
      const stp = pw + GAP;
      const r = stp / (2 * Math.sin((anglePer * Math.PI) / 360));
      for (let i = 0; i < n; i++) {
        const el = panelRefs.current[i];
        if (!el) continue;
        const off = wrapOffset(i - s.pos, n);
        const a = Math.abs(off);
        if (a > MAX_VISIBLE_OFFSET) {
          el.style.visibility = "hidden";
          continue;
        }
        el.style.visibility = "visible";
        const angle = off * anglePer;
        const scale = 1 - Math.min(a, 2) * 0.08;
        el.style.transform = `translate(-50%, -50%) rotateY(${angle}deg) translateZ(${-r}px) scale(${scale})`;
        el.style.zIndex = String(100 - Math.round(a * 10));
        const fade = a > 2 ? 1 - (a - 2) / (MAX_VISIBLE_OFFSET - 2) : 1;
        el.style.opacity = String(fade);
        el.style.filter = `brightness(${1 - dim * Math.min(a, 2) * 0.5})`;
      }
    };

    const tick = () => {
      const dt = Math.min(gsap.ticker.deltaRatio(60) / 60, 0.05);
      if (
        autoplaySpeed &&
        !reduceMotion &&
        !s.interacted &&
        !s.hovered &&
        !s.dragging
      ) {
        s.pos += autoplaySpeed * dt;
      }
      if (s.dragging) {
        // Ikuti jari dengan sedikit jeda supaya gerakannya tidak patah-patah.
        s.pos += (s.dragTarget - s.pos) * Math.min(dt * 14, 1);
      } else if (!s.tween) {
        s.pos = ((s.pos % n) + n) % n;
      }
      layout();
      const idx = ((Math.round(s.pos) % n) + n) % n;
      if (idx !== s.lastIndex) {
        s.lastIndex = idx;
        onIndexChangeRef.current?.(idx);
      }
    };

    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, [n, anglePer, dim, autoplaySpeed, reduceMotion, s]);

  // Drag
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    s.tween?.kill();
    s.tween = null;
    s.dragging = true;
    s.moved = false;
    s.interacted = true;
    s.dragStartX = e.clientX;
    s.dragStartPos = s.pos;
    s.dragTarget = s.pos;
    s.lastX = e.clientX;
    s.lastT = performance.now();
    s.velocity = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!s.dragging) return;
    const dx = e.clientX - s.dragStartX;
    if (Math.abs(dx) > 4) s.moved = true;
    // Geser ke kanan = maju ke panel berikutnya. Satu panel ~ 1,15x lebar panel.
    const sensitivity = s.panelW * 1.15;
    s.dragTarget = s.dragStartPos + dx / sensitivity;
    const now = performance.now();
    const dt = Math.max(now - s.lastT, 1) / 1000;
    const v = (e.clientX - s.lastX) / sensitivity / dt;
    s.velocity = s.velocity * 0.7 + v * 0.3;
    s.lastX = e.clientX;
    s.lastT = now;
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!s.dragging) return;
    s.dragging = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    const carry = Math.max(-2.5, Math.min(2.5, s.velocity * inertia * 0.4));
    const target = Math.round(s.dragTarget + carry);
    animateTo(target);
  };

  const onPanelClick = (index: number) => {
    if (s.moved) return;
    const off = wrapOffset(index - s.pos, n);
    if (Math.abs(off) > 0.5) goTo(index);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative w-full select-none ${className}`}
      style={{
        height: panelH + 48,
        perspective: 2000,
        perspectiveOrigin: "50% 50%",
        touchAction: "pan-y",
      }}
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="Galeri project. Geser, atau pakai panah kiri dan kanan."
      onKeyDown={onKeyDown}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onPointerEnter={() => {
        s.hovered = true;
      }}
      onPointerLeave={() => {
        s.hovered = false;
      }}
      data-cursor-hover
    >
      <div
        className="absolute inset-0"
        style={{
          transformStyle: "preserve-3d",
          transform: `translateZ(${radius}px)`,
        }}
      >
        {items.map((item, i) => (
          <div
            key={item.src + i}
            ref={(el) => {
              panelRefs.current[i] = el;
            }}
            className="absolute left-1/2 top-1/2 overflow-hidden rounded-2xl bg-neutral-900 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)]"
            style={{
              width: panelW,
              height: panelH,
              transformStyle: "preserve-3d",
              backfaceVisibility: "hidden",
              willChange: "transform, opacity, filter",
            }}
            onClick={() => onPanelClick(i)}
          >
            <img
              src={item.src}
              alt={item.alt}
              draggable={false}
              className="h-full w-full object-cover pointer-events-none"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
