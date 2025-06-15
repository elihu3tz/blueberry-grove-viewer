
import React from "react";

export interface GreenhouseDoorProps {
  open: boolean;
  width?: number;
  height?: number;
  thickness?: number;
  color?: number;
}

const GreenhouseDoor: React.FC<GreenhouseDoorProps> = ({
  open,
  width = 0.85,
  height = 1.9,
  thickness = 0.08,
  color = 0xf2f2f2,
}) => (
  <group position={[0, height / 2, 2.02]}>
    <mesh position={[open ? width * 0.45 : 0, 0, 0]}>
      <boxGeometry args={[width, height, thickness]} />
      <meshStandardMaterial attach="material" args={[{ color, metalness: 0.09, roughness: 0.45 }]} />
    </mesh>
    <mesh position={[0, 0, -thickness * 0.63]}>
      <boxGeometry args={[width + 0.04, height + 0.04, thickness * 0.19]} />
      <meshStandardMaterial attach="material" args={[{ color: 0xaaaaaa, metalness: 0.2, roughness: 0.4 }]} />
    </mesh>
    <mesh position={[-width / 2 + 0.08, 0, thickness / 1.6]}>
      <cylinderGeometry args={[0.025, 0.025, 0.14, 12]} />
      <meshStandardMaterial attach="material" args={[{ color: 0x666666, metalness: 0.25 }]} />
    </mesh>
  </group>
);

export default GreenhouseDoor;
