
import React, { useMemo } from "react";
import { MeshProps, useLoader } from "@react-three/fiber";
import * as THREE from "three";

export interface PathTileProps extends MeshProps {
  x: number;
  z: number;
  size?: number;
  height?: number;
  textureUrl: string; // קישור לקובץ הטקסטורה העליונה
}

const PathTile: React.FC<PathTileProps> = ({
  x,
  z,
  size = 1,
  height = 0.13,
  textureUrl,
  ...rest
}) => {
  const texture = useLoader(THREE.TextureLoader, textureUrl);

  useMemo(() => {
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(1, 1);
    texture.anisotropy = 16;
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
  }, [texture]);

  return (
    <mesh position={[x, height / 2, z]} receiveShadow castShadow {...rest}>
      <boxGeometry args={[size, height, size]} />
      <meshStandardMaterial
        attach="material"
        map={texture}
        roughness={0.43}
        metalness={0.11}
      />
    </mesh>
  );
};

export default PathTile;
