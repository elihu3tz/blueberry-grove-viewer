
import React from "react";

export interface GridOverlayProps {
  size?: number;
  divisions?: number;
  visible?: boolean;
  color?: number;
}

const GridOverlay: React.FC<GridOverlayProps> = ({
  size = 20,
  divisions = 20,
  visible = true,
  color = 0x888888,
}) => {
  if (!visible) return null;

  const lines: React.ReactNode[] = [];
  const step = size / divisions;
  const halfSize = size / 2;

  // Create grid lines
  for (let i = 0; i <= divisions; i++) {
    const position = -halfSize + i * step;
    
    // Horizontal lines
    lines.push(
      <mesh key={`h-${i}`} position={[0, 0.01, position]}>
        <boxGeometry args={[size, 0.002, 0.05]} />
        <meshBasicMaterial attach="material" args={[{ color, transparent: true, opacity: 0.3 }]} />
      </mesh>
    );
    
    // Vertical lines
    lines.push(
      <mesh key={`v-${i}`} position={[position, 0.01, 0]}>
        <boxGeometry args={[0.05, 0.002, size]} />
        <meshBasicMaterial attach="material" args={[{ color, transparent: true, opacity: 0.3 }]} />
      </mesh>
    );
  }

  return <group>{lines}</group>;
};

export default GridOverlay;
