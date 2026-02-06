
import { projects } from "@/lib/data";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Github, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

export default function Projects() {
    return (
        <section id="projects" className="py-20 px-6">
            <div className="container max-w-6xl mx-auto">
                <div className="text-center mb-16 space-y-4">
                    <h2 className="text-3xl font-bold tracking-tight">Featured Projects</h2>
                    <p className="text-muted-foreground">Some of my best work.</p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, idx) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                        >
                            <Card className="surface card-hover h-full flex flex-col p-6 group">
                                <div className="mb-4">
                                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">
                                        {project.title}
                                    </h3>
                                    <p className="text-sm text-muted-foreground leading-relaxed h-20 overflow-hidden">
                                        {project.desc}
                                    </p>
                                </div>

                                <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                                    {project.tech.map((t) => (
                                        <Badge key={t} variant="secondary" className="bg-white/5 hover:bg-white/10 text-xs">
                                            {t}
                                        </Badge>
                                    ))}
                                </div>

                                <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                                    <Button variant="outline" size="sm" className="flex-1" asChild>
                                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                                            <Github className="w-4 h-4 mr-2" /> Code
                                        </a>
                                    </Button>
                                    <Button size="sm" className="flex-1" asChild>
                                        <a href={project.demo} target="_blank" rel="noopener noreferrer">
                                            <ExternalLink className="w-4 h-4 mr-2" /> Live
                                        </a>
                                    </Button>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
