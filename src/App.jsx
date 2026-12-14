import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import { ScrollTrigger } from "gsap/all";
import gsap from "gsap";
import Showcase from "./components/Showcase";
import Features from "./components/Features";
import Formats from "./components/Formats";
import Performance from "./components/Performance";
import Highlights from "./components/Highlights";
import Process from "./components/Process";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

gsap.registerPlugin(ScrollTrigger);

const App = () => (
  <main>
    <Navbar />
    <Hero />
    <Showcase />
    <Features />
    <Formats />
    <Performance />
    <Highlights />
    <Process />
    <Contact />
    <Footer />
  </main>
);

export default App;
