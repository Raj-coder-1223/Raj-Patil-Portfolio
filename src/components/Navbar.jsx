import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { portfolioData } from "../data/portfolio";

const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { personal } = portfolioData;

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${scrolled
                    ? "bg-[#070d1c] border-b border-slate-800/40"
                    : "bg-transparent border-b border-transparent"
                }`}
        >
            <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-5">
                {/* Circular Glowing < RP > Logo + Name */}
                <a href="#home" className="group flex items-center gap-3.5">
                    <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500/80 via-blue-500/50 to-cyan-400/80 p-[1.5px] shadow-[0_0_20px_rgba(56,189,248,0.3)] transition duration-300 group-hover:scale-105 group-hover:shadow-[0_0_28px_rgba(0,229,255,0.55)]">
                        <div className="relative flex h-full w-full items-center justify-center rounded-full bg-[#060d1f]">
                            <svg
                                viewBox="0 0 64 64"
                                className="h-11 w-11"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <defs>
                                    <linearGradient id="rpTextGrad" x1="0" y1="0" x2="64" y2="64">
                                        <stop offset="0%" stopColor="#818cf8" />
                                        <stop offset="50%" stopColor="#38bdf8" />
                                        <stop offset="100%" stopColor="#22d3ee" />
                                    </linearGradient>
                                    <filter id="softGlow" x="-30%" y="-30%" width="160%" height="160%">
                                        <feGaussianBlur stdDeviation="1.4" result="blur" />
                                        <feMerge>
                                            <feMergeNode in="blur" />
                                            <feMergeNode in="SourceGraphic" />
                                        </feMerge>
                                    </filter>
                                </defs>

                                {/* 4 Corner Dots */}
                                <circle cx="21" cy="17" r="1.6" fill="#60a5fa" filter="url(#softGlow)" />
                                <circle cx="43" cy="17" r="1.6" fill="#38bdf8" filter="url(#softGlow)" />
                                <circle cx="21" cy="47" r="1.6" fill="#60a5fa" filter="url(#softGlow)" />
                                <circle cx="43" cy="47" r="1.6" fill="#22d3ee" filter="url(#softGlow)" />

                                {/* Left & Right Angle Brackets < > */}
                                <path
                                    d="M17 25L12.5 29L17 33"
                                    stroke="#22d3ee"
                                    strokeWidth="1.6"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    opacity="0.85"
                                />
                                <path
                                    d="M47 25L51.5 29L47 33"
                                    stroke="#818cf8"
                                    strokeWidth="1.6"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    opacity="0.85"
                                />

                                {/* Glowing RP Initials */}
                                <text
                                    x="32"
                                    y="37"
                                    textAnchor="middle"
                                    fill="url(#rpTextGrad)"
                                    filter="url(#softGlow)"
                                    fontFamily="Inter, system-ui, sans-serif"
                                    fontSize="17"
                                    fontWeight="800"
                                    letterSpacing="0.5"
                                >
                                    {personal.initials}
                                </text>
                            </svg>
                        </div>
                    </div>

                    <span className="text-xl font-bold tracking-tight text-white">
                        {personal.name.split(" ")[0]}{" "}
                        <span className="text-[#00e5ff]">
                            {personal.name.split(" ")[1]}
                        </span>
                    </span>
                </a>

                {/* Desktop Links */}
                <nav className="hidden items-center gap-8 md:flex">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-base font-medium text-slate-300 transition hover:text-[#00e5ff]"
                        >
                            {link.name}
                        </a>
                    ))}
                    <a
                        href={personal.resumeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-base font-medium text-slate-300 transition hover:text-[#00e5ff]"
                    >
                        Resume
                    </a>
                    <a
                        href="#contact"
                        className="rounded-xl bg-[#00e5ff] px-6 py-2.5 text-sm font-bold text-slate-950 shadow-[0_0_22px_rgba(0,229,255,0.4)] transition hover:scale-105 hover:brightness-110"
                    >
                        Let&apos;s Connect
                    </a>
                </nav>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="rounded-lg border border-slate-700 p-2 text-slate-300 md:hidden"
                    aria-label="Toggle Menu"
                >
                    {isOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
            </div>

            {/* Mobile Dropdown */}
            {isOpen && (
                <div className="border-t border-slate-800/70 bg-[#070d1c] px-8 py-4 md:hidden">
                    <div className="flex flex-col gap-4">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                className="text-base font-medium text-slate-300 hover:text-[#00e5ff]"
                            >
                                {link.name}
                            </a>
                        ))}
                        <a
                            href={personal.resumeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-base font-medium text-slate-300 hover:text-[#00e5ff]"
                        >
                            Resume
                        </a>
                        <a
                            href="#contact"
                            onClick={() => setIsOpen(false)}
                            className="w-fit rounded-xl bg-[#00e5ff] px-6 py-2.5 text-sm font-bold text-slate-950"
                        >
                            Let&apos;s Connect
                        </a>
                    </div>
                </div>
            )}
        </header>
    );
}