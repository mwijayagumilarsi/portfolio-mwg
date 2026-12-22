import React, { useState, useEffect, useRef } from 'react';
import {
  Menu,
  X,
  ArrowUp,
  ArrowUpRight,
  Github,
  Linkedin,
  Instagram,
  Mail,
  Code2,
  Server,
  Smartphone,
  Wrench,
  GraduationCap,
  Briefcase,
  MapPin,
  Sparkles,
  ExternalLink,
  BookOpen,
  Layers,
  Terminal,
  ChevronRight,
  CheckCircle2,
  Cpu,
} from 'lucide-react';

// ============================================================================
// CENTRALIZED PORTFOLIO DATA CONFIGURATION
// Edit all personal details, projects, skills, and links right here.
// ============================================================================
const portfolioData = {
  brand: {
    initials: 'MWG',
    name: 'Muhammad Wijaya Gumilar',
    eyebrow: "HELLO, I'M",
    tagline: 'Building Digital Experiences Through Technology & Innovation.',
    roles: [
      'Informatics Teacher',
      'Information Systems Graduate',
      'Web Developer',
      'Mobile App Developer',
    ],
    shortBio:
      'Lulusan Sistem Informasi yang berfokus pada pengembangan aplikasi web & mobile, teknologi pendidikan, serta pemanfaatan teknologi digital untuk menyelesaikan permasalahan nyata.',
    // Replace with your local image path (e.g., './assets/profile.jpg') if desired
    profileImage: null,
  },
  about: {
    title: 'About Me',
    paragraphs: [
      'Saya adalah lulusan S1 Sistem Informasi dari Universitas Galuh, Ciamis yang memiliki ketertarikan mendalam pada pengembangan software, teknologi pendidikan, web development, dan mobile application development.',
      'Saat ini saya juga aktif berkontribusi dalam dunia pendidikan sebagai Guru Informatika di SMP IT Anharul Ulum, berfokus pada penguatan literasi digital, pembelajaran coding, dan pemanfaatan teknologi modern untuk mencetak generasi yang adaptif terhadap perkembangan zaman.',
    ],
    quote: {
      arabic: 'وَأَن لَّيْسَ لِلْإِنسَانِ إِلَّا مَا سَعَىٰ',
      translation:
        '"Dan bahwa manusia hanya memperoleh apa yang telah diusahakannya."',
      source: 'QS. An-Najm: 39',
    },
    quickInfo: [
      { label: 'Education', value: 'Universitas Galuh', icon: GraduationCap },
      { label: 'Degree', value: 'S1 Sistem Informasi', icon: BookOpen },
      {
        label: 'Focus',
        value: 'Software Development & Digital Education',
        icon: Cpu,
      },
      {
        label: 'Location',
        value: 'Ciamis, West Java, Indonesia',
        icon: MapPin,
      },
    ],
  },
  skills: [
    {
      category: 'Frontend Development',
      icon: Code2,
      accent: 'from-blue-500/20 to-cyan-500/20',
      border: 'hover:border-cyan-400/50',
      description: 'Membangun antarmuka web modern yang responsif dan interaktif.',
      items: ['HTML', 'CSS', 'JavaScript', 'Responsive Web Design'],
    },
    {
      category: 'Backend Development',
      icon: Server,
      accent: 'from-purple-500/20 to-blue-500/20',
      border: 'hover:border-purple-400/50',
      description: 'Mengelola logika server, API, dan struktur basis data relasional.',
      items: ['PHP', 'Laravel', 'MySQL'],
    },
    {
      category: 'Mobile Development',
      icon: Smartphone,
      accent: 'from-cyan-500/20 to-blue-500/20',
      border: 'hover:border-blue-400/50',
      description: 'Mengembangkan aplikasi Android lintas platform yang ringan.',
      items: ['Flutter', 'Dart', 'Firebase'],
    },
    {
      category: 'Tools & Technologies',
      icon: Wrench,
      accent: 'from-indigo-500/20 to-purple-500/20',
      border: 'hover:border-indigo-400/50',
      description: 'Perangkat pendukung workflow pengembangan dan desain.',
      items: ['Git', 'GitHub', 'VS Code', 'Figma'],
    },
  ],
  projects: [
    {
      id: 'piutang-app',
      code: 'PROJECT 01',
      title: 'Piutang & Payment Monitoring App',
      shortDesc:
        'Aplikasi monitoring piutang dan pembayaran distributor berbasis mobile yang dikembangkan untuk membantu UMKM Pabrik Kerupuk Anugrah dalam mengelola transaksi piutang.',
      fullDesc:
        'Aplikasi ini dirancang untuk mendigitalisasi pencatatan piutang dan riwayat pembayaran distributor pada UMKM Pabrik Kerupuk Anugrah. Dengan sinkronisasi data secara real-time, pemilik usaha dapat memantau status tagihan, mengurangi risiko kesalahan pencatatan manual, dan mempercepat proses rekapitulasi transaksi.',
      tech: ['Flutter', 'Firebase Realtime Database'],
      highlights: [
        'Pencatatan transaksi piutang & pembayaran secara terstruktur',
        'Sinkronisasi data real-time menggunakan Firebase Realtime Database',
        'Antarmuka mobile yang sederhana dan mudah digunakan oleh UMKM',
      ],
      githubUrl: '#', // Replace with actual repository URL when available
      theme: 'blue-cyan',
    },
    {
      id: 'bahtsul-masail',
      code: 'PROJECT 02',
      title: 'Bahtsul Masail Fiqih',
      shortDesc:
        'Pengembangan aplikasi Android offline untuk membantu pencarian referensi dan pembahasan permasalahan fiqih berdasarkan literatur kitab-kitab fiqih Syafi\'iyah.',
      fullDesc:
        'Aplikasi Android berbasis offline yang dikembangkan untuk memudahkan santri, pelajar, dan pengkaji ilmu dalam mencari referensi permasalahan fiqih secara cepat tanpa bergantung pada koneksi internet. Menggunakan basis data lokal yang ringan dan terstruktur.',
      tech: ['Flutter', 'Dart', 'Local Database'],
      highlights: [
        'Berjalan 100% offline dengan dukungan Local Database',
        'Fitur pencarian cepat referensi permasalahan fiqih',
        'Mengacu pada literatur kitab-kitab fiqih Syafi\'iyah',
      ],
      githubUrl: '#', // Replace with actual repository URL when available
      theme: 'purple-blue',
    },
    {
      id: 'anhar-literacy',
      code: 'PROJECT 03',
      title: 'Anhar Digital Literacy Program',
      shortDesc:
        'Program pembelajaran literasi digital, coding, dan kecerdasan artifisial untuk meningkatkan kompetensi teknologi peserta didik tingkat SMP.',
      fullDesc:
        'Inisiatif pendidikan di lingkungan SMP IT Anharul Ulum yang mengintegrasikan materi literasi digital, dasar-dasar pemrograman (coding), serta pengenalan kecerdasan artifisial (AI) secara praktis dan menyenangkan agar siswa siap menghadapi era digital.',
      tech: ['Digital Education', 'Informatics', 'Coding', 'AI'],
      highlights: [
        'Kurikulum praktis pengenalan logika coding untuk siswa SMP',
        'Edukasi pemanfaatan AI dan etika digital secara bijak',
        'Integrasi pembelajaran berbasis proyek dan teknologi interaktif',
      ],
      githubUrl: '#', // Replace with actual repository URL when available
      theme: 'cyan-purple',
    },
  ],
  timeline: [
    {
      type: 'Experience',
      role: 'Guru Informatika',
      organization: 'SMP IT Anharul Ulum',
      period: 'Present',
      icon: Briefcase,
      color: 'from-cyan-400 to-blue-500',
      description:
        'Berperan aktif dalam mengembangkan kompetensi teknologi dan literasi digital peserta didik.',
      points: [
        'Mengajar Informatika kelas VII, VIII, dan IX.',
        'Mengembangkan pembelajaran coding yang interaktif.',
        'Mengintegrasikan teknologi digital dalam proses pembelajaran.',
        'Mengembangkan program literasi digital sekolah.',
      ],
    },
    {
      type: 'Education',
      role: 'S1 Sistem Informasi',
      organization: 'Universitas Galuh, Ciamis',
      period: 'Graduate',
      icon: GraduationCap,
      color: 'from-purple-400 to-blue-500',
      description:
        'Menempuh pendidikan sarjana di bidang Sistem Informasi dengan fokus pada rekayasa perangkat lunak, pengembangan aplikasi web & mobile, serta pemanfaatan teknologi informasi untuk solusi nyata.',
      points: [
        'Pengembangan aplikasi web dan mobile.',
        'Analisis dan perancangan sistem informasi.',
        'Manajemen basis data dan integrasi teknologi.',
      ],
    },
  ],
  contact: {
    title: "Let's Build Something Great Together.",
    description:
      "I'm always open to discussing technology, software development, collaboration, and new opportunities.",
    email: 'mailto:hello@example.com', // Replace with your email
    socials: [
      {
        name: 'Email',
        handle: 'hello@example.com',
        url: 'mailto:hello@example.com',
        icon: Mail,
        accent: 'hover:border-cyan-400/50 hover:shadow-cyan-500/20',
      },
      {
        name: 'GitHub',
        handle: 'github.com/username',
        url: 'https://github.com',
        icon: Github,
        accent: 'hover:border-blue-400/50 hover:shadow-blue-500/20',
      },
      {
        name: 'LinkedIn',
        handle: 'linkedin.com/in/username',
        url: 'https://linkedin.com',
        icon: Linkedin,
        accent: 'hover:border-indigo-400/50 hover:shadow-indigo-500/20',
      },
      {
        name: 'Instagram',
        handle: '@username',
        url: 'https://instagram.com',
        icon: Instagram,
        accent: 'hover:border-purple-400/50 hover:shadow-purple-500/20',
      },
    ],
  },
};

