import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { useMediaQuery } from "react-responsive";
import { performanceImgPositions } from "../constants";
import { useAds } from "../lib/ads";

const Performance = () => {
  const isMobile = useMediaQuery({ query: "(max-width: 1024px)" });
  const sectionRef = useRef(null);
  const ads = useAds();

  useGSAP(
    () => {
      const sectionEl = sectionRef.current;
      // the ad images render asynchronously, so wait until they exist
      if (!sectionEl || !ads) return;

      gsap.fromTo(
        ".content p",
        { opacity: 0, y: 10 },
        {
          opacity: 1,
          y: 0,
          ease: "power1.out",
          scrollTrigger: { trigger: ".content p", start: "top bottom", end: "top center", scrub: true, invalidateOnRefresh: true },
        }
      );

      if (isMobile) return;

      const tl = gsap.timeline({
        defaults: { duration: 2, ease: "power1.inOut", overwrite: "auto" },
        scrollTrigger: { trigger: sectionEl, start: "top bottom", end: "bottom top", scrub: 1, invalidateOnRefresh: true },
      });

      performanceImgPositions.forEach((item) => {
        if (item.id === "p5") return;
        const vars = {};
        if (typeof item.left === "number") vars.left = `${item.left}%`;
        if (typeof item.right === "number") vars.right = `${item.right}%`;
        if (typeof item.bottom === "number") vars.bottom = `${item.bottom}%`;
        tl.to(`.${item.id}`, vars, 0);
      });
    },
    { scope: sectionRef, dependencies: [isMobile, ads] }
  );

  return (
    <section id="performance" ref={sectionRef}>
      <h2>Work that stops traffic.</h2>

      <div className="wrapper">
        {ads?.map((a, i) => (
          <img key={a.brand} src={a.url} className={`p${i + 1}`} alt={`${a.brand} sample campaign`} />
        ))}
      </div>

      <div className="content">
        <p>
          Bold ideas, big format. From product launches to citywide takeovers, we help brands{" "}
          <span className="text-neutral-900">turn busy streets into their loudest channel.</span> Creatives shown are
          illustrative samples.
        </p>
      </div>
    </section>
  );
};

export default Performance;
