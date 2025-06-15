
import React from 'react';
import { Html } from '@react-three/drei';

interface SensorLabelProps {
  position: [number, number, number];
  sensorId: string;
  temperature?: number;
  humidity?: number;
  soilMoisture?: number;
}

const SensorLabel: React.FC<SensorLabelProps> = ({ 
  position, 
  sensorId, 
  temperature,
  humidity,
  soilMoisture
}) => {
  return (
    <Html position={position} distanceFactor={8}>
      <div className="bg-blue-100 p-2 rounded shadow-lg border text-xs">
        <div className="font-bold">Sensor {sensorId}</div>
        {temperature && <div>Temp: {temperature}°C</div>}
        {humidity && <div>Humidity: {humidity}%</div>}
        {soilMoisture && <div>Soil: {soilMoisture}%</div>}
      </div>
    </Html>
  );
};

export default SensorLabel;
