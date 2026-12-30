import { motion } from "framer-motion";
import {
    GraduationCap,
    Code2,
    Sparkles,
    Compass,
    Cpu,
    Layers,
    Rocket,
    Briefcase,
    PenTool,
    Quote,
} from "lucide-react";

const highlights = [
    {
        icon: <GraduationCap size={22} />,
        title: "Education",
        subtitle: "B.Tech in Artificial Intelligence",
        details: "Parul University, Vadodara, Gujarat",
        badge: "Expected Graduation: 2028 • CGPA: 6.5",
    },
    {
        icon: <Code2 size={22} />,
        title: "Technical Focus",
        subtitle: "Full-Stack & AI Engineering",
        details:
            "Building responsive, scalable web applications with React.js, Vite, Node.js, Express.js, MongoDB, and integrating real-time features with Socket.IO and WebRTC.",
    },
    {
        icon: <Sparkles size={22} />,
        title: "Passion",
        subtitle: "Design Meets Intelligence",
        details:
            "Blending AI-driven logic with modern UI/UX design, creative prompt engineering, and clean architecture to craft impactful digital experiences.",
    },
];

const journeyChapters = [
    {
        number: "01",
        chapter: "Chapter 01",
        subtitle: "The Spark",
        title: "Every Big Build Begins With Curiosity",
        icon: <Cpu size={18} />,
        story: [
            "I didn't walk into engineering with all the answers—I walked in with curiosity and a determination to figure things out. When I began my B.Tech in Artificial Intelligence at Parul University, the world of C, Java, Python, Data Structures, Operating Systems, DBMS, and 8085 Microprocessor architecture felt huge and intimidating at first.",
            "But slowly, late-night debugging sessions stopped feeling like roadblocks and started feeling like puzzles waiting to be unlocked. Every working program taught me something bigger than syntax: that complex problems always break down when you refuse to quit on them.",
        ],
        lesson:
            "Lesson: You don't need to know everything on day one—you just need the courage to keep learning.",
        tags: ["C / Java / Python", "DSA", "DBMS", "OS", "AI Fundamentals"],
    },
    {
        number: "02",
        chapter: "Chapter 02",
        subtitle: "The Turning Point",
        title: "Turning Logic Into Experiences People Can Touch",
        icon: <Layers size={18} />,
        story: [
            "There came a moment when writing code that only lived in a black terminal stopped feeling enough. I wanted to build things people could actually see, click, and enjoy. That realization pulled me straight into full-stack web development—learning React.js, Vite, Node.js, Express.js, MongoDB, and version control with Git and GitHub.",
            "Collaborating on projects like the Neo Yatra web application showed me the magic of teamwork. Designing the split-screen login interface and merging updates alongside my teammates taught me that great software isn't built in isolation—it's built through communication, patience, and shared vision.",
        ],
        lesson:
            "Lesson: Code becomes meaningful the moment it solves a real problem for a real person.",
        tags: ["React.js", "Vite", "Node.js", "Express.js", "MongoDB", "Neo Yatra"],
    },
    {
        number: "03",
        chapter: "Chapter 03",
        subtitle: "The Leap",
        title: "From Practice Projects to Real-World Platforms",
        icon: <Rocket size={18} />,
        story: [
            "Once the basics clicked, I pushed myself to stop building small tutorials and start thinking like a product engineer. That mindset led to MovieBond—a full-stack movie discovery and social watch-party platform powered by the TMDB API, Socket.IO, and WebRTC for real-time interaction.",
            "Alongside that, refining the vision and presentation of AquaSentinel taught me how to take a technical idea and communicate its real-world value clearly. Every bug I fixed, every API I connected, and every UI tweak I obsessed over turned confidence from something I hoped for into something I earned.",
        ],
        lesson:
            "Lesson: Confidence isn't gifted—it's built one shipped feature at a time.",
        tags: ["MovieBond", "AquaSentinel", "Socket.IO", "WebRTC", "TMDB API"],
    },
    {
        number: "04",
        chapter: "Chapter 04",
        subtitle: "The Test",
        title: "Choosing Growth When Things Got Uncomfortable",
        icon: <Briefcase size={18} />,
        story: [
            "Real growth rarely happens when everything goes smoothly. During my internship in October 2026, I faced internal team challenges where the easiest choice would have been to step back and walk away. Instead, I chose to stay, take ownership, and keep showing up.",
            "Even earlier, serving as a CCTV Executive and Invigilator for TCS iON assessments at Parul University had already shaped my discipline—teaching me how to stay calm, focused, and accountable under pressure. Those experiences reminded me that character matters just as much as technical skill.",
        ],
        lesson:
            "Lesson: Anyone can show up when it's easy. Real engineers grow when they stand their ground and adapt.",
        tags: ["Internship", "Resilience", "Ownership", "Accountability"],
    },
    {
        number: "05",
        chapter: "Chapter 05",
        subtitle: "The Soul Behind the Screen",
        title: "Where Code Meets Creativity",
        icon: <PenTool size={18} />,
        story: [
            "I've never believed that technology and creativity belong in separate boxes. Outside of coding, I spend time crafting AI-generated portraits, vintage posters, and esports branding, and writing original Hindi and Hinglish poetry and music.",
            "That creative side isn't a distraction from engineering—it's my superpower. It sharpens my eye for design, color, rhythm, and human emotion, helping me build websites and interfaces that don't just function well, but actually feel alive.",
        ],
        lesson:
            "Lesson: Your unique passions are what turn good work into unforgettable work.",
        tags: ["UI/UX Design", "Prompt Engineering", "Storytelling", "Creative Vision"],
    },
];

