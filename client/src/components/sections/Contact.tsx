
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Mail, Send } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { profile } from "@/lib/data";

export default function Contact() {
    const [formData, setFormData] = useState({ name: "", email: "", message: "" });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Here you would typically send the data to a backend
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000); // Reset for demo
    };

    return (
        <section id="contact" className="py-20 px-6">
            <div className="container max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <Card className="surface p-8 md:p-12 overflow-hidden relative">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />

                        <div className="grid md:grid-cols-2 gap-12">
                            <div>
                                <h2 className="text-3xl font-bold text-white mb-4">Let's work together</h2>
                                <p className="text-muted-foreground mb-8">
                                    Have a project in mind or just want to say hi? I'm always open to discussing new opportunities and ideas.
                                </p>

                                <div className="space-y-4">
                                    <div className="flex items-center gap-3 text-white">
                                        <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-primary">
                                            <Mail className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-muted-foreground">Email me at</p>
                                            <a href={`mailto:${profile.email}`} className="font-medium hover:text-primary transition-colors">
                                                {profile.email}
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
                                <div className="space-y-2">
                                    <Input
                                        placeholder="Your Name"
                                        className="bg-black/20 border-white/10 focus:border-primary/50"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Input
                                        type="email"
                                        placeholder="Your Email"
                                        className="bg-black/20 border-white/10 focus:border-primary/50"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Textarea
                                        placeholder="Your Message"
                                        className="min-h-[120px] bg-black/20 border-white/10 focus:border-primary/50"
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        required
                                    />
                                </div>
                                <Button type="submit" className="w-full" disabled={submitted}>
                                    {submitted ? "Message Sent!" : (
                                        <>
                                            Send Message <Send className="ml-2 w-4 h-4" />
                                        </>
                                    )}
                                </Button>
                            </form>
                        </div>
                    </Card>
                </motion.div>
            </div>
        </section>
    );
}
