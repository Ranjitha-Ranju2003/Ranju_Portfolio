import profileImg from "@/assets/profile.jpg";

const About = () => {
  return (
    <section id="about" className="py-24 gradient-bg">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
          {/* Image */}
          <div className="flex-shrink-0">
            <div className="relative">
              <div className="w-64 h-72 md:w-72 md:h-80 rounded-2xl overflow-hidden glow-border animate-glow-pulse">
                <img src={profileImg} alt="Ranjitha R - Full Stack Developer" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 -z-10 blur-sm" />
            </div>
          </div>

          {/* Text */}
          <div className="max-w-xl">
            <h2 className="font-display text-3xl md:text-6xl font-bold mb-6 text-gradient">ABOUT ME</h2>
            <p className="text-foreground leading-relaxed mb-8">
              “Aspiring software engineer seeking an entry-level role to apply
              programming knowledge and problem-solving abilities in real-world
              applications. Eager to contribute to both backend and frontend development
              while designing, developing, and maintaining responsive applications, and
              continuously enhancing technical expertise in a dynamic work environment.”
            </p>
            <div className="flex gap-4">
              <a
                href="#contact"
                className="gradient-primary text-primary-foreground px-8 py-3 rounded-full font-semibold hover:opacity-90 transition-opacity"
              >
                HIRE ME
              </a>
              <a
                href="https://drive.google.com/file/d/1QFI5tHnd8Kq_WXzP_VQB7enGjhdT8fLR/view?usp=drivesdk"
                className="border border-primary text-primary px-8 py-3 rounded-full font-semibold hover:bg-primary/10 transition-colors"
              >
                RESUME
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
