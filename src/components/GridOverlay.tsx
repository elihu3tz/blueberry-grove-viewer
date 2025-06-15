
import React from 'react';
import { Line } from '@react-three/drei';
import * as THREE from 'three';

interface GridOverlayProps {
  size: number;
  divisions: number;
  color?: string;
  visible?: boolean;
}

const GridOverlay: React.FC<GridOverlayProps> = ({ 
  size, 
  divisions, 
  color = "#cccccc",
  visible = true
}) => {
  if (!visible) return null;

  const points: THREE.Vector3[] = [];
  const step = size / divisions;
  const halfSize = size / 2;

  // Horizontal lines
  for (let i = 0; i <= divisions; i++) {
    const y = -halfSize + (i * step);
    points.push(new THREE.Vector3(-halfSize, 0.01, y));
    points.push(new THREE.Vector3(halfSize, 0.01, y));
  }

  // Vertical lines
  for (let i = 0; i <= divisions; i++) {
    const x = -halfSize + (i * step);
    points.push(new THREE.Vector3(x, 0.01, -halfSize));
    points.push(new THREE.Vector3(x, 0.01, halfSize));
  }

  return (
    <Line
      points={points}
      color={color}
      lineWidth={1}
    />
  );
};

export default GridOverlay;
