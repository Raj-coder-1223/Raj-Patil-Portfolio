import { motion } from "framer-motion";
import { Download, Mail } from "lucide-react";
import { portfolioData } from "../data/portfolio";

export default function Hero() {
    const { personal, contact } = portfolioData;
    const nameParts = personal.fullName.split(" ");
    const lastName = nameParts.pop();
    const firstNames = nameParts.join(" ");

    return (
        <section
            id="home"
            className="relative mx-auto flex min-h-[calc(100vh-80px)] w-full max-w-[1400px] flex-col-reverse items-center justify-between gap-12 px-6 py-14 sm:px-10 md:flex-row lg:px-14 lg:py-20"
        >
            {/* Left Side Content */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="flex-1 text-center md:text-left"
            >
                {/* Availability Badge */}
                <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-5 py-2 text-sm font-medium text-cyan-300">
                    <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
                    {personal.availability}
                </div>

                {/* Two-tone Bold Name */}
                <h1 className="text-5xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl">
                    {firstNames}
                    <br />
                    <span className="text-[#00e5ff] drop-shadow-[0_0_20px_rgba(0,229,255,0.38)]">
                        {lastName}
                    </span>
                </h1>

                <h2 className="mt-5 text-2xl font-medium text-slate-300 sm:text-3xl">
                    {personal.role}
                </h2>

                {/* Intro */}
                <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
                    {personal.intro}
                </p>

                {/* Skill Pills */}
                <div className="mt-7 flex flex-wrap justify-center gap-3 md:justify-start">
                    {personal.heroSkills.map((skill) => (
                        <span
                            key={skill}
                            className="rounded-full border border-slate-700/90 bg-slate-900/70 px-5 py-2 text-sm font-medium text-slate-200 backdrop-blur-sm transition hover:border-cyan-400/50 hover:text-cyan-300"
                        >
                            {skill}
                        </span>
                    ))}
                </div>

                {/* Action Buttons */}
                <div className="mt-9 flex flex-wrap items-center justify-center gap-4 md:justify-start">
                    <a
                        href="#projects"
                        className="inline-flex items-center justify-center rounded-xl bg-[#00e5ff] px-8 py-3 text-base font-semibold text-slate-950 shadow-[0_0_26px_rgba(0,229,255,0.45)] transition hover:scale-105 hover:brightness-110"
                    >
                        View Projects
                    </a>

                    <a
                        href={personal.resumeUrl}
                        download
                        className="inline-flex items-center gap-2.5 rounded-xl border border-indigo-400/50 bg-[#0b1222]/80 px-7 py-3 text-base font-medium text-slate-200 transition hover:border-cyan-400 hover:text-white"
                    >
                        <Download size={18} className="text-indigo-300" />
                        Download Resume
                    </a>

                    <a
                        href="#contact"
                        className="inline-flex items-center justify-center rounded-xl border border-cyan-500/40 bg-[#0b1222]/80 px-7 py-3 text-base font-medium text-cyan-300 transition hover:border-cyan-400 hover:bg-cyan-500/10"
                    >
                        Get in Touch
                    </a>
                </div>

                {/* Social Icons */}
                <div className="mt-8 flex items-center justify-center gap-4 md:justify-start">
                    <a
                        href={contact.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/60 text-slate-300 transition hover:border-cyan-400 hover:text-cyan-400"
                        aria-label="GitHub"
                    >
                        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                            <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.01c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
                        </svg>
                    </a>
                    <a
                        href={contact.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/60 text-slate-300 transition hover:border-cyan-400 hover:text-cyan-400"
                        aria-label="LinkedIn"
                    >
                        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                            <path d="M4.98 3.5a2.49 2.49 0 1 1 0 4.98 2.49 2.49 0 0 1 0-4.98zM3 9.75h4v11.5H3V9.75zm7 0h3.83v1.57h.05c.53-1.01 1.84-2.07 3.78-2.07 4.04 0 4.79 2.66 4.79 6.12v5.88h-4v-5.21c0-1.24-.02-2.84-1.73-2.84-1.73 0-2 1.35-2 2.75v5.3h-4V9.75z" />
                        </svg>
                    </a>
                    <a
                        href={`mailto:${contact.email}`}
                        className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/60 text-slate-300 transition hover:border-cyan-400 hover:text-cyan-400"
                        aria-label="Email"
                    >
                        <Mail size={20} />
                    </a>
                </div>
            </motion.div>

            {/* Right Side Profile Photo with Ambient Teal Glow */}
            <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="relative flex items-center justify-center"
            >
                {/* Wide soft background glow */}
                <div className="pointer-events-none absolute h-96 w-96 rounded-full bg-cyan-400/20 blur-3xl lg:h-[460px] lg:w-[460px]" />

                {/* Crisp glowing ring */}
                <div className="relative h-72 w-72 overflow-hidden rounded-full border-2 border-white/80 bg-slate-900 shadow-[0_0_60px_rgba(0,229,255,0.38)] sm:h-80 sm:w-80 md:h-[360px] md:w-[360px] lg:h-[420px] lg:w-[420px]">
                    <img
                        src={personal.profileImage}
                        alt={personal.name}
                        className="h-full w-full object-cover"
                        onError={(e) => {
                            e.currentTarget.style.display = "none";
                        }}
                    />
                </div>
            </motion.div>
        </section>
    );
}