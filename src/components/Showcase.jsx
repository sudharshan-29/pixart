import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useMediaQuery } from "react-responsive";
import { useAds } from "../lib/ads";

const Showcase = () => {
  const isTablet = useMediaQuery({ query: "(max-width: 1024px)" });
  const ads = useAds();

  useGSAP(() => {
    if (!isTablet) {
      gsap
        .timeline({
          scrollTrigger: { trigger: "#showcase", start: "top top", end: "bottom top", scrub: true, pin: true },
        })
        .to(".mask img", { transform: "scale(1.1)" })
        .to(".content", { opacity: 1, y: 0, ease: "power1.in" });
    } else {
      gsap.fromTo(
        "#showcase .media",
        { opacity: 0.7, scale: 0.96 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: { trigger: "#showcase .media", start: "top 85%", once: true },
        }
      );
      gsap.fromTo(
        "#showcase .content",
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: { trigger: "#showcase .content", start: "top 85%", once: true },
        }
      );
    }
  }, [isTablet]);

  return (
    <section id="showcase">
      <div className="media">
        <div className="grid aspect-video w-full grid-cols-3 grid-rows-3 bg-neutral-900">
          {Array.from({ length: 9 }, (_, i) => (
            <div key={i} className="overflow-hidden">
              {ads && <img src={ads[i % ads.length].url} alt="" className="h-full w-full object-cover" />}
            </div>
          ))}
        </div>
        <div className="mask">
          <img src="/mask-logo.svg" alt="Pixart" />
        </div>
      </div>

      <div className="content">
        <div className="wrapper">
          <div className="lg:max-w-md">
            <h2>Prime sites. Prime time.</h2>

            <div className="mt-5 space-y-4 lg:mt-7 lg:space-y-5 lg:pe-10">
              <p>
                Pixart puts your brand{" "}
                <span className="text-neutral-900">where the city already looks</span>: arterial roads, busy junctions,
                metro corridors and crowded markets.
              </p>
              <p>
                Every site is chosen for traffic, visibility and dwell time, then lit and maintained so your message
                works around the clock.
              </p>
              <p>From a single hoarding to a citywide takeover, one team handles it end to end.</p>
              <a href="#contact" className="block text-primary hover:underline">
                Talk to our team &rsaquo;
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 lg:block lg:max-w-3xs lg:space-y-14">
            <div className="space-y-2">
              <p>Over</p>
              <h3>2M+ views</h3>
              <p>every day across our network</p>
            </div>
            <div className="space-y-2">
              <p>Just</p>
              <h3>48 hours</h3>
              <p>from approved artwork to live site</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Showcase;
