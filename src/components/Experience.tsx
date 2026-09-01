import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const Experience = () => {
  const experienceRef = useRef<HTMLElement>(null);

  const experiences = [
    {
      year: "Jun 2026 - Present",
      role: "FULLSTACK DEVELOPER",
      company: "Personal Projects & Development",
      description:
        "As a Full Stack Developer, I develop and maintain full-stack web applications using React 19, Next.js, Node.js, and PostgreSQL, including designing scalable RESTful APIs with Express.js and Prisma ORM following MVC architecture, integrating third-party services such as Midtrans Payment Gateway and cloud deployment platforms, building responsive user interfaces with the modern React ecosystem and Tailwind CSS, and deploying and maintaining production-ready applications using Vercel; I also independently built and deployed a company profile landing page for Pisut Jaya Mandiri as a solo project, developing the full frontend using React.js and Vite, styling with Tailwind CSS, and implementing scroll and interactive animations using GSAP and React Bits, complete with a contact section and SEO optimization to improve search visibility.",
    },
    {
      year: "Depok, May 2026 - Jun 2026",
      role: "WEB DEVELOPER Intern",
      company: "PT. DumbWays Indonesia",
      description:
        "I developed Orbit, a full-stack social media application featuring a responsive web platform and a companion mobile application, where I designed and built the RESTful backend API using Express.js, TypeScript, and Prisma ORM, integrating WebSockets for real-time functionality and PostgreSQL for secure database storage, and implemented core features including user authentication (JWT), dynamic profile management, post creation (threads) with image uploads, likes, comments/replies, and a self-referential follow/unfollow system; on the frontend, I built the web platform using React 19, TypeScript, Tailwind CSS v4, and Redux Toolkit for clean global state management, and developed the companion mobile application using React Native and Expo, utilizing NativeWind for styling, React Navigation for screen transitions, and secure local storage for JWT tokens.",
    },
     {
      year: "2025 - 2026",
      role: "Project Lead & Gameplay Programmer",
      company: "Our Left",
      description:
        "As Project Lead and Gameplay Programmer, I led community development teams of up to 9 members across multiple multiplayer game projects, from concept and planning through release, coordinating programmers, builders, and designers; I scripted core gameplay systems using Lua, including progression, exploration, and equipment mechanics, as well as hunger, thirst, stamina, health, inventory, and in-game economy systems, while collaborating closely with builders and designers to implement and iterate on gameplay features, and taught team members Lua scripting fundamentals to support their contributions. Both games were published on Roblox as public multiplayer titles under a community group. (Stack: Lua, Blender)",
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: experienceRef.current,
          start: "top 70%",
          toggleActions: "play none none reverse",
        },

        defaults: {
          ease: "power3.out",
        },
      });

      tl.from(".experience-label", {
        y: 30,
        opacity: 0,
        duration: 0.6,
      })

        .from(
          ".experience-title span",
          {
            y: 80,
            opacity: 0,
            stagger: 0.15,
            duration: 0.8,
          },
          "-=0.3",
        )

        .from(
          ".experience-desc",
          {
            y: 40,
            opacity: 0,
            duration: 0.8,
          },
          "-=0.5",
        )

        .from(
          ".experience-item",
          {
            y: 100,
            opacity: 0,
            stagger: 0.25,
            duration: 0.9,
          },
          "-=0.4",
        )

        .from(
          ".experience-icon",
          {
            scale: 0,
            opacity: 0,
            stagger: 0.2,
            duration: 0.5,
          },
          "-=0.5",
        );
    }, experienceRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={experienceRef}
      id="experience"
      className="py-32 px-8 bg-[#1a1a1a] text-white"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-24">
          <span className="experience-label text-xs text-neutral-500 uppercase tracking-[0.3em] font-bold">
            // Experience
          </span>

          <h2 className="experience-title mt-4 text-[clamp(3rem,6vw,5rem)] leading-[0.9] font-black uppercase tracking-tighter overflow-hidden">
            <span className="block">Professional</span>

            <span className="block">Journey</span>
          </h2>

          <p className="experience-desc mt-8 max-w-xl text-neutral-400 leading-relaxed">
            Building digital products through modern technologies, combining
            frontend interfaces with reliable backend systems.
          </p>
        </div>

        {/* Experience List */}
        <div className="grid grid-cols-1 gap-12">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="experience-item border-t border-white/10 pt-12 grid grid-cols-1 md:grid-cols-4 gap-8"
            >
              {/* Year */}
              <div className="text-xs font-bold text-neutral-500 tracking-widest">
                {exp.year}
              </div>

              {/* Content */}
              <div className="md:col-span-2">
                <h3 className="text-3xl font-black uppercase tracking-tighter mb-2">
                  {exp.role}
                </h3>

                <p className="text-lg font-bold text-neutral-300 mb-6">
                  {exp.company}
                </p>

                <p className="text-sm text-neutral-400 leading-relaxed max-w-xl">
                  {exp.description}
                </p>
              </div>

              {/* Icon */}
              <div className="flex md:justify-end items-start">
                <div className="experience-icon w-12 h-12 border border-white/20 rounded-full flex items-center justify-center">
                  <span className="text-xl">
                    {" "}
                    <ArrowRight size={24} />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
