import { motion } from "framer-motion";
import { Code2, ExternalLink, ArrowUpRight } from "lucide-react";
import { portfolioData } from "../data/portfolio";

export default function Projects() {
    const { projects, contact } = portfolioData;

    return (
        <section id="projects" className="mx-auto max-w-6xl px-6 py-20">
            {/* Section Heading */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="mb-12 text-center"
            >
                <h2 className="text-3xl font-bold text-white sm:text-4xl">
                    Featured{" "}
                    <span className="bg-gradient-to-r from-cyan-400 to-sky-400 bg-clip-text text-transparent">
                        Projects
                    </span>
                </h2>
                <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-cyan-500" />
            </motion.div>

            {/* Project Cards Grid */}
            <div className="grid gap-6 md:grid-cols-2">
                {projects.map((project, index) => (
                    <motion.div
                        key={project.title}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/70 p-6 transition hover:border-cyan-500/40 hover:shadow-[0_0_25px_rgba(6,182,212,0.12)]"
                    >
                        <div>
                            <h3 className="text-xl font-bold text-white">{project.title}</h3>
                            {project.subtitle && (
                                <p className="mt-1 text-xs font-medium text-cyan-400">
                                    {project.subtitle}
                                </p>
                            )}
                            <p className="mt-3 text-sm leading-relaxed text-slate-400">
                                {project.description}
                            </p>

                            {/* Tech Stack Tags */}
                            <div className="mt-5 flex flex-wrap gap-2">
                                {project.techStack.map((tech) => (
                                    <span
                                        key={tech}
                                        className="rounded-full border border-slate-700/80 bg-[#0b1120] px-3 py-1 text-xs font-medium text-cyan-300"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="mt-6 flex items-center gap-3 border-t border-slate-800/80 pt-4">
                            {project.githubUrl && (
                                <a
                                    href={project.githubUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800/60 px-4 py-2 text-xs font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-400"
                                >
                                    <Code2 size={15} />
                                    Code
                                </a>
                            )}
                            {project.liveUrl && (
                                <a
                                    href={project.liveUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-cyan-500 to-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:brightness-110"
                                >
                                    <ExternalLink size={15} />
                                    Demo
                                </a>
                            )}
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* View All on GitHub Button */}
            <div className="mt-10 text-center">
                <a
                    href={contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-cyan-500/40 bg-slate-900 px-6 py-2.5 text-sm font-medium text-cyan-400 transition hover:border-cyan-400 hover:bg-cyan-500/10"
                >
                    View All Projects on GitHub
                    <ArrowUpRight size={16} />
                </a>
            </div>
        </section>
    );
}