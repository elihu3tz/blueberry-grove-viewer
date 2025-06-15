
import React from 'react';
import { Box } from '@react-three/drei';

interface PathTileProps {
  position: [number, number, number];
  size: [number, number, number];
  color?: string;
}

const PathTile: React.FC<PathTileProps> = ({ 
  position, 
  size, 
  color = "#8B7355" 
}) => {
  return (
    <Box args={size} position={position} receiveShadow>
      <meshStandardMaterial color={color} />
    </Box>
  );
};

export default PathTile;
