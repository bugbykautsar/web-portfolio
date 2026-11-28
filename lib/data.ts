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
} from "lucide-react";

export const NAME = "Kautsar";
export const EMAIL = "muhammadkautsar246@gmail.com";
export const WHATSAPP = "6281558991038";
export const SOCIAL = {
  github: "https://github.com/bugbykautsar",
  linkedin: "https://linkedin.com/in/namakamu",
  twitter: "https://x.com/namakamu",
};

export const LOGO = { src: "/pfp.jpg", size: 32 };

export const LANYARD = { photo: "/lanyard-card.jpg", card: "" };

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

export const PROJECTS = [
  {
    title: "ShopFlow — Toko Online",
    icon: ShoppingCart,
    desc: "Masalah: checkout lambat dan stok sering tidak sinkron. Solusi: server components, cache edge, dan transaksi database atomik untuk stok real-time.",
    stack: ["Next.js", "Tailwind CSS", "Node.js", "Express", "PostgreSQL"],
  },
  {
    title: "InsightBoard — Dashboard Analitik",
    icon: Activity,
    desc: "Masalah: laporan bisnis dibuat manual di spreadsheet. Solusi: pipeline data terjadwal dan grafik interaktif dengan query teragregasi yang cepat.",
    stack: ["React", "TypeScript", "Node.js", "Prisma", "PostgreSQL"],
  },
  {
    title: "BookIt — Sistem Reservasi",
    icon: CalendarCheck,
    desc: "Masalah: jadwal bentrok karena pemesanan lewat chat. Solusi: slot waktu dengan validasi di server, autentikasi, dan notifikasi email otomatis.",
    stack: ["Next.js", "Tailwind CSS", "Supabase", "PostgreSQL"],
  },
  {
    title: "ChatSpace — Pesan Real-time",
    icon: MessagesSquare,
    desc: "Masalah: tim butuh komunikasi internal yang ringan. Solusi: WebSocket dengan riwayat pesan tersimpan dan indikator online yang akurat.",
    stack: ["React", "TypeScript", "Express", "Socket.io", "Supabase"],
  },
];
