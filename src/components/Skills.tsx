"use client";

import { motion } from "framer-motion";
import { Code, Cpu, Globe, Wrench } from "lucide-react";

const skills = [
    {
        category: "Core & AI",
        icon: <Cpu className="w-8 h-8 text-primary" />,
        items: ["Machine Learning", "Deep Learning", "Computer Vision", "NLP", "Python", "TensorFlow", "PyTorch"]
    },
    {
        category: "Full Stack",
        icon: <Globe className="w-8 h-8 text-secondary" />,
        items: ["React", "Next.js", "TypeScript", "Node.js", "Tailwind CSS", "MongoDB", "PostgreSQL"]
    },
    {
        category: "Languages",
        icon: <Code className="w-8 h-8 text-accent" />,
        items: ["JavaScript (ES6+)", "Python", "C++", "Java", "SQL"]
    },
    {
        category: "DevOps & Tools",
        icon: <Wrench className="w-8 h-8 text-white" />,
        items: ["Git & GitHub", "Docker", "AWS (Basic)", "Figma", "Vercel", "Postman"]
    }
];

export default function Skills() {
    return (
        <section id="skills" className="py-24 bg-black/20">
            <div className="container px-6 mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">
                        Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Arsenal</span>
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        The tools and technologies I use to bring ideas to life.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {skills.map((skill, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors group cursor-default"
                        >
                            <div className="mb-4 bg-white/5 w-14 h-14 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                {skill.icon}
                            </div>
                            <h3 className="text-xl font-semibold mb-4">{skill.category}</h3>
                            <div className="flex flex-wrap gap-2">
                                {skill.items.map((item) => (
                                    <span
                                        key={item}
                                        className="text-sm px-3 py-1 rounded-full bg-white/5 border border-white/5 text-gray-300 hover:text-white hover:border-white/20 transition-all"
                                    >
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
