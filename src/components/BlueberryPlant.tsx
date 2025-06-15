
import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Box, Sphere, Html } from '@react-three/drei';
import * as THREE from 'three';

interface PlantData {
  id: string;
  x: number;
  y: number;
  z: number;
  health: number;
  berryCount: number;
  plantHeight: number;
}

interface BlueberryPlantProps {
  data: PlantData;
  onHover?: (data: PlantData | null) => void;
}

const BlueberryPlant: React.FC<BlueberryPlantProps> = ({ data, onHover }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  
  useFrame((state) => {
    if (meshRef.current && hovered) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 2) * 0.1;
    }
  });

  const handlePointerOver = () => {
    setHovered(true);
    onHover?.(data);
  };

  const handlePointerOut = () => {
    setHovered(false);
    onHover?.(null);
  };

  const healthColor = new THREE.Color().lerpColors(
    new THREE.Color(0xff4444), // Red for poor health
    new THREE.Color(0x44ff44), // Green for good health
    data.health / 100
  );

  return (
    <group position={[data.x, data.y, data.z]}>
      {/* Plant stem */}
      <Box
        ref={meshRef}
        args={[0.1, data.plantHeight, 0.1]}
        position={[0, data.plantHeight / 2, 0]}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        castShadow
      >
        <meshStandardMaterial color={healthColor} />
      </Box>
      
      {/* Foliage */}
      <Sphere
        args={[0.3, 8, 6]}
        position={[0, data.plantHeight - 0.1, 0]}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        castShadow
      >
        <meshStandardMaterial color={healthColor} />
      </Sphere>

      {/* Blueberries */}
      {Array.from({ length: Math.min(data.berryCount, 10) }).map((_, i) => (
        <Sphere
          key={i}
          args={[0.05]}
          position={[
            (Math.random() - 0.5) * 0.4,
            data.plantHeight - 0.1 + (Math.random() - 0.5) * 0.2,
            (Math.random() - 0.5) * 0.4
          ]}
        >
          <meshStandardMaterial color="#1e3a8a" />
        </Sphere>
      ))}

      {hovered && (
        <Html distanceFactor={10}>
          <div className="bg-white p-2 rounded shadow-lg border text-xs">
            <div>Plant ID: {data.id}</div>
            <div>Health: {data.health}%</div>
            <div>Berries: {data.berryCount}</div>
            <div>Height: {data.plantHeight.toFixed(1)}m</div>
          </div>
        </Html>
      )}
    </group>
  );
};

export default BlueberryPlant;
