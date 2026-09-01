import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const aboutRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: aboutRef.current,
          start: "top 70%",
          toggleActions: "play none none reverse",
        },

        defaults: {
          ease: "power3.out",
        },
      });

      tl.from(".about-label", {
        y: 30,
        opacity: 0,
        duration: 0.6,
      })

        .from(
          ".about-title span",
          {
            y: 80,
            opacity: 0,
            stagger: 0.15,
            duration: 0.8,
          },
          "-=0.3",
        )

        .from(
          ".about-content",
          {
            x: 80,
            opacity: 0,
            duration: 1,
          },
          "-=0.5",
        )

        .from(
          ".about-stats > div",
          {
            y: 40,
            opacity: 0,
            stagger: 0.15,
            duration: 0.6,
          },
          "-=0.5",
        );
    }, aboutRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={aboutRef}
      id="about"
      className="relative min-h-screen flex items-center overflow-hidden px-8 py-24 bg-[#1a1a1a] text-white"
    >
      <div className="relative z-10 w-full grid md:grid-cols-2 gap-12 items-center">
        {/* Title */}
        <div>
          <p className="about-label mb-6 text-sm uppercase tracking-[0.3em] text-neutral-400">
            [ About Me ]
          </p>

          <h2 className="about-title text-[clamp(2.5rem,6vw,5rem)] leading-[0.9] font-black uppercase tracking-tighter overflow-hidden">
            <span className="block">Building</span>

            <span className="block">Digital</span>

            <span className="block">Experiences</span>
          </h2>
        </div>

        {/* Content */}
        <div className="about-content max-w-xl">
          <p className="text-lg leading-relaxed text-neutral-300 mb-8">
            Full Stack Developer with experience building end-to-end web,
            mobile, and interactive applications using React, Next.js, React
            Native, Node.js, Express.js, and PostgreSQL. Experienced in
            designing scalable RESTful APIs, implementing JWT authentication,
            real-time communication with WebSocket, and managing relational
            databases using Prisma ORM.
          </p>

          <p className="text-lg leading-relaxed text-neutral-400">
            Beyond web development, has led community-based game development
            projects, coordinating cross-functional teams while contributing to
            gameplay programming using Lua. Passionate about building
            maintainable software, learning new technologies, and delivering
            products from concept to deployment.
          </p>

          {/* Stats */}
          <div className="about-stats mt-10 grid grid-cols-2 gap-6">
            <div>
              <h3 className="text-3xl font-bold">99+</h3>

              <p className="text-sm uppercase tracking-widest text-neutral-500">
                Technologies Used
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-bold">Fullstack</h3>

              <p className="text-sm uppercase tracking-widest text-neutral-500">
                Developer
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
