import { Canvas } from "@react-three/fiber";
import { ContactShadows, Html } from "@react-three/drei";
import { Suspense, useRef } from "react";
import { useMediaQuery } from "react-responsive";
import { useGSAP } from "@gsap/react";
import clsx from "clsx";
import gsap from "gsap";
import * as THREE from "three";
import { features } from "../constants";
import useStore from "../store";
import Hoarding from "./Hoarding";
import StudioLights from "./StudioLights";

const ModelScroll = ({ stageRef }) => {
  const groupRef = useRef(null);
  const isMobile = useMediaQuery({ query: "(max-width: 1024px)" });
  const setAd = useStore((s) => s.setAd);

  useGSAP(
    () => {
      const stage = stageRef.current;
      if (!stage) return;

      const totalTurns = features.length - 1;
      const lastAdRef = { current: -1 };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: "top 64px",
          end: "+=2400",
          scrub: 0.35,
          pin: true,
          invalidateOnRefresh: true,
          onUpdate: () => {
            if (!groupRef.current) return;
            const nextAd = Math.min(
              totalTurns,
              Math.max(0, Math.round(groupRef.current.rotation.y / Math.PI))
            );
            if (nextAd !== lastAdRef.current) {
              lastAdRef.current = nextAd;
              setAd(nextAd);
            }
          },
        },
      });

      tl.to(
        groupRef.current.rotation,
        { y: totalTurns * Math.PI, ease: "none", duration: totalTurns },
        0
      );

      features.forEach((_, i) => {
        if (i === 0) {
          tl.fromTo(
            ".box1",
            { opacity: 1, y: 0 },
            { opacity: 0, y: -12, duration: 0.25, ease: "power2.in" },
            0.4
          );
          return;
        }

        const center = i;
        tl.fromTo(
          `.box${i + 1}`,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.25, ease: "power2.out" },
          center - 0.35
        );

        if (i < totalTurns) {
          tl.to(
            `.box${i + 1}`,
            { opacity: 0, y: -12, duration: 0.25, ease: "power2.in" },
            center + 0.35
          );
        }
      });
    },
    { scope: stageRef }
  );

  return (
    <group ref={groupRef}>
      <Suspense
        fallback={
          <Html center>
            <h1 className="text-3xl text-neutral-900 uppercase">Loading...</h1>
          </Html>
        }
      >
        <Hoarding
          scale={isMobile ? 0.54 : 0.82}
          position={[0, isMobile ? -1.35 : -1.85, 0]}
        />
      </Suspense>
    </group>
  );
};

const Features = () => {
  const stageRef = useRef(null);

  return (
    <section id="features">
      <h2>Built to be seen, day and night.</h2>

      <div ref={stageRef} className="relative h-[calc(100dvh-64px)] w-full overflow-hidden">
        <Canvas
          id="f-canvas"
          dpr={[1, 2]}
          shadows="percentage"
          camera={{ position: [0, 0.55, 10.2], fov: 38 }}
          gl={{
            antialias: true,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.0,
          }}
        >
          <StudioLights />
          <ambientLight intensity={0.65} />
          <directionalLight
            position={[5, 9, 6]}
            intensity={1.35}
            castShadow
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
            shadow-bias={-0.0004}
            shadow-camera-near={1}
            shadow-camera-far={25}
            shadow-camera-left={-6}
            shadow-camera-right={6}
            shadow-camera-top={6}
            shadow-camera-bottom={-6}
          />
          <ModelScroll stageRef={stageRef} />
          <mesh
            rotation={[-Math.PI / 2, 0, 0]}
            position={[0, -1.85, 0]}
            receiveShadow
          >
            <planeGeometry args={[20, 20]} />
            <shadowMaterial transparent opacity={0.14} />
          </mesh>
          <ContactShadows
            position={[0, -1.845, 0]}
            opacity={0.22}
            scale={7}
            blur={1.25}
            far={2.5}
          />
        </Canvas>

        <div className="pointer-events-none absolute inset-0 z-50">
          {features.map((f, i) => (
            <div key={f.id} className={clsx("box", `box${i + 1}`, f.styles)}>
              <img src={f.icon} alt="" />
              <p>
                <span className="text-neutral-900">{f.highlight}</span> {f.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
