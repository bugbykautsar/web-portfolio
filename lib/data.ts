import {
  Code,
  Layers,
  Database,
  ShoppingCart,
  Activity,
  CalendarCheck,
  MessagesSquare,
  User,
  Cpu,
  Briefcase,
  Mail,
  PenTool,
  Server,
  Rocket,
} from "lucide-react";

/* ====== Ganti data di bawah ini dengan milikmu ====== */
export const NAME = "NamaKamu";
export const EMAIL = "halo@namakamu.dev";
export const WHATSAPP = "6281234567890"; // format internasional tanpa +
export const SOCIAL = {
  github: "https://github.com/namakamu",
  linkedin: "https://linkedin.com/in/namakamu",
  twitter: "https://x.com/namakamu",
};

// Logo navbar: taruh file di folder public/, lalu sesuaikan path di sini.
// Jika file tidak ditemukan, navbar otomatis menampilkan monogram dari huruf pertama NAME.
export const LOGO = { src: "/logo.png", size: 32 };

// Lanyard 3D di Hero.
// photo: foto yang mengisi bingkai di dalam desain kartu (file di folder public/, bebas rasio; wajah sebaiknya di bagian atas).
// card : (opsional) gambar desain kartu lengkap yang menggantikan SELURUH sisi depan, rasio ~0.7 (mis. 1000x1422 px).
// Isi "" untuk mematikan salah satunya. Jika file tidak ada, kartu memakai inisial NAME.
export const LANYARD = { photo: "/lanyard-photo.png", card: "" };

// Angka contoh — ganti dengan datamu sendiri.
export const STATS = [
  { value: 3, suffix: "+", label: "Tahun pengalaman" },
  { value: 20, suffix: "+", label: "Proyek dirilis" },
  { value: 12, suffix: "+", label: "Teknologi dikuasai" },
];

export const WORKFLOW = [
  {
    title: "Riset & Desain",
    desc: "Memahami masalah pengguna, lalu memetakan alur dan antarmuka.",
    icon: PenTool,
  },
  {
    title: "API & Logika",
    desc: "REST API yang jelas, aman, dan mudah didokumentasikan.",
    icon: Server,
  },
  {
    title: "Database",
    desc: "Skema relasional yang rapi dengan migrasi terkontrol.",
    icon: Database,
  },
  {
    title: "Deploy & Monitor",
    desc: "Rilis otomatis, pantau performa, lalu iterasi.",
    icon: Rocket,
  },
];

export const NAV = [
  { label: "Tentang", href: "#tentang", icon: User },
  { label: "Tech Stack", href: "#tech-stack", icon: Cpu },
  { label: "Proyek", href: "#proyek", icon: Briefcase },
  { label: "Kontak", href: "#kontak", icon: Mail },
];

export const STACK = [
  {
    title: "Frontend",
    icon: Code,
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  { title: "Backend", icon: Layers, items: ["Node.js", "Express", "REST API"] },
  {
    title: "Database & Tools",
    icon: Database,
    items: ["PostgreSQL", "Supabase", "Prisma", "Git"],
  },
];

export type Project = {
  title: string;
  icon: typeof ShoppingCart;
  kind: "shop" | "chart" | "calendar" | "chat"; // jenis mockup pratinjau
  desc: string;
  stack: string[];
  live: string;
  repo: string;
  image?: string; // opsional: path screenshot di public/, menggantikan mockup
};

export const PROJECTS: Project[] = [
  {
    title: "ShopFlow — Toko Online",
    icon: ShoppingCart,
    kind: "shop",
    desc: "Masalah: checkout lambat dan stok sering tidak sinkron. Solusi: server components, cache edge, dan transaksi database atomik untuk stok real-time.",
    stack: ["Next.js", "Tailwind CSS", "Node.js", "Express", "PostgreSQL"],
    live: "#",
    repo: "#",
  },
  {
    title: "InsightBoard — Dashboard Analitik",
    icon: Activity,
    kind: "chart",
    desc: "Masalah: laporan bisnis dibuat manual di spreadsheet. Solusi: pipeline data terjadwal dan grafik interaktif dengan query teragregasi yang cepat.",
    stack: ["React", "TypeScript", "Node.js", "Prisma", "PostgreSQL"],
    live: "#",
    repo: "#",
  },
  {
    title: "BookIt — Sistem Reservasi",
    icon: CalendarCheck,
    kind: "calendar",
    desc: "Masalah: jadwal bentrok karena pemesanan lewat chat. Solusi: slot waktu dengan validasi di server, autentikasi, dan notifikasi email otomatis.",
    stack: ["Next.js", "Tailwind CSS", "Supabase", "PostgreSQL"],
    live: "#",
    repo: "#",
  },
  {
    title: "ChatSpace — Pesan Real-time",
    icon: MessagesSquare,
    kind: "chat",
    desc: "Masalah: tim butuh komunikasi internal yang ringan. Solusi: WebSocket dengan riwayat pesan tersimpan dan indikator online yang akurat.",
    stack: ["React", "TypeScript", "Express", "Socket.io", "Supabase"],
    live: "#",
    repo: "#",
  },
];
