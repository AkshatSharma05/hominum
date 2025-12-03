const About = () => {
  return (
    <section id="about" className="min-h-screen py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-5xl md:text-7xl font-bold mb-4 inline-block border-b-8 border-neon-cyan pb-2">
            ABOUT
          </h2>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="border-4 border-foreground p-8 bg-card brutalist-shadow-cyan">
              <h3 className="text-2xl font-bold mb-4 text-neon-yellow">
                WHO I AM
              </h3>
              <p className="text-lg leading-relaxed mb-4">
                I’m someone who enjoys building robots from the ground up and understanding how things 
                work at every level. I like working with electronics, writing firmware, and bringing 
                software and hardware together in a way that feels clean and reliable.

              </p>
              <p className="text-lg leading-relaxed">
                Most of what I do revolves around robotics, embedded systems, and practical problem-solving.
                I prefer building things that are simple, efficient, and actually useful.
              </p>
            </div>
            
            <div className="border-4 border-neon-yellow bg-neon-yellow p-6">
              <p className="text-background font-bold text-xl">
                "Robotics that’s practical, reliable, and built with intention."
              </p>
            </div>
          </div>
          
          <div className="space-y-6">
            <div className="border-4 border-foreground p-8 bg-card brutalist-shadow">
              <h3 className="text-2xl font-bold mb-6 text-neon-magenta">
                EDUCATION
              </h3>
              <div className="space-y-4">
                <div className="border-l-4 border-neon-cyan pl-4">
                  <p className="font-bold text-lg">BTech in ECE</p>
                  <p className="text-muted-foreground">
                    Maharaja Agrasen Institute of Technology
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Delhi • 2023 - 2027 • CGPA: 8.24
                  </p>
                </div>
              </div>
            </div>
            
            <div className="border-4 border-foreground p-8 bg-card brutalist-shadow-magenta">
              <h3 className="text-2xl font-bold mb-6 text-neon-cyan">
                INTERESTS
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  "Robotics",
                  "Embedded Systems",
                  "Autonomous Systems",
                  "ROS2",
                  "PCB Design",
                  "Computer Vision",
                  "Control Systems",
                  "AI/ML"
                ].map((interest) => (
                  <div
                    key={interest}
                    className="border-2 border-foreground bg-muted p-3 text-center hover:bg-neon-yellow hover:text-background transition-colors cursor-default"
                  >
                    <span className="font-bold">{interest}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
