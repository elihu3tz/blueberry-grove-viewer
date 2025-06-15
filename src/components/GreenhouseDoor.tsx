
import React from 'react';
import { Box } from '@react-three/drei';

interface GreenhouseDoorProps {
  position: [number, number, number];
  isOpen?: boolean;
  width?: number;
  height?: number;
}

const GreenhouseDoor: React.FC<GreenhouseDoorProps> = ({ 
  position, 
  isOpen = false,
  width = 2,
  height = 6
}) => {
  return (
    <group position={position}>
      {/* Door frame */}
      <Box args={[width + 0.2, height, 0.2]} position={[0, height/2, 0]}>
        <meshStandardMaterial color="#8B4513" />
      </Box>
      
      {/* Door panel */}
      {!isOpen && (
        <Box args={[width, height - 0.2, 0.1]} position={[0, height/2, 0.05]}>
          <meshPhysicalMaterial 
            color="#ffffff" 
            transparent 
            opacity={0.3} 
            transmission={0.9}
            roughness={0.1}
          />
        </Box>
      )}
    </group>
  );
};

export default GreenhouseDoor;
