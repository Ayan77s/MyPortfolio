
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

export default function About() {
    return (
        <section id="about" className="py-20 px-6">
            <div className="container max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="space-y-12"
                >
                    <div className="text-center space-y-4">
                        <h2 className="text-3xl font-bold tracking-tight">About Me</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            My journey into the world of software development.
                        </p>
                    </div>

                    <Card className="surface border-none overflow-hidden">
                        <CardContent className="p-8 md:p-12 space-y-6">
                            <p className="text-lg leading-relaxed text-muted-foreground">
                                Hi, I'm <span className="text-white font-medium">Mohamad Azlan Saifi</span>. Currently pursuing my Bachelor's in Computer Science at MIT Mysore. My passion lies in building software that solves real-world problems and provides delightful user experiences.
                            </p>

                            <p className="text-lg leading-relaxed text-muted-foreground">
                                I started my coding journey exploring the basics of C and Java, but quickly fell in love with Web Development. The ability to create something visually appealing and interactive instantly hooked me. Since then, I've been deep-diving into the React ecosystem, learning modern tools, and building full-stack applications.
                            </p>

                            <div className="grid md:grid-cols-3 gap-6 pt-6">
                                <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                                    <h3 className="text-white font-semibold mb-2">Education</h3>
                                    <p className="text-sm text-muted-foreground">B.E. Computer Science</p>
                                    <p className="text-xs text-muted-foreground mt-1">MIT Mysore (2021-2025)</p>
                                </div>
                                <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                                    <h3 className="text-white font-semibold mb-2">Focus</h3>
                                    <p className="text-sm text-muted-foreground">Full-Stack Development</p>
                                    <p className="text-xs text-muted-foreground mt-1">React, Node.js, Cloud</p>
                                </div>
                                <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                                    <h3 className="text-white font-semibold mb-2">Goal</h3>
                                    <p className="text-sm text-muted-foreground">Software Engineer</p>
                                    <p className="text-xs text-muted-foreground mt-1">Building scalable solutions</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        </section>
    );
}
