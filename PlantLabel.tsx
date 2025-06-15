
import React from "react";
import { Text } from "@react-three/drei";
import { PlantVariety } from "@/types/DataTypes";

export interface PlantLabelProps {
  x: number;
  z: number;
  variety: PlantVariety | string;
}

const PlantLabel: React.FC<PlantLabelProps> = ({ x, z, variety }) => (
  <group position={[x, 0.38, z]}>
    <mesh>
      <planeGeometry args={[0.26, 0.12]} />
      <meshStandardMaterial attach="material" args={[{ color: 0xf9e9b8, transparent: true, opacity: 0.87 }]} />
    </mesh>
    <Text position={[0, 0, 0.011]} fontSize={0.07} color="#3d2c04" anchorX="center" anchorY="middle">
      {variety}
    </Text>
  </group>
);

export default PlantLabel;