const quickStats = [
    { value: "B.Tech AI", label: "Parul University" },
    { value: "MERN + AI", label: "Core Tech Focus" },
    { value: "3+ Projects", label: "Built & Collaborated" },
    { value: "2028", label: "Graduation Year" },
];

export default function About() {
    return (
        <section
            id="about"
            className="mx-auto w-full max-w-[1400px] px-6 py-20 sm:px-10 lg:px-14"
        >
            {/* Section Heading */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="mb-14 text-center"
            >
                <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                    About{" "}
                    <span className="text-[#00e5ff] drop-shadow-[0_0_18px_rgba(0,229,255,0.3)]">
                        Me
                    </span>
                </h2>
                <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[#00e5ff] shadow-[0_0_12px_#00e5ff]" />
                <p className="mx-auto mt-4 max-w-2xl text-base text-slate-400">
                    A student of artificial intelligence, a builder of web experiences, and a believer that consistent effort can turn any starting point into a story worth telling.
                </p>
            </motion.div>

            {/* Top 3 Highlight Cards */}
            <div className="grid gap-6 md:grid-cols-3">
                {highlights.map((item, idx) => (
                    <motion.div
                        key={item.title}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: idx * 0.1 }}
                        className="rounded-2xl border border-slate-800/90 bg-[#0b1222]/80 p-7 transition duration-300 hover:border-cyan-500/40 hover:shadow-[0_0_25px_rgba(0,229,255,0.08)]"
                    >
                        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-500/20 bg-cyan-500/10 text-[#00e5ff]">
                            {item.icon}
                        </div>
                        <h3 className="text-xl font-bold text-white">{item.title}</h3>
                        <p className="mt-1.5 text-sm font-semibold text-slate-200">
                            {item.subtitle}
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-slate-400">
                            {item.details}
                        </p>
                        {item.badge && (
                            <p className="mt-4 text-xs font-semibold text-[#00e5ff]">
                                {item.badge}
                            </p>
                        )}
                    </motion.div>
                ))}
            </div>

            {/* Quick Snapshot Stats Strip */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4"
            >
                {quickStats.map((stat) => (
                    <div
                        key={stat.label}
                        className="rounded-2xl border border-slate-800/80 bg-[#0b1222]/60 px-6 py-5 text-center"
                    >
                        <p className="text-2xl font-extrabold text-[#00e5ff]">
                            {stat.value}
                        </p>
                        <p className="mt-1 text-xs font-medium text-slate-400">
                            {stat.label}
                        </p>
                    </div>
                ))}
            </motion.div>

            {/* ✨ Signature "My Journey" Story Theme (Distinct Indigo + Cyan Ambient Glass) */}
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative mt-14 overflow-hidden rounded-3xl border border-indigo-400/20 bg-[#080d1e] p-7 shadow-[0_0_60px_rgba(79,70,229,0.12)] sm:p-10 lg:p-12"
            >
                {/* Ambient Signature Glows (Exclusive to My Journey) */}
                <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-indigo-500/20 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-cyan-500/15 blur-3xl" />

                {/* Header */}
                <div className="relative z-10 mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
                    <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#00e5ff]/25 to-indigo-500/30 text-[#00e5ff] shadow-[0_0_20px_rgba(0,229,255,0.2)]">
                            <Compass size={24} />
                        </div>
                        <div>
                            <h3 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                                My{" "}
                                <span className="bg-gradient-to-r from-[#00e5ff] via-sky-400 to-indigo-400 bg-clip-text text-transparent">
                                    Journey
                                </span>
                            </h3>
                            <p className="text-sm text-slate-400">
                                Five chapters of curiosity, setbacks, breakthroughs, and relentless learning
                            </p>
                        </div>
                    </div>

                    <span className="rounded-full border border-indigo-400/30 bg-indigo-500/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-indigo-300 uppercase">
                        Story Mode
                    </span>
                </div>

                {/* Opening Quote Banner */}
                <div className="relative z-10 mb-12 flex items-start gap-4 rounded-2xl border border-cyan-400/20 bg-gradient-to-r from-[#0d1830]/90 via-[#101633]/90 to-[#191438]/90 p-6 backdrop-blur-sm">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 text-[#00e5ff]">
                        <Quote size={20} />
                    </div>
                    <p className="text-sm italic leading-relaxed text-slate-200 sm:text-base">
                        &ldquo;Great developers aren&apos;t born knowing every framework—they are forged in the moments they refuse to give up on a problem that scares them.&rdquo;
                    </p>
                </div>

                {/* Glowing Gradient Timeline */}
                <div className="relative z-10 space-y-8 pl-8 sm:pl-12">
                    {/* Vertical Gradient Spine */}
                    <div className="pointer-events-none absolute top-2 bottom-2 left-2.5 w-[2px] bg-gradient-to-b from-[#00e5ff] via-indigo-500 to-purple-500/40 sm:left-3.5" />

                    {journeyChapters.map((item, idx) => (
                        <motion.div
                            key={item.chapter}
                            initial={{ opacity: 0, x: -16 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.45, delay: idx * 0.08 }}
                            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b132b]/75 p-6 backdrop-blur-sm transition duration-300 hover:border-cyan-400/40 hover:bg-[#0e1733]/90 sm:p-8"
                        >
                            {/* Glowing Node Dot on Spine */}
                            <span className="absolute -left-[29px] top-8 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#00e5ff] bg-[#080d1e] shadow-[0_0_14px_rgba(0,229,255,0.8)] transition group-hover:scale-125 sm:-left-[41px]" />

                            {/* Left Gradient Hover Bar */}
                            <span className="absolute top-0 bottom-0 left-0 w-1 bg-gradient-to-b from-[#00e5ff] to-indigo-500 opacity-0 transition duration-300 group-hover:opacity-100" />

                            {/* Subtle Watermark Chapter Number */}
                            <span className="pointer-events-none absolute -top-2 right-5 select-none text-6xl font-black tracking-tighter text-white/[0.04] transition group-hover:text-cyan-400/[0.09] sm:text-7xl">
                                {item.number}
                            </span>

                            <div className="flex items-center gap-2.5">
                                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500/20 to-indigo-500/20 text-[#00e5ff]">
                                    {item.icon}
                                </span>
                                <span className="bg-gradient-to-r from-[#00e5ff] to-indigo-300 bg-clip-text text-xs font-bold tracking-wider text-transparent uppercase">
                                    {item.chapter} • {item.subtitle}
                                </span>
                            </div>

                            <h4 className="mt-3 text-xl font-bold text-white sm:text-2xl">
                                {item.title}
                            </h4>

                            <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                                {item.story.map((paragraph, pIdx) => (
                                    <p key={pIdx}>{paragraph}</p>
                                ))}
                            </div>

                            {/* Key Lesson Pill */}
                            <div className="mt-5 rounded-xl border-l-2 border-[#00e5ff] bg-cyan-500/[0.06] px-4 py-2.5 text-xs font-semibold text-cyan-200 sm:text-sm">
                                {item.lesson}
                            </div>

                            {/* Tags */}
                            <div className="mt-5 flex flex-wrap gap-2">
                                {item.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="rounded-full border border-indigo-400/20 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-slate-200 transition hover:border-cyan-400/40 hover:text-cyan-300"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Closing Manifesto Card */}
                <div className="relative z-10 mt-12 rounded-2xl bg-gradient-to-r from-[#00e5ff]/40 via-indigo-500/40 to-purple-500/40 p-[1px]">
                    <div className="rounded-[15px] bg-[#090f24] p-7 sm:p-8">
                        <h4 className="bg-gradient-to-r from-white via-cyan-200 to-indigo-300 bg-clip-text text-lg font-extrabold text-transparent sm:text-xl">
                            The Next Chapter Is Still Being Written
                        </h4>
                        <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                            I&apos;m still early in my journey, and that&apos;s what excites me most. Every new project, every internship, and every challenge ahead is another chance to push my limits further—combining artificial intelligence, full-stack engineering, and creative design into products that truly matter. If you&apos;re looking for someone who brings hunger, resilience, and heart to the table, let&apos;s build the next chapter together.
                        </p>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}