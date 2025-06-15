
import React from "react";
import { Text } from "@react-three/drei";

export interface SensorLabelProps {
  x: number;
  z: number;
  label: string;
  value: string;
  color?: number;
}

const SensorLabel: React.FC<SensorLabelProps> = ({
  x,
  z,
  label,
  value,
  color = 0x003366,
}) => (
  <group position={[x, 1.13, z]}>
    <mesh>
      <planeGeometry args={[0.47, 0.19]} />
      <meshStandardMaterial attach="material" args={[{ color, transparent: true, opacity: 0.73 }]} />
    </mesh>
    <Text position={[0, 0.04, 0.011]} fontSize={0.08} color="#fff" anchorX="center" anchorY="middle">
      {label}
    </Text>
    <Text position={[0, -0.05, 0.011]} fontSize={0.07} color="#ffe66d" anchorX="center" anchorY="middle">
      {value}
    </Text>
  </group>
);

export default SensorLabel;
