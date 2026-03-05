import { ArrowRight, Github } from "lucide-react";

const projects = [
  {
    num: "01",
    img: "hrms.jpg",
    title: "HRMS Payroll Management System",
    desc: "Employee payroll and attendance management system built with Java + Spring Boot backend, REST APIs and MySQL database, React JS frontend.",
    tags: ["Java", "Spring Boot", "React JS", "MySQL"],
    git: "https://github.com/Ranjitha-Ranju2003/HRMS_Project.git"
  },
  {
    num: "02",
    img: "portfolio.jpg",
    title: "Personal Portfolio Website",
    desc: "Responsive portfolio using HTML, CSS, JavaScript, React JS. Showcases projects, skills, and profile with modern design.",
    tags: ["HTML", "CSS", "JavaScript", "React JS"],
    git: "https://github.com/Ranjitha-Ranju2003/Ranju_Portfolio.git"
  },
  {
    num: "03",
    img: "bookmyshow.jpg",
    title: "Book My Show",
    desc: "Static web page UI design using HTML & CSS. Designed to showcase my knowledge on HTML and CSS with pixel-perfect layouts.",
    tags: ["HTML", "CSS"],
    git: "https://github.com/Ranjitha-Ranju2003/BookMyShow.git",
    view: "https://ranju-bookmyshow.netlify.app/"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto px-6">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-16 text-gradient">PROJECTS</h2>

        <div className="space-y-16">
          {projects.map((project, i) => (
            <div
              key={i}
              className={`flex flex-col ${i % 2 !== 0 ? "md:flex-row-reverse" : "md:flex-row"} gap-8 items-center`}
            >
              {/* Card placeholder */}
              {/* <div className="w-full md:w-1/2">
                <div className="card-glass rounded-2xl p-1 hover-glow group">
                  <div className="rounded-xl bg-navy-light/50 h-56 md:h-64 flex items-center justify-center">
                    <span className="font-display text-6xl font-bold text-primary/20 group-hover:text-primary/40 transition-colors">
                      {project.img}
                    </span>
                    <img src={project.img} style={{ borderRadius: "15px", height: "100%", width: "100%" }} />
                  </div>
                </div>
              </div> */}

              <div className="w-full md:w-1/2 flex justify-center">
                <div className="card-glass rounded-2xl p-1 hover-glow group max-w-sm">
                  <div className="rounded-xl bg-navy-light/50 h-56 md:h-64 flex items-center justify-center">
                    <img
                      src={project.img}
                      style={{ borderRadius: "15px", height: "100%", width: "100%", objectFit: "cover" }}
                    />
                  </div>
                </div>
              </div>

              {/* Info */}
              <div className="w-full md:w-1/2">
                <p className="text-primary font-display text-sm font-semibold mb-2">PROJECT {project.num}</p>
                <h3 className="text-2xl font-bold text-foreground mb-3">{project.title}</h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">{project.desc}</p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-xs font-medium px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  {/* <a href="#" className="text-primary text-sm font-semibold inline-flex items-center gap-1 hover:gap-2 transition-all">
                    Read more <ArrowRight size={14} />
                  </a>
                  <a href="https://github.com/Ranjitha-Ranju2003/HRMS_Project.git" className="text-muted-foreground text-sm font-semibold inline-flex items-center gap-1 hover:text-foreground transition-colors">
                    <Github size={14} /> GitHub
                  </a> */}
                  <a
                    href={project.git}
                    className="gradient-primary text-primary-foreground px-8 py-3 rounded-full font-semibold hover:opacity-90 transition-opacity" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <Github size={14} /> GitHub
                  </a>
                  {project.view && (
                    <a
                      href={project.view}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="gradient-primary text-primary-foreground px-8 py-3 rounded-full font-semibold hover:opacity-90 transition-opacity"
                      style={{ display: "flex", alignItems: "center", gap: "10px" }}
                    >
                      View
                    </a>
                  )}

                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
