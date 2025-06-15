
import React from "react";

export interface PlantPotProps {
  x: number;
  z: number;
  potRadius?: number;   // קוטר חיצוני
  potHeight?: number;   // גובה העציץ
  rimThickness?: number;// עובי שפה
  soilColor?: number;
  potColor?: number;
}

const PlantPot: React.FC<PlantPotProps> = ({
  x,
  z,
  potRadius = 0.38,
  potHeight = 0.42,
  rimThickness = 0.06,
  soilColor = 0x654321,
  potColor = 0x293349,  // כחול-אפור כהה, כמו בתמונה
}) => (
  <group position={[x, potHeight / 2, z]}>
    {/* גוף העציץ */}
    <mesh>
      <cylinderGeometry args={[potRadius * 0.95, potRadius, potHeight, 32]} />
      <meshStandardMaterial attach="material" args={[{ color: potColor, roughness: 0.44 }]} />
    </mesh>
    {/* שפת העציץ */}
    <mesh position={[0, potHeight / 2 - rimThickness / 2, 0]}>
      <cylinderGeometry
        args={[potRadius, potRadius * 0.82, rimThickness, 32, 1, true]}
      />
      <meshStandardMaterial attach="material" args={[{ color: potColor, roughness: 0.38, metalness: 0.09 }]} />
    </mesh>
    {/* אדמה */}
    <mesh position={[0, potHeight / 2 - rimThickness - 0.015, 0]}>
      <cylinderGeometry args={[potRadius * 0.81, potRadius * 0.78, 0.03, 32]} />
      <meshStandardMaterial attach="material" args={[{ color: soilColor, roughness: 0.7 }]} />
    </mesh>
  </group>
);

export default PlantPot;
