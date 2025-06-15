
import React from 'react';
import { Box, Sphere } from '@react-three/drei';

interface IrrigationControlProps {
  position: [number, number, number];
  isActive?: boolean;
  waterPressure?: number;
}

const IrrigationControl: React.FC<IrrigationControlProps> = ({ 
  position, 
  isActive = false,
  waterPressure = 0
}) => {
  return (
    <group position={position}>
      {/* Control box */}
      <Box args={[0.3, 0.4, 0.2]} position={[0, 0.2, 0]}>
        <meshStandardMaterial color={isActive ? "#00ff00" : "#666666"} />
      </Box>
      
      {/* Water indicator */}
      <Sphere args={[0.05]} position={[0, 0.3, 0.15]}>
        <meshStandardMaterial 
          color={isActive ? "#0077ff" : "#333333"} 
          emissive={isActive ? "#0033ff" : "#000000"}
        />
      </Sphere>
    </group>
  );
};

export default IrrigationControl;
