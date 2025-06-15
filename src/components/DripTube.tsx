
import React from "react";

export interface DripTubeProps {
  x: number;
  z: number;
  type?: "dripper" | "line";
  showDrop?: boolean;
}

const DripTube: React.FC<DripTubeProps> = ({
  x,
  z,
  type = "dripper",
  showDrop = false,
}) => (
  <group position={[x, 0.75, z]}>
    {/* Main drip line */}
    <mesh rotation={[0, 0, Math.PI / 2]}>
      <cylinderGeometry args={[0.015, 0.015, 1.13, 8]} />
      <meshStandardMaterial attach="material" args={[{ color: 0x333333, metalness: 0.6, roughness: 0.3 }]} />
    </mesh>
    
    {/* Dripper head */}
    {type === "dripper" && (
      <mesh position={[0, -0.1, 0]}>
        <sphereGeometry args={[0.03, 8, 6]} />
        <meshStandardMaterial attach="material" args={[{ color: 0x222222, metalness: 0.7, roughness: 0.2 }]} />
      </mesh>
    )}
    
    {/* Water drop */}
    {showDrop && (
      <mesh position={[0, -0.15, 0]}>
        <sphereGeometry args={[0.02, 8, 6]} />
        <meshStandardMaterial attach="material" args={[{ color: 0x4a90e2, transparent: true, opacity: 0.8 }]} />
      </mesh>
    )}
  </group>
);

export default DripTube;
