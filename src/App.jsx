import { Canvas, useFrame } from "@react-three/fiber";
import { Stars, useTexture } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

// 🌍 كوكب مع خامة واقعية + دوران حول الشمس
function Planet({ distance, size, speed, texture, ring }) {
  const planetRef = useRef();
  const groupRef = useRef();
  const tex = useTexture(texture);

  let angle = 0;

  useFrame(() => {
    angle += speed;
    if (groupRef.current) {
      groupRef.current.position.x = Math.cos(angle) * distance;
      groupRef.current.position.z = Math.sin(angle) * distance;
    }
    if (planetRef.current) {
      planetRef.current.rotation.y += 0.01;
    }
  });

  return (
    <group ref={groupRef}>
      {/* الكوكب */}
      <mesh ref={planetRef}>
        <sphereGeometry args={[size, 64, 64]} />
        <meshStandardMaterial map={tex} />
      </mesh>

      {/* حلقة زحل */}
      {ring && (
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[size + 0.5, size + 2, 128]} />
          <meshBasicMaterial
            map={useTexture("/textures/saturn_ring.png")}
            transparent={true}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}
    </group>
  );
}

// 🌞 الشمس (مضيئة)
function Sun() {
const sunTex = useTexture("/textures/sun.jpg");
  return (
    <mesh>
      <sphereGeometry args={[3, 64, 64]} />
      <meshStandardMaterial
        map={sunTex}
        emissive={"#FDB813"}
        emissiveIntensity={1.5}
      />
    </mesh>
  );
}

export default function App() {
  return (
    <div className="w-screen h-screen bg-black">
      <Canvas
      style={{width:"100vw", height:"100vh"}}
       camera={{ position: [0, 10, 25], fov: 60 }}>
        {/* إضاءة */}
        <ambientLight intensity={0.3} />
        <pointLight position={[0, 0, 0]} intensity={4} />

        {/* نجوم بالخلفية */}
        <Stars radius={300} depth={150} count={15000} factor={6} fade />

        {/* الشمس */}
        <Sun />

        {/* الأرض */}
        <Planet
          distance={8}
          size={1.5}
          speed={0.02}
          texture="/textures/earth.jpg"
        />

        {/* المشتري */}
        <Planet
          distance={14}
          size={3}
          speed={0.01}
          texture="/textures/jupiter.jpg"
        />

        {/* زحل + حلقات */}
        <Planet
          distance={20}
          size={2.5}
          speed={0.008}
          texture="/textures/saturn.jpg"
          ring={true}
        />
      </Canvas>
    </div>
  );
}
