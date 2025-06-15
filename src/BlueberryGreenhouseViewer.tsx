
import React, { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import GreenhouseScene from './GreenhouseScene';
import BlueberryGridFromCSV from './components/BlueberryGridFromCSV';
import GroundTile from './components/GroundTile';
import GridOverlay from './components/GridOverlay';

interface PlantData {
  id: string;
  x: number;
  y: number;
  z: number;
  health: number;
  berryCount: number;
  plantHeight: number;
}

interface BlueberryGreenhouseViewerProps {
  plantsData: PlantData[];
  showGrid?: boolean;
}

const BlueberryGreenhouseViewer: React.FC<BlueberryGreenhouseViewerProps> = ({ 
  plantsData, 
  showGrid = false 
}) => {
  const [hoveredPlant, setHoveredPlant] = useState<PlantData | null>(null);

  return (
    <div className="w-full h-full relative">
      <Canvas
        camera={{ position: [15, 10, 15], fov: 60 }}
        shadows
        className="bg-gradient-to-b from-sky-200 to-green-100"
      >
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
        <GreenhouseScene />
        
        {/* Ground */}
        <GroundTile 
          position={[0, -0.05, 0]} 
          size={[30, 0.1, 20]} 
        />

        {/* Grid overlay */}
        <GridOverlay 
          size={20} 
          divisions={20} 
          visible={showGrid}
        />
        
        {/* Plants */}
        <BlueberryGridFromCSV
          plantsData={plantsData}
          onPlantHover={setHoveredPlant}
        />

        {/* Controls */}
        <OrbitControls
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          minDistance={5}
          maxDistance={50}
          maxPolarAngle={Math.PI / 2}
        />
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

export default BlueberryGreenhouseViewer;
