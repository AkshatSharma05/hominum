import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

const Projects = () => {
  const projects = [
    {
      title: "Hexapod Robot Simulation & Hardware",
      description:
      "Developed a full ROS2 + Gazebo simulation for hexapod locomotion with custom inverse kinematics and tripod gait. Integrated ros2_control for validating leg trajectories and deployed on hardware using Raspberry Pi 5 and PCA9685 motor drivers.",
      tags: ["ROS2", "Gazebo", "Python", "Docker", "IK"],
      color: "neon-yellow",
    },
    {
      title: "MR ROBOT – Autonomous Mobile Robot",
      description:
      "Built a fully functional AMR using ROS2 Nav2 with real-time SLAM, autonomous navigation, YDLidar X2 integration, ESP32 micro-ROS, BTS7960 motor drivers, and a custom systemd-based boot pipeline for a production-ready robotics stack.",
      tags: ["ROS2", "Nav2", "SLAM", "Embedded", "micro-ROS"],
      color: "neon-cyan",
    },
    {
      title: "ATOMTENDO – Custom Game Console",
      description:
      "Designed a 20x10 WS2812B RGB LED matrix PCB with Type-C charging and power-path management. Built a Space-Invaders-style game with enemy waves, boss levels, and retro soundtrack running on a custom embedded system.",
      tags: ["PCB", "Embedded", "WS2812B", "CAD", "Game Dev"],
      color: "neon-magenta",
    },
    {
      title: "eYRC ’25 Maze Solver + RISC-V CPU",
      description:
      "Implemented PWM, UART, ultrasonic sensing, DHT11 interface, and maze-solving logic on FPGA. Designed a full RV32I-compliant RISC-V CPU in Verilog and verified via testbenches in ModelSim and synthesis in Quartus.",
      tags: ["Verilog", "FPGA", "RISC-V", "ModelSim", "Quartus"],
      color: "neon-cyan",
    },
    {
      title: "Andhadhun – Audio-First FPS for the Blind",
      description:
      "A first-person shooter game designed for blind players: uses a gun-shaped controller with vibration motors and an IMU to receive user input and provide haptic feedback. Enemy presence and position are conveyed through 3D audio (using OpenAL), so the player relies on sound and vibration instead of visuals.",
      tags: ["Game Dev", "Accessibility", "OpenAL", "C++", "Embedded"],
      color: "neon-yellow",
      demo: "https://youtu.be/UZIJOpviNKg?si=2h6xe4FGjlvV92X-",
      github: "https://github.com/AkshatSharma05/PROJECT-Andhadhun",
    },
    {
      title: "ROS2Commander – Universal ROS2 Control Tool",
      description:
        "A cross-platform ROS2 command and debugging tool that simplifies robot interaction. Provides an intuitive interface for managing nodes, topics, services, parameters, and custom commands — improving developer workflow and testing efficiency.",
      tags: ["ROS2", "Python", "Tools", "Automation"],
      color: "neon-magenta",
      github: "https://github.com/AkshatSharma05/ROS2Commander",
    },
  ];
  
  return (
    <section id="projects" className="min-h-screen py-20 px-4 bg-card">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-5xl md:text-7xl font-bold mb-4 inline-block border-b-8 border-neon-magenta pb-2">
            PROJECTS
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`border-4 border-foreground bg-background p-6 brutalist-shadow-${project.color} hover:translate-x-2 hover:translate-y-2 hover:shadow-none transition-all`}
            >
              <div className={`w-12 h-12 bg-${project.color} border-2 border-foreground mb-4`} />

              <h3 className="text-2xl font-bold mb-3">{project.title}</h3>

              <p className="text-muted-foreground mb-4 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border-2 border-foreground bg-muted px-3 py-1 text-sm font-bold"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex gap-2">
                {project.github && (
                  <Button
                    variant="outline"
                    size="sm"
                    className="brutalist-border bg-background hover:bg-muted font-bold"
                    onClick={() => window.open(project.github, "_blank")}
                  >
                    <Github className="w-4 h-4 mr-2" />
                    CODE
                  </Button>
                )}
                {project.demo && (
                  <Button
                    variant="outline"
                    size="sm"
                    className="brutalist-border bg-background hover:bg-muted font-bold"
                    onClick={() => window.open(project.demo, "_blank")}
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    DEMO
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-block border-4 border-foreground bg-neon-cyan px-6 py-3 brutalist-shadow">
            <p className="text-background font-bold">
              MORE PROJECTS ON{" "}
              <a
                href="https://github.com/AkshatSharma05"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-neon-yellow transition-colors"
              >
                GITHUB
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
