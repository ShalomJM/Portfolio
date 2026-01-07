"use client";

import { motion } from "framer-motion";
import { Calendar, Trophy, Briefcase } from "lucide-react";

const timeline = [
    {
        year: "2025",
        title: "Hackathon Winner - GenAI Hack",
        role: "Team Lead",
        description: "Built a legally compliant AI agent for contract analysis. First Place among 500+ participants.",
        icon: <Trophy size={20} />
    },
    {
        year: "2024",
        title: "AI Research Intern",
        role: "TechStart Inc.",
        description: "Optimized computer vision pipelines reducing inference time by 40%.",
        icon: <Briefcase size={20} />
    },
    {
        year: "2023",
        title: "Community Lead",
        role: "Google Developer Student Clubs",
        description: "Organized workshops on Cloud Computing and AI for 200+ students.",
        icon: <Calendar size={20} />
    },
    {
        year: "2022",
        title: "Started Coding Journey",
        role: "Hello World",
        description: "Built first full-stack application and fell in love with problem solving.",
        icon: <div className="w-2 h-2 rounded-full bg-white" />
    }
];

export default function Experience() {
    return (
        <section id="experience" className="py-24 relative overflow-hidden">
            {/* Background decorative elements */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />

            <div className="container px-6 mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Journey</h2>
                    <p className="text-muted-foreground">Milestones and Learning moments.</p>
                </motion.div>

                <div className="max-w-3xl mx-auto">
                    {timeline.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="relative pl-8 md:pl-0"
                        >
                            {/* Timeline Line */}
                            <div className="md:hidden absolute left-2 top-0 bottom-0 w-px bg-white/10" />

                            <div className="md:flex items-center justify-between group mb-12">
                                {/* Left Side (Date) */}
                                <div className="hidden md:block w-5/12 text-right pr-8">
                                    <span className="text-2xl font-bold text-white/20 group-hover:text-primary transition-colors">{item.year}</span>
                                </div>

                                {/* Center Icon */}
                                <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 w-4 h-4 rounded-full border-2 border-primary bg-background z-10 box-content p-1">
                                    <div className="w-full h-full bg-primary rounded-full group-hover:scale-125 transition-transform" />
                                </div>

                                {/* Right Side (Content) */}
                                <div className="w-full md:w-5/12 pl-8">
                                    <div className="md:hidden text-xl font-bold text-primary mb-1">{item.year}</div>
                                    <h3 className="text-xl font-bold text-white">{item.title}</h3>
                                    <div className="text-sm font-medium text-secondary mb-2">{item.role}</div>
                                    <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
