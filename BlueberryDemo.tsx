
import React from "react";
import GroundTile from "./GroundTile";
import PlantPot from "./PlantPot";
import BlueberryPlant from "./BlueberryPlant";
import DripTube from "./DripTube";

const BlueberryDemo: React.FC = () => {
  return (
    <group>
      <GroundTile x={0} z={0} tileType="soil" size={1.15} height={0.13} />
      <PlantPot x={0} z={0} potRadius={0.38} potHeight={0.42} />
      <BlueberryPlant x={0} z={0} size={1.06} />
      <DripTube x={0} z={0} type="dripper" showDrop />
    </group>
  );
};

export default BlueberryDemo;
