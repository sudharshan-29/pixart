import { useMemo } from "react";
import * as THREE from "three";
import { useAds } from "../lib/ads";
import useStore from "../store";

// A procedural unipole hoarding (no model file needed).
// Ground is y = 0; the ad face is double-sided so it reads while spinning.
const W = 4.4;
const H = 2.2;
const POLE = 1.25;
const FRAME_Y = POLE + 0.1 + (H + 0.16) / 2;

const steel = { color: "#2b2f36", metalness: 0.65, roughness: 0.4 };

const Hoarding = (props) => {
  const ads = useAds();
  const index = useStore((s) => s.ad);

  const textures = useMemo(
    () =>
      ads?.map((a) => {
        const t = new THREE.CanvasTexture(a.canvas);
        t.colorSpace = THREE.SRGBColorSpace;
        t.anisotropy = 8;
        return t;
      }),
    [ads]
  );
  const map = textures?.[index];

  const face = (z, ry) => (
    <mesh position={[0, FRAME_Y, z]} rotation={[0, ry, 0]}>
      <planeGeometry args={[W, H]} />
      <meshBasicMaterial key={map ? "textured" : "pending"} map={map} color={map ? "#ffffff" : "#d4d8de"} toneMapped={false} />
    </mesh>
  );

  return (
    <group {...props}>
      {/* concrete base + pole */}
      <mesh position={[0, 0.13, 0]}>
        <boxGeometry args={[1.4, 0.26, 1]} />
        <meshStandardMaterial color="#9ca3af" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.26 + POLE / 2, 0]}>
        <cylinderGeometry args={[0.17, 0.2, POLE, 32]} />
        <meshStandardMaterial {...steel} />
      </mesh>
      <mesh position={[0, POLE + 0.12, 0]}>
        <boxGeometry args={[0.7, 0.24, 0.34]} />
        <meshStandardMaterial {...steel} />
      </mesh>

      {/* frame */}
      <mesh position={[0, FRAME_Y, 0]}>
        <boxGeometry args={[W + 0.16, H + 0.16, 0.18]} />
        <meshStandardMaterial {...steel} />
      </mesh>
      {face(0.095, 0)}
      {face(-0.095, Math.PI)}

      {/* catwalks + lamps, front and back */}
      {[1, -1].map((s) => (
        <group key={s} scale={[1, 1, s]}>
          <mesh position={[0, FRAME_Y - H / 2 - 0.08, 0.2]}>
            <boxGeometry args={[W, 0.04, 0.3]} />
            <meshStandardMaterial {...steel} />
          </mesh>
          {[-1.6, -0.55, 0.55, 1.6].map((x) => (
            <group key={x} position={[x, FRAME_Y + H / 2 + 0.08, 0]}>
              <mesh position={[0, 0.02, 0.22]}>
                <boxGeometry args={[0.04, 0.04, 0.44]} />
                <meshStandardMaterial {...steel} />
              </mesh>
              <mesh position={[0, 0.03, 0.46]}>
                <boxGeometry args={[0.2, 0.07, 0.13]} />
                <meshStandardMaterial color="#fff6d6" emissive="#fff0b8" emissiveIntensity={2.5} />
              </mesh>
            </group>
          ))}
        </group>
      ))}
    </group>
  );
};

export default Hoarding;
