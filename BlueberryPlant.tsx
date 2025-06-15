
import React from "react";
import * as THREE from "three";

export interface BlueberryPlantProps {
  x: number;
  z: number;
  size?: number; // אפשר לשנות קנה מידה כללי
}

const BRANCH_COLOR = 0x9b7044;
const LEAF_COLOR = 0x4aa358;
const FRUIT_COLOR = 0x3261d1;

const branches = [
  [0, 0.23, 0, 0.45, 0],
  [0.08, 0.28, -0.05, 0.27, 0.35],
  [-0.08, 0.25, 0.06, 0.29, -0.31],
  [0.09, 0.34, 0.09, 0.19, 0.6],
  [-0.11, 0.33, -0.08, 0.21, -0.63],
];

const leaves = [
  [0.10, 0.57, 0.07, 0.5, 0, 0.25, 1.1],
  [-0.13, 0.53, 0.07, 0.3, 0, -0.33, 0.95],
  [0.07, 0.49, -0.14, -0.27, 0.07, 0.41, 1.06],
  [-0.06, 0.62, -0.03, 0.41, 0.08, 0.18, 1.0],
  [0.13, 0.51, -0.09, 0.33, 0.2, 0.29, 0.93],
  [-0.08, 0.58, 0.11, 0.41, 0.2, -0.28, 1.03],
  [0.02, 0.65, 0.01, 0.54, 0.18, 0.04, 1.19],
];

const fruits = [
  [0.06, 0.52, 0.12, 0.07],
  [-0.11, 0.59, 0.01, 0.065],
  [0.09, 0.59, -0.05, 0.063],
  [-0.07, 0.56, -0.11, 0.064],
  [0.00, 0.65, -0.03, 0.08],
  [-0.01, 0.53, 0.13, 0.056],
  [0.11, 0.54, 0.02, 0.061],
  [0.03, 0.61, 0.10, 0.06],
  [0.04, 0.54, -0.12, 0.065],
  [-0.13, 0.61, -0.03, 0.053],
  [0.08, 0.63, 0.06, 0.06],
  [-0.06, 0.51, -0.05, 0.051],
  [0.09, 0.62, -0.10, 0.063],
  [0.01, 0.60, -0.13, 0.067],
  [-0.1, 0.64, 0.08, 0.06],
];

const BlueberryPlant: React.FC<BlueberryPlantProps> = ({ x, z, size = 1 }) => (
  <group position={[x, 0, z]} scale={[size, size, size]}>
    {branches.map(([bx, by, bz, length, tilt], i) => (
      <mesh
        key={"branch" + i}
        position={[bx, by + length / 2, bz]}
        rotation={[tilt, 0, 0]}
        castShadow
      >
        <cylinderGeometry args={[0.022, 0.016, length, 10]} />
        <meshStandardMaterial attach="material" args={[{ color: BRANCH_COLOR, roughness: 0.6 }]} />
      </mesh>
    ))}
    {leaves.map(([lx, ly, lz, rx, ry, rz, sc], i) => (
      <mesh
        key={"leaf" + i}
        position={[lx, ly, lz]}
        rotation={[rx, ry, rz]}
        scale={[0.18 * sc, 0.045 * sc, 0.01]}
        castShadow
      >
        <sphereGeometry args={[1, 16, 12]} />
        <meshStandardMaterial attach="material" args={[{ color: LEAF_COLOR, roughness: 0.6 }]} />
      </mesh>
    ))}
    {fruits.map(([fx, fy, fz, r], i) => (
      <mesh key={"fruit" + i} position={[fx, fy, fz]} castShadow>
        <sphereGeometry args={[r, 18, 18]} />
        <meshStandardMaterial attach="material" args={[{ color: FRUIT_COLOR, roughness: 0.44, metalness: 0.19 }]} />
      </mesh>
    ))}
  </group>
);

export default BlueberryPlant;
