
import React from "react";

export interface GreenhouseFrameProps {
  width?: number;
  height?: number;
  depth?: number;
  position?: [number, number, number];
}

const GreenhouseFrame: React.FC<GreenhouseFrameProps> = ({
  width = 20,
  height = 8,
  depth = 15,
  position = [0, 0, 0],
}) => (
  <group position={position}>
    {/* Floor frame */}
    <mesh position={[0, 0, 0]}>
      <boxGeometry args={[width, 0.2, depth]} />
      <meshStandardMaterial attach="material" args={[{ color: 0x8B4513, roughness: 0.7 }]} />
    </mesh>
    
    {/* Roof frame */}
    <mesh position={[0, height, 0]}>
      <boxGeometry args={[width, 0.2, depth]} />
      <meshStandardMaterial attach="material" args={[{ color: 0x8B4513, roughness: 0.7 }]} />
    </mesh>
    
    {/* Side walls (glass) */}
    <mesh position={[-width/2, height/2, 0]}>
      <boxGeometry args={[0.1, height, depth]} />
      <meshPhysicalMaterial attach="material" args={[{ 
        color: 0xffffff, 
        transparent: true, 
        opacity: 0.3, 
        transmission: 0.9,
        roughness: 0.1 
      }]} />
    </mesh>
    
    <mesh position={[width/2, height/2, 0]}>
      <boxGeometry args={[0.1, height, depth]} />
      <meshPhysicalMaterial attach="material" args={[{ 
        color: 0xffffff, 
        transparent: true, 
        opacity: 0.3, 
        transmission: 0.9,
        roughness: 0.1 
      }]} />
    </mesh>
    
    {/* End walls (glass) */}
    <mesh position={[0, height/2, -depth/2]}>
      <boxGeometry args={[width, height, 0.1]} />
      <meshPhysicalMaterial attach="material" args={[{ 
        color: 0xffffff, 
        transparent: true, 
        opacity: 0.3, 
        transmission: 0.9,
        roughness: 0.1 
      }]} />
    </mesh>
    
    <mesh position={[0, height/2, depth/2]}>
      <boxGeometry args={[width, height, 0.1]} />
      <meshPhysicalMaterial attach="material" args={[{ 
        color: 0xffffff, 
        transparent: true, 
        opacity: 0.3, 
        transmission: 0.9,
        roughness: 0.1 
      }]} />
    </mesh>

    {/* Support beams */}
    {Array.from({ length: 5 }).map((_, i) => (
      <mesh key={i} position={[-width/2 + 2 + i * 4, height/2, 0]}>
        <boxGeometry args={[0.2, height, 0.2]} />
        <meshStandardMaterial attach="material" args={[{ color: 0x8B4513, roughness: 0.7 }]} />
      </mesh>
    ))}
  </group>
);

export default GreenhouseFrame;
