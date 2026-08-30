import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

export default function InteractiveObject({
  color,
  autoRotate,
  wireframe,
}) {
  const meshRef = useRef();

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    if (autoRotate) {
      meshRef.current.rotation.y += delta * 0.6;
      meshRef.current.rotation.x += delta * 0.2;
    }

    const mouseX = state.pointer.x;
    const mouseY = state.pointer.y;

    meshRef.current.rotation.x += mouseY * 0.001;
    meshRef.current.rotation.y += mouseX * 0.001;
  });

  return (
    <mesh
      ref={meshRef}
      castShadow
      receiveShadow
      scale={1.5}
    >
      <icosahedronGeometry args={[1, 2]} />

      <meshStandardMaterial
        color={color}
        metalness={0.7}
        roughness={0.25}
        wireframe={wireframe}
      />
    </mesh>
  );
}