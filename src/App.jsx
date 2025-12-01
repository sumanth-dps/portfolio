import { motion } from "framer-motion";
import Circular from "./ui/Circular";
import Education from "./ui/Education";
import About from "./ui/About";
import Projects from "./ui/Projects";
import Contact from "./ui/Contact";
import Footer from "./ui/Footer";
import Navbar from "./ui/Navbar";
import Hero from "./ui/Hero";
const App = () => {
  return (
    <div>
      <div className=" bg-gradient-to-br bg-[#000319] from-gray-900  text-white min-h-screen px-6 md:px-10 xl:px-16 py-10 space-y-20">
        <Navbar />
        <Hero />
        <section id="about" className="rounded-2xl space-y-12">
          <About />
          <Circular />
          <Education />
        </section>
        <Projects />
        <Contact />
        <Footer />
      </div>
    </div>
  );
};

export default App;
