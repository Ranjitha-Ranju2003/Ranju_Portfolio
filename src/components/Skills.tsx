const skills = [
  { name: "Java", color: "from-red-500 to-orange-500", img: "java.jpg" },
  { name: "Spring Boot", color: "from-green-500 to-emerald-500", img: "springboot.jpg" },
  { name: "HTML5", color: "from-red-500 to-red-500", img: "html.jpg" },
  { name: "CSS3", color: "from-blue-500 to-cyan-500", img: "css.jpg" },
  { name: "JavaScript", color: "from-yellow-400 to-amber-500", img: "javascript.jpg" },
  { name: "React JS", color: "from-cyan-400 to-blue-500", img: "reactjs.jpg" },
  { name: "MySQL / SQL", color: "from-blue-600 to-indigo-600", img: "mysql.jpg" },
  { name: "Git & GitHub", color: "from-gray-400 to-gray-600", img: "github.jpg" }
];

const Skills = () => {
  return (
    <section id="skills" className="py-24">
      <div className="container mx-auto px-6">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-16 text-gradient">SKILLS</h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
          {skills.map((skill, i) => (
            <div
              key={i}
              className="card-glass rounded-2xl p-6 flex flex-col items-center gap-3 hover-glow group transition-transform duration-300 hover:scale-105 cursor-default"
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${skill.color} flex items-center justify-center`}>
                {/* <span className="text-xl font-bold text-white">{skill.name.charAt(0)}</span> */}
                <img src={skill.img} style={{ borderRadius: "15px" }} />
              </div>
              <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors text-center">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
