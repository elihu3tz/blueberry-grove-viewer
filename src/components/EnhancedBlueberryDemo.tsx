
import React, { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import GroundTile from "./GroundTile";
import PlantPot from "./PlantPot";
import EnhancedBlueberryPlant from "./EnhancedBlueberryPlant";
import DripTube from "./DripTube";
import ClickableSensor from "./ClickableSensor";
import GreenhouseFrame from "./GreenhouseFrame";
import GridOverlay from "./GridOverlay";
import { PlantVariety, SensorData } from "@/types/DataTypes";

export interface EnhancedBlueberryDemoProps {
  showGrid?: boolean;
  plantsData?: Array<{
    x: number;
    z: number;
    variety: PlantVariety;
    health: number;
  }>;
}

const EnhancedBlueberryDemo: React.FC<EnhancedBlueberryDemoProps> = ({
  showGrid = false,
  plantsData = [],
}) => {
  const [selectedSensor, setSelectedSensor] = useState<SensorData | null>(null);

  // Generate demo data if none provided
  const demoPlants = plantsData.length > 0 ? plantsData : [
    { x: -2, z: -2, variety: "Titan" as PlantVariety, health: 95 },
    { x: 0, z: -2, variety: "Biloxi" as PlantVariety, health: 88 },
    { x: 2, z: -2, variety: "Titan" as PlantVariety, health: 92 },
    { x: -2, z: 0, variety: "Biloxi" as PlantVariety, health: 85 },
    { x: 0, z: 0, variety: "Titan" as PlantVariety, health: 90 },
    { x: 2, z: 0, variety: "Biloxi" as PlantVariety, health: 87 },
    { x: -2, z: 2, variety: "Titan" as PlantVariety, health: 93 },
    { x: 0, z: 2, variety: "Biloxi" as PlantVariety, health: 89 },
    { x: 2, z: 2, variety: "Titan" as PlantVariety, health: 91 },
  ];

  // Generate sensor data
  const generateSensorData = (id: string): SensorData => ({
    id,
    temperature: 20 + Math.random() * 8,
    humidity: 60 + Math.random() * 20,
    soilMoisture: 40 + Math.random() * 30,
    pH: 6.0 + Math.random() * 0.8,
    nutrients: 75 + Math.random() * 20,
  });

  const handleSensorClick = (data: SensorData) => {
    setSelectedSensor(data);
    console.log("Sensor clicked:", data);
  };

  return (
    <div className="w-full h-screen relative">
      <Canvas
        camera={{ position: [8, 6, 8], fov: 60 }}
        shadows
        className="bg-gradient-to-b from-sky-200 to-green-100"
      >
        {/* Enhanced Lighting */}
        <ambientLight intensity={0.4} />
        <directionalLight
          position={[10, 10, 5]}
          intensity={1.2}
          castShadow
          shadow-mapSize={[2048, 2048]}
          shadow-camera-far={50}
          shadow-camera-left={-20}
          shadow-camera-right={20}
          shadow-camera-top={20}
          shadow-camera-bottom={-20}
        />
        <spotLight
          position={[0, 15, 0]}
          angle={0.3}
          penumbra={1}
          intensity={0.6}
          castShadow
        />

        {/* Environment */}
        <Environment preset="sunset" />

        {/* Greenhouse Frame */}
        <GreenhouseFrame width={16} height={8} depth={12} />

        {/* Grid Overlay */}
        <GridOverlay size={12} divisions={12} visible={showGrid} />

        {/* Ground */}
        <mesh position={[0, -0.05, 0]} receiveShadow>
          <boxGeometry args={[20, 0.1, 15]} />
          <meshStandardMaterial
            attach="material"
            args={[{ color: 0x4a5d23, roughness: 0.8 }]}
          />
        </mesh>

        {/* Plants and Components */}
        {demoPlants.map((plant, index) => (
          <group key={index}>
            {/* Ground Tile */}
            <GroundTile
              x={plant.x}
              z={plant.z}
              tileType="soil"
              size={1.5}
              height={0.1}
            />

            {/* Plant Pot */}
            <PlantPot
              x={plant.x}
              z={plant.z}
              potRadius={0.4}
              potHeight={0.4}
              potColor={0x8B4513}
            />

            {/* Enhanced Blueberry Plant */}
            <EnhancedBlueberryPlant
              x={plant.x}
              z={plant.z}
              variety={plant.variety}
              health={plant.health}
              size={1}
            />

            {/* Drip Tube */}
            <DripTube
              x={plant.x}
              z={plant.z}
              type="dripper"
              showDrop={true}
            />

            {/* Clickable Sensor */}
            <ClickableSensor
              x={plant.x + 0.3}
              z={plant.z + 0.3}
              sensorData={generateSensorData(`S${index + 1}`)}
              onSensorClick={handleSensorClick}
            />
          </group>
        ))}

        {/* Controls */}
        <OrbitControls
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          minDistance={3}
          maxDistance={25}
          maxPolarAngle={Math.PI / 2}
        />
      </Canvas>

      {/* Info Panel */}
      {selectedSensor && (
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm p-4 rounded-lg shadow-lg max-w-sm">
          <h3 className="font-bold text-lg mb-2 text-blue-800">
            🔬 Sensor {selectedSensor.id}
          </h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>🌡️ Temperature:</span>
              <span className="font-semibold">{selectedSensor.temperature.toFixed(1)}°C</span>
            </div>
            <div className="flex justify-between">
              <span>💧 Humidity:</span>
              <span className="font-semibold">{selectedSensor.humidity.toFixed(1)}%</span>
            </div>
            <div className="flex justify-between">
              <span>🌱 Soil Moisture:</span>
              <span className="font-semibold">{selectedSensor.soilMoisture.toFixed(1)}%</span>
            </div>
            <div className="flex justify-between">
              <span>⚗️ pH Level:</span>
              <span className="font-semibold">{selectedSensor.pH.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>🧪 Nutrients:</span>
              <span className="font-semibold">{selectedSensor.nutrients.toFixed(1)}%</span>
            </div>
          </div>
          <button
            onClick={() => setSelectedSensor(null)}
            className="mt-3 w-full bg-blue-600 text-white py-1 px-3 rounded text-sm hover:bg-blue-700 transition-colors"
          >
            Close
          </button>
        </div>
      )}

      {/* Stats Panel */}
      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-4 rounded-lg shadow-lg">
        <h3 className="font-bold text-lg mb-2 text-green-800">🫐 Plant Stats</h3>
        <div className="space-y-1 text-sm">
          <div className="flex justify-between">
            <span>🔵 Titan Plants:</span>
            <span className="font-semibold">
              {demoPlants.filter(p => p.variety === "Titan").length}
            </span>
          </div>
          <div className="flex justify-between">
            <span>🟣 Biloxi Plants:</span>
            <span className="font-semibold">
              {demoPlants.filter(p => p.variety === "Biloxi").length}
            </span>
          </div>
          <div className="flex justify-between">
            <span>📊 Total Plants:</span>
            <span className="font-semibold">{demoPlants.length}</span>
          </div>
          <div className="flex justify-between">
            <span>💚 Avg Health:</span>
            <span className="font-semibold">
              {(demoPlants.reduce((sum, p) => sum + p.health, 0) / demoPlants.length).toFixed(1)}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnhancedBlueberryDemo;
