import { Component, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer, QuadraticBezierLine, RoundedBox, Sparkles } from "@react-three/drei";
import * as THREE from "three";

export type SceneVariant = "home" | "ipr" | "privacy" | "legal" | "iso" | "globe";

const SAFFRON = "#ff7a00";
const NAVY = "#1c2a42";

/* ---------------------------------------------------------------- helpers */
function mulberry32(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function fibonacciSphere(count: number, radius: number) {
  const pts: THREE.Vector3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    pts.push(new THREE.Vector3(Math.cos(theta) * r * radius, y * radius, Math.sin(theta) * r * radius));
  }
  return pts;
}

function shieldShape(s = 1) {
  const p = new THREE.Shape();
  p.moveTo(0, 1.15 * s);
  p.quadraticCurveTo(0.55 * s, 0.95 * s, 0.95 * s, 0.95 * s);
  p.lineTo(0.95 * s, 0.1 * s);
  p.quadraticCurveTo(0.9 * s, -0.75 * s, 0, -1.25 * s);
  p.quadraticCurveTo(-0.9 * s, -0.75 * s, -0.95 * s, 0.1 * s);
  p.lineTo(-0.95 * s, 0.95 * s);
  p.quadraticCurveTo(-0.55 * s, 0.95 * s, 0, 1.15 * s);
  return p;
}

/* ---------------------------------------------------------------- pieces */
function Globe({ radius = 2, count = 1500, arcs = 12 }: { radius?: number; count?: number; arcs?: number }) {
  const { positions, colors, arcList } = useMemo(() => {
    const rand = mulberry32(7);
    const pts = fibonacciSphere(count, radius);
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const white = new THREE.Color("#c9cfdb");
    const orange = new THREE.Color(SAFFRON);
    pts.forEach((p, i) => {
      positions.set([p.x, p.y, p.z], i * 3);
      const c = rand() < 0.14 ? orange : white;
      colors.set([c.r, c.g, c.b], i * 3);
    });
    const arcList = Array.from({ length: arcs }, () => {
      const a = pts[Math.floor(rand() * count)];
      const b = pts[Math.floor(rand() * count)];
      const mid = a.clone().add(b).multiplyScalar(0.5);
      const lift = 1 + a.distanceTo(b) / (radius * 2.2);
      mid.setLength(radius * lift + 0.15);
      return { a, b, mid };
    });
    return { positions, colors, arcList };
  }, [radius, count, arcs]);

  const arcRefs = useRef<any[]>([]);
  useFrame((_, dt) => {
    arcRefs.current.forEach((l) => {
      if (l?.material) l.material.dashOffset -= dt * 0.6;
    });
  });

  return (
    <group>
      <mesh>
        <sphereGeometry args={[radius * 0.985, 64, 64]} />
        <meshBasicMaterial color="#0b1322" transparent opacity={0.55} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[radius * 1.001, 3]} />
        <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.035} />
      </mesh>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.028} vertexColors transparent opacity={0.9} sizeAttenuation depthWrite={false} />
      </points>
      {arcList.map((arc, i) => (
        <QuadraticBezierLine
          key={i}
          ref={(el: any) => { arcRefs.current[i] = el; }}
          start={arc.a}
          end={arc.b}
          mid={arc.mid}
          color={SAFFRON}
          lineWidth={1.2}
          transparent
          opacity={0.75}
          dashed
          dashSize={0.9}
          gapSize={0.55}
        />
      ))}
    </group>
  );
}

function Shield({ scale = 1 }: { scale?: number }) {
  const { body, ring, check } = useMemo(() => {
    const body = new THREE.ExtrudeGeometry(shieldShape(1), {
      depth: 0.28, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.06, bevelSegments: 8, curveSegments: 48,
    });
    body.center();
    const ringShape = shieldShape(0.8);
    ringShape.holes.push(new THREE.Path(shieldShape(0.69).getPoints(64)));
    const ring = new THREE.ExtrudeGeometry(ringShape, { depth: 0.05, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.015, bevelSegments: 3, curveSegments: 48 });
    ring.center();
    const path = new THREE.CurvePath<THREE.Vector3>();
    path.add(new THREE.LineCurve3(new THREE.Vector3(-0.3, 0.02, 0), new THREE.Vector3(-0.07, -0.22, 0)));
    path.add(new THREE.LineCurve3(new THREE.Vector3(-0.07, -0.22, 0), new THREE.Vector3(0.34, 0.24, 0)));
    const check = new THREE.TubeGeometry(path, 48, 0.065, 16, false);
    return { body, ring, check };
  }, []);

  return (
    <group scale={scale}>
      <mesh geometry={body}>
        <meshPhysicalMaterial color={NAVY} metalness={0.55} roughness={0.22} clearcoat={1} clearcoatRoughness={0.12} />
      </mesh>
      <mesh geometry={ring} position={[0, 0.02, 0.24]}>
        <meshStandardMaterial color={SAFFRON} metalness={0.5} roughness={0.28} emissive={SAFFRON} emissiveIntensity={0.35} />
      </mesh>
      <mesh geometry={check} position={[0, 0, 0.26]}>
        <meshStandardMaterial color={SAFFRON} metalness={0.4} roughness={0.3} emissive={SAFFRON} emissiveIntensity={0.5} />
      </mesh>
    </group>
  );
}

function Lock() {
  return (
    <group scale={0.95}>
      <mesh position={[0, 0.72, 0]}>
        <torusGeometry args={[0.48, 0.1, 32, 96, Math.PI]} />
        <meshStandardMaterial color="#dfe3ea" metalness={1} roughness={0.18} />
      </mesh>
      <mesh position={[-0.48, 0.5, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.45, 32]} />
        <meshStandardMaterial color="#dfe3ea" metalness={1} roughness={0.18} />
      </mesh>
      <mesh position={[0.48, 0.5, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.45, 32]} />
        <meshStandardMaterial color="#dfe3ea" metalness={1} roughness={0.18} />
      </mesh>
      <RoundedBox args={[1.6, 1.25, 0.55]} radius={0.14} smoothness={6} position={[0, -0.2, 0]}>
        <meshPhysicalMaterial color={NAVY} metalness={0.55} roughness={0.22} clearcoat={1} clearcoatRoughness={0.1} />
      </RoundedBox>
      <mesh position={[0, -0.08, 0.29]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.13, 0.13, 0.04, 40]} />
        <meshStandardMaterial color={SAFFRON} emissive={SAFFRON} emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[0, -0.32, 0.29]}>
        <boxGeometry args={[0.09, 0.3, 0.04]} />
        <meshStandardMaterial color={SAFFRON} emissive={SAFFRON} emissiveIntensity={0.5} />
      </mesh>
    </group>
  );
}

function Docs() {
  const lines = [0.55, 0.38, 0.21, 0.04, -0.13];
  return (
    <group rotation={[0.1, -0.35, 0.05]}>
      <RoundedBox args={[1.5, 2, 0.05]} radius={0.03} position={[0.35, 0.25, -0.35]} rotation={[0, 0, 0.14]}>
        <meshStandardMaterial color="#c9cfdb" roughness={0.6} />
      </RoundedBox>
      <RoundedBox args={[1.5, 2, 0.05]} radius={0.03} position={[0.17, 0.12, -0.17]} rotation={[0, 0, 0.07]}>
        <meshStandardMaterial color="#e6e9f0" roughness={0.6} />
      </RoundedBox>
      <group>
        <RoundedBox args={[1.5, 2, 0.05]} radius={0.03}>
          <meshStandardMaterial color="#fbf8fa" roughness={0.5} />
        </RoundedBox>
        {lines.map((y, i) => (
          <mesh key={i} position={[-0.1 + (i % 2) * 0.06, y, 0.03]}>
            <boxGeometry args={[i === 0 ? 0.7 : 1.0 - (i % 3) * 0.15, 0.05, 0.01]} />
            <meshStandardMaterial color={i === 0 ? NAVY : "#c5c6cd"} />
          </mesh>
        ))}
        <mesh position={[0.42, -0.62, 0.05]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.24, 0.24, 0.05, 48]} />
          <meshStandardMaterial color={SAFFRON} metalness={0.4} roughness={0.3} emissive={SAFFRON} emissiveIntensity={0.35} />
        </mesh>
      </group>
    </group>
  );
}

function Gyro({ reduced }: { reduced: boolean }) {
  const a = useRef<THREE.Mesh>(null);
  const b = useRef<THREE.Mesh>(null);
  const c = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    if (reduced) return;
    if (a.current) a.current.rotation.x += dt * 0.5;
    if (b.current) b.current.rotation.y += dt * 0.4;
    if (c.current) c.current.rotation.z += dt * 0.3;
  });
  return (
    <group>
      <mesh ref={a} rotation={[0.4, 0, 0]}>
        <torusGeometry args={[1.35, 0.07, 32, 160]} />
        <meshStandardMaterial color={SAFFRON} metalness={0.5} roughness={0.25} emissive={SAFFRON} emissiveIntensity={0.3} />
      </mesh>
      <mesh ref={b} rotation={[Math.PI / 2, 0.5, 0]}>
        <torusGeometry args={[1.1, 0.06, 32, 160]} />
        <meshStandardMaterial color="#dfe3ea" metalness={1} roughness={0.18} />
      </mesh>
      <mesh ref={c} rotation={[0, 0.8, 0.3]}>
        <torusGeometry args={[0.85, 0.05, 32, 160]} />
        <meshPhysicalMaterial color={NAVY} metalness={0.6} roughness={0.2} clearcoat={1} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[0.42, 4]} />
        <meshStandardMaterial color={SAFFRON} emissive={SAFFRON} emissiveIntensity={0.8} roughness={0.3} />
      </mesh>
    </group>
  );
}

function Orbits({ radius = 2.45, reduced }: { radius?: number; reduced: boolean }) {
  const dotA = useRef<THREE.Mesh>(null);
  const dotB = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (reduced) return;
    const t = clock.getElapsedTime();
    dotA.current?.position.set(Math.cos(t * 0.5) * radius, Math.sin(t * 0.5) * radius, 0);
    dotB.current?.position.set(Math.cos(-t * 0.35 + 2) * radius * 1.12, Math.sin(-t * 0.35 + 2) * radius * 1.12, 0);
  });
  return (
    <>
      <group rotation={[1.2, 0.3, 0.2]}>
        <mesh>
          <torusGeometry args={[radius, 0.005, 8, 200]} />
          <meshBasicMaterial color={SAFFRON} transparent opacity={0.45} />
        </mesh>
        <mesh ref={dotA} position={[radius, 0, 0]}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshBasicMaterial color={SAFFRON} />
        </mesh>
      </group>
      <group rotation={[1.75, -0.5, 0.6]}>
        <mesh>
          <torusGeometry args={[radius * 1.12, 0.004, 8, 200]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.18} />
        </mesh>
        <mesh ref={dotB} position={[radius * 1.12, 0, 0]}>
          <sphereGeometry args={[0.045, 16, 16]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
      </group>
    </>
  );
}

/** Slowly rotates and tilts towards the pointer. */
function Rig({ children, reduced, spin = 0.08 }: { children: ReactNode; reduced: boolean; spin?: number }) {
  const outer = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Group>(null);
  useFrame(({ pointer }, dt) => {
    if (!outer.current || !inner.current) return;
    outer.current.rotation.y = THREE.MathUtils.lerp(outer.current.rotation.y, pointer.x * 0.35, 0.04);
    outer.current.rotation.x = THREE.MathUtils.lerp(outer.current.rotation.x, -pointer.y * 0.2, 0.04);
    if (!reduced) inner.current.rotation.y += dt * spin;
  });
  return (
    <group ref={outer}>
      <group ref={inner}>{children}</group>
    </group>
  );
}

function SceneContents({ variant, reduced }: { variant: SceneVariant; reduced: boolean }) {
  const floatProps = reduced ? { speed: 0, rotationIntensity: 0, floatIntensity: 0 } : { speed: 1.4, rotationIntensity: 0.35, floatIntensity: 0.6 };
  switch (variant) {
    case "home":
      return (
        <>
          <Rig reduced={reduced}><Globe radius={2} /></Rig>
          <Orbits reduced={reduced} radius={2.35} />
          <Float {...floatProps}><Shield scale={0.78} /></Float>
        </>
      );
    case "ipr":
      return (
        <>
          <Orbits reduced={reduced} radius={2.1} />
          <Float {...floatProps}><Rig reduced={reduced} spin={0}><Shield scale={1.05} /></Rig></Float>
          {!reduced && <Sparkles count={50} scale={[5, 4, 3]} size={2.5} speed={0.35} color={SAFFRON} opacity={0.7} />}
        </>
      );
    case "privacy":
      return (
        <>
          <Orbits reduced={reduced} radius={2.1} />
          <Float {...floatProps}><Rig reduced={reduced} spin={0}><Lock /></Rig></Float>
          {!reduced && <Sparkles count={50} scale={[5, 4, 3]} size={2.5} speed={0.35} color={SAFFRON} opacity={0.7} />}
        </>
      );
    case "legal":
      return (
        <>
          <Orbits reduced={reduced} radius={2.2} />
          <Float {...floatProps}><Rig reduced={reduced} spin={0}><Docs /></Rig></Float>
          {!reduced && <Sparkles count={40} scale={[5, 4, 3]} size={2.5} speed={0.35} color={SAFFRON} opacity={0.7} />}
        </>
      );
    case "iso":
      return (
        <>
          <Orbits reduced={reduced} radius={2.2} />
          <Float {...floatProps}><Rig reduced={reduced} spin={0}><Gyro reduced={reduced} /></Rig></Float>
          {!reduced && <Sparkles count={40} scale={[5, 4, 3]} size={2.5} speed={0.35} color={SAFFRON} opacity={0.7} />}
        </>
      );
    default:
      return (
        <>
          <Rig reduced={reduced}><Globe radius={1.8} count={1200} arcs={10} /></Rig>
          <Orbits reduced={reduced} radius={2.2} />
        </>
      );
  }
}

/* ---------------------------------------------------------------- shell */
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? null : this.props.children; }
}

function webglAvailable() {
  try {
    const c = document.createElement("canvas");
    return !!(window.WebGL2RenderingContext && c.getContext("webgl2")) || !!c.getContext("webgl");
  } catch { return false; }
}

export default function HeroScene({ variant = "home" }: { variant?: SceneVariant }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [ready, setReady] = useState(false);
  const [supported] = useState(() => (typeof window === "undefined" ? false : webglAvailable()));
  const [reduced] = useState(() => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    if (!wrap.current) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: "100px" });
    io.observe(wrap.current);
    return () => io.disconnect();
  }, []);

  if (!supported) return null;
  const camZ = variant === "home" ? 8.4 : variant === "globe" ? 7.8 : 6.6;

  return (
    <div ref={wrap} className="absolute inset-0 transition-opacity duration-1000" style={{ opacity: ready ? 1 : 0 }} aria-hidden="true">
      <SceneBoundary>
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, camZ], fov: 38 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          frameloop={inView && !reduced ? "always" : "demand"}
          onCreated={() => setReady(true)}
        >
          <ambientLight intensity={0.35} />
          <directionalLight position={[3, 4, 5]} intensity={1.6} />
          <pointLight position={[-3, -1, 3]} intensity={18} color={SAFFRON} distance={12} />
          <Environment resolution={256}>
            <Lightformer form="rect" intensity={2.2} position={[0, 4, 4]} scale={[8, 3, 1]} />
            <Lightformer form="rect" intensity={1.6} color={SAFFRON} position={[-5, 0, 2]} rotation-y={Math.PI / 2} scale={[4, 6, 1]} />
            <Lightformer form="ring" intensity={1.2} position={[4, -2, 3]} scale={3} />
          </Environment>
          <SceneContents variant={variant} reduced={reduced} />
        </Canvas>
      </SceneBoundary>
    </div>
  );
}
