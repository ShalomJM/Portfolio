"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const projects = [
    {
        title: "NeuroGuard",
        category: "AI & Healthcare",
        description: "An early-detection system for neurodegenerative diseases using heavy Deep Learning models on MRI scans. Bridging the gap between raw data and actionable medical insights.",
        problem: "Early diagnosis of Alzheimer's is expensive and invasive.",
        solution: "Developed a CNN-based architecture achieving 94% accuracy significantly reducing diagnosis time.",
        tech: ["Python", "PyTorch", "FastAPI", "React", "Docker"],
        github: "#",
        demo: "#",
        color: "from-blue-500 to-cyan-500"
    },
    {
        title: "CodeSymphony",
        category: "Generative AI Tool",
        description: "An intelligent code companion that doesn't just autocomplete but understands architectural context to suggest scalable patterns.",
        problem: "Standard autocomplete lacks context of the entire codebase.",
        solution: "Fine-tuned LLaMA-2 on specific architectural patterns and integrated via VS Code Extension.",
        tech: ["Next.js", "LangChain", "OpenAI API", "Redis", "TypeScript"],
        github: "#",
        demo: "#",
        color: "from-purple-500 to-pink-500"
    },
    {
        title: "EcoTrack",
        category: "Sustainability & IoT",
        description: "Real-time carbon footprint monitoring platform for supply chains using IoT sensors and blockchain for immutable data logging.",
        problem: "Supply chain transparency is often opaque and unreliable.",
        solution: "Built a decentralized ledger system connected to IoT nodes for tamper-proof tracking.",
        tech: ["Node.js", "Solidity", "React", "IoT", "Arduino"],
        github: "#",
        demo: "#",
        color: "from-green-500 to-emerald-500"
    }
];

export default function Projects() {
    return (
        <section id="projects" className="py-24 relative">
            <div className="container px-6 mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">
                        Featured <span className="text-white">Work</span>
                    </h2>
                    <p className="text-muted-foreground text-lg max-w-2xl">
                        Selected projects where I pushed the boundaries of AI, Code, and Product.
                    </p>
                </motion.div>

                <div className="flex flex-col gap-20">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: index * 0.1 }}
                            className="group grid md:grid-cols-12 gap-8 items-center border border-white/5 rounded-3xl p-6 bg-white/5 backdrop-blur-sm hover:border-white/10 transition-all"
                        >
                            {/* Visual Side (Gradient Placeholder for now) */}
                            <div className={`md:col-span-7 h-64 md:h-96 rounded-2xl bg-gradient-to-br ${project.color} relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-500`}>
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                                <div className="absolute bottom-6 left-6 bg-black/50 backdrop-blur-md px-4 py-2 rounded-lg text-sm font-mono border border-white/20">
                                    {project.category}
                                </div>
                            </div>

                            {/* Content Side */}
                            <div className="md:col-span-5 space-y-6">
                                <div>
                                    <h3 className="text-3xl font-bold mb-2 group-hover:text-primary transition-colors flex items-center gap-2">
                                        {project.title}
                                        <ArrowUpRight className="opacity-0 group-hover:opacity-100 transition-opacity" size={24} />
                                    </h3>
                                    <p className="text-gray-400 leading-relaxed mb-4">
                                        {project.description}
                                    </p>
                                </div>

                                <div className="space-y-2">
                                    <div className="flex gap-2 items-start">
                                        <span className="text-primary font-mono text-sm shrink-0 mt-1">PROBLEM:</span>
                                        <p className="text-sm text-gray-300">{project.problem}</p>
                                    </div>
                                    <div className="flex gap-2 items-start">
                                        <span className="text-green-400 font-mono text-sm shrink-0 mt-1">SOLUTION:</span>
                                        <p className="text-sm text-gray-300">{project.solution}</p>
                                    </div>
                                </div>

                                <div className="flex flex-wrap gap-2">
                                    {project.tech.map(t => (
                                        <span key={t} className="px-3 py-1 text-xs font-medium rounded-full bg-white/5 text-gray-300 border border-white/10">
                                            {t}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex gap-4 pt-4">
                                    <Link href={project.github} className="flex items-center gap-2 text-sm font-medium hover:text-white transition-colors">
                                        <Github size={18} /> Code
                                    </Link>
                                    <Link href={project.demo} className="flex items-center gap-2 text-sm font-medium hover:text-white transition-colors">
                                        <ExternalLink size={18} /> Live Demo
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
