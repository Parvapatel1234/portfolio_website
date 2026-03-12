import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card/50 py-12 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
        
        <div className="flex flex-col items-center md:items-start text-center md:text-left">

          <p className="text-sm text-foreground/60">
            © {new Date().getFullYear()} Parva Patel. Built with Next.js & Tailwind CSS.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a href="https://github.com/Parvapatel1234" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center text-foreground/70 hover:text-foreground hover:border-foreground transition-colors">
            <Github size={18} />
          </a>
          <a href="https://www.linkedin.com/in/parva-patel-129b5b368" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center text-foreground/70 hover:text-primary hover:border-primary transition-colors">
            <Linkedin size={18} />
          </a>
        </div>
        
      </div>
    </footer>
  );
}
