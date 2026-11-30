import About from "./Components/About";
import Contact from "./Components/Contact";
import Footer from "./Components/Footer";
import Home from "./Components/Home";
import Navbar from "./Components/Navbar";
import Projects from "./Components/Projects";
import Reveal from "./Components/Reveal";
import Skills from "./Components/Skills";


export default function App() {
  return (
    <div className="min-h-screen bg-[#0b0908] text-white">
      <Navbar />
      <Home />
      <Reveal><About /></Reveal>
      <Reveal><Projects /></Reveal>
      <Reveal><Skills /></Reveal>
      <Reveal><Contact /></Reveal>
      {/* <About/>
      <Projects/>
      <Skills/>
      <Contact/> */}
      <Footer />
    </div>
  )
}