// ============================================================================
// CUSTOM HOOK: Scroll Reveal Animation
// Respects prefers-reduced-motion automatically via CSS classes
// ============================================================================
function useScrollReveal() {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return [ref, isVisible];
}

// ============================================================================
// COMPONENT: Reusable Scroll Reveal Wrapper
// ============================================================================
function Reveal({ children, delay = 0, className = '' }) {
  const [ref, isVisible] = useScrollReveal();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${className}`}
    >
      {children}
    </div>
  );
}

// ============================================================================
// COMPONENT: 3D Tilt Interactive Card
// ============================================================================
function TiltCard({ children, className = '' }) {
  const cardRef = useRef(null);
  const [transform, setTransform] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg)');

  const handleMouseMove = (e) => {
    if (!cardRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -4.5;
    const rotateY = ((x - centerX) / centerX) * 4.5;
    setTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.015, 1.015, 1.015)`);
  };

  const handleMouseLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform, transition: 'transform 0.2s ease-out' }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}

// ============================================================================
// COMPONENT: Abstract Project Visual Thumbnail (Lightweight SVG/CSS Art)
// ============================================================================
function ProjectThumbnail({ theme, code }) {
  const configs = {
    'blue-cyan': {
      bg: 'from-blue-600/30 via-cyan-500/20 to-[#0B1120]',
      glow: 'bg-cyan-400/25',
      accent: 'text-cyan-300',
      icon: Smartphone,
    },
    'purple-blue': {
      bg: 'from-purple-600/30 via-indigo-500/20 to-[#0B1120]',
      glow: 'bg-purple-400/25',
      accent: 'text-purple-300',
      icon: BookOpen,
    },
    'cyan-purple': {
      bg: 'from-cyan-600/30 via-blue-600/20 to-[#0B1120]',
      glow: 'bg-blue-400/25',
      accent: 'text-blue-300',
      icon: Cpu,
    },
  };
  const cfg = configs[theme] || configs['blue-cyan'];
  const Icon = cfg.icon;

  return (
    <div className={`relative h-48 w-full overflow-hidden rounded-t-2xl bg-gradient-to-br ${cfg.bg} border-b border-white/10`}>
      {/* Subtle Grid Pattern */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />
      {/* Glowing Orb */}
      <div
        className={`absolute -top-8 -right-8 w-40 h-40 rounded-full blur-2xl ${cfg.glow} transition-transform duration-700 group-hover:scale-125`}
      />
      {/* Center Futuristic Emblem */}
      <div className="relative h-full flex flex-col items-center justify-center p-6 transition-transform duration-500 group-hover:scale-105">
        <div className="p-4 rounded-2xl bg-white/5 border border-white/15 backdrop-blur-md shadow-2xl mb-3">
          <Icon className={`w-10 h-10 ${cfg.accent}`} />
        </div>
        <span className="font-mono text-xs tracking-[0.25em] text-white/70 uppercase">
          {code}
        </span>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  // Preloader state
  const [loading, setLoading] = useState(true);
  // Navigation & Scroll states
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [showBackToTop, setShowBackToTop] = useState(false);
  // Typing animation state
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  // Mouse glow position (desktop only)
  const [mousePos, setMousePos] = useState({ x: -300, y: -300 });
  // Project modal state
  const [selectedProject, setSelectedProject] = useState(null);

  // Preloader timeout
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  // Scroll listener for Navbar glassmorphism, Active section, Back-to-top
  useEffect(() => {
    const sections = ['home', 'about', 'skills', 'projects', 'experience', 'contact'];
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setShowBackToTop(y > 500);

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 160) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Typing animation effect
  useEffect(() => {
    const currentRole = portfolioData.brand.roles[roleIndex];
    const typeSpeed = isDeleting ? 45 : 85;

    const timer = setTimeout(() => {
      if (!isDeleting && typedText === currentRole) {
        setTimeout(() => setIsDeleting(true), 1600);
      } else if (isDeleting && typedText === '') {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % portfolioData.brand.roles.length);
      } else {
        setTypedText(
          currentRole.substring(0, isDeleting ? typedText.length - 1 : typedText.length + 1)
        );
      }
    }, typeSpeed);

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, roleIndex]);

  // Subtle mouse-following glow effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Smooth scroll helper
  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <div className="relative min-h-screen bg-[#080B14] text-slate-200 font-sans selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden">
      {/* Inline Keyframes & Typography Setup */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap');
        
        html { scroll-behavior: smooth; }
        body { background-color: #080B14; font-family: 'Inter', sans-serif; }
        h1, h2, h3, .font-display { font-family: 'Plus Jakarta Sans', sans-serif; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }

        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-14px); }
        }
        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spinReverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes pulseGlow {
          0%, 100% { opacity: 0.45; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.06); }
        }
        .animate-float-slow { animation: floatSlow 6s ease-in-out infinite; }
        .animate-spin-slow { animation: spinSlow 24s linear infinite; }
        .animate-spin-reverse { animation: spinReverse 18s linear infinite; }
        .animate-pulse-glow { animation: pulseGlow 5s ease-in-out infinite; }

        @media (prefers-reduced-motion: reduce) {
          .animate-float-slow, .animate-spin-slow, .animate-spin-reverse, .animate-pulse-glow {
            animation: none !important;
          }
        }
      `}</style>

      {/* ================================================================= */}
      {/* PRELOADER                                                         */}
      {/* ================================================================= */}
      <div
        className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#080B14] transition-all duration-700 ${
          loading ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="relative flex items-center justify-center">
          <div className="w-24 h-24 rounded-full border-2 border-cyan-500/20 border-t-cyan-400 animate-spin" />
          <span className="absolute font-display text-2xl font-extrabold tracking-widest bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent">
            {portfolioData.brand.initials}
          </span>
        </div>
        <p className="mt-5 font-mono text-xs tracking-[0.3em] text-slate-400 uppercase animate-pulse">
          Initializing Portfolio...
        </p>
      </div>

      {/* ================================================================= */}
      {/* AMBIENT BACKGROUND, DIGITAL GRID & MOUSE GLOW                     */}
      {/* ================================================================= */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Digital Grid */}
        <div
          className="absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #94a3b8 1px, transparent 1px), linear-gradient(to bottom, #94a3b8 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        {/* Ambient Glowing Orbs */}
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-blue-600/15 blur-[120px] animate-pulse-glow" />
        <div className="absolute top-1/3 -right-40 w-[450px] h-[450px] rounded-full bg-purple-600/15 blur-[120px] animate-pulse-glow" />
        <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] rounded-full bg-cyan-500/10 blur-[120px]" />

        {/* Subtle Mouse-Following Glow (Desktop) */}
        <div
          className="hidden lg:block fixed w-[380px] h-[380px] rounded-full bg-cyan-500/10 blur-[90px] transition-transform duration-150 ease-out"
          style={{
            transform: `translate3d(${mousePos.x - 190}px, ${mousePos.y - 190}px, 0)`,
          }}
        />
      </div>

      {/* ================================================================= */}
      {/* NAVIGATION BAR                                                    */}
      {/* ================================================================= */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#080B14]/75 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/20 py-3.5'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => scrollToSection('home')}
            className="flex items-center gap-2.5 group focus:outline-none"
            aria-label="Back to top"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 via-cyan-400 to-purple-500 p-[1.5px] shadow-md shadow-cyan-500/20">
              <div className="w-full h-full rounded-[10px] bg-[#080B14] flex items-center justify-center">
                <span className="font-display font-extrabold text-xs tracking-wider bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                  {portfolioData.brand.initials}
                </span>
              </div>
            </div>
            <span className="hidden sm:inline-block font-display font-bold text-sm tracking-wide text-white group-hover:text-cyan-300 transition-colors">
              {portfolioData.brand.name}
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 p-1.5 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-md">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-500/25 to-cyan-500/25 text-cyan-300 border border-cyan-400/30 shadow-sm'
                      : 'text-slate-300 hover:text-white border border-transparent'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="md:hidden p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-200 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            mobileMenuOpen ? 'max-h-96 opacity-100 mt-3' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="mx-5 p-4 rounded-2xl bg-[#0D1322]/95 backdrop-blur-xl border border-white/10 shadow-2xl flex flex-col gap-1.5">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-400/20'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* ================================================================= */}
      {/* MAIN CONTENT                                                      */}
      {/* ================================================================= */}
      <main className="relative z-10">
        {/* --------------------------------------------------------------- */}
        {/* 1. HERO SECTION                                                 */}
        {/* --------------------------------------------------------------- */}
        <section
          id="home"
          className="min-h-screen flex items-center pt-28 pb-20 px-5 sm:px-8 max-w-7xl mx-auto"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center w-full">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-cyan-400/25 backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span className="font-mono text-xs tracking-[0.2em] text-cyan-300 uppercase">
                  {portfolioData.brand.eyebrow}
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight text-white">
                {portfolioData.brand.name}
              </h1>

              <p className="text-lg sm:text-xl font-medium bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent">
                {portfolioData.brand.tagline}
              </p>

              {/* Animated Typing Text */}
              <div className="flex items-center gap-2 font-mono text-sm sm:text-base text-slate-300 h-7">
                <Terminal className="w-4 h-4 text-cyan-400 shrink-0" />
                <span className="text-slate-400">&gt;</span>
                <span className="text-white font-medium">{typedText}</span>
                <span className="inline-block w-2 h-5 bg-cyan-400 animate-pulse" />
              </div>

              <p className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-2xl">
                {portfolioData.brand.shortBio}
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => scrollToSection('projects')}
                  className="group relative inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 bg-[length:200%_auto] hover:bg-right transition-all duration-500 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-400/40"
                >
                  Explore My Work
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-slate-200 bg-white/[0.04] hover:bg-white/[0.08] border border-white/15 hover:border-cyan-400/40 backdrop-blur-md transition-all duration-300"
                >
                  Let's Connect
                  <ChevronRight className="w-4 h-4 text-cyan-400" />
                </button>
              </div>
            </div>

            {/* Right Abstract Futuristic Visual */}
            <div className="lg:col-span-5 flex items-center justify-center relative py-8">
              <div className="relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center">
                {/* Outer Rotating Dashed Ring */}
                <div className="absolute inset-0 rounded-full border border-dashed border-cyan-400/30 animate-spin-slow" />
                {/* Inner Rotating Ring */}
                <div className="absolute inset-5 rounded-full border border-purple-400/30 border-t-cyan-300/70 animate-spin-reverse" />
                {/* Core Glassmorphic Glowing Orb */}
                <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-full bg-gradient-to-br from-blue-500/25 via-cyan-400/15 to-purple-500/30 backdrop-blur-2xl border border-white/20 shadow-[0_0_80px_rgba(6,182,212,0.28)] flex flex-col items-center justify-center animate-float-slow">
                  <span className="font-display text-4xl font-extrabold tracking-widest bg-gradient-to-r from-blue-300 via-cyan-200 to-purple-300 bg-clip-text text-transparent">
                    {portfolioData.brand.initials}
                  </span>
                  <span className="mt-1 font-mono text-[10px] tracking-[0.25em] text-cyan-300/80 uppercase">
                    Dev &bull; Educator
                  </span>
                </div>

                {/* Floating Code Snippet 1 */}
                <div className="hidden sm:block absolute -top-2 -right-4 px-3.5 py-2 rounded-xl bg-[#0D1322]/90 border border-white/10 backdrop-blur-md shadow-xl animate-float-slow">
                  <code className="font-mono text-xs text-cyan-300">
                    const <span className="text-purple-300">focus</span> = <span className="text-emerald-300">'Innovation'</span>;
                  </code>
                </div>

                {/* Floating Code Snippet 2 */}
                <div
                  className="hidden sm:block absolute -bottom-3 -left-6 px-3.5 py-2 rounded-xl bg-[#0D1322]/90 border border-white/10 backdrop-blur-md shadow-xl animate-float-slow"
                  style={{ animationDelay: '1.5s' }}
                >
                  <code className="font-mono text-xs text-blue-300">
                    &lt;<span className="text-cyan-300">Future</span> /&gt;
                  </code>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --------------------------------------------------------------- */}
        {/* 2. ABOUT ME                                                     */}
        {/* --------------------------------------------------------------- */}
        <section id="about" className="py-24 px-5 sm:px-8 max-w-7xl mx-auto">
          <Reveal>
            <div className="flex flex-col items-start mb-12">
              <span className="font-mono text-xs tracking-[0.25em] text-cyan-400 uppercase mb-2">
                01 / Profile
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
                {portfolioData.about.title}
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Profile Avatar Frame */}
            <Reveal className="lg:col-span-4">
              <div className="p-[1.5px] rounded-3xl bg-gradient-to-br from-blue-500/50 via-cyan-400/30 to-purple-500/50 shadow-2xl">
                <div className="rounded-[22px] bg-[#0B101D] p-8 flex flex-col items-center text-center">
                  {/* Replace this block with <img src={...} /> when adding a local photo */}
                  <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-gradient-to-br from-blue-600/30 via-cyan-500/20 to-purple-600/30 border border-white/15 flex items-center justify-center mb-6 shadow-[0_0_40px_rgba(59,130,246,0.2)] overflow-hidden">
                    {portfolioData.brand.profileImage ? (
                      <img
                        src={portfolioData.brand.profileImage}
                        alt={portfolioData.brand.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="font-display text-4xl font-extrabold tracking-widest bg-gradient-to-r from-blue-300 via-cyan-200 to-purple-300 bg-clip-text text-transparent">
                        {portfolioData.brand.initials}
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-xl font-bold text-white">
                    {portfolioData.brand.name}
                  </h3>
                  <p className="text-sm text-cyan-300/90 mt-1">
                    Informatics Teacher &amp; Developer
                  </p>
                  <p className="text-xs text-slate-500 font-mono mt-3">
                    {/* Hint for easy replacement */}
                    Ciamis, West Java, Indonesia
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Storytelling + Quote + Quick Info */}
            <div className="lg:col-span-8 space-y-6">
              <Reveal delay={100}>
                <div className="p-6 sm:p-8 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-md space-y-4">
                  {portfolioData.about.paragraphs.map((text, idx) => (
                    <p key={idx} className="text-slate-300 text-base sm:text-lg leading-relaxed">
                      {text}
                    </p>
                  ))}
                </div>
              </Reveal>

              {/* Personal Quote Glass Card */}
              <Reveal delay={180}>
                <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-blue-500/10 via-cyan-500/10 to-purple-500/10 border border-cyan-400/20 backdrop-blur-md text-center">
                  <p
                    dir="rtl"
                    className="text-2xl sm:text-3xl font-semibold text-white leading-loose mb-3"
                  >
                    {portfolioData.about.quote.arabic}
                  </p>
                  <p className="text-cyan-200/90 italic text-sm sm:text-base">
                    {portfolioData.about.quote.translation}
                  </p>
                  <span className="inline-block mt-2 font-mono text-xs text-slate-400 tracking-wider">
                    — {portfolioData.about.quote.source}
                  </span>
                </div>
              </Reveal>

              {/* Quick Info Grid */}
              <Reveal delay={250}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {portfolioData.about.quickInfo.map((info, idx) => {
                    const Icon = info.icon;
                    return (
                      <div
                        key={idx}
                        className="flex items-start gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-cyan-400/30 transition-colors"
                      >
                        <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-400/20 text-cyan-300 shrink-0">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="font-mono text-xs text-slate-400 uppercase tracking-wider">
                            {info.label}
                          </p>
                          <p className="text-sm font-semibold text-white mt-0.5">
                            {info.value}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* --------------------------------------------------------------- */}
        {/* 3. TECHNICAL SKILLS                                             */}
        {/* --------------------------------------------------------------- */}
        <section id="skills" className="py-24 px-5 sm:px-8 max-w-7xl mx-auto">
          <Reveal>
            <div className="flex flex-col items-start mb-12">
              <span className="font-mono text-xs tracking-[0.25em] text-cyan-400 uppercase mb-2">
                02 / Capabilities
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
                Tech Stack &amp; Skills
              </h2>
              <p className="text-slate-400 mt-3 max-w-2xl">
                Teknologi dan perangkat yang saya pelajari serta gunakan dalam pengembangan aplikasi dan pembelajaran digital.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {portfolioData.skills.map((group, idx) => {
              const Icon = group.icon;
              return (
                <Reveal key={group.category} delay={idx * 90}>
                  <TiltCard className="h-full">
                    <div
                      className={`h-full p-6 sm:p-7 rounded-3xl bg-white/[0.03] border border-white/10 ${group.border} backdrop-blur-md transition-all duration-300 hover:bg-white/[0.05] hover:shadow-xl`}
                    >
                      <div className="flex items-center gap-4 mb-4">
                        <div
                          className={`p-3 rounded-2xl bg-gradient-to-br ${group.accent} border border-white/10 text-white`}
                        >
                          <Icon className="w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="font-display text-xl font-bold text-white">
                            {group.category}
                          </h3>
                        </div>
                      </div>
                      <p className="text-sm text-slate-400 mb-5">{group.description}</p>
                      <div className="flex flex-wrap gap-2.5">
                        {group.items.map((tech) => (
                          <span
                            key={tech}
                            className="px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium text-slate-200 bg-[#0D1322] border border-white/10 hover:border-cyan-400/40 hover:text-cyan-300 transition-colors"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </TiltCard>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* --------------------------------------------------------------- */}
        {/* 4. FEATURED PROJECTS                                            */}
        {/* --------------------------------------------------------------- */}
        <section id="projects" className="py-24 px-5 sm:px-8 max-w-7xl mx-auto">
          <Reveal>
            <div className="flex flex-col items-start mb-12">
              <span className="font-mono text-xs tracking-[0.25em] text-cyan-400 uppercase mb-2">
                03 / Portfolio
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
                Selected Works
              </h2>
              <p className="text-slate-400 mt-3 max-w-2xl">
                Beberapa proyek pengembangan aplikasi dan inisiatif literasi digital yang pernah saya kerjakan.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {portfolioData.projects.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 110} className="flex">
                <TiltCard className="w-full flex">
                  <article className="group w-full flex flex-col rounded-2xl bg-white/[0.03] border border-white/10 hover:border-cyan-400/40 backdrop-blur-md transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/10 overflow-hidden">
                    <ProjectThumbnail theme={project.theme} code={project.code} />

                    <div className="p-6 flex flex-col flex-1">
                      <h3 className="font-display text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm text-slate-400 leading-relaxed mt-3 flex-1">
                        {project.shortDesc}
                      </p>

                      {/* Tech Badges */}
                      <div className="flex flex-wrap gap-2 mt-5">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="px-2.5 py-1 rounded-lg font-mono text-[11px] bg-cyan-500/10 text-cyan-300 border border-cyan-400/20"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-3 mt-6 pt-4 border-t border-white/10">
                        <button
                          onClick={() => setSelectedProject(project)}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-blue-600/80 to-cyan-600/80 hover:from-blue-500 hover:to-cyan-500 transition-all"
                        >
                          <Layers className="w-3.5 h-3.5" />
                          View Details
                        </button>
                        <a
                          href={project.githubUrl}
                          onClick={(e) => {
                            if (project.githubUrl === '#') {
                              e.preventDefault();
                              setSelectedProject(project);
                            }
                          }}
                          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-300 bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
                          title="GitHub Repository (placeholder)"
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </section>

        {/* --------------------------------------------------------------- */}
        {/* 5. EXPERIENCE & EDUCATION TIMELINE                              */}
        {/* --------------------------------------------------------------- */}
        <section id="experience" className="py-24 px-5 sm:px-8 max-w-5xl mx-auto">
          <Reveal>
            <div className="flex flex-col items-start mb-12">
              <span className="font-mono text-xs tracking-[0.25em] text-cyan-400 uppercase mb-2">
                04 / Journey
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
                Experience &amp; Education
              </h2>
            </div>
          </Reveal>

          <div className="relative pl-6 sm:pl-10 border-l border-white/10 space-y-10">
            {portfolioData.timeline.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={idx} delay={idx * 140} className="relative">
                  {/* Glowing Timeline Node */}
                  <div
                    className={`absolute -left-[33px] sm:-left-[49px] top-1.5 w-4 h-4 rounded-full bg-gradient-to-r ${item.color} ring-4 ring-[#080B14] shadow-[0_0_16px_rgba(6,182,212,0.6)]`}
                  />

                  <div className="p-6 sm:p-7 rounded-3xl bg-white/[0.03] border border-white/10 hover:border-cyan-400/30 backdrop-blur-md transition-colors">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-xs text-cyan-300 bg-cyan-500/10 border border-cyan-400/20">
                        <Icon className="w-3.5 h-3.5" />
                        {item.type}
                      </span>
                      <span className="font-mono text-xs text-slate-400">
                        {item.period}
                      </span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                      {item.role}
                    </h3>
                    <p className="text-sm font-medium text-blue-300 mt-1">
                      {item.organization}
                    </p>
                    <p className="text-slate-400 text-sm sm:text-base mt-3 leading-relaxed">
                      {item.description}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {item.points.map((point, pIdx) => (
                        <li
                          key={pIdx}
                          className="flex items-start gap-2.5 text-sm text-slate-300"
                        >
                          <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* --------------------------------------------------------------- */}
        {/* 6. CONTACT SECTION                                              */}
        {/* --------------------------------------------------------------- */}
        <section id="contact" className="py-24 px-5 sm:px-8 max-w-5xl mx-auto">
          <Reveal>
            <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-white/[0.04] via-white/[0.02] to-cyan-500/[0.05] border border-white/10 backdrop-blur-xl text-center">
              <span className="font-mono text-xs tracking-[0.25em] text-cyan-400 uppercase">
                05 / Connect
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3">
                {portfolioData.contact.title}
              </h2>
              <p className="text-slate-400 mt-4 max-w-xl mx-auto text-base sm:text-lg">
                {portfolioData.contact.description}
              </p>

              {/* Social Links Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
                {portfolioData.contact.socials.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.url}
                      target={social.name === 'Email' ? undefined : '_blank'}
                      rel={social.name === 'Email' ? undefined : 'noopener noreferrer'}
                      className={`group flex flex-col items-center p-5 rounded-2xl bg-[#0B101D]/80 border border-white/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${social.accent}`}
                    >
                      <div className="p-3 rounded-xl bg-white/5 text-slate-200 group-hover:text-cyan-300 transition-colors mb-3">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-display font-semibold text-sm text-white">
                        {social.name}
                      </span>
                      <span className="text-xs text-slate-400 mt-1 truncate max-w-full">
                        {social.handle}
                      </span>
                    </a>
                  );
                })}
              </div>

              <div className="mt-10">
                <a
                  href={portfolioData.contact.email}
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 hover:opacity-95 shadow-lg shadow-cyan-500/25 transition-all"
                >
                  <Mail className="w-4 h-4" />
                  Contact Me
                </a>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      {/* ================================================================= */}
      {/* FOOTER                                                            */}
      {/* ================================================================= */}
      <footer className="relative z-10 border-t border-white/10 bg-[#06080F]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <p className="text-sm font-medium text-slate-300">
              Designed &amp; Developed by{' '}
              <span className="text-white font-semibold">{portfolioData.brand.name}</span>
            </p>
            <p className="text-xs text-slate-500 mt-1">
              &copy; 2026 All Rights Reserved.
            </p>
          </div>
          <button
            onClick={() => scrollToSection('home')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium text-slate-300 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-400/40 transition-colors"
          >
            Back to Top
            <ArrowUp className="w-3.5 h-3.5 text-cyan-400" />
          </button>
        </div>
      </footer>

      {/* Floating Back-to-Top Button */}
      <button
        onClick={() => scrollToSection('home')}
        aria-label="Scroll to top"
        className={`fixed bottom-6 right-6 z-40 p-3 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-cyan-500/30 transition-all duration-300 ${
          showBackToTop
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <ArrowUp className="w-5 h-5" />
      </button>

      {/* ================================================================= */}
      {/* PROJECT DETAILS MODAL                                             */}
      {/* ================================================================= */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-2xl rounded-3xl bg-[#0D1322] border border-white/15 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <ProjectThumbnail theme={selectedProject.theme} code={selectedProject.code} />

            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-black/40 hover:bg-black/70 text-white border border-white/15 backdrop-blur-md transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-6 sm:p-8 max-h-[60vh] overflow-y-auto">
              <h3 className="font-display text-2xl font-bold text-white">
                {selectedProject.title}
              </h3>

              <div className="flex flex-wrap gap-2 mt-3">
                {selectedProject.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-lg font-mono text-xs bg-cyan-500/10 text-cyan-300 border border-cyan-400/20"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mt-5">
                {selectedProject.fullDesc}
              </p>

              <div className="mt-6">
                <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400 mb-3">
                  Key Highlights
                </h4>
                <ul className="space-y-2">
                  {selectedProject.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 pt-5 border-t border-white/10">
                <a
                  href={selectedProject.githubUrl}
                  onClick={(e) => {
                    if (selectedProject.githubUrl === '#') e.preventDefault();
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/15 transition-colors"
                >
                  <Github className="w-4 h-4" />
                  {selectedProject.githubUrl === '#'
                    ? 'Repository Link (Editable Placeholder)'
                    : 'View Repository'}
                  <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                </a>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="ml-auto px-5 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:text-white transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

