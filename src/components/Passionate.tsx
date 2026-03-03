import { Video, Smartphone, Monitor, Code2 } from "lucide-react";

const services = [
  { icon: Video, title: "VIDEO EDITING", desc: "Professional video editing and post-production for content creators and businesses." },
  { icon: Smartphone, title: "MOBILE APP DEVELOPMENT", desc: "Cross-platform mobile applications with modern frameworks and intuitive UX design." },
  { icon: Monitor, title: "DESKTOP APP DEVELOPMENT", desc: "Robust desktop applications with clean architecture and seamless user experiences." },
  { icon: Code2, title: "PROGRAMMING LANGUAGES", desc: "Expertise in multiple programming languages for versatile software solutions." }
];

const Passionate = () => {
  return (
    <section id="passionate" className="py-24 gradient-bg">
      <div className="container mx-auto px-6">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-16 text-gradient">PASSIONATE ABOUT</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {services.map((s, i) => (
            <div
              key={i}
              className="card-glass rounded-2xl p-8 hover-glow group cursor-default transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center mb-5 group-hover:animate-glow-pulse">
                <s.icon size={26} className="text-primary-foreground" />
              </div>
              <h3 className="font-display text-sm font-bold text-foreground mb-3">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Passionate;
