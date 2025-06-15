
import React from "react";

export interface IrrigationControlProps {
  x: number;
  z: number;
  status: "on" | "off";
  onToggle?: () => void;
}

const IrrigationControl: React.FC<IrrigationControlProps> = ({ x, z, status, onToggle }) => (
  <group position={[x, 0.17, z]}>
    <mesh>
      <cylinderGeometry args={[0.13, 0.13, 0.08, 18]} />
      <meshStandardMaterial attach="material" args={[{ color: 0x394240 }]} />
    </mesh>
    <mesh
      position={[0, 0.09, 0]}
      onClick={onToggle}
      castShadow
      userData={{ clickable: true }}
    >
      <cylinderGeometry args={[0.09, 0.09, 0.05, 18]} />
      <meshStandardMaterial attach="material" args={[{ color: status === "on" ? 0x36d677 : 0xff4545 }]} />
    </mesh>
  </group>
);

export default IrrigationControl;
