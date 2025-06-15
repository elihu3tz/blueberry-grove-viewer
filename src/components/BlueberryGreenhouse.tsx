
import React, { Suspense, useState, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { 
  OrbitControls, 
  Environment, 
  Text,
  Box,
  Sphere,
  Html
} from '@react-three/drei';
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
  onHover: (data: PlantData | null) => void;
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
    onHover(data);
  };

  const handlePointerOut = () => {
    setHovered(false);
    onHover(null);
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
      >
        <meshStandardMaterial color={healthColor} />
      </Box>
      
      {/* Foliage */}
      <Sphere
        args={[0.3, 8, 6]}
        position={[0, data.plantHeight - 0.1, 0]}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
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

const Greenhouse: React.FC = () => {
  return (
    <group>
      {/* Greenhouse frame */}
      <Box args={[20, 0.2, 10]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#8B4513" />
      </Box>
      <Box args={[20, 0.2, 10]} position={[0, 8, 0]}>
        <meshStandardMaterial color="#8B4513" />
      </Box>
      
      {/* Side walls (glass) */}
      <Box args={[0.1, 8, 10]} position={[-10, 4, 0]}>
        <meshPhysicalMaterial 
          color="#ffffff" 
          transparent 
          opacity={0.3} 
          transmission={0.9}
          roughness={0.1}
        />
      </Box>
      <Box args={[0.1, 8, 10]} position={[10, 4, 0]}>
        <meshPhysicalMaterial 
          color="#ffffff" 
          transparent 
          opacity={0.3} 
          transmission={0.9}
          roughness={0.1}
        />
      </Box>
      
      {/* End walls (glass) */}
      <Box args={[20, 8, 0.1]} position={[0, 4, -5]}>
        <meshPhysicalMaterial 
          color="#ffffff" 
          transparent 
          opacity={0.3} 
          transmission={0.9}
          roughness={0.1}
        />
      </Box>
      <Box args={[20, 8, 0.1]} position={[0, 4, 5]}>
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
        <Box key={i} args={[0.2, 8, 0.2]} position={[-8 + i * 4, 4, 0]}>
          <meshStandardMaterial color="#8B4513" />
        </Box>
      ))}
    </group>
  );
};

interface BlueberryGreenhouseProps {
  plantsData: PlantData[];
}

const BlueberryGreenhouse: React.FC<BlueberryGreenhouseProps> = ({ plantsData }) => {
  const [hoveredPlant, setHoveredPlant] = useState<PlantData | null>(null);

  return (
    <div className="w-full h-full relative">
      <Canvas
        camera={{ position: [15, 10, 15], fov: 60 }}
        shadows
        className="bg-gradient-to-b from-sky-200 to-green-100"
      >
        <Suspense fallback={null}>
          {/* Lighting */}
          <ambientLight intensity={0.4} />
          <directionalLight
            position={[10, 10, 5]}
            intensity={1}
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
          />
          <spotLight
            position={[0, 20, 0]}
            angle={0.3}
            penumbra={1}
            intensity={0.5}
            castShadow
          />

          {/* Environment */}
          <Environment preset="sunset" />
          
          {/* Greenhouse structure */}
          <Greenhouse />
          
          {/* Plants */}
          {plantsData.map((plant) => (
            <BlueberryPlant
              key={plant.id}
              data={plant}
              onHover={setHoveredPlant}
            />
          ))}

          {/* Ground */}
          <Box args={[30, 0.1, 20]} position={[0, -0.05, 0]} receiveShadow>
            <meshStandardMaterial color="#4a5d23" />
          </Box>

          {/* Controls */}
          <OrbitControls
            enablePan={true}
            enableZoom={true}
            enableRotate={true}
            minDistance={5}
            maxDistance={50}
            maxPolarAngle={Math.PI / 2}
          />
        </Suspense>
      </Canvas>

      {/* Info panel */}
      {hoveredPlant && (
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm p-4 rounded-lg shadow-lg">
          <h3 className="font-bold text-lg mb-2">Plant Details</h3>
          <div className="space-y-1 text-sm">
            <div>ID: {hoveredPlant.id}</div>
            <div>Position: ({hoveredPlant.x}, {hoveredPlant.y}, {hoveredPlant.z})</div>
            <div>Health: {hoveredPlant.health}%</div>
            <div>Berries: {hoveredPlant.berryCount}</div>
            <div>Height: {hoveredPlant.plantHeight.toFixed(1)}m</div>
          </div>
        </div>
      )}

      {/* Stats panel */}
      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-4 rounded-lg shadow-lg">
        <h3 className="font-bold text-lg mb-2">Greenhouse Stats</h3>
        <div className="space-y-1 text-sm">
          <div>Total Plants: {plantsData.length}</div>
          <div>Avg Health: {plantsData.length > 0 ? (plantsData.reduce((sum, p) => sum + p.health, 0) / plantsData.length).toFixed(1) : 0}%</div>
          <div>Total Berries: {plantsData.reduce((sum, p) => sum + p.berryCount, 0)}</div>
        </div>
      </div>
    </div>
  );
};

export default BlueberryGreenhouse;
