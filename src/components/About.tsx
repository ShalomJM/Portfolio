"use client";

import { motion } from "framer-motion";

export default function About() {
    return (
        <section id="about" className="py-24 relative overflow-hidden">
            <div className="container px-6 mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="max-w-4xl mx-auto"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-8 text-center md:text-left">
                        Behind the <span className="text-primary">Code</span>
                    </h2>

                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                            <p>
                                I'm a Computer Science student based in Mumbai, driven by a simple question:
                                <span className="text-white font-medium"> "How can we make this smarter?"</span>
                            </p>
                            <p>
                                My journey isn't just about syntax; it's about solving real-world puzzles.
                                Whether I'm optimizing a neural network, hacking together a disruptive solution at a
                                24-hour hackathon, or pitching an MVP to investors, I bring the same energy:
                                <span className="text-white font-medium"> build, break, learn, repeat.</span>
                            </p>
                            <p>
                                I specialize in <span className="text-secondary">AI & Machine Learning</span>, but I love the chaos of startups
                                and the discipline of full-stack engineering. I don't just write code; I engineer solutions.
                            </p>
                        </div>

                        <div className="relative group">
                            <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-500"></div>
                            <div className="relative bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-md">
                                <div className="flex flex-col gap-4">
                                    <div className="text-4xl font-bold text-white">3+</div>
                                    <div className="text-sm text-gray-400">Years Coding</div>
                                    <div className="h-px bg-white/10 w-full my-2"></div>
                                    <div className="text-4xl font-bold text-white">10+</div>
                                    <div className="text-sm text-gray-400">Hackathons</div>
                                    <div className="h-px bg-white/10 w-full my-2"></div>
                                    <div className="text-4xl font-bold text-white">5+</div>
                                    <div className="text-sm text-gray-400">Live Projects</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
