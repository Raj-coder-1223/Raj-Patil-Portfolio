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
    iconStyle: "border-sky-400/30 bg-sky-500/15 text-sky-300",
    hoverStyle: "hover:border-sky-400/50 hover:shadow-[0_0_25px_rgba(56,189,248,0.12)]",
    title: "Education",
    subtitle: "B.Tech in Artificial Intelligence",
    details: (
      <>
        <span className="font-semibold text-sky-300">Parul University</span>,
        Vadodara, Gujarat
      </>
    ),
    badge: "Expected Graduation: 2028 • CGPA: 6.5",
    badgeStyle: "text-sky-300",
  },
  {
    icon: <Code2 size={22} />,
    iconStyle: "border-cyan-400/30 bg-cyan-500/15 text-[#00e5ff]",
    hoverStyle: "hover:border-cyan-400/50 hover:shadow-[0_0_25px_rgba(0,229,255,0.12)]",
    title: "Technical Focus",
    subtitle: "Full-Stack & AI Engineering",
    details: (
      <>
        Building{" "}
        <span className="font-semibold text-white">scalable web apps</span> with{" "}
        <span className="font-semibold text-[#00e5ff]">
          React.js, Vite, Node.js, Express, MongoDB
        </span>
        , plus real-time{" "}
        <span className="font-semibold text-sky-300">Socket.IO & WebRTC</span>.
      </>
    ),
  },
  {
    icon: <Sparkles size={22} />,
    iconStyle: "border-indigo-400/30 bg-indigo-500/15 text-indigo-300",
    hoverStyle: "hover:border-indigo-400/50 hover:shadow-[0_0_25px_rgba(129,140,248,0.12)]",
    title: "Passion",
    subtitle: "Design Meets Intelligence",
    details: (
      <>
        Blending{" "}
        <span className="font-semibold text-indigo-300">AI-driven logic</span>{" "}
        with modern{" "}
        <span className="font-semibold text-emerald-300">UI/UX design</span>,
        prompt engineering, and clean architecture for impactful products.
      </>
    ),
  },
];

const journeyChapters = [
  {
    number: "01",
    chapter: "Chapter 01",
    subtitle: "The Spark",
    title: "Curiosity Over Perfection",
    icon: <Cpu size={18} />,
    story: (
      <>
        I started my{" "}
        <span className="font-semibold text-sky-300">B.Tech in AI</span> at
        Parul University without all the answers—just the hunger to figure them
        out. Late nights debugging{" "}
        <span className="font-semibold text-[#00e5ff]">
          C, Java, Python, and DSA
        </span>{" "}
        stopped feeling like roadblocks and became puzzles I{" "}
        <span className="font-semibold text-white">refused to lose to</span>.
      </>
    ),
    lesson:
      "Lesson: You don't need to know everything on day one—just refuse to quit.",
    tags: ["C / Java / Python", "DSA", "DBMS", "AI Fundamentals"],
  },
  {
    number: "02",
    chapter: "Chapter 02",
    subtitle: "The Turning Point",
    title: "From Terminal Logic to Real Experiences",
    icon: <Layers size={18} />,
    story: (
      <>
        Code stuck in a terminal wasn&apos;t enough—I wanted to build things
        people could actually see and use. Moving into the{" "}
        <span className="font-semibold text-[#00e5ff]">MERN stack</span> and
        collaborating on{" "}
        <span className="font-semibold text-emerald-300">Neo Yatra</span> taught
        me that great software is built through{" "}
        <span className="font-semibold text-white">
          teamwork, clean design, and shared vision
        </span>
        .
      </>
    ),
    lesson:
      "Lesson: Code only matters when it solves something real for real people.",
    tags: ["React.js", "Vite", "Node.js", "MongoDB", "Neo Yatra"],
  },
  {
    number: "03",
    chapter: "Chapter 03",
    subtitle: "The Leap",
    title: "Thinking Like a Product Engineer",
    icon: <Rocket size={18} />,
    story: (
      <>
        I stopped building tutorials and started{" "}
        <span className="font-semibold text-emerald-300">
          shipping platforms
        </span>
        . From{" "}
        <span className="font-semibold text-[#00e5ff]">MovieBond&apos;s</span>{" "}
        real-time watch parties with{" "}
        <span className="font-semibold text-sky-300">Socket.IO and WebRTC</span>{" "}
        to refining{" "}
        <span className="font-semibold text-indigo-300">AquaSentinel</span>,
        every solved bug turned self-doubt into{" "}
        <span className="font-semibold text-white">earned confidence</span>.
      </>
    ),
    lesson:
      "Lesson: Confidence isn't gifted—it's built one shipped feature at a time.",
    tags: ["MovieBond", "AquaSentinel", "Socket.IO", "WebRTC"],
  },
  {
    number: "04",
    chapter: "Chapter 04",
    subtitle: "The Test",
    title: "Standing Ground Under Pressure",
    icon: <Briefcase size={18} />,
    story: (
      <>
        When team challenges hit during my{" "}
        <span className="font-semibold text-indigo-300">
          October 2026 internship
        </span>
        , walking away was the easy option—I chose to stay and take{" "}
        <span className="font-semibold text-white">ownership</span>. Combined
        with my discipline as a{" "}
        <span className="font-semibold text-sky-300">
          TCS iON exam invigilator
        </span>
        , I learned that{" "}
        <span className="font-semibold text-emerald-300">character</span>{" "}
        defines an engineer as much as code.
      </>
    ),
    lesson: "Lesson: Real growth begins the moment comfort ends.",
    tags: ["Internship", "Ownership", "Resilience", "Discipline"],
  },
  {
    number: "05",
    chapter: "Chapter 05",
    subtitle: "The Edge",
    title: "Where Code Meets Creativity",
    icon: <PenTool size={18} />,
    story: (
      <>
        <span className="font-semibold text-indigo-300">AI design</span>,
        posters, esports branding, and{" "}
        <span className="font-semibold text-emerald-300">Hindi poetry</span>{" "}
        aren&apos;t distractions from tech—they&apos;re my{" "}
        <span className="font-semibold text-white">creative edge</span>. They
        train my eye for rhythm, emotion, and detail so every interface I build{" "}
        <span className="font-semibold text-[#00e5ff]">feels alive</span>, not
        just functional.
      </>
    ),
    lesson:
      "Lesson: Your creative side is what turns good work into unforgettable work.",
    tags: ["UI/UX Design", "Prompt Engineering", "Storytelling"],
  },
];

