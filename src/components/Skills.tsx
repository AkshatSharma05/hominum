const Skills = () => {
  const skillCategories = [
    {
      title: "PROGRAMMING",
      skills: ["Python", "C/C++", "Bash", "Verilog"],
      color: "neon-yellow",
    },
    {
      title: "ROBOTICS",
      skills: ["ROS2", "Computer Vision", "Simulations", "Sensor Fusion"],
      color: "neon-cyan",
    },
    {
      title: "EMBEDDED",
      skills: ["Arduino", "Raspberry Pi", "ESP32", "Nvidia Jetson"],
      color: "neon-magenta",
    },
    {
      title: "TOOLS", 
      skills: ["Git", "Linux", "Blender", "Fusion360"],
      color: "neon-yellow",
    },
  ];

  return (
    <section id="skills" className="min-h-screen py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-5xl md:text-7xl font-bold mb-4 inline-block border-b-8 border-neon-yellow pb-2">
            SKILLS
          </h2>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="border-4 border-foreground bg-card p-8 brutalist-shadow hover:translate-x-2 hover:translate-y-2 hover:shadow-none transition-all"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className={`w-4 h-4 bg-${category.color}`} />
                <h3 className={`text-2xl font-bold text-${category.color}`}>
                  {category.title}
                </h3>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                {category.skills.map((skill) => (
                  <div
                    key={skill}
                    className={`border-2 border-foreground bg-background p-3 text-center hover:bg-${category.color} hover:text-background transition-colors cursor-default`}
                  >
                    <span className="font-bold">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="border-4 border-neon-yellow bg-card p-6 text-center">
            <p className="text-4xl font-bold text-neon-yellow mb-2">15+</p>
            <p className="text-muted-foreground">Projects Completed</p>
          </div>
          <div className="border-4 border-neon-cyan bg-card p-6 text-center">
            <p className="text-4xl font-bold text-neon-cyan mb-2">0.2</p>
            <p className="text-muted-foreground">Years of Experience</p>
          </div>
          <div className="border-4 border-neon-magenta bg-card p-6 text-center">
            <p className="text-4xl font-bold text-neon-magenta mb-2">∞</p>
            <p className="text-muted-foreground">Lines of Code</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
