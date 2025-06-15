
import React from 'react';
import { Box } from '@react-three/drei';
import * as THREE from 'three';

interface GroundTileProps {
  position: [number, number, number];
  size: [number, number, number];
  color?: string;
}

const GroundTile: React.FC<GroundTileProps> = ({ 
  position, 
  size, 
  color = "#4a5d23" 
}) => {
  return (
    <Box args={size} position={position} receiveShadow>
      <meshStandardMaterial color={color} />
    </Box>
  );
};

export default GroundTile;
