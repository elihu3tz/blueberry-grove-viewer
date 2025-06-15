
import React, { useMemo } from "react";

export interface GridOverlayProps {
  rows: number;
  cols: number;
  spacing: number;
  visible?: boolean;
  color?: number;
  opacity?: number;
}

const GridOverlay: React.FC<GridOverlayProps> = ({
  rows,
  cols,
  spacing,
  visible = true,
  color = 0x888888,
  opacity = 0.3,
}) => {
  const points = useMemo(() => {
    const pts: number[] = [];
    for (let i = 0; i <= cols; i++) {
      const x = (i - cols / 2) * spacing;
      pts.push(x, 0.01, -(rows / 2) * spacing, x, 0.01, (rows / 2) * spacing);
    }
    for (let i = 0; i <= rows; i++) {
      const z = (i - rows / 2) * spacing;
      pts.push(-(cols / 2) * spacing, 0.01, z, (cols / 2) * spacing, 0.01, z);
    }
    return pts;
  }, [rows, cols, spacing]);

  if (!visible) return null;
  return (
    <lineSegments>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={points.length / 3}
          array={new Float32Array(points)}
          itemSize={3}
        />
      </bufferGeometry>
      <lineBasicMaterial
        attach="material"
        args={[{ color, transparent: true, opacity }]}
      />
    </lineSegments>
  );
};

export default GridOverlay;
