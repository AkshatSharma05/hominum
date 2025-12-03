import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";

const Index = () => {
  return (
    <div className="relative">
      <Hero />
      <About />
  <Experience />
      <Projects />
      <Skills />
      <Contact />
    </div>
  );
};

export default Index;
