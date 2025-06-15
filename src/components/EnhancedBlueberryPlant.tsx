
import React, { useState } from "react";
import * as THREE from "three";
import PlantLabel from "../PlantLabel";
import { PlantVariety } from "@/types/DataTypes";

export interface EnhancedBlueberryPlantProps {
  x: number;
  z: number;
  size?: number;
  variety?: PlantVariety;
  health?: number;
  onHover?: (hovered: boolean) => void;
}

const BRANCH_COLOR = 0x9b7044;
const LEAF_COLORS = {
  Titan: 0x4aa358,
  Biloxi: 0x5cb85c,
};
const FRUIT_COLORS = {
  Titan: 0x3261d1,
  Biloxi: 0x4169e1,
};

const EnhancedBlueberryPlant: React.FC<EnhancedBlueberryPlantProps> = ({
  x,
  z,
  size = 1,
  variety = "Titan",
  health = 100,
  onHover,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const handlePointerOver = () => {
    setIsHovered(true);
    onHover?.(true);
  };

  const handlePointerOut = () => {
    setIsHovered(false);
    onHover?.(false);
  };

  const leafColor = LEAF_COLORS[variety];
  const fruitColor = FRUIT_COLORS[variety];
  const healthMultiplier = health / 100;

  // Branch data
  const branches = [
    [0, 0.23, 0, 0.45 * healthMultiplier, 0],
    [0.08, 0.28, -0.05, 0.27 * healthMultiplier, 0.35],
    [-0.08, 0.25, 0.06, 0.29 * healthMultiplier, -0.31],
    [0.09, 0.34, 0.09, 0.19 * healthMultiplier, 0.6],
    [-0.11, 0.33, -0.08, 0.21 * healthMultiplier, -0.63],
  ];

  // Leaf data (adjusted for health)
  const leaves = [
    [0.10, 0.57 * healthMultiplier, 0.07, 0.5, 0, 0.25, 1.1 * healthMultiplier],
    [-0.13, 0.53 * healthMultiplier, 0.07, 0.3, 0, -0.33, 0.95 * healthMultiplier],
    [0.07, 0.49 * healthMultiplier, -0.14, -0.27, 0.07, 0.41, 1.06 * healthMultiplier],
    [-0.06, 0.62 * healthMultiplier, -0.03, 0.41, 0.08, 0.18, 1.0 * healthMultiplier],
  ];

  // Fruit data (more fruits for healthier plants)
  const fruitCount = Math.floor(health / 10);
  const fruits = Array.from({ length: fruitCount }, (_, i) => [
    (Math.random() - 0.5) * 0.2,
    0.5 + Math.random() * 0.2,
    (Math.random() - 0.5) * 0.2,
    0.05 + Math.random() * 0.02,
  ]);

  return (
    <group position={[x, 0, z]} scale={[size, size, size]}>
      <group
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
      >
        {/* Branches */}
        {branches.map(([bx, by, bz, length, tilt], i) => (
          <mesh
            key={"branch" + i}
            position={[bx, by + length / 2, bz]}
            rotation={[tilt, 0, 0]}
            castShadow
          >
            <cylinderGeometry args={[0.022, 0.016, length, 10]} />
            <meshStandardMaterial
              attach="material"
              args={[{ color: BRANCH_COLOR, roughness: 0.6 }]}
            />
          </mesh>
        ))}

        {/* Leaves */}
        {leaves.map(([lx, ly, lz, rx, ry, rz, sc], i) => (
          <mesh
            key={"leaf" + i}
            position={[lx, ly, lz]}
            rotation={[rx, ry, rz]}
            scale={[0.18 * sc, 0.045 * sc, 0.01]}
            castShadow
          >
            <sphereGeometry args={[1, 16, 12]} />
            <meshStandardMaterial
              attach="material"
              args={[{ color: leafColor, roughness: 0.6 }]}
            />
          </mesh>
        ))}

        {/* Fruits */}
        {fruits.map(([fx, fy, fz, r], i) => (
          <mesh key={"fruit" + i} position={[fx, fy, fz]} castShadow>
            <sphereGeometry args={[r, 18, 18]} />
            <meshStandardMaterial
              attach="material"
              args={[{ color: fruitColor, roughness: 0.44, metalness: 0.19 }]}
            />
          </mesh>
        ))}
      </group>

      {/* Plant Label */}
      {isHovered && (
        <PlantLabel x={0} z={0} variety={variety} />
      )}
    </group>
  );
};

export default EnhancedBlueberryPlant;
