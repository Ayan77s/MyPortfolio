
import { profile } from "@/lib/data";
import { Github, Linkedin, Twitter, Mail } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-card border-t border-white/5 py-12 mt-20">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="text-center md:text-left">
                        <h3 className="text-lg font-bold text-white mb-2">Mohamad Azlan Saifi</h3>
                        <p className="text-muted-foreground text-sm">
                            Building the web, one pixel at a time.
                        </p>
                    </div>

                    <div className="flex gap-6">
                        <a
                            href={profile.socials.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-muted-foreground hover:text-primary transition-colors"
                        >
                            <Github className="w-5 h-5" />
                        </a>
                        {/* Add more socials here if available */}
                        <a
                            href={`mailto:${profile.email}`}
                            className="text-muted-foreground hover:text-primary transition-colors"
                        >
                            <Mail className="w-5 h-5" />
                        </a>
                    </div>
                </div>

                <div className="border-t border-white/5 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
                    <p>© 2026 Mohamad Azlan Saifi. All rights reserved.</p>
                    <div className="flex gap-4">
                        <a href="#" className="hover:text-white">Privacy Policy</a>
                        <a href="#" className="hover:text-white">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
