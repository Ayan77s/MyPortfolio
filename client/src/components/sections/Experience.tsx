
import { experiences, education } from "@/lib/data";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase, GraduationCap } from "lucide-react";
import { motion } from "framer-motion";

export default function Experience() {
    return (
        <section id="experience" className="py-20 px-6 bg-black/20">
            <div className="container max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold tracking-tight text-center mb-16">Experience & Education</h2>

                <div className="grid md:grid-cols-2 gap-12">
                    {/* Experience Column */}
                    <div className="space-y-8">
                        <div className="flex items-center gap-3 mb-6">
                            <Briefcase className="w-6 h-6 text-primary" />
                            <h3 className="text-xl font-semibold text-white">Work History</h3>
                        </div>

                        <div className="space-y-6">
                            {experiences.map((exp, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                                    className="pl-6 border-l-2 border-white/10 relative"
                                >
                                    <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-background border-2 border-primary" />
                                    <div className="mb-1">
                                        <h4 className="text-white font-medium">{exp.role}</h4>
                                        <p className="text-sm text-primary">{exp.company}</p>
                                    </div>
                                    <p className="text-xs text-muted-foreground mb-2">{exp.period}</p>
                                    <p className="text-sm text-muted-foreground leading-relaxed">{exp.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Education Column */}
                    <div className="space-y-8">
                        <div className="flex items-center gap-3 mb-6">
                            <GraduationCap className="w-6 h-6 text-primary" />
                            <h3 className="text-xl font-semibold text-white">Education</h3>
                        </div>

                        <div className="space-y-6">
                            {education.map((edu, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                                    className="pl-6 border-l-2 border-white/10 relative"
                                >
                                    <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-background border-2 border-primary" />
                                    <div className="mb-1">
                                        <h4 className="text-white font-medium">{edu.degree}</h4>
                                        <p className="text-sm text-primary">{edu.school}</p>
                                    </div>
                                    <p className="text-xs text-muted-foreground mb-2">{edu.period}</p>
                                    <p className="text-sm text-muted-foreground leading-relaxed">{edu.details}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
