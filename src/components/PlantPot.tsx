
import React from 'react';
import { Cylinder } from '@react-three/drei';

interface PlantPotProps {
  position: [number, number, number];
  radius?: number;
  height?: number;
  color?: string;
}

const PlantPot: React.FC<PlantPotProps> = ({ 
  position, 
  radius = 0.3, 
  height = 0.2,
  color = "#8B4513"
}) => {
  return (
    <Cylinder 
      args={[radius, radius, height]} 
      position={[position[0], position[1] + height/2, position[2]]}
      receiveShadow
      castShadow
    >
      <meshStandardMaterial color={color} />
    </Cylinder>
  );
};

export default PlantPot;
