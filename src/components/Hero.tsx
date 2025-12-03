import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

const Hero = () => {
  const emitParticles = (x?: number, y?: number) => {
    const count = 40; // number of particles
    const colors = ["#00FF7F", "#7CFC00", "#00FA9A", "#7FFFD4", "#66FFCC"]; // neon/green palette

    // if x/y not provided, try to center on avatar
    if (typeof x !== "number" || typeof y !== "number") {
      const avatar = document.getElementById("hero-avatar");
      if (avatar) {
        const rect = avatar.getBoundingClientRect();
        x = rect.left + rect.width / 2;
        y = rect.top + rect.height / 2;
      } else {
        x = window.innerWidth / 2;
        y = window.innerHeight / 2;
      }
    }

    for (let i = 0; i < count; i++) {
      const size = Math.floor(Math.random() * 22) + 6; // 6 - 28px
      // spawn within a radius around avatar center
      const spread = 160; // px
      const offsetX = Math.floor((Math.random() - 0.5) * 2 * spread);
      const offsetY = Math.floor((Math.random() - 0.5) * 2 * spread);
      const left = Math.max(0, Math.min(window.innerWidth - size, Math.floor((x || 0) + offsetX)));
      const top = Math.max(0, Math.min(window.innerHeight - size, Math.floor((y || 0) + offsetY)));
      const rot = Math.floor(Math.random() * 360);
      const delay = Math.random() * 120; // slight stagger via animationDelay

      const el = document.createElement("div");
      el.className = "particle-square particle-anim";
      el.style.width = `${size}px`;
      el.style.height = `${size}px`;
      el.style.left = `${left}px`;
      el.style.top = `${top}px`;
      el.style.background = colors[Math.floor(Math.random() * colors.length)];
      el.style.transform = `rotate(${rot}deg)`;
      el.style.animationDelay = `${delay}ms`;

      // remove after animation completes
      el.addEventListener(
        "animationend",
        () => {
          if (el && el.parentNode) el.parentNode.removeChild(el);
        },
        { once: true }
      );

      document.body.appendChild(el);
    }
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative px-4 py-20">
      <div className="max-w-6xl w-full">
        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-20 h-20 border-4 border-neon-yellow animate-pulse" />
        <div className="absolute top-40 right-20 w-16 h-16 border-4 border-neon-cyan" />
        <div className="absolute bottom-40 left-1/4 w-12 h-12 bg-neon-magenta" />

        <div className="relative z-10 md:flex md:items-center md:justify-between md:gap-8">
          <div className="md:w-1/2">
            <div className="mb-8">
              <div className="inline-block border-4 border-foreground bg-neon-yellow px-4 py-2 brutalist-shadow mb-4">
                <span className="text-background font-bold">AVAILABLE FOR OPPORTUNITIES</span>
              </div>
            </div>

            <h1 className="text-6xl md:text-8xl font-bold mb-6 leading-none">
              AKSHAT
              <br />
              <span className="text-neon-cyan">SHARMA</span>
            </h1>

            <div className="border-l-4 border-neon-yellow pl-6 mb-8">
              <p className="text-2xl md:text-3xl font-bold mb-2">
                ROBOTICS/EMBEDDED ENGINEER
              </p>
              <p className="text-lg text-muted-foreground">
                BTech ECE • 3rd Year • MAIT Delhi
              </p>
            </div>

            <div className="flex flex-wrap gap-4 mb-12">
              <Button
                variant="default"
                size="lg"
                className="brutalist-border bg-primary hover:bg-primary/90 text-primary-foreground font-bold brutalist-shadow-yellow transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
                onClick={() => scrollToSection("projects")}
              >
                VIEW PROJECTS
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="brutalist-border bg-background hover:bg-card text-foreground font-bold brutalist-shadow transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
                onClick={() => scrollToSection("contact")}
              >
                GET IN TOUCH
              </Button>
            </div>

            <div className="flex flex-wrap gap-4 text-sm">
              <div className="border-2 border-foreground px-4 py-2 bg-card">
                <span className="text-neon-yellow">●</span> EMBEDDED SYSTEMS
              </div>
              <div className="border-2 border-foreground px-4 py-2 bg-card">
                <span className="text-neon-cyan">●</span> AUTOMATION
              </div>
              <div className="border-2 border-foreground px-4 py-2 bg-card">
                <span className="text-neon-magenta">●</span> ROBOTICS
              </div>
            </div>
          </div>

          {/* Photo on medium+ screens */}
          <div className="hidden md:flex md:items-center md:justify-center md:w-1/2">
            <div id="hero-avatar" onClick={() => emitParticles()} className="group avatar-3d w-56 h-56 md:w-96 md:h-96 rounded-full overflow-visible flex items-center justify-center transform md:translate-x-8 animate-float">
              <div className="avatar-frame w-full h-full rounded-full overflow-hidden flex items-center justify-center bg-card shadow-lg">
                <div className="avatar-inner w-full h-full">
                  <img
                    src="/images/photo.jpg"
                    alt="Akshat Sharma"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = "/placeholder.svg";
                    }}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <button
        onClick={() => scrollToSection('about')}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce"
        aria-label="Scroll down"
      >
        <ChevronDown className="w-8 h-8 text-neon-yellow" />
      </button>
    </section>
  );
};

export default Hero;
