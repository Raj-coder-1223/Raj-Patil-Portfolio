import { useState } from "react";
import { motion } from "framer-motion";
import {
    Mail,
    Send,
    User,
    MessageSquare,
    MapPin,
    Code2,
} from "lucide-react";
import { portfolioData } from "../data/portfolio";

export default function Contact() {
    const { contact, personal } = portfolioData;
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        const subject = encodeURIComponent(
            `Portfolio Inquiry from ${formData.name}`
        );
        const body = encodeURIComponent(
            `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
        );
        const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${contact.email}&su=${subject}&body=${body}`;
        window.open(gmailUrl, "_blank", "noopener,noreferrer");
        setSubmitted(true);
        setFormData({ name: "", email: "", message: "" });
    };

    const socialLinks = [
        {
            label: "Email",
            value: contact.email,
            href: `https://mail.google.com/mail/?view=cm&fs=1&to=${contact.email}`,
            icon: <Mail size={19} />,
        },
        {
            label: "LinkedIn",
            value: personal.name,
            href: contact.linkedin,
            icon: (
                <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-current" aria-hidden="true">
                    <path d="M4.98 3.5a2.49 2.49 0 1 1 0 4.98 2.49 2.49 0 0 1 0-4.98zM3 9.75h4v11.5H3V9.75zm7 0h3.83v1.57h.05c.53-1.01 1.84-2.07 3.78-2.07 4.04 0 4.79 2.66 4.79 6.12v5.88h-4v-5.21c0-1.24-.02-2.84-1.73-2.84-1.73 0-2 1.35-2 2.75v5.3h-4V9.75z" />
                </svg>
            ),
        },
        {
            label: "GitHub",
            value: "@Raj-coder-1223",
            href: "https://github.com/Raj-coder-1223",
            icon: (
                <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-current" aria-hidden="true">
                    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.01c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
                </svg>
            ),
        },
    ];

    return (
        <section
            id="contact"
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
                    Ready to{" "}
                    <span className="text-[#00e5ff] drop-shadow-[0_0_18px_rgba(0,229,255,0.3)]">
                        Hire Me?
                    </span>
                </h2>
                <p className="mt-3 text-base text-slate-400">
                    Let&apos;s discuss your project and bring your ideas to life
                </p>
            </motion.div>

            <div className="grid items-start gap-8 lg:grid-cols-2">
                {/* Left: Send me a message card */}
                <motion.form
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="rounded-2xl border border-slate-800/90 bg-[#0b1222]/80 p-7 sm:p-9"
                >
                    <div className="mb-7 flex items-center gap-3.5">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-500/20 bg-cyan-500/10 text-[#00e5ff]">
                            <MessageSquare size={20} />
                        </div>
                        <h3 className="text-2xl font-bold text-white">
                            Send me a message
                        </h3>
                    </div>

                    <div className="space-y-5">
                        {/* Name & Email side-by-side */}
                        <div className="grid gap-5 sm:grid-cols-2">
                            <div>
                                <label className="mb-2 block text-xs font-semibold text-slate-200">
                                    Name <span className="text-slate-400">*</span>
                                </label>
                                <div className="relative">
                                    <User
                                        size={16}
                                        className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400"
                                    />
                                    <input
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={(e) =>
                                            setFormData({ ...formData, name: e.target.value })
                                        }
                                        placeholder="Your name or company name"
                                        className="w-full rounded-xl border border-slate-700/80 bg-[#070d1c] py-3 pr-4 pl-10 text-sm text-white placeholder-slate-500 outline-none transition focus:border-[#00e5ff]"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="mb-2 block text-xs font-semibold text-slate-200">
                                    Email <span className="text-slate-400">*</span>
                                </label>
                                <div className="relative">
                                    <Mail
                                        size={16}
                                        className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400"
                                    />
                                    <input
                                        type="email"
                                        required
                                        value={formData.email}
                                        onChange={(e) =>
                                            setFormData({ ...formData, email: e.target.value })
                                        }
                                        placeholder="your.business@email.com"
                                        className="w-full rounded-xl border border-slate-700/80 bg-[#070d1c] py-3 pr-4 pl-10 text-sm text-white placeholder-slate-500 outline-none transition focus:border-[#00e5ff]"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Message */}
                        <div>
                            <label className="mb-2 block text-xs font-semibold text-slate-200">
                                Message <span className="text-slate-400">*</span>
                            </label>
                            <textarea
                                rows={5}
                                required
                                value={formData.message}
                                onChange={(e) =>
                                    setFormData({ ...formData, message: e.target.value })
                                }
                                placeholder="Tell me about your project..."
                                className="w-full resize-none rounded-xl border border-slate-700/80 bg-[#070d1c] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-[#00e5ff]"
                            />
                        </div>

                        {/* Glowing Cyan Send Button */}
                        <button
                            type="submit"
                            className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#00e5ff] px-6 py-3.5 text-sm font-bold text-slate-950 shadow-[0_0_24px_rgba(0,229,255,0.4)] transition hover:scale-[1.01] hover:brightness-110"
                        >
                            <Send size={16} />
                            Send Message
                        </button>

                        {submitted && (
                            <p className="text-center text-xs text-cyan-400">
                                Gmail compose opened in a new tab with your message ready to send.
                            </p>
                        )}
                    </div>
                </motion.form>

                {/* Right: Other ways to reach me + Why Hire Me */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="flex flex-col gap-5"
                >
                    <h3 className="text-xl font-bold text-white">
                        Other ways to reach me
                    </h3>

                    {/* Direct Social Cards */}
                    <div className="space-y-4">
                        {socialLinks.map((item) => (
                            <a
                                key={item.label}
                                href={item.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex items-center gap-4 rounded-2xl border border-slate-800/90 bg-[#0b1222]/80 p-4 transition hover:border-cyan-500/40"
                            >
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-500/20 bg-cyan-500/10 text-[#00e5ff] transition group-hover:bg-[#00e5ff]/20">
                                    {item.icon}
                                </div>
                                <div>
                                    <p className="text-xs font-medium text-slate-400">
                                        {item.label}
                                    </p>
                                    <p className="text-sm font-bold text-white">{item.value}</p>
                                </div>
                            </a>
                        ))}
                    </div>

                    {/* Why Hire Me Gradient Card */}
                    <div className="mt-2 rounded-2xl border border-indigo-500/25 bg-gradient-to-br from-[#0d1629] via-[#0e1528] to-[#171631] p-6">
                        <h4 className="mb-3 text-lg font-bold text-white">Why Hire Me?</h4>
                        <p className="text-sm leading-relaxed text-slate-300">
                            I bring fresh perspectives, modern technologies, and dedicated
                            commitment to every project. From concept to deployment, I&apos;ll
                            help transform your ideas into powerful digital solutions.
                        </p>

                        <div className="mt-5 space-y-2.5 text-xs font-medium text-slate-200">
                            <div className="flex items-center gap-2.5">
                                <MapPin size={14} className="text-[#00e5ff]" />
                                <span>Available for Remote &amp; On-site Projects</span>
                            </div>
                            <div className="flex items-center gap-2.5">
                                <Code2 size={14} className="text-[#00e5ff]" />
                                <span>AI &amp; Full-Stack Development | Modern Tech Stack</span>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}