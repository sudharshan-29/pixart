import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { useAds } from "../lib/ads";
import { rng } from "../lib/rand";
import useStore from "../store";

// Architectural unipole hoarding with textured concrete footing, bolted gusseted
// baseplate, tapered steel column, under-cabinet saddle, catwalk, and floodlights.
const W = 4.6;
const H = 2.3;
const POLE = 1.48;
const CAB_Y = 0.3 + POLE + 0.14 + H / 2;

const BOLT_ANGLES = Array.from({ length: 8 }, (_, i) => (i / 8) * Math.PI * 2);

function makeSteelTextures() {
  const r = rng(99);
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");

  const rc = document.createElement("canvas");
  rc.width = 512;
  rc.height = 512;
  const rctx = rc.getContext("2d");

  ctx.fillStyle = "#262b33";
  ctx.fillRect(0, 0, 512, 512);
  rctx.fillStyle = "#a8a8a8";
  rctx.fillRect(0, 0, 512, 512);

  // Fine horizontal brushed grain + powder-coat micro-speckle
  for (let y = 0; y < 512; y += 2) {
    const streak = Math.floor(32 + r() * 18);
    ctx.fillStyle = `rgba(${streak},${streak + 4},${streak + 10},0.35)`;
    ctx.fillRect(0, y, 512, 1);

    const rv = Math.floor(145 + r() * 65);
    rctx.fillStyle = `rgb(${rv},${rv},${rv})`;
    rctx.fillRect(0, y, 512, 1);
  }
  for (let i = 0; i < 4500; i++) {
    const x = r() * 512;
    const y = r() * 512;
    const sz = 1 + r() * 1.5;
    const v = Math.floor(28 + r() * 26);
    ctx.fillStyle = `rgba(${v},${v + 3},${v + 7},0.4)`;
    ctx.fillRect(x, y, sz, sz);
  }

  const map = new THREE.CanvasTexture(c);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(3, 3);
  map.colorSpace = THREE.SRGBColorSpace;

  const roughnessMap = new THREE.CanvasTexture(rc);
  roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(3, 3);

  return { map, roughnessMap };
}

function makeConcreteTexture() {
  const r = rng(42);
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#cfd4dc";
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 6500; i++) {
    const x = r() * 512;
    const y = r() * 512;
    const sz = 1 + r() * 2.2;
    const v = Math.floor(178 + r() * 44);
    ctx.fillStyle = `rgba(${v},${v + 2},${v + 5},0.35)`;
    ctx.fillRect(x, y, sz, sz);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const Hoarding = (props) => {
  const ads = useAds();
  const index = useStore((s) => s.ad);

  const concreteMap = useMemo(() => makeConcreteTexture(), []);
  const steelTex = useMemo(() => makeSteelTextures(), []);
  useEffect(() => {
    return () => {
      concreteMap.dispose();
      steelTex.map.dispose();
      steelTex.roughnessMap.dispose();
    };
  }, [concreteMap, steelTex]);

  const darkSteel = {
    map: steelTex.map,
    roughnessMap: steelTex.roughnessMap,
    color: "#c8ced8",
    metalness: 0.42,
    roughness: 0.68,
  };
  const brushedSteel = {
    map: steelTex.map,
    roughnessMap: steelTex.roughnessMap,
    color: "#eef2f6",
    metalness: 0.48,
    roughness: 0.56,
  };
  const railSteel = {
    color: "#6b7280",
    metalness: 0.55,
    roughness: 0.48,
  };

  const textures = useMemo(
    () =>
      ads?.map((a) => {
        const t = new THREE.CanvasTexture(a.canvas);
        t.colorSpace = THREE.SRGBColorSpace;
        t.anisotropy = 16;
        t.minFilter = THREE.LinearMipmapLinearFilter;
        t.magFilter = THREE.LinearFilter;
        return t;
      }),
    [ads]
  );
  const map = textures?.[index];

  const face = (z, ry) => (
    <mesh position={[0, CAB_Y, z]} rotation={[0, ry, 0]}>
      <planeGeometry args={[W, H]} />
      <meshPhysicalMaterial
        key={map ? "textured" : "pending"}
        map={map}
        color={map ? "#ffffff" : "#e5e7eb"}
        emissiveMap={map}
        emissive="#ffffff"
        emissiveIntensity={0.18}
        roughness={0.46}
        metalness={0.02}
        clearcoat={0.14}
        clearcoatRoughness={0.35}
      />
    </mesh>
  );

  const baseTop = 0.26;
  const colBottom = baseTop + 0.04;
  const colTop = colBottom + POLE;

  return (
    <group {...props}>
      {/* Two-tier textured concrete footing */}
      <mesh position={[0, 0.09, 0]} receiveShadow castShadow>
        <boxGeometry args={[1.56, 0.18, 1.16]} />
        <meshStandardMaterial map={concreteMap} roughness={0.94} metalness={0.02} />
      </mesh>
      <mesh position={[0, 0.22, 0]} receiveShadow castShadow>
        <boxGeometry args={[1.18, 0.08, 0.9]} />
        <meshStandardMaterial map={concreteMap} color="#c2c8d1" roughness={0.92} metalness={0.03} />
      </mesh>

      {/* Bolted steel baseplate + anchor bolts + gusset ribs */}
      <mesh position={[0, baseTop + 0.02, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.38, 0.4, 0.045, 36]} />
        <meshStandardMaterial {...brushedSteel} />
      </mesh>
      {BOLT_ANGLES.map((ang, i) => (
        <group key={i} rotation={[0, ang, 0]}>
          <mesh position={[0.31, baseTop + 0.055, 0]} castShadow>
            <cylinderGeometry args={[0.024, 0.024, 0.035, 6]} />
            <meshStandardMaterial color="#8e98a6" metalness={0.85} roughness={0.3} />
          </mesh>
          <mesh position={[0.24, baseTop + 0.12, 0]} rotation={[0, 0, -0.38]} castShadow>
            <boxGeometry args={[0.025, 0.18, 0.1]} />
            <meshStandardMaterial {...brushedSteel} />
          </mesh>
        </group>
      ))}

      {/* Tapered cylindrical steel column */}
      <mesh position={[0, colBottom + POLE / 2, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.165, 0.215, POLE, 40]} />
        <meshStandardMaterial {...darkSteel} />
      </mesh>

      {/* Column collar & under-cabinet saddle beam */}
      <mesh position={[0, colTop - 0.04, 0]} castShadow>
        <cylinderGeometry args={[0.22, 0.22, 0.1, 36]} />
        <meshStandardMaterial {...brushedSteel} />
      </mesh>
      <mesh position={[0, colTop + 0.04, 0]} castShadow>
        <boxGeometry args={[1.5, 0.1, 0.24]} />
        <meshStandardMaterial {...brushedSteel} />
      </mesh>

      {/* Main cabinet backing */}
      <mesh position={[0, CAB_Y, 0]} castShadow receiveShadow>
        <boxGeometry args={[W + 0.2, H + 0.2, 0.22]} />
        <meshStandardMaterial {...darkSteel} />
      </mesh>

      {/* Outer perimeter trim frame */}
      <mesh position={[0, CAB_Y + H / 2 + 0.065, 0]} castShadow>
        <boxGeometry args={[W + 0.26, 0.09, 0.28]} />
        <meshStandardMaterial {...brushedSteel} />
      </mesh>
      <mesh position={[0, CAB_Y - H / 2 - 0.065, 0]} castShadow>
        <boxGeometry args={[W + 0.26, 0.09, 0.28]} />
        <meshStandardMaterial {...brushedSteel} />
      </mesh>
      {[-1, 1].map((side) => (
        <mesh key={side} position={[side * (W / 2 + 0.075), CAB_Y, 0]} castShadow>
          <boxGeometry args={[0.11, H + 0.22, 0.28]} />
          <meshStandardMaterial {...brushedSteel} />
        </mesh>
      ))}

      {/* Double-sided satin vinyl poster faces */}
      {face(0.118, 0)}
      {face(-0.118, Math.PI)}

      {/* Maintenance catwalk + safety railing + gooseneck floodlights */}
      {[1, -1].map((s) => (
        <group key={s} scale={[1, 1, s]}>
          <mesh position={[0, CAB_Y - H / 2 - 0.11, 0.25]} castShadow>
            <boxGeometry args={[W + 0.1, 0.032, 0.3]} />
            <meshStandardMaterial {...brushedSteel} />
          </mesh>
          {[-1.8, -0.6, 0.6, 1.8].map((bx) => (
            <mesh key={bx} position={[bx, CAB_Y - H / 2 - 0.155, 0.22]}>
              <boxGeometry args={[0.04, 0.07, 0.22]} />
              <meshStandardMaterial {...darkSteel} />
            </mesh>
          ))}
          <mesh position={[0, CAB_Y - H / 2 + 0.03, 0.39]}>
            <boxGeometry args={[W + 0.08, 0.018, 0.018]} />
            <meshStandardMaterial {...railSteel} />
          </mesh>
          {[-2.2, -1.1, 0, 1.1, 2.2].map((rx) => (
            <mesh key={rx} position={[rx, CAB_Y - H / 2 - 0.04, 0.39]}>
              <cylinderGeometry args={[0.01, 0.01, 0.14, 8]} />
              <meshStandardMaterial {...railSteel} />
            </mesh>
          ))}

          {[-1.65, -0.55, 0.55, 1.65].map((lx) => (
            <group key={lx} position={[lx, CAB_Y + H / 2 + 0.11, 0]}>
              <mesh position={[0, 0.06, 0]}>
                <cylinderGeometry args={[0.016, 0.016, 0.13, 12]} />
                <meshStandardMaterial {...brushedSteel} />
              </mesh>
              <mesh position={[0, 0.125, 0.19]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.014, 0.014, 0.38, 12]} />
                <meshStandardMaterial {...brushedSteel} />
              </mesh>
              <mesh position={[0, 0.11, 0.39]} rotation={[0.55, 0, 0]}>
                <boxGeometry args={[0.22, 0.055, 0.13]} />
                <meshStandardMaterial {...darkSteel} />
              </mesh>
              <mesh position={[0, 0.086, 0.378]} rotation={[0.55, 0, 0]}>
                <boxGeometry args={[0.18, 0.018, 0.095]} />
                <meshStandardMaterial
                  color="#fff8dc"
                  emissive="#ffe8a3"
                  emissiveIntensity={1.2}
                />
              </mesh>
            </group>
          ))}
        </group>
      ))}
    </group>
  );
};

export default Hoarding;
