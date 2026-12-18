import LogoLoop from "./LogoLoop";

import react from "../../assets/react.svg";
import nextjs from "../../assets/nextjs.svg";
import typescript from "../../assets/typescript.svg";
import javascript from "../../assets/javascript.svg";
import tailwindcss from "../../assets/tailwindcss.svg";
import shadcnui from "../../assets/shadcnui.svg";
import redux from "../../assets/redux.svg";
import zod from "../../assets/zod.svg";
import vitejs from "../../assets/vitejs.svg";
import gsap from "../../assets/gsap.svg";
import threejs from "../../assets/threejs.svg";
import expo from "../../assets/expo.svg";
import nodejs from "../../assets/nodejs.svg";
import express from "../../assets/express.svg";
import prisma from "../../assets/prisma.svg";
import jwt from "../../assets/jwt.svg";
import postgresql from "../../assets/postgresql.svg";
import mysql from "../../assets/mysql.svg";
import supabase from "../../assets/supabase.svg";
import bnbchain from "../../assets/bnbchain.svg";
import docker from "../../assets/docker.svg";
import git from "../../assets/git.svg";
import github from "../../assets/github.svg";
import postman from "../../assets/postman.svg";
import swagger from "../../assets/swagger.svg";
import vercel from "../../assets/vercel.svg";
import netlify from "../../assets/netlify.svg";
import ubuntu from "../../assets/ubuntu.svg";
import lua from "../../assets/lua.svg";
import blender from "../../assets/blender.svg";

const techLogos = [
  // Frontend
  { src: react, alt: "React" },
  { src: nextjs, alt: "Next.js" },
  { src: typescript, alt: "TypeScript" },
  { src: javascript, alt: "JavaScript" },
  { src: tailwindcss, alt: "Tailwind CSS" },
  { src: shadcnui, alt: "shadcn/ui" },
  { src: redux, alt: "Redux Toolkit" },
  { src: zod, alt: "Zod" },
  { src: vitejs, alt: "Vite" },
  { src: gsap, alt: "GSAP" },
  { src: threejs, alt: "Three.js" },
  // Mobile
  { src: expo, alt: "Expo" },
  // Backend
  { src: nodejs, alt: "Node.js" },
  { src: express, alt: "Express.js" },
  { src: prisma, alt: "Prisma" },
  { src: jwt, alt: "JWT" },
  { src: postgresql, alt: "PostgreSQL" },
  { src: mysql, alt: "MySQL" },
  { src: supabase, alt: "Supabase" },
  // Blockchain
  { src: bnbchain, alt: "BNB Smart Chain" },
  // Tools & Platforms
  { src: docker, alt: "Docker" },
  { src: git, alt: "Git" },
  { src: github, alt: "GitHub" },
  { src: postman, alt: "Postman" },
  { src: swagger, alt: "Swagger" },
  { src: vercel, alt: "Vercel" },
  { src: netlify, alt: "Netlify" },
  { src: ubuntu, alt: "Linux (Ubuntu)" },
  { src: lua, alt: "Lua" },
  { src: blender, alt: "Blender" },
];

export default function LogoUse() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6 fill-amber-50">

        <LogoLoop
          logos={techLogos}
          speed={80}
          direction="left"
          logoHeight={55}
          gap={60}
          hoverSpeed={0}
          className="fill-amber-50"
          fadeOut
          scaleOnHover
        />

      </div>
    </section>
  );
}
