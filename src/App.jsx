import Reveal from './ui/Reveal';
import CometTrail from './ui/CometTrail';
import Circular from './ui/Circular';
import About from './ui/About';
import Projects from './ui/Projects';
import Contact from './ui/Contact';
import Footer from './ui/Footer';
import Navbar from './ui/Navbar';
import Hero from './ui/Hero';
import Experience from './ui/Experience';

export default function App() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#050509] text-white">
      <CometTrail />
      <Navbar />
      <Hero />
      <main className="space-y-20 px-6 py-10 md:px-10 xl:px-16">
        <section id="about" className="rounded-2xl space-y-12">
          <About />
        </section>
        <Reveal from="left"><Experience /></Reveal>
        <Reveal from="below"><Circular /></Reveal>
        <Projects />
        <Contact />
      </main>
      <Reveal from="above"><Footer /></Reveal>
    </div>
  );
}
