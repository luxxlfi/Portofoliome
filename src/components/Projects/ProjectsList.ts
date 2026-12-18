import Circle from "@/assets/Projects/CircleWeb.png";
import CircleMobileApp from "@/assets/Projects/MyorbitApp.png";
import ApiCircle from "@/assets/Projects/ApiCircle.png";
import PisutjayaPt from "@/assets/Projects/PisutjayaPt.png";
import Sky from "@/assets/Projects/SkyIsland.png";
import doang from "@/assets/Projects/Doang.png";
import Jcop from "@/assets/Projects/Jcop.png";
import TmpWeb from "@/assets/Projects/TmpWeb.png";
import TmpWalletIos from "@/assets/Projects/TmpWalletIos.png";
import TmpUserWallet from "@/assets/Projects/TmpUserWallet.png";

export interface Project {
  title: string;
  category: string;
  image: string;
  description: string;
  stack: string[];
  github: string;
  demo: string;
  /** Tampil di carousel beranda. Sisanya hanya di halaman All Projects. */
  featured?: boolean;
}

export const projects: Project[] = [
  {
    title: "Token Merah Putih",
    featured: true,
    category: "Token Project Website / 2026 - Present",
    image: TmpWeb,
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    description:
      "Landing page publik untuk Token Merah Putih (TMP), token BEP-20 di BNB Smart Chain dengan pasokan tetap 300 miliar, yang dikembangkan untuk PT. Token Merah Putih. Menyajikan tokenomics, cara kerja, keamanan, roadmap, FAQ, dan dokumen whitepaper dalam satu halaman. Dibangun dengan React, TypeScript, Vite, dan Tailwind CSS v4 dengan animasi CSS murni berbasis IntersectionObserver agar tetap ringan, serta seluruh konten dipisahkan dari tampilan sehingga siap dihubungkan ke panel admin.",
    github: "https://github.com/luxxlfi/Token-Mrah-Putih",
    demo: "https://token-merah-putih.vercel.app",
  },

  {
    title: "TMP Wallet iOS",
    featured: true,
    category: "Blockchain Wallet PWA / 2026 - Present",
    image: TmpWalletIos,
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "viem", "Web Crypto API", "PWA"],
    description:
      "Dompet blockchain berbasis web untuk penguji Token Merah Putih di BSC Testnet, dirancang sebagai PWA yang dipasang ke Layar Utama iPhone. Kunci privat dibuat dan dienkripsi langsung di perangkat dengan PIN, lalu saldo, transfer, staking bertingkat, token terkunci, dan riwayat transaksi dibaca langsung dari smart contract tanpa backend. Dibangun dengan React, TypeScript, Vite, Tailwind CSS, dan viem.",
    github: "https://github.com/luxxlfi/TMP_wallet_iPhone",
    demo: "https://tmp-wallet-iphone.vercel.app",
  },

  {
    title: "TMP User Wallet",
    featured: true,
    category: "Wallet UI Prototype / 2026 - Present",
    image: TmpUserWallet,
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui", "Zustand"],
    description:
      "Prototype interaktif dompet Token Merah Putih untuk kebutuhan demo dan presentasi internal PT. Token Merah Putih. Mensimulasikan alur lengkap mulai dari kirim dan terima TMP, riwayat transaksi, grafik aset, hingga layanan SuperApp seperti kafe, konser, voucher, dan reward dengan data simulasi yang tersimpan di browser. Responsif dari HP hingga laptop, dibangun dengan Next.js, TypeScript, Tailwind CSS, shadcn/ui, Zustand, dan GSAP.",
    github: "https://github.com/luxxlfi/user-walet-tmp",
    demo: "https://user-walet-tmp.vercel.app",
  },

  {
    title: "Jcop",
    featured: true,
    category: "Ai integration Website / 2026",
    image: Jcop,
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Supabase", "OpenRouter API", "PostgreSQL"],
    description:
      "Jcop adalah platform berbasis AI (Artificial Intelligence) yang dirancang khusus untuk membantu pencari kerja mengoptimalkan CV dan Resume mereka agar ATS-Friendly (Applicant Tracking System) dan dilirik oleh recruiter.",
    github: "https://github.com/luxxlfi/Jcop",
    demo: "https://jcop.lxfi.my.id/",
  },

  {
    title: "ORBIT",
    featured: true,
    category: "Circle Web / 2026",
    image: Circle,
    stack: ["React 19", "TypeScript", "Tailwind CSS", "Redux Toolkit", "Orbit API"],
    description:
      "Aplikasi web modern yang terintegrasi penuh dengan Orbit API untuk menghadirkan pengalaman pengguna yang cepat dan responsif. Mendukung autentikasi, manajemen data, serta antarmuka yang bersih dengan struktur frontend yang mudah dikembangkan.",
    github: "https://github.com/luxxlfi/Client-Orbit-V1",
    demo: "",
  },

  {
    title: "MY ORBIT",
    featured: true,
    category: "Analisis Mobile App / 2026",
    image: CircleMobileApp,
    stack: ["React Native", "Expo", "NativeWind", "TypeScript", "Expo Secure Store"],
    description:
      "Aplikasi mobile analitik yang membantu kreator memantau performa akun dan konten dalam satu tempat. Menyediakan insight mengenai engagement, pertumbuhan audiens, dan performa konten melalui integrasi langsung dengan Orbit API.",
    github: "https://github.com/luxxlfi/MyOrbit.V1-app/tree/main",
    demo: "https://github.com/luxxlfi/MyOrbit.V1-app/tree/main",
  },

  {
    title: "Orbit API (Backend)",
    featured: true,
    category: "Backend REST API / 2026",
    image: ApiCircle,
    stack: ["Express.js", "TypeScript", "Prisma ORM", "PostgreSQL", "JWT", "WebSocket"],
    description:
      "Backend REST API yang menjadi fondasi ekosistem Orbit untuk mendukung aplikasi web dan mobile. Dibangun dengan fokus pada autentikasi, pengelolaan data, dan arsitektur yang scalable sehingga dapat digunakan kembali di berbagai platform.",
    github: "https://github.com/luxxlfi/Circle-API",
    demo: "https://github.com/luxxlfi/Circle-API",
  },

  {
    title: "PT Pisutjaya Mandiri",
    featured: true,
    category: "Company Profile / 2026",
    image: PisutjayaPt,
    stack: ["React.js", "Vite", "Tailwind CSS", "GSAP", "React Bits"],
    description:
      "Website company profile yang dikembangkan untuk memperkenalkan perusahaan, layanan, dan nilai bisnis secara profesional. Dibangun dengan fokus pada performa, desain responsif, dan kemudahan navigasi agar memberikan kesan terpercaya kepada calon klien.",
    github: "https://github.com/luxxlfi/Company-Profile",
    demo: "https://pjmsangatta.com/",
  },

  {
    title: "Sky Island",
    featured: true,
    category: "Fantasy Adventure Exploration Game / 2025",
    image: Sky,
    stack: ["Lua", "Blender", "Roblox Studio"],
    description:
      "Sebuah game fantasy exploration yang menggabungkan petualangan, ekonomi, dan social hangout dalam dunia pulau langit yang penuh dengan visual unik. Pemain dapat menjelajahi area dengan berbagai tantangan untuk mencapai puncak, mengumpulkan reward, dan menggunakan hasil tersebut untuk membeli item, aura, serta perlengkapan yang membantu perjalanan mereka. Fokus utama dalam project ini adalah menciptakan pengalaman eksplorasi dengan environment fantasy yang imersif melalui desain map, pembuatan 3D model, dan pengembangan visual yang menjadi daya tarik utama game.",
    github: "#",
    demo: "https://www.roblox.com/games/137662656457012/SKY-ISLAND",
  },

  {
    title: "Mountain Doang",
    featured: true,
    category: "Adventure Exploration Game / 2025",
    image: doang,
    stack: ["Lua", "Blender", "Roblox Studio"],
    description:
      "Sebuah game adventure bertema pegunungan yang menghadirkan pengalaman eksplorasi dengan berbagai obstacle dan tantangan. Pemain dapat menjelajahi area gunung yang luas, melewati jalur berbahaya, serta menghadapi berbagai rintangan yang membutuhkan ketangkasan dan strategi untuk mencapai puncak.",
    github: "#",
    demo: "https://www.roblox.com/games/118807785568786/GUNUNG-DOANG",
  },
];

export const featuredProjects: Project[] = projects.filter(
  (p) => p.featured,
);
