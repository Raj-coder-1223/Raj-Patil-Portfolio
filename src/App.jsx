import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-[#070d1c] text-slate-100">
      <Navbar />

      {/* Only Hero gets the teal ambient gradient */}
      <div className="hero-bg pt-20">
        <Hero />
      </div>

      {/* Rest of the site stays solid dark navy */}
      <main>
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}