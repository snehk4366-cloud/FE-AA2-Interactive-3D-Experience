import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  Environment,
} from "@react-three/drei";

import InteractiveObject from "./InteractiveObject";

export default function Scene({
  color,
  autoRotate,
  wireframe,
}) {
  return (
    <Canvas
      shadows
      camera={{
        position: [0, 0, 5],
        fov: 50,
      }}
      dpr={[1, 1.5]}
    >
      <color attach="background" args={["#0b1020"]} />

      <ambientLight intensity={0.6} />

      <directionalLight
        position={[4, 5, 3]}
        intensity={2}
        castShadow
      />

      <InteractiveObject
        color={color}
        autoRotate={autoRotate}
        wireframe={wireframe}
      />

      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -1.8, 0]}
        receiveShadow
      >
        <planeGeometry args={[20, 20]} />

        <shadowMaterial opacity={0.3} />
      </mesh>

      <Environment preset="city" />

      <OrbitControls
        enablePan={false}
        minDistance={3}
        maxDistance={7}
      />
    </Canvas>
  );
}