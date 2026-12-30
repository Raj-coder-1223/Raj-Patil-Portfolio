import { motion } from "framer-motion";
import { portfolioData } from "../data/portfolio";

export default function Skills() {
    const { skills } = portfolioData;

    return (
        <section id="skills" className="mx-auto max-w-6xl px-6 py-20">
            {/* Section Heading */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="mb-12 text-center"
            >
                <h2 className="text-3xl font-bold text-white sm:text-4xl">
                    Technical{" "}
                    <span className="bg-gradient-to-r from-cyan-400 to-sky-400 bg-clip-text text-transparent">
                        Skills
                    </span>
                </h2>
                <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-cyan-500" />
            </motion.div>

            {/* 3x2 Skill Category Grid */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {skills.map((group, groupIndex) => (
                    <motion.div
                        key={group.category}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: groupIndex * 0.08 }}
                        className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 transition hover:border-cyan-500/40"
                    >
                        <h3 className="mb-5 text-lg font-semibold text-white">
                            {group.category}
                        </h3>

                        <div className="space-y-4">
                            {group.items.map((skill) => (
                                <div key={skill.name}>
                                    <div className="mb-1.5 flex items-center justify-between text-sm">
                                        <span className="font-medium text-slate-300">
                                            {skill.name}
                                        </span>
                                        <span className="text-xs font-semibold text-cyan-400">
                                            {skill.level}%
                                        </span>
                                    </div>
                                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            whileInView={{ width: `${skill.level}%` }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.8, ease: "easeOut" }}
                                            className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-sky-400"
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Bottom Tech Strip */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mt-10 rounded-2xl border border-cyan-500/20 bg-gradient-to-r from-slate-900 via-cyan-950/20 to-slate-900 px-6 py-5 text-center"
            >
                <p className="text-sm font-medium text-slate-300 sm:text-base">
                    Focused on building modern full-stack &amp; AI applications with{" "}
                    <span className="font-semibold text-cyan-400">
                        React • Node.js • Python • Firebase
                    </span>
                </p>
            </motion.div>
        </section>
    );
}