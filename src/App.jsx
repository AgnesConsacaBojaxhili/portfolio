import { useEffect } from "react";
import About from "./Components/About";
import Contact from "./Components/Contact";
import Education from "./Components/Education";
import Footer from "./Components/Footer";
import Home from "./Components/Home";
import Navbar from "./Components/Navbar";
import Projects from "./Components/Projects";
import Reveal from "./Components/Reveal";
import Skills from "./Components/Skills";
import { shatterTo } from "./Utils/shatter";


export default function App() {
  useEffect(() => {
  const onClick = (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute("href").slice(1);
    if (!id || !document.getElementById(id)) return;
    e.preventDefault();
    shatterTo(id, e.clientX, e.clientY);
  };
  document.addEventListener("click", onClick);
  return () => document.removeEventListener("click", onClick);
}, []);
  return (
    <div className="min-h-screen bg-[#0b0908] text-white">
      <Navbar />
      <Home />
      <Reveal><About /></Reveal>
      <Reveal><Projects /></Reveal>
      <Reveal><Skills /></Reveal>
      <Reveal><Education /></Reveal>
      <Reveal><Contact /></Reveal>
      <Footer />
    </div>
  )
}