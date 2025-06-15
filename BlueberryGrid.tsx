
import React from "react";
import PathTile from "./PathTile";
import GroundTile from "./GroundTile";
import PlantPot from "./PlantPot";
import BlueberryPlant from "./BlueberryPlant";
import DripTube from "./DripTube";

const ROWS = 6;
const COLS = 7;
const TILE_SIZE = 1.13;
const PATH_ROWS = [2, 5];
const PATH_TEXTURE = "/textures/path_tile.png";

const BlueberryGrid: React.FC = () => (
  <group>
    {Array.from({ length: ROWS }).map((_, rowIdx) =>
      Array.from({ length: COLS }).map((_, colIdx) => {
        const x = (colIdx - (COLS - 1) / 2) * TILE_SIZE;
        const z = (rowIdx - (ROWS - 1) / 2) * TILE_SIZE;
        const isPath = PATH_ROWS.includes(rowIdx);
        return (
          <group key={`cell-${rowIdx}-${colIdx}`}>
            {isPath ? (
              <PathTile
                x={x}
                z={z}
                size={TILE_SIZE}
                height={0.13}
                textureUrl={PATH_TEXTURE}
              />
            ) : (
              <GroundTile
                x={x}
                z={z}
                tileType="soil"
                size={TILE_SIZE}
                height={0.13}
              />
            )}
            {!isPath && (
              <>
                <PlantPot x={x} z={z} potRadius={0.36} potHeight={0.41} />
                <BlueberryPlant x={x} z={z} size={1.04} />
              </>
            )}
          </group>
        );
      })
    )}
    {Array.from({ length: ROWS }).map((_, rowIdx) => {
      if (PATH_ROWS.includes(rowIdx)) return null;
      const z = (rowIdx - (ROWS - 1) / 2) * TILE_SIZE;
      return (
        <DripTube
          key={`tube-${rowIdx}`}
          x={0}
          z={z}
          type="tube"
          length={COLS * TILE_SIZE * 1.02}
          color={0x23272b}
        />
      );
    })}
  </group>
);

export default BlueberryGrid;
