
import React, { useState } from "react";
import SensorLabel from "../SensorLabel";
import { SensorData } from "@/types/DataTypes";

export interface ClickableSensorProps {
  x: number;
  z: number;
  sensorData: SensorData;
  onSensorClick?: (data: SensorData) => void;
}

const ClickableSensor: React.FC<ClickableSensorProps> = ({
  x,
  z,
  sensorData,
  onSensorClick,
}) => {
  const [isClicked, setIsClicked] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = () => {
    setIsClicked(!isClicked);
    onSensorClick?.(sensorData);
  };

  const handlePointerOver = () => {
    setIsHovered(true);
    document.body.style.cursor = 'pointer';
  };

  const handlePointerOut = () => {
    setIsHovered(false);
    document.body.style.cursor = 'default';
  };

  return (
    <group position={[x, 0.15, z]}>
      <mesh
        onClick={handleClick}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        castShadow
      >
        <boxGeometry args={[0.1, 0.2, 0.1]} />
        <meshStandardMaterial
          attach="material"
          args={[{
            color: isClicked ? 0x00ff00 : isHovered ? 0xffaa00 : 0xffd700,
            roughness: 0.2,
            metalness: 0.8,
            emissive: isClicked ? 0x002200 : 0x000000,
          }]}
        />
      </mesh>

      {/* Sensor Label */}
      {isClicked && (
        <SensorLabel
          x={0}
          z={0}
          label={`Sensor ${sensorData.id}`}
          value={`${sensorData.temperature}°C | ${sensorData.soilMoisture}%`}
          color={0x003366}
        />
      )}
    </group>
  );
};

export default ClickableSensor;
