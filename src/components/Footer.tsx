import { Linkedin, Github, Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border py-8">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="font-display text-xl font-bold text-gradient">RR</span>
          <span className="text-muted-foreground text-sm">Ranjitha R</span>
        </div>

        <p className="text-muted-foreground text-sm">© 2026 · Ranjitha R. All rights reserved.</p>

        <div className="flex items-center gap-4">
          <a href="https://www.linkedin.com/in/ranjitha-ranju-b7945034a" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
            <Linkedin size={20} />
          </a>
          <a href="https://github.com/Ranjitha-Ranju2003" className="text-muted-foreground hover:text-primary transition-colors">
            <Github size={20} />
          </a>
          <a href="https://www.instagram.com/ranju3045?igsh=MTZxdDBjeXNzdXl5Mg==" className="text-muted-foreground hover:text-primary transition-colors">
            <Instagram size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
