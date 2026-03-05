import { ArrowRight } from "lucide-react";

const Hero = () => {
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="min-h-screen flex items-center relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-20 right-10 w-72 h-72 rounded-full bg-neon-blue/10 blur-[100px] animate-float" />
      <div className="absolute bottom-20 right-40 w-96 h-96 rounded-full bg-neon-purple/10 blur-[120px] animate-float" style={{ animationDelay: "2s" }} />
      <div className="absolute top-1/2 left-1/4 w-2 h-2 rounded-full bg-neon-blue animate-glow-pulse" />
      <div className="absolute top-1/3 right-1/3 w-1.5 h-1.5 rounded-full bg-neon-purple animate-glow-pulse" style={{ animationDelay: "1.5s" }} />

      <div className="container mx-auto px-6 pt-24">
        <div className="max-w-3xl">
          <p className="text-muted-foreground text-lg mb-2 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            Hi, I'm
          </p>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-black leading-[0.95] mb-6 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            <span className="text-foreground">RANJITHA R</span>
            <br />
          </h1>
          <p className="font-display text-4xl md:text-6xl lg:text-7xl font-black leading-[0.95] mb-3 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            <span className="text-gradient">Full Stack</span>
            <br />
            <span className="text-foreground">Software Developer</span>
          </p>
          <p className="text-muted-foreground text-lg mb-8 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
            Java | Spring Boot | React JS | SQL
          </p>
          <button
            onClick={scrollToProjects}
            className="gradient-primary text-primary-foreground px-8 py-3.5 rounded-full font-semibold inline-flex items-center gap-2 hover:opacity-90 transition-all glow-blue animate-fade-in-up"
            style={{ animationDelay: "0.6s" }}
          >
            Previous Projects <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
