import { useEffect } from "react";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";
import gsap from "gsap";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Showcase from "./components/Showcase";
import Features from "./components/Features";
import Formats from "./components/Formats";
import Performance from "./components/Performance";
import Highlights from "./components/Highlights";
import Process from "./components/Process";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

gsap.registerPlugin(ScrollTrigger);

const App = () => {
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    window.scrollTo(0, 0);
  }, []);

  useGSAP(() => {
    gsap.fromTo("#hero", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" });

    const isMobile = window.matchMedia("(max-width: 1024px)").matches;
    const targets = gsap.utils.toArray([
      ...(isMobile
        ? [
            "#showcase .content h2",
            "#showcase .content p",
            "#showcase .content h3",
            "#showcase .content a",
            "#features h2",
            "#features .box",
          ]
        : []),
      "#formats h2",
      "#formats > p",
      "#formats article",
      "#performance h2",
      "#performance .content p",
      "#highlights h2",
      "#highlights h3",
      "#highlights .card",
      "#process h2",
      "#process li",
      "#contact h2",
      "#contact p",
      "#contact li",
      "#contact form",
      "footer",
    ]);

    gsap.set(targets, { opacity: 0, y: 28, scale: 0.97 });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.to(entry.target, {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.55,
              ease: "power2.out",
              overwrite: "auto",
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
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
};

export default App;
