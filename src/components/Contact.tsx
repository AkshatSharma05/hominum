import { Mail, Linkedin, Github, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const Contact = () => {
  return (
    <section id="contact" className="min-h-screen py-20 px-4 bg-card">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-5xl md:text-7xl font-bold mb-4 inline-block border-b-8 border-neon-yellow pb-2">
            CONTACT
          </h2>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <div className="border-4 border-foreground bg-background p-8 brutalist-shadow-yellow">
              <h3 className="text-3xl font-bold mb-6 text-neon-cyan">
                LET'S CONNECT
              </h3>
              <p className="text-lg mb-6 leading-relaxed">
                I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision. Feel free to reach out!
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 border-2 border-foreground bg-muted">
                  <MapPin className="w-6 h-6 text-neon-magenta" />
                  <div>
                    <p className="font-bold">Location</p>
                    <p className="text-muted-foreground">Delhi, India</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 p-4 border-2 border-foreground bg-muted">
                  <Mail className="w-6 h-6 text-neon-yellow" />
                  <div>
                    <p className="font-bold">Email</p>
                    <p className="text-muted-foreground">d06akshat@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="space-y-6">
            <div className="border-4 border-foreground bg-background p-8 brutalist-shadow-magenta">
              <h3 className="text-2xl font-bold mb-6 text-neon-magenta">
                FIND ME ON
              </h3>
              
              <div className="space-y-4">
                <Button
                  variant="outline"
                  className="w-full justify-start brutalist-border bg-background hover:bg-neon-yellow hover:text-background font-bold text-lg p-6 transition-all hover:translate-x-2"
                  asChild
                >
                  <a
                    href="https://www.linkedin.com/in/akshat-sharma-166932161/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Linkedin className="w-6 h-6 mr-4" />
                    LINKEDIN
                  </a>
                </Button>
                
                <Button
                  variant="outline"
                  className="w-full justify-start brutalist-border bg-background hover:bg-neon-cyan hover:text-background font-bold text-lg p-6 transition-all hover:translate-x-2"
                  asChild
                >
                  <a
                    href="https://github.com/AkshatSharma05"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github className="w-6 h-6 mr-4" />
                    GITHUB
                  </a>
                </Button>
                
                <Button
                  variant="outline"
                  className="w-full justify-start brutalist-border bg-background hover:bg-neon-magenta hover:text-background font-bold text-lg p-6 transition-all hover:translate-x-2"
                  asChild
                >
                  <a href="mailto:d06akshat@gmail.com">
                    <Mail className="w-6 h-6 mr-4" />
                    EMAIL ME
                  </a>
                </Button>
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-4">
              <div className="aspect-square border-4 border-neon-yellow bg-neon-yellow" />
              <div className="aspect-square border-4 border-neon-cyan bg-neon-cyan" />
              <div className="aspect-square border-4 border-neon-magenta bg-neon-magenta" />
            </div>
          </div>
        </div>
        
        <div className="mt-16 text-center">
          <div className="inline-block border-4 border-foreground bg-background px-8 py-4">
            <p className="font-bold">© 2025 AKSHAT SHARMA</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
