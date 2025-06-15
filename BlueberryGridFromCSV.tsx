import React from "react";
import GroundTile from "./GroundTile";
import PlantPot from "./PlantPot";
import BlueberryPlant from "./BlueberryPlant";
import PathTile from "./PathTile";

const TILE_SIZE = 1.13;
const PATH_TEXTURE = "/textures/path_tile.png";

const BlueberryGridFromCSV: React.FC = () => (
  <group>
    <group key="cell-0-0">
      <GroundTile x=-5.08 z=-10.73 tileType="soil" size=1.13 height=0.13 />
      <PlantPot x=-5.08 z=-10.73 potRadius=0.36 potHeight=0.41 />
      <BlueberryPlant x=-5.08 z=-10.73 size=1.04 />
    </group>
    <group key="cell-0-1">
      <GroundTile x=-3.95 z=-10.73 tileType="soil" size=1.13 height=0.13 />
    </group>
    <group key="cell-0-2">
      <GroundTile x=-2.82 z=-10.73 tileType="soil" size=1.13 height=0.13 />
      <PlantPot x=-2.82 z=-10.73 potRadius=0.36 potHeight=0.41 />
      <BlueberryPlant x=-2.82 z=-10.73 size=1.04 />
    </group>
    <group key="cell-0-3">
      <GroundTile x=-1.69 z=-10.73 tileType="soil" size=1.13 height=0.13 />
    </group>
    <group key="cell-0-4">
      <GroundTile x=-0.56 z=-10.73 tileType="soil" size=1.13 height=0.13 />
      <PlantPot x=-0.56 z=-10.73 potRadius=0.36 potHeight=0.41 />
      <BlueberryPlant x=-0.56 z=-10.73 size=1.04 />
    </group>
    <group key="cell-0-5">
      <GroundTile x=0.56 z=-10.73 tileType="soil" size=1.13 height=0.13 />
    </group>
    <group key="cell-0-6">
      <GroundTile x=1.69 z=-10.73 tileType="soil" size=1.13 height=0.13 />
      <PlantPot x=1.69 z=-10.73 potRadius=0.36 potHeight=0.41 />
      <BlueberryPlant x=1.69 z=-10.73 size=1.04 />
    </group>
    <group key="cell-0-7">
      <GroundTile x=2.82 z=-10.73 tileType="soil" size=1.13 height=0.13 />
    </group>
    <group key="cell-0-8">
      <GroundTile x=3.95 z=-10.73 tileType="soil" size=1.13 height=0.13 />
      <PlantPot x=3.95 z=-10.73 potRadius=0.36 potHeight=0.41 />
      <BlueberryPlant x=3.95 z=-10.73 size=1.04 />
    </group>
    <group key="cell-0-9">
      <GroundTile x=5.08 z=-10.73 tileType="soil" size=1.13 height=0.13 />
    </group>
    <group key="cell-1-0">
      <PathTile x=-5.08 z=-9.60 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-1-1">
      <PathTile x=-3.95 z=-9.60 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-1-2">
      <PathTile x=-2.82 z=-9.60 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-1-3">
      <PathTile x=-1.69 z=-9.60 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-1-4">
      <PathTile x=-0.56 z=-9.60 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-1-5">
      <PathTile x=0.56 z=-9.60 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-1-6">
      <PathTile x=1.69 z=-9.60 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-1-7">
      <PathTile x=2.82 z=-9.60 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-1-8">
      <PathTile x=3.95 z=-9.60 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-1-9">
      <PathTile x=5.08 z=-9.60 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-2-0">
      <GroundTile x=-5.08 z=-8.47 tileType="soil" size=1.13 height=0.13 />
      <PlantPot x=-5.08 z=-8.47 potRadius=0.36 potHeight=0.41 />
      <BlueberryPlant x=-5.08 z=-8.47 size=1.04 />
    </group>
    <group key="cell-2-1">
      <GroundTile x=-3.95 z=-8.47 tileType="soil" size=1.13 height=0.13 />
    </group>
    <group key="cell-2-2">
      <GroundTile x=-2.82 z=-8.47 tileType="soil" size=1.13 height=0.13 />
      <PlantPot x=-2.82 z=-8.47 potRadius=0.36 potHeight=0.41 />
      <BlueberryPlant x=-2.82 z=-8.47 size=1.04 />
    </group>
    <group key="cell-2-3">
      <GroundTile x=-1.69 z=-8.47 tileType="soil" size=1.13 height=0.13 />
    </group>
    <group key="cell-2-4">
      <GroundTile x=-0.56 z=-8.47 tileType="soil" size=1.13 height=0.13 />
      <PlantPot x=-0.56 z=-8.47 potRadius=0.36 potHeight=0.41 />
      <BlueberryPlant x=-0.56 z=-8.47 size=1.04 />
    </group>
    <group key="cell-2-5">
      <GroundTile x=0.56 z=-8.47 tileType="soil" size=1.13 height=0.13 />
    </group>
    <group key="cell-2-6">
      <GroundTile x=1.69 z=-8.47 tileType="soil" size=1.13 height=0.13 />
      <PlantPot x=1.69 z=-8.47 potRadius=0.36 potHeight=0.41 />
      <BlueberryPlant x=1.69 z=-8.47 size=1.04 />
    </group>
    <group key="cell-2-7">
      <GroundTile x=2.82 z=-8.47 tileType="soil" size=1.13 height=0.13 />
    </group>
    <group key="cell-2-8">
      <GroundTile x=3.95 z=-8.47 tileType="soil" size=1.13 height=0.13 />
      <PlantPot x=3.95 z=-8.47 potRadius=0.36 potHeight=0.41 />
      <BlueberryPlant x=3.95 z=-8.47 size=1.04 />
    </group>
    <group key="cell-2-9">
      <GroundTile x=5.08 z=-8.47 tileType="soil" size=1.13 height=0.13 />
    </group>
    <group key="cell-3-0">
      <PathTile x=-5.08 z=-7.34 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-3-1">
      <PathTile x=-3.95 z=-7.34 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-3-2">
      <PathTile x=-2.82 z=-7.34 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-3-3">
      <PathTile x=-1.69 z=-7.34 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-3-4">
      <PathTile x=-0.56 z=-7.34 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-3-5">
      <PathTile x=0.56 z=-7.34 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-3-6">
      <PathTile x=1.69 z=-7.34 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-3-7">
      <PathTile x=2.82 z=-7.34 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-3-8">
      <PathTile x=3.95 z=-7.34 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-3-9">
      <PathTile x=5.08 z=-7.34 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-4-0">
      <GroundTile x=-5.08 z=-6.21 tileType="soil" size=1.13 height=0.13 />
      <PlantPot x=-5.08 z=-6.21 potRadius=0.36 potHeight=0.41 />
      <BlueberryPlant x=-5.08 z=-6.21 size=1.04 />
    </group>
    <group key="cell-4-1">
      <GroundTile x=-3.95 z=-6.21 tileType="soil" size=1.13 height=0.13 />
    </group>
    <group key="cell-4-2">
      <GroundTile x=-2.82 z=-6.21 tileType="soil" size=1.13 height=0.13 />
      <PlantPot x=-2.82 z=-6.21 potRadius=0.36 potHeight=0.41 />
      <BlueberryPlant x=-2.82 z=-6.21 size=1.04 />
    </group>
    <group key="cell-4-3">
      <GroundTile x=-1.69 z=-6.21 tileType="soil" size=1.13 height=0.13 />
    </group>
    <group key="cell-4-4">
      <GroundTile x=-0.56 z=-6.21 tileType="soil" size=1.13 height=0.13 />
      <PlantPot x=-0.56 z=-6.21 potRadius=0.36 potHeight=0.41 />
      <BlueberryPlant x=-0.56 z=-6.21 size=1.04 />
    </group>
    <group key="cell-4-5">
      <GroundTile x=0.56 z=-6.21 tileType="soil" size=1.13 height=0.13 />
    </group>
    <group key="cell-4-6">
      <GroundTile x=1.69 z=-6.21 tileType="soil" size=1.13 height=0.13 />
      <PlantPot x=1.69 z=-6.21 potRadius=0.36 potHeight=0.41 />
      <BlueberryPlant x=1.69 z=-6.21 size=1.04 />
    </group>
    <group key="cell-4-7">
      <GroundTile x=2.82 z=-6.21 tileType="soil" size=1.13 height=0.13 />
    </group>
    <group key="cell-4-8">
      <GroundTile x=3.95 z=-6.21 tileType="soil" size=1.13 height=0.13 />
      <PlantPot x=3.95 z=-6.21 potRadius=0.36 potHeight=0.41 />
      <BlueberryPlant x=3.95 z=-6.21 size=1.04 />
    </group>
    <group key="cell-4-9">
      <GroundTile x=5.08 z=-6.21 tileType="soil" size=1.13 height=0.13 />
    </group>
    <group key="cell-5-0">
      <PathTile x=-5.08 z=-5.08 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-5-1">
      <PathTile x=-3.95 z=-5.08 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-5-2">
      <PathTile x=-2.82 z=-5.08 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-5-3">
      <PathTile x=-1.69 z=-5.08 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-5-4">
      <PathTile x=-0.56 z=-5.08 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-5-5">
      <PathTile x=0.56 z=-5.08 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-5-6">
      <PathTile x=1.69 z=-5.08 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-5-7">
      <PathTile x=2.82 z=-5.08 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-5-8">
      <PathTile x=3.95 z=-5.08 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-5-9">
      <PathTile x=5.08 z=-5.08 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-6-0">
      <GroundTile x=-5.08 z=-3.95 tileType="soil" size=1.13 height=0.13 />
      <PlantPot x=-5.08 z=-3.95 potRadius=0.36 potHeight=0.41 />
      <BlueberryPlant x=-5.08 z=-3.95 size=1.04 />
    </group>
    <group key="cell-6-1">
      <GroundTile x=-3.95 z=-3.95 tileType="soil" size=1.13 height=0.13 />
    </group>
    <group key="cell-6-2">
      <GroundTile x=-2.82 z=-3.95 tileType="soil" size=1.13 height=0.13 />
      <PlantPot x=-2.82 z=-3.95 potRadius=0.36 potHeight=0.41 />
      <BlueberryPlant x=-2.82 z=-3.95 size=1.04 />
    </group>
    <group key="cell-6-3">
      <GroundTile x=-1.69 z=-3.95 tileType="soil" size=1.13 height=0.13 />
    </group>
    <group key="cell-6-4">
      <GroundTile x=-0.56 z=-3.95 tileType="soil" size=1.13 height=0.13 />
      <PlantPot x=-0.56 z=-3.95 potRadius=0.36 potHeight=0.41 />
      <BlueberryPlant x=-0.56 z=-3.95 size=1.04 />
    </group>
    <group key="cell-6-5">
      <GroundTile x=0.56 z=-3.95 tileType="soil" size=1.13 height=0.13 />
    </group>
    <group key="cell-6-6">
      <GroundTile x=1.69 z=-3.95 tileType="soil" size=1.13 height=0.13 />
      <PlantPot x=1.69 z=-3.95 potRadius=0.36 potHeight=0.41 />
      <BlueberryPlant x=1.69 z=-3.95 size=1.04 />
    </group>
    <group key="cell-6-7">
      <GroundTile x=2.82 z=-3.95 tileType="soil" size=1.13 height=0.13 />
    </group>
    <group key="cell-6-8">
      <GroundTile x=3.95 z=-3.95 tileType="soil" size=1.13 height=0.13 />
      <PlantPot x=3.95 z=-3.95 potRadius=0.36 potHeight=0.41 />
      <BlueberryPlant x=3.95 z=-3.95 size=1.04 />
    </group>
    <group key="cell-6-9">
      <GroundTile x=5.08 z=-3.95 tileType="soil" size=1.13 height=0.13 />
    </group>
    <group key="cell-7-0">
      <PathTile x=-5.08 z=-2.82 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-7-1">
      <PathTile x=-3.95 z=-2.82 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-7-2">
      <PathTile x=-2.82 z=-2.82 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-7-3">
      <PathTile x=-1.69 z=-2.82 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-7-4">
      <PathTile x=-0.56 z=-2.82 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-7-5">
      <PathTile x=0.56 z=-2.82 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-7-6">
      <PathTile x=1.69 z=-2.82 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-7-7">
      <PathTile x=2.82 z=-2.82 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-7-8">
      <PathTile x=3.95 z=-2.82 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-7-9">
      <PathTile x=5.08 z=-2.82 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-8-0">
      <GroundTile x=-5.08 z=-1.69 tileType="soil" size=1.13 height=0.13 />
      <PlantPot x=-5.08 z=-1.69 potRadius=0.36 potHeight=0.41 />
      <BlueberryPlant x=-5.08 z=-1.69 size=1.04 />
    </group>
    <group key="cell-8-1">
      <GroundTile x=-3.95 z=-1.69 tileType="soil" size=1.13 height=0.13 />
    </group>
    <group key="cell-8-2">
      <GroundTile x=-2.82 z=-1.69 tileType="soil" size=1.13 height=0.13 />
      <PlantPot x=-2.82 z=-1.69 potRadius=0.36 potHeight=0.41 />
      <BlueberryPlant x=-2.82 z=-1.69 size=1.04 />
    </group>
    <group key="cell-8-3">
      <GroundTile x=-1.69 z=-1.69 tileType="soil" size=1.13 height=0.13 />
    </group>
    <group key="cell-8-4">
      <GroundTile x=-0.56 z=-1.69 tileType="soil" size=1.13 height=0.13 />
      <PlantPot x=-0.56 z=-1.69 potRadius=0.36 potHeight=0.41 />
      <BlueberryPlant x=-0.56 z=-1.69 size=1.04 />
    </group>
    <group key="cell-8-5">
      <GroundTile x=0.56 z=-1.69 tileType="soil" size=1.13 height=0.13 />
    </group>
    <group key="cell-8-6">
      <GroundTile x=1.69 z=-1.69 tileType="soil" size=1.13 height=0.13 />
      <PlantPot x=1.69 z=-1.69 potRadius=0.36 potHeight=0.41 />
      <BlueberryPlant x=1.69 z=-1.69 size=1.04 />
    </group>
    <group key="cell-8-7">
      <GroundTile x=2.82 z=-1.69 tileType="soil" size=1.13 height=0.13 />
    </group>
    <group key="cell-8-8">
      <GroundTile x=3.95 z=-1.69 tileType="soil" size=1.13 height=0.13 />
      <PlantPot x=3.95 z=-1.69 potRadius=0.36 potHeight=0.41 />
      <BlueberryPlant x=3.95 z=-1.69 size=1.04 />
    </group>
    <group key="cell-8-9">
      <GroundTile x=5.08 z=-1.69 tileType="soil" size=1.13 height=0.13 />
    </group>
    <group key="cell-9-0">
      <PathTile x=-5.08 z=-0.56 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-9-1">
      <PathTile x=-3.95 z=-0.56 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-9-2">
      <PathTile x=-2.82 z=-0.56 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-9-3">
      <PathTile x=-1.69 z=-0.56 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-9-4">
      <PathTile x=-0.56 z=-0.56 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-9-5">
      <PathTile x=0.56 z=-0.56 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-9-6">
      <PathTile x=1.69 z=-0.56 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-9-7">
      <PathTile x=2.82 z=-0.56 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-9-8">
      <PathTile x=3.95 z=-0.56 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-9-9">
      <PathTile x=5.08 z=-0.56 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-10-0">
      <GroundTile x=-5.08 z=0.56 tileType="soil" size=1.13 height=0.13 />
      <PlantPot x=-5.08 z=0.56 potRadius=0.36 potHeight=0.41 />
      <BlueberryPlant x=-5.08 z=0.56 size=1.04 />
    </group>
    <group key="cell-10-1">
      <GroundTile x=-3.95 z=0.56 tileType="soil" size=1.13 height=0.13 />
    </group>
    <group key="cell-10-2">
      <GroundTile x=-2.82 z=0.56 tileType="soil" size=1.13 height=0.13 />
      <PlantPot x=-2.82 z=0.56 potRadius=0.36 potHeight=0.41 />
      <BlueberryPlant x=-2.82 z=0.56 size=1.04 />
    </group>
    <group key="cell-10-3">
      <GroundTile x=-1.69 z=0.56 tileType="soil" size=1.13 height=0.13 />
    </group>
    <group key="cell-10-4">
      <GroundTile x=-0.56 z=0.56 tileType="soil" size=1.13 height=0.13 />
      <PlantPot x=-0.56 z=0.56 potRadius=0.36 potHeight=0.41 />
      <BlueberryPlant x=-0.56 z=0.56 size=1.04 />
    </group>
    <group key="cell-10-5">
      <GroundTile x=0.56 z=0.56 tileType="soil" size=1.13 height=0.13 />
    </group>
    <group key="cell-10-6">
      <GroundTile x=1.69 z=0.56 tileType="soil" size=1.13 height=0.13 />
      <PlantPot x=1.69 z=0.56 potRadius=0.36 potHeight=0.41 />
      <BlueberryPlant x=1.69 z=0.56 size=1.04 />
    </group>
    <group key="cell-10-7">
      <GroundTile x=2.82 z=0.56 tileType="soil" size=1.13 height=0.13 />
    </group>
    <group key="cell-10-8">
      <GroundTile x=3.95 z=0.56 tileType="soil" size=1.13 height=0.13 />
      <PlantPot x=3.95 z=0.56 potRadius=0.36 potHeight=0.41 />
      <BlueberryPlant x=3.95 z=0.56 size=1.04 />
    </group>
    <group key="cell-10-9">
      <GroundTile x=5.08 z=0.56 tileType="soil" size=1.13 height=0.13 />
    </group>
    <group key="cell-11-0">
      <PathTile x=-5.08 z=1.69 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-11-1">
      <PathTile x=-3.95 z=1.69 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-11-2">
      <PathTile x=-2.82 z=1.69 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-11-3">
      <PathTile x=-1.69 z=1.69 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-11-4">
      <PathTile x=-0.56 z=1.69 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-11-5">
      <PathTile x=0.56 z=1.69 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-11-6">
      <PathTile x=1.69 z=1.69 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-11-7">
      <PathTile x=2.82 z=1.69 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-11-8">
      <PathTile x=3.95 z=1.69 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-11-9">
      <PathTile x=5.08 z=1.69 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-12-0">
      <GroundTile x=-5.08 z=2.82 tileType="soil" size=1.13 height=0.13 />
      <PlantPot x=-5.08 z=2.82 potRadius=0.36 potHeight=0.41 />
      <BlueberryPlant x=-5.08 z=2.82 size=1.04 />
    </group>
    <group key="cell-12-1">
      <GroundTile x=-3.95 z=2.82 tileType="soil" size=1.13 height=0.13 />
    </group>
    <group key="cell-12-2">
      <GroundTile x=-2.82 z=2.82 tileType="soil" size=1.13 height=0.13 />
      <PlantPot x=-2.82 z=2.82 potRadius=0.36 potHeight=0.41 />
      <BlueberryPlant x=-2.82 z=2.82 size=1.04 />
    </group>
    <group key="cell-12-3">
      <GroundTile x=-1.69 z=2.82 tileType="soil" size=1.13 height=0.13 />
    </group>
    <group key="cell-12-4">
      <GroundTile x=-0.56 z=2.82 tileType="soil" size=1.13 height=0.13 />
      <PlantPot x=-0.56 z=2.82 potRadius=0.36 potHeight=0.41 />
      <BlueberryPlant x=-0.56 z=2.82 size=1.04 />
    </group>
    <group key="cell-12-5">
      <GroundTile x=0.56 z=2.82 tileType="soil" size=1.13 height=0.13 />
    </group>
    <group key="cell-12-6">
      <GroundTile x=1.69 z=2.82 tileType="soil" size=1.13 height=0.13 />
      <PlantPot x=1.69 z=2.82 potRadius=0.36 potHeight=0.41 />
      <BlueberryPlant x=1.69 z=2.82 size=1.04 />
    </group>
    <group key="cell-12-7">
      <GroundTile x=2.82 z=2.82 tileType="soil" size=1.13 height=0.13 />
    </group>
    <group key="cell-12-8">
      <GroundTile x=3.95 z=2.82 tileType="soil" size=1.13 height=0.13 />
      <PlantPot x=3.95 z=2.82 potRadius=0.36 potHeight=0.41 />
      <BlueberryPlant x=3.95 z=2.82 size=1.04 />
    </group>
    <group key="cell-12-9">
      <GroundTile x=5.08 z=2.82 tileType="soil" size=1.13 height=0.13 />
    </group>
    <group key="cell-13-0">
      <PathTile x=-5.08 z=3.95 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-13-1">
      <PathTile x=-3.95 z=3.95 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-13-2">
      <PathTile x=-2.82 z=3.95 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-13-3">
      <PathTile x=-1.69 z=3.95 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-13-4">
      <PathTile x=-0.56 z=3.95 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-13-5">
      <PathTile x=0.56 z=3.95 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-13-6">
      <PathTile x=1.69 z=3.95 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-13-7">
      <PathTile x=2.82 z=3.95 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-13-8">
      <PathTile x=3.95 z=3.95 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-13-9">
      <PathTile x=5.08 z=3.95 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-14-0">
      <GroundTile x=-5.08 z=5.08 tileType="soil" size=1.13 height=0.13 />
      <PlantPot x=-5.08 z=5.08 potRadius=0.36 potHeight=0.41 />
      <BlueberryPlant x=-5.08 z=5.08 size=1.04 />
    </group>
    <group key="cell-14-1">
      <GroundTile x=-3.95 z=5.08 tileType="soil" size=1.13 height=0.13 />
    </group>
    <group key="cell-14-2">
      <GroundTile x=-2.82 z=5.08 tileType="soil" size=1.13 height=0.13 />
      <PlantPot x=-2.82 z=5.08 potRadius=0.36 potHeight=0.41 />
      <BlueberryPlant x=-2.82 z=5.08 size=1.04 />
    </group>
    <group key="cell-14-3">
      <GroundTile x=-1.69 z=5.08 tileType="soil" size=1.13 height=0.13 />
    </group>
    <group key="cell-14-4">
      <GroundTile x=-0.56 z=5.08 tileType="soil" size=1.13 height=0.13 />
      <PlantPot x=-0.56 z=5.08 potRadius=0.36 potHeight=0.41 />
      <BlueberryPlant x=-0.56 z=5.08 size=1.04 />
    </group>
    <group key="cell-14-5">
      <GroundTile x=0.56 z=5.08 tileType="soil" size=1.13 height=0.13 />
    </group>
    <group key="cell-14-6">
      <GroundTile x=1.69 z=5.08 tileType="soil" size=1.13 height=0.13 />
      <PlantPot x=1.69 z=5.08 potRadius=0.36 potHeight=0.41 />
      <BlueberryPlant x=1.69 z=5.08 size=1.04 />
    </group>
    <group key="cell-14-7">
      <GroundTile x=2.82 z=5.08 tileType="soil" size=1.13 height=0.13 />
    </group>
    <group key="cell-14-8">
      <GroundTile x=3.95 z=5.08 tileType="soil" size=1.13 height=0.13 />
      <PlantPot x=3.95 z=5.08 potRadius=0.36 potHeight=0.41 />
      <BlueberryPlant x=3.95 z=5.08 size=1.04 />
    </group>
    <group key="cell-14-9">
      <GroundTile x=5.08 z=5.08 tileType="soil" size=1.13 height=0.13 />
    </group>
    <group key="cell-15-0">
      <PathTile x=-5.08 z=6.21 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-15-1">
      <PathTile x=-3.95 z=6.21 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-15-2">
      <PathTile x=-2.82 z=6.21 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-15-3">
      <PathTile x=-1.69 z=6.21 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-15-4">
      <PathTile x=-0.56 z=6.21 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-15-5">
      <PathTile x=0.56 z=6.21 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-15-6">
      <PathTile x=1.69 z=6.21 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-15-7">
      <PathTile x=2.82 z=6.21 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-15-8">
      <PathTile x=3.95 z=6.21 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-15-9">
      <PathTile x=5.08 z=6.21 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-16-0">
      <GroundTile x=-5.08 z=7.34 tileType="soil" size=1.13 height=0.13 />
      <PlantPot x=-5.08 z=7.34 potRadius=0.36 potHeight=0.41 />
      <BlueberryPlant x=-5.08 z=7.34 size=1.04 />
    </group>
    <group key="cell-16-1">
      <GroundTile x=-3.95 z=7.34 tileType="soil" size=1.13 height=0.13 />
    </group>
    <group key="cell-16-2">
      <GroundTile x=-2.82 z=7.34 tileType="soil" size=1.13 height=0.13 />
      <PlantPot x=-2.82 z=7.34 potRadius=0.36 potHeight=0.41 />
      <BlueberryPlant x=-2.82 z=7.34 size=1.04 />
    </group>
    <group key="cell-16-3">
      <GroundTile x=-1.69 z=7.34 tileType="soil" size=1.13 height=0.13 />
    </group>
    <group key="cell-16-4">
      <GroundTile x=-0.56 z=7.34 tileType="soil" size=1.13 height=0.13 />
      <PlantPot x=-0.56 z=7.34 potRadius=0.36 potHeight=0.41 />
      <BlueberryPlant x=-0.56 z=7.34 size=1.04 />
    </group>
    <group key="cell-16-5">
      <GroundTile x=0.56 z=7.34 tileType="soil" size=1.13 height=0.13 />
    </group>
    <group key="cell-16-6">
      <GroundTile x=1.69 z=7.34 tileType="soil" size=1.13 height=0.13 />
      <PlantPot x=1.69 z=7.34 potRadius=0.36 potHeight=0.41 />
      <BlueberryPlant x=1.69 z=7.34 size=1.04 />
    </group>
    <group key="cell-16-7">
      <GroundTile x=2.82 z=7.34 tileType="soil" size=1.13 height=0.13 />
    </group>
    <group key="cell-16-8">
      <GroundTile x=3.95 z=7.34 tileType="soil" size=1.13 height=0.13 />
      <PlantPot x=3.95 z=7.34 potRadius=0.36 potHeight=0.41 />
      <BlueberryPlant x=3.95 z=7.34 size=1.04 />
    </group>
    <group key="cell-16-9">
      <GroundTile x=5.08 z=7.34 tileType="soil" size=1.13 height=0.13 />
    </group>
    <group key="cell-17-0">
      <PathTile x=-5.08 z=8.47 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-17-1">
      <PathTile x=-3.95 z=8.47 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-17-2">
      <PathTile x=-2.82 z=8.47 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-17-3">
      <PathTile x=-1.69 z=8.47 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-17-4">
      <PathTile x=-0.56 z=8.47 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-17-5">
      <PathTile x=0.56 z=8.47 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-17-6">
      <PathTile x=1.69 z=8.47 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-17-7">
      <PathTile x=2.82 z=8.47 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-17-8">
      <PathTile x=3.95 z=8.47 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-17-9">
      <PathTile x=5.08 z=8.47 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-18-0">
      <GroundTile x=-5.08 z=9.60 tileType="soil" size=1.13 height=0.13 />
      <PlantPot x=-5.08 z=9.60 potRadius=0.36 potHeight=0.41 />
      <BlueberryPlant x=-5.08 z=9.60 size=1.04 />
    </group>
    <group key="cell-18-1">
      <GroundTile x=-3.95 z=9.60 tileType="soil" size=1.13 height=0.13 />
    </group>
    <group key="cell-18-2">
      <GroundTile x=-2.82 z=9.60 tileType="soil" size=1.13 height=0.13 />
      <PlantPot x=-2.82 z=9.60 potRadius=0.36 potHeight=0.41 />
      <BlueberryPlant x=-2.82 z=9.60 size=1.04 />
    </group>
    <group key="cell-18-3">
      <GroundTile x=-1.69 z=9.60 tileType="soil" size=1.13 height=0.13 />
    </group>
    <group key="cell-18-4">
      <GroundTile x=-0.56 z=9.60 tileType="soil" size=1.13 height=0.13 />
      <PlantPot x=-0.56 z=9.60 potRadius=0.36 potHeight=0.41 />
      <BlueberryPlant x=-0.56 z=9.60 size=1.04 />
    </group>
    <group key="cell-18-5">
      <GroundTile x=0.56 z=9.60 tileType="soil" size=1.13 height=0.13 />
    </group>
    <group key="cell-18-6">
      <GroundTile x=1.69 z=9.60 tileType="soil" size=1.13 height=0.13 />
      <PlantPot x=1.69 z=9.60 potRadius=0.36 potHeight=0.41 />
      <BlueberryPlant x=1.69 z=9.60 size=1.04 />
    </group>
    <group key="cell-18-7">
      <GroundTile x=2.82 z=9.60 tileType="soil" size=1.13 height=0.13 />
    </group>
    <group key="cell-18-8">
      <GroundTile x=3.95 z=9.60 tileType="soil" size=1.13 height=0.13 />
      <PlantPot x=3.95 z=9.60 potRadius=0.36 potHeight=0.41 />
      <BlueberryPlant x=3.95 z=9.60 size=1.04 />
    </group>
    <group key="cell-18-9">
      <GroundTile x=5.08 z=9.60 tileType="soil" size=1.13 height=0.13 />
    </group>
    <group key="cell-19-0">
      <PathTile x=-5.08 z=10.73 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-19-1">
      <PathTile x=-3.95 z=10.73 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-19-2">
      <PathTile x=-2.82 z=10.73 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-19-3">
      <PathTile x=-1.69 z=10.73 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-19-4">
      <PathTile x=-0.56 z=10.73 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-19-5">
      <PathTile x=0.56 z=10.73 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-19-6">
      <PathTile x=1.69 z=10.73 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-19-7">
      <PathTile x=2.82 z=10.73 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-19-8">
      <PathTile x=3.95 z=10.73 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
    <group key="cell-19-9">
      <PathTile x=5.08 z=10.73 size=1.13 height=0.13 textureUrl={PATH_TEXTURE} />
    </group>
  </group>
);

export default BlueberryGridFromCSV;