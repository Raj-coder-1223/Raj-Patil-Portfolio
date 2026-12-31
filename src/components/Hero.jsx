import { motion } from "framer-motion";
import { ArrowRight, Download, Mail } from "lucide-react";

const GithubIcon = () => (
    <svg
        viewBox="0 0 24 24"
        width="20"
        height="20"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
    >
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
);

const LinkedinIcon = () => (
    <svg
        viewBox="0 0 24 24"
        width="20"
        height="20"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
    >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
    </svg>
);

export default function Hero() {
    return (
        <section
            id="home"
            className="relative mx-auto flex min-h-[calc(100vh-80px)] w-full max-w-[1400px] flex-col-reverse items-center justify-between gap-12 px-6 py-16 sm:px-10 lg:flex-row lg:px-14"
        >
            {/* Left Content */}
            <motion.div
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="flex-1 text-center lg:text-left"
            >
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-[#00e5ff] uppercase">
                    <span className="h-2 w-2 rounded-full bg-[#00e5ff] shadow-[0_0_8px_#00e5ff]" />
                    Available for Opportunities
                </div>

                <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
                    Hi, I&apos;m{" "}
                    <span className="bg-gradient-to-r from-[#00e5ff] via-sky-400 to-teal-300 bg-clip-text text-transparent">
                        Raj Patil
                    </span>
                </h1>

                <h2 className="mt-4 text-xl font-semibold text-slate-200 sm:text-2xl">
                    B.Tech AI Student &amp; Full-Stack Developer
                </h2>

                <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base lg:mx-0">
                    I design and build scalable, real-time web applications using React,
                    Node.js, Express, and MongoDB—blending clean architecture with
                    AI-driven logic and modern UI/UX. Currently pursuing my B.Tech in
                    Artificial Intelligence at Parul University, I love turning bold ideas
                    into fast, interactive products that people genuinely enjoy using.
                </p>

                {/* Quick Focus Badges */}
                <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
                    {[
                        "MERN Stack",
                        "AI & Problem Solving",
                        "Real-Time Apps (Socket.IO / WebRTC)",
                        "UI/UX Focused",
                    ].map((tag) => (
                        <span
                            key={tag}
                            className="rounded-full border border-slate-700/80 bg-[#0b1222]/70 px-3.5 py-1 text-xs font-medium text-slate-300"
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                {/* Action Buttons */}
                <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
                    <a
                        href="#projects"
                        className="inline-flex items-center gap-2 rounded-xl bg-[#00e5ff] px-6 py-3 text-sm font-bold text-[#070d1c] shadow-[0_0_20px_rgba(0,229,255,0.35)] transition hover:bg-cyan-300"
                    >
                        View Projects
                        <ArrowRight size={18} />
                    </a>

                    <a
                        href="/resume.pdf"
                        download
                        className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-[#0b1222]/80 px-6 py-3 text-sm font-semibold text-white transition hover:border-cyan-500/50 hover:text-[#00e5ff]"
                    >
                        <Download size={18} />
                        Download Resume
                    </a>
                </div>

                {/* Social Links */}
                <div className="mt-8 flex items-center justify-center gap-4 lg:justify-start">
                    <a
                        href="https://github.com/Raj-coder-1223"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="GitHub"
                        className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-800 bg-[#0b1222]/80 text-slate-400 transition hover:border-cyan-500/40 hover:text-[#00e5ff]"
                    >
                        <GithubIcon />
                    </a>

                    <a
                        href="https://www.linkedin.com"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="LinkedIn"
                        className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-800 bg-[#0b1222]/80 text-slate-400 transition hover:border-cyan-500/40 hover:text-[#00e5ff]"
                    >
                        <LinkedinIcon />
                    </a>

                    <a
                        href="#contact"
                        aria-label="Email"
                        className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-800 bg-[#0b1222]/80 text-slate-400 transition hover:border-cyan-500/40 hover:text-[#00e5ff]"
                    >
                        <Mail size={20} />
                    </a>
                </div>
            </motion.div>

            {/* Right Profile Image */}
            <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="relative flex flex-1 items-center justify-center"
            >
                <div className="relative h-64 w-64 rounded-full bg-gradient-to-tr from-[#00e5ff] via-sky-500 to-indigo-500 p-[3px] shadow-[0_0_50px_rgba(0,229,255,0.28)] sm:h-80 sm:w-80 lg:h-[360px] lg:w-[360px]">
                    <div className="h-full w-full overflow-hidden rounded-full bg-[#070d1c] p-1.5">
                        <img
                            src="/profile.png"
                            alt="Raj Patil"
                            className="h-full w-full rounded-full object-cover object-[center_20%] scale-105"
                        />
                    </div>
                </div>
            </motion.div>
        </section>
    );
}