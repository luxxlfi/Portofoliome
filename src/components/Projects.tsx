import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, MoveLeft, MoveRight } from "lucide-react";
import { featuredProjects } from "./Projects/ProjectsList";
import ConcaveCarousel, {
  type ConcaveCarouselHandle,
} from "./Projects/ConcaveCarousel";

gsap.registerPlugin(ScrollTrigger);

const isRealLink = (url: string) => !!url && url !== "#";

export default function Projects() {
  const projectsRef = useRef<HTMLElement>(null);
  const detailsRef = useRef<HTMLDivElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const carouselRef = useRef<ConcaveCarouselHandle>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [isClamped, setIsClamped] = useState(false);

  const project = featuredProjects[activeIndex];
  const total = featuredProjects.length;

  // Masuk ke layar
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: projectsRef.current,
          start: "top 70%",
          toggleActions: "play none none reverse",
        },
        defaults: { ease: "power3.out" },
      });

      tl.from(".projects-label", { y: 30, opacity: 0, duration: 0.6 })
        .from(
          ".projects-title span",
          { y: 80, opacity: 0, stagger: 0.15, duration: 0.8 },
          "-=0.3",
        )
        .from(
          ".projects-carousel",
          { y: 60, opacity: 0, duration: 1 },
          "-=0.5",
        )
        .from(
          ".projects-details",
          { y: 30, opacity: 0, duration: 0.6 },
          "-=0.6",
        )
        .from(
          ".projects-controls",
          { y: 20, opacity: 0, duration: 0.5 },
          "-=0.4",
        );
    }, projectsRef);

    return () => ctx.revert();
  }, []);

  // Ganti project: crossfade detail dan tutup kembali deskripsi
  useEffect(() => {
    setExpanded(false);
    if (!detailsRef.current) return;
    gsap.fromTo(
      detailsRef.current,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.4, ease: "power2.out", overwrite: true },
    );
  }, [activeIndex]);

  // Tampilkan tombol "Selengkapnya" hanya bila teksnya memang terpotong
  useLayoutEffect(() => {
    const el = descRef.current;
    if (!el) return;
    if (expanded) return;
    setIsClamped(el.scrollHeight > el.clientHeight + 2);
  }, [activeIndex, expanded]);

  return (
    <section
      ref={projectsRef}
      id="projects"
      className="py-32 px-8 bg-[#1a1a1a] text-white overflow-hidden"
    >
      {/* Header */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end mb-16 border-b border-white/10 pb-8">
        <div>
          <span className="projects-label text-xs text-neutral-500 uppercase tracking-[0.3em] font-bold">
            // Projects
          </span>

          <h2 className="projects-title text-[clamp(3rem,6vw,5rem)] font-black uppercase tracking-tighter mt-4 overflow-hidden">
            <span className="block">Selected</span>

            <span className="block">Works</span>
          </h2>
        </div>

        <p className="text-xs text-neutral-500 font-bold mt-6 md:mt-0">
          2025 — 2026
        </p>
      </div>

      {/* Galeri melengkung */}
      <div className="projects-carousel -mx-8 md:mx-0">
        <ConcaveCarousel
          ref={carouselRef}
          items={featuredProjects.map((p) => ({ src: p.image, alt: p.title }))}
          onIndexChange={setActiveIndex}
          autoplaySpeed={0.1}
          curvature={0.72}
          dim={0.45}
        />
      </div>

      {/* Kontrol */}
      <div className="projects-controls mt-8 flex items-center justify-center gap-8">
        <button
          type="button"
          onClick={() => carouselRef.current?.prev()}
          aria-label="Project sebelumnya"
          className="text-neutral-500 hover:text-white transition-colors duration-300"
        >
          <MoveLeft size={20} strokeWidth={1.5} />
        </button>

        <span className="text-sm tracking-[0.3em] text-neutral-500 tabular-nums">
          {String(activeIndex + 1).padStart(2, "0")} /{" "}
          {String(total).padStart(2, "0")}
        </span>

        <button
          type="button"
          onClick={() => carouselRef.current?.next()}
          aria-label="Project berikutnya"
          className="text-neutral-500 hover:text-white transition-colors duration-300"
        >
          <MoveRight size={20} strokeWidth={1.5} />
        </button>
      </div>

      {/* Detail project aktif */}
      <div
        ref={detailsRef}
        className="projects-details max-w-6xl mx-auto mt-14 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16"
      >
        <div>
          <h3 className="text-3xl md:text-4xl font-bold uppercase tracking-tighter">
            {project.title}
          </h3>

          <p className="mt-2 text-[10px] text-neutral-500 uppercase tracking-widest">
            {project.category}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="border border-white/10 bg-white/5 px-3 py-1 text-[10px] uppercase tracking-wider text-neutral-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div>
          <p
            ref={descRef}
            className={`text-sm md:text-base text-neutral-300 leading-relaxed ${
              expanded ? "" : "line-clamp-4"
            }`}
          >
            {project.description}
          </p>

          {(isClamped || expanded) && (
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="mt-3 text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-500 hover:text-white transition-colors"
            >
              {expanded ? "Tutup" : "Selengkapnya"}
            </button>
          )}

          <div className="mt-6 flex flex-wrap gap-6 text-xs font-bold uppercase tracking-[0.2em]">
            {isRealLink(project.github) && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 text-neutral-300 hover:text-white transition-colors"
              >
                GitHub
                <ArrowUpRight
                  size={14}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            )}

            {isRealLink(project.demo) && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 text-neutral-300 hover:text-white transition-colors"
              >
                Live Demo
                <ArrowUpRight
                  size={14}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Semua project */}
      <div className="max-w-6xl mx-auto mt-20 flex justify-center md:justify-end">
        <Link
          to="/projects"
          className="group inline-flex items-center gap-3 border border-white/15 px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] text-neutral-300 hover:bg-white hover:text-black transition-colors"
        >
          View All Projects
          <ArrowUpRight
            size={16}
            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </section>
  );
}