const quickStats = [
  { value: "B.Tech AI", label: "Parul University", color: "text-sky-300" },
  { value: "MERN + AI", label: "Core Tech Focus", color: "text-[#00e5ff]" },
  { value: "3+ Projects", label: "Built & Collaborated", color: "text-emerald-300" },
  { value: "2028", label: "Graduation Year", color: "text-indigo-300" },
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
          <span className="bg-gradient-to-r from-[#00e5ff] via-sky-300 to-indigo-400 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(0,229,255,0.3)]">
            Me
          </span>
        </h2>
        <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-gradient-to-r from-[#00e5ff] to-indigo-400 shadow-[0_0_12px_#00e5ff]" />
        <p className="mx-auto mt-4 max-w-2xl text-base text-slate-200">
          A student of{" "}
          <span className="font-semibold text-indigo-300">
            artificial intelligence
          </span>
          , a builder of{" "}
          <span className="font-semibold text-[#00e5ff]">web experiences</span>,
          and a believer that{" "}
          <span className="font-semibold text-emerald-300">
            consistent effort
          </span>{" "}
          turns any starting point into a story worth telling.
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
            className={`rounded-2xl border border-slate-700/80 bg-[#0b1222]/90 p-7 transition duration-300 ${item.hoverStyle}`}
          >
            <div
              className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl border ${item.iconStyle}`}
            >
              {item.icon}
            </div>
            <h3 className="text-xl font-bold text-white">{item.title}</h3>
            <p className="mt-1.5 text-sm font-semibold text-slate-100">
              {item.subtitle}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-200">
              {item.details}
            </p>
            {item.badge && (
              <p className={`mt-4 text-xs font-bold ${item.badgeStyle}`}>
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
            className="rounded-2xl border border-slate-700/80 bg-[#0b1222]/80 px-6 py-5 text-center transition hover:border-cyan-400/40"
          >
            <p className={`text-2xl font-extrabold ${stat.color}`}>
              {stat.value}
            </p>
            <p className="mt-1 text-xs font-semibold text-slate-200">
              {stat.label}
            </p>
          </div>
        ))}
      </motion.div>

      {/* ✨ Signature "My Journey" Story Theme */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative mt-14 overflow-hidden rounded-3xl border border-indigo-400/30 bg-[#080d1e] p-7 shadow-[0_0_60px_rgba(79,70,229,0.16)] sm:p-10 lg:p-12"
      >
        {/* Ambient Signature Glows */}
        <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-indigo-500/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-cyan-500/20 blur-3xl" />

        {/* Header */}
        <div className="relative z-10 mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-6">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#00e5ff]/25 to-indigo-500/35 text-[#00e5ff] shadow-[0_0_20px_rgba(0,229,255,0.25)]">
              <Compass size={24} />
            </div>
            <div>
              <h3 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                My{" "}
                <span className="bg-gradient-to-r from-[#00e5ff] via-sky-300 to-indigo-400 bg-clip-text text-transparent">
                  Journey
                </span>
              </h3>
              <p className="text-sm text-slate-200">
                Five chapters of curiosity, setbacks, breakthroughs, and relentless learning
              </p>
            </div>
          </div>

          <span className="rounded-full border border-indigo-400/40 bg-indigo-500/15 px-4 py-1.5 text-xs font-bold tracking-wider text-indigo-200 uppercase">
            Story Mode
          </span>
        </div>

        {/* Opening Quote Banner */}
        <div className="relative z-10 mb-12 flex items-start gap-4 rounded-2xl border border-cyan-400/30 bg-gradient-to-r from-[#0d1830]/95 via-[#101633]/95 to-[#191438]/95 p-6 backdrop-blur-sm">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/20 text-[#00e5ff]">
            <Quote size={20} />
          </div>
          <p className="text-sm italic leading-relaxed text-slate-100 sm:text-base">
            &ldquo;Great developers aren&apos;t born knowing every framework—they are{" "}
            <span className="font-semibold text-[#00e5ff]">forged</span> in the
            moments they{" "}
            <span className="font-semibold text-emerald-300">
              refuse to give up
            </span>{" "}
            on a problem that scares them.&rdquo;
          </p>
        </div>

        {/* Glowing Gradient Timeline */}
        <div className="relative z-10 space-y-8 pl-8 sm:pl-12">
          {/* Vertical Gradient Spine */}
          <div className="pointer-events-none absolute top-2 bottom-2 left-2.5 w-[2px] bg-gradient-to-b from-[#00e5ff] via-indigo-500 to-emerald-400/60 sm:left-3.5" />

          {journeyChapters.map((item, idx) => (
            <motion.div
              key={item.chapter}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="group relative overflow-hidden rounded-2xl border border-white/15 bg-[#0b132b]/85 p-6 backdrop-blur-sm transition duration-300 hover:border-cyan-400/50 hover:bg-[#0e1733] sm:p-8"
            >
              {/* Glowing Node Dot on Spine */}
              <span className="absolute -left-[29px] top-8 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#00e5ff] bg-[#080d1e] shadow-[0_0_14px_rgba(0,229,255,0.9)] transition group-hover:scale-125 sm:-left-[41px]" />

              {/* Left Gradient Hover Bar */}
              <span className="absolute top-0 bottom-0 left-0 w-1 bg-gradient-to-b from-[#00e5ff] to-indigo-500 opacity-0 transition duration-300 group-hover:opacity-100" />

              {/* Subtle Watermark Chapter Number */}
              <span className="pointer-events-none absolute -top-2 right-5 select-none text-6xl font-black tracking-tighter text-white/[0.05] transition group-hover:text-cyan-400/[0.12] sm:text-7xl">
                {item.number}
              </span>

              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500/25 to-indigo-500/25 text-[#00e5ff]">
                  {item.icon}
                </span>
                <span className="bg-gradient-to-r from-[#00e5ff] to-indigo-300 bg-clip-text text-xs font-extrabold tracking-wider text-transparent uppercase">
                  {item.chapter} • {item.subtitle}
                </span>
              </div>

              <h4 className="mt-3 text-xl font-bold text-white sm:text-2xl">
                {item.title}
              </h4>

              <p className="mt-4 text-sm leading-relaxed text-slate-200 sm:text-[15px]">
                {item.story}
              </p>

              {/* Key Lesson Pill */}
              <div className="mt-5 rounded-xl border-l-2 border-[#00e5ff] bg-cyan-500/[0.09] px-4 py-2.5 text-xs font-bold text-cyan-200 sm:text-sm">
                {item.lesson}
              </div>

              {/* Tags */}
              <div className="mt-5 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3 py-1 text-xs font-semibold text-slate-100 transition hover:border-cyan-400/50 hover:text-cyan-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Closing Manifesto Card */}
        <div className="relative z-10 mt-12 rounded-2xl bg-gradient-to-r from-[#00e5ff]/50 via-indigo-500/50 to-emerald-400/50 p-[1px]">
          <div className="rounded-[15px] bg-[#090f24] p-7 sm:p-8">
            <h4 className="bg-gradient-to-r from-white via-cyan-200 to-indigo-300 bg-clip-text text-lg font-extrabold text-transparent sm:text-xl">
              The Next Chapter Is Still Being Written
            </h4>
            <p className="mt-3 text-sm leading-relaxed text-slate-200 sm:text-[15px]">
              I&apos;m still early in my journey, and that&apos;s what excites me most. Every new project, every internship, and every challenge ahead is another chance to push my limits—combining{" "}
              <span className="font-semibold text-indigo-300">
                artificial intelligence
              </span>
              ,{" "}
              <span className="font-semibold text-[#00e5ff]">
                full-stack engineering
              </span>
              , and{" "}
              <span className="font-semibold text-emerald-300">
                creative design
              </span>{" "}
              into products that truly matter.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}