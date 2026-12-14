import { Canvas } from "@react-three/fiber";
import { ContactShadows, Html } from "@react-three/drei";
import { Suspense, useRef } from "react";
import { useMediaQuery } from "react-responsive";
import { useGSAP } from "@gsap/react";
import clsx from "clsx";
import gsap from "gsap";
import { features } from "../constants";
import useStore from "../store";
import Hoarding from "./Hoarding";
import StudioLights from "./StudioLights";

const ModelScroll = () => {
  const groupRef = useRef(null);
  const isMobile = useMediaQuery({ query: "(max-width: 1024px)" });
  const setAd = useStore((s) => s.setAd);

  useGSAP(() => {
    // spin the hoarding while the section is pinned
    gsap
      .timeline({ scrollTrigger: { trigger: "#f-canvas", start: "top top", end: "bottom top", scrub: 1, pin: !isMobile } })
      .to(groupRef.current.rotation, { y: Math.PI * 2, ease: "power1.inOut" });

    if (!isMobile) {
      // reveal each feature and swap the ad on the hoarding face
      const tl = gsap.timeline({
        scrollTrigger: { trigger: "#f-canvas", start: "top center", end: "bottom top", scrub: 1 },
      });
      features.forEach((_, i) => {
        tl.call(() => setAd(i)).fromTo(`.box${i + 1}`, { opacity: 0, y: 20 }, { opacity: 1, y: 0, delay: i === 0 ? 1 : 0 });
      });
    } else {
      const interval = setInterval(() => {
        setAd((prev) => (prev + 1) % features.length);
      }, 2800);
      return () => clearInterval(interval);
    }
  }, [isMobile]);

  return (
    <group ref={groupRef}>
      <Suspense fallback={<Html><h1 className="text-3xl text-neutral-900 uppercase">Loading...</h1></Html>}>
        <Hoarding scale={isMobile ? 0.88 : 1} position={[0, isMobile ? -1.0 : -1.7, 0]} />
      </Suspense>
    </group>
  );
};

const Features = () => (
  <section id="features">
    <h2>Built to be seen, day and night.</h2>

    <Canvas id="f-canvas" className="touch-pan-y" camera={{ position: [0, 0.4, 9.5], fov: 40 }}>
      <StudioLights />
      <ambientLight intensity={0.6} />
      <ModelScroll />
      <ContactShadows position={[0, -1.7, 0]} opacity={0.35} scale={12} blur={2.6} far={4} />
    </Canvas>

    <div className="relative z-40 mt-6 grid grid-cols-1 gap-6 px-5 sm:grid-cols-2 lg:pointer-events-none lg:absolute lg:inset-0 lg:mt-0 lg:block lg:px-0">
      {features.map((f, i) => (
        <div key={f.id} className={clsx("box", `box${i + 1}`, f.styles)}>
          <img src={f.icon} alt="" />
          <p>
            <span className="text-neutral-900">{f.highlight}</span> {f.text}
          </p>
        </div>
      ))}
    </div>
  </section>
);

export default Features;
