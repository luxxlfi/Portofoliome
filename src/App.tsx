import { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skils from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contac from "./components/Contact";
import LoadingPage from "./components/Loading/LoadingPage";
import GyroCursor from "./components/Cursor/GyroCursor";
import AllProjects from "./pages/AllProjects";

import "./App.css";

/** Scroll ke anchor (#about dsb.) setelah pindah rute, atau ke atas bila tanpa hash. */
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      const timer = setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 50);
      return () => clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, hash]);

  return null;
}

function Home() {
  return (
    <div className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <Skils />
      <Experience />
      <Projects />
      <Contac />
    </div>
  );
}

function App() {
  // Layar loading tampil setiap halaman dibuka. Pindah rute di dalam app
  // (misalnya ke /projects dan kembali) tidak memicunya lagi.
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500); // 2.5 detik

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <>
        <GyroCursor />
        <LoadingPage />
      </>
    );
  }

  return (
    <>
      <GyroCursor />
      <ScrollManager />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<AllProjects />} />
      </Routes>
    </>
  );
}

export default App;
