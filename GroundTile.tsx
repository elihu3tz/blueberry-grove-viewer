
import React from "react";
import { MeshProps } from "@react-three/fiber";

export interface GroundTileProps extends MeshProps {
  x: number;
  z: number;
  tileType: "soil" | "path";
  size?: number;
  height?: number; // עובי
}

const TILE_COLORS = {
  soil: 0xddb76f, // גוון קרקע
  path: 0xa0a0a0, // גוון שביל
};

const GroundTile: React.FC<GroundTileProps> = ({
  x,
  z,
  tileType,
  size = 1,
  height = 0.12, // עובי דיפולט
  ...rest
}) => {
  const color = TILE_COLORS[tileType];
  return (
    <mesh position={[x, height / 2, z]} castShadow receiveShadow {...rest}>
      <boxGeometry args={[size, height, size]} />
      <meshStandardMaterial
        attach="material"
        args={[
          {
            color,
            roughness: 0.6,
            metalness: 0.07,
          },
        ]}
      />
    </mesh>
  );
};

export default GroundTile;
