import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import {ScrollTrigger,SplitText} from "gsap/all";
import gsap from "gsap";
import Showcase from "./components/Showcase";
import Performance from "./components/Performance";
import Features from "./components/Features";
import Highlights from "./components/Highlights";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

gsap.registerPlugin(ScrollTrigger)

const App = () => {
  return (
    <main>
      <Navbar />
      <Hero />
      <Showcase />
      <Performance />
      <Features />
      <Highlights />
      <Contact />
      <Footer />
    </main>
  );
};

export default App;
