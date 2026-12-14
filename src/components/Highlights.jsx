import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useMediaQuery } from "react-responsive";

const Highlights = () => {
  const isMobile = useMediaQuery({ query: "(max-width: 1024px)" });

  useGSAP(() => {
    if (isMobile) {
      gsap.set([".left-column", ".right-column"], { opacity: 1, y: 0 });
      return;
    }

    gsap.fromTo(
      [".left-column", ".right-column"],
      { opacity: 0, y: -20 },
      {
        scrollTrigger: { trigger: "#highlights", start: "top 40%" },
        y: 0,
        opacity: 1,
        stagger: 0.5,
        duration: 1,
        ease: "power1.inOut",
      }
    );
  }, [isMobile]);

  return (
    <section id="highlights">
      <h2>Why brands choose Pixart.</h2>
      <h3>Everything between your idea and the skyline.</h3>

      <div className="masonry">
        <div className="left-column">
          <div className="card night">
            <span className="stat">2M+</span>
            <p>daily views across our network of sites.</p>
          </div>
          <div className="card soft">
            <span className="stat">48 hrs</span>
            <p>from approved artwork to a live campaign.</p>
          </div>
        </div>
        <div className="right-column">
          <div className="card glow">
            <p>
              Lit for <span className="blue-gradient">24/7 visibility.</span> Front-lit and back-lit faces keep working
              after dark.
            </p>
          </div>
          <div className="card soft grow">
            <p>
              Proof of posting, <span className="green-gradient">every time.</span> Geo-tagged photos and reports for
              every site.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Highlights;
