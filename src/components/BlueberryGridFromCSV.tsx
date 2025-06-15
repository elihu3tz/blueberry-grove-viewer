
import React from 'react';
import BlueberryPlant from './BlueberryPlant';
import PlantPot from './PlantPot';

interface PlantData {
  id: string;
  x: number;
  y: number;
  z: number;
  health: number;
  berryCount: number;
  plantHeight: number;
}

interface BlueberryGridFromCSVProps {
  plantsData: PlantData[];
  onPlantHover?: (data: PlantData | null) => void;
  showPots?: boolean;
}

const BlueberryGridFromCSV: React.FC<BlueberryGridFromCSVProps> = ({ 
  plantsData, 
  onPlantHover,
  showPots = true
}) => {
  return (
    <group>
      {plantsData.map((plant) => (
        <group key={plant.id}>
          {showPots && (
            <PlantPot position={[plant.x, plant.y, plant.z]} />
          )}
          <BlueberryPlant
            data={plant}
            onHover={onPlantHover}
          />
        </group>
      ))}
    </group>
  );
};

export default BlueberryGridFromCSV;
