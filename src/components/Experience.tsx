import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const Experience = () => {
  const experiences = [
    {
      title: "Rebhu Computing",
      role: "Robotics Intern",
      period: "2025",
      description:
      "Worked on an ArduRover-based UGV running on Jetson Orin NX with CUDA. Integrated Helios-16P LiDAR, implemented GLIM SLAM, wrote a custom ICP-based odometry estimator, and developed PID-based obstacle avoidance with encoder + IMU fusion over CANopen.",
      tags: ["ROS2", "LiDAR", "SLAM", "CUDA", "CANopen"],
      color: "neon-yellow",
    },
    {
      title: "FOSSEE, IIT Bombay",
      role: "Open Source Hardware Intern",
      period: "2025",
      description:
        "Developed automated evaluation pipeline for embedded systems using QEMU emulation and custom compilation toolchains. Integrated Arduino and MicroPython code execution with online testing framework.",
      tags: ["Arduino", "ESP32", "QEMU", "ESP-IDF", "MicroPython", "Python"],
      color: "neon-cyan",
    },
    {
      title: "MAIT",
      role: "Admin",
      period: "2024 – Present",
      description: "Admin of MAIT's official robotics society.",
      tags: ["Lab Management", "Robotics", "Leadership"],
      color: "neon-magenta",
    },
  ];

  return (
    <section id="experience" className="min-h-screen py-20 px-4 bg-card">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-5xl md:text-7xl font-bold mb-4 inline-block border-b-8 border-neon-cyan pb-2">
            EXPERIENCE
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className={`border-4 border-foreground bg-background p-6 brutalist-shadow-${exp.color} hover:translate-x-2 hover:translate-y-2 hover:shadow-none transition-all`}
            >
              <div className={`w-12 h-12 bg-${exp.color} border-2 border-foreground mb-4`} />

              <h3 className="text-2xl font-bold mb-1">{exp.role}</h3>
              <p className="text-lg font-bold mb-2">
                {exp.title} • {exp.period}
              </p>

              <p className="text-muted-foreground mb-4 leading-relaxed">
                {exp.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border-2 border-foreground bg-muted px-3 py-1 text-sm font-bold"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex gap-2">
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
