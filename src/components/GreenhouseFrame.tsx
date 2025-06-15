
import React from 'react';
import { Box } from '@react-three/drei';

interface GreenhouseFrameProps {
  width?: number;
  height?: number;
  depth?: number;
}

const GreenhouseFrame: React.FC<GreenhouseFrameProps> = ({ 
  width = 20, 
  height = 8, 
  depth = 10 
}) => {
  return (
    <group>
      {/* Floor frame */}
      <Box args={[width, 0.2, depth]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#8B4513" />
      </Box>
      
      {/* Roof frame */}
      <Box args={[width, 0.2, depth]} position={[0, height, 0]}>
        <meshStandardMaterial color="#8B4513" />
      </Box>
      
      {/* Side walls (glass) */}
      <Box args={[0.1, height, depth]} position={[-width/2, height/2, 0]}>
        <meshPhysicalMaterial 
          color="#ffffff" 
          transparent 
          opacity={0.3} 
          transmission={0.9}
          roughness={0.1}
        />
      </Box>
      <Box args={[0.1, height, depth]} position={[width/2, height/2, 0]}>
        <meshPhysicalMaterial 
          color="#ffffff" 
          transparent 
          opacity={0.3} 
          transmission={0.9}
          roughness={0.1}
        />
      </Box>
      
      {/* End walls (glass) */}
      <Box args={[width, height, 0.1]} position={[0, height/2, -depth/2]}>
        <meshPhysicalMaterial 
          color="#ffffff" 
          transparent 
          opacity={0.3} 
          transmission={0.9}
          roughness={0.1}
        />
      </Box>
      <Box args={[width, height, 0.1]} position={[0, height/2, depth/2]}>
        <meshPhysicalMaterial 
          color="#ffffff" 
          transparent 
          opacity={0.3} 
          transmission={0.9}
          roughness={0.1}
        />
      </Box>

      {/* Support beams */}
      {Array.from({ length: 5 }).map((_, i) => (
        <Box key={i} args={[0.2, height, 0.2]} position={[-8 + i * 4, height/2, 0]}>
          <meshStandardMaterial color="#8B4513" />
        </Box>
      ))}
    </group>
  );
};

export default GreenhouseFrame;
