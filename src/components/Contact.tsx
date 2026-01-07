"use client";

import { motion } from "framer-motion";
import { Mail, Linkedin, Github, Send } from "lucide-react";

export default function Contact() {
    return (
        <section id="contact" className="py-24 relative overflow-hidden">
            <div className="container px-6 mx-auto">
                <div className="grid md:grid-cols-2 gap-16">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl md:text-6xl font-bold mb-8">
                            Let's <span className="text-primary">Build</span> Something.
                        </h2>
                        <p className="text-xl text-muted-foreground mb-12">
                            Have an idea for a startup? Organizing a hackathon? Or just want to chat about AI?
                            My inbox is always open.
                        </p>

                        <div className="space-y-6">
                            <a href="mailto:contact@shalommendes.com" className="flex items-center gap-4 text-lg hover:text-white transition-colors group">
                                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                                    <Mail className="text-primary" />
                                </div>
                                contact@shalommendes.com
                            </a>
                            <a href="#" className="flex items-center gap-4 text-lg hover:text-white transition-colors group">
                                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                                    <Linkedin className="text-blue-500" />
                                </div>
                                LinkedIn
                            </a>
                            <a href="#" className="flex items-center gap-4 text-lg hover:text-white transition-colors group">
                                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-gray-500/20 transition-colors">
                                    <Github className="text-gray-400" />
                                </div>
                                GitHub
                            </a>
                        </div>
                    </motion.div>

                    <motion.form
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-6 bg-white/5 p-8 rounded-3xl border border-white/10 backdrop-blur-sm"
                        onSubmit={(e) => e.preventDefault()}
                    >
                        <div className="space-y-2">
                            <label htmlFor="name" className="text-sm font-medium text-gray-400 ml-1">Name</label>
                            <input
                                type="text"
                                id="name"
                                className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors placeholder:text-gray-600"
                                placeholder="John Doe"
                            />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="email" className="text-sm font-medium text-gray-400 ml-1">Email</label>
                            <input
                                type="email"
                                id="email"
                                className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors placeholder:text-gray-600"
                                placeholder="john@example.com"
                            />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="message" className="text-sm font-medium text-gray-400 ml-1">Message</label>
                            <textarea
                                id="message"
                                rows={4}
                                className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors placeholder:text-gray-600 resize-none"
                                placeholder="Tell me about your project..."
                            />
                        </div>

                        <button className="w-full bg-gradient-to-r from-primary to-secondary py-4 rounded-xl font-bold text-white shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:scale-[1.02] transition-all active:scale-[0.98] flex items-center justify-center gap-2">
                            Send Message <Send size={18} />
                        </button>
                    </motion.form>
                </div>
            </div>
        </section>
    );
}
