
import React from 'react';
import { Cylinder } from '@react-three/drei';

interface DripTubeProps {
  startPosition: [number, number, number];
  endPosition: [number, number, number];
  radius?: number;
  color?: string;
}

const DripTube: React.FC<DripTubeProps> = ({ 
  startPosition, 
  endPosition, 
  radius = 0.02,
  color = "#333333"
}) => {
  const length = Math.sqrt(
    Math.pow(endPosition[0] - startPosition[0], 2) +
    Math.pow(endPosition[1] - startPosition[1], 2) +
    Math.pow(endPosition[2] - startPosition[2], 2)
  );

  const midPoint: [number, number, number] = [
    (startPosition[0] + endPosition[0]) / 2,
    (startPosition[1] + endPosition[1]) / 2,
    (startPosition[2] + endPosition[2]) / 2,
  ];

  return (
    <Cylinder 
      args={[radius, radius, length]} 
      position={midPoint}
    >
      <meshStandardMaterial color={color} />
    </Cylinder>
  );
};

export default DripTube;
