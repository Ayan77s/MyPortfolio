
import { skills } from "@/lib/data";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";

export default function Skills() {
    return (
        <section id="skills" className="py-20 px-6 bg-black/20">
            <div className="container max-w-5xl mx-auto">
                <div className="text-center mb-16 space-y-4">
                    <h2 className="text-3xl font-bold tracking-tight">Technical Arsenal</h2>
                    <p className="text-muted-foreground">The tools and technologies I use to bring ideas to life.</p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {skills.map((category, idx) => (
                        <motion.div
                            key={category.category}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: idx * 0.1 }}
                        >
                            <Card className="surface h-full p-6 hover:border-primary/50 transition-colors group">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="p-2 rounded-lg bg-white/5 group-hover:bg-primary/20 transition-colors">
                                        {category.icon}
                                    </div>
                                    <h3 className="font-semibold text-white">{category.category}</h3>
                                </div>

                                <div className="flex flex-wrap gap-2">
                                    {category.items.map((item) => (
                                        <span
                                            key={item}
                                            className="px-2 py-1 text-xs rounded-md bg-white/5 text-muted-foreground border border-white/5"
                                        >
                                            {item}
                                        </span>
                                    ))}
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
