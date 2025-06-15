
import React from 'react';
import GreenhouseFrame from './components/GreenhouseFrame';
import GreenhouseDoor from './components/GreenhouseDoor';
import IrrigationControl from './components/IrrigationControl';
import SensorLabel from './components/SensorLabel';

const GreenhouseScene: React.FC = () => {
  return (
    <group>
      {/* Main greenhouse structure */}
      <GreenhouseFrame width={20} height={8} depth={10} />
      
      {/* Entrance door */}
      <GreenhouseDoor 
        position={[0, 0, -5]} 
        isOpen={false}
        width={2}
        height={6}
      />
      
      {/* Irrigation controls */}
      <IrrigationControl 
        position={[-8, 0, -4]} 
        isActive={true}
        waterPressure={75}
      />
      <IrrigationControl 
        position={[8, 0, -4]} 
        isActive={false}
        waterPressure={0}
      />
      
      {/* Environmental sensors */}
      <SensorLabel 
        position={[-7, 2, 0]}
        sensorId="A1"
        temperature={24}
        humidity={65}
        soilMoisture={45}
      />
      <SensorLabel 
        position={[7, 2, 0]}
        sensorId="A2"
        temperature={26}
        humidity={68}
        soilMoisture={42}
      />
    </group>
  );
};

export default GreenhouseScene;
