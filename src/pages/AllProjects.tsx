import { Link } from "react-router-dom";
import { MoveLeft } from "lucide-react";

/**
 * Halaman semua project. Isinya sengaja masih kosong: layout dan kontennya
 * menyusul setelah referensi desain ditentukan.
 */
export default function AllProjects() {
  return (
    <main className="min-h-screen bg-[#1a1a1a] text-white px-8 pt-32 pb-24">
      <div className="max-w-6xl mx-auto">
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-neutral-500 hover:text-white transition-colors"
        >
          <MoveLeft size={16} strokeWidth={1.5} />
          Back to Home
        </Link>

        <span className="mt-12 block text-xs text-neutral-500 uppercase tracking-[0.3em] font-bold">
          // Projects
        </span>

        <h1 className="mt-4 text-[clamp(3rem,6vw,5rem)] leading-[0.9] font-black uppercase tracking-tighter">
          All
          <br />
          Projects
        </h1>

        {/* TODO: daftar semua project (import { projects } from "@/components/Projects/ProjectsList") */}
      </div>
    </main>
  );
}
