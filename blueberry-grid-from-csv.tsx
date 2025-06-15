import React, { useState, useEffect, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Box, Cylinder, Sphere } from '@react-three/drei';
import Papa from 'papaparse';

// Placeholder Components
const GroundTile = ({ position, color = "#7CFC00" }) => (
  <Box position={position} args={[1.13, 0.1, 1.13]} receiveShadow>
    <meshStandardMaterial color={color} roughness={0.8} />
  </Box>
);

const PathTile = ({ position }) => (
  <Box position={position} args={[1.13, 0.1, 1.13]} receiveShadow>
    <meshStandardMaterial color="#D3D3D3" roughness={0.6} />
  </Box>
);

const PlantPot = ({ position }) => (
  <Cylinder position={[position[0], position[1] + 0.2, position[2]]} args={[0.25, 0.25, 0.3, 16]} castShadow>
    <meshStandardMaterial color="#8B4513" roughness={0.7} />
  </Cylinder>
);

const BlueberryPlant = ({ position, variety = "Titan" }) => {
  const color = variety === "Titan" ? "#228B22" : "#1E90FF";
  return (
    <Sphere position={[position[0], position[1] + 0.5, position[2]]} args={[0.3, 16, 12]} castShadow>
      <meshStandardMaterial color={color} roughness={0.4} />
    </Sphere>
  );
};

const DripTube = ({ position }) => (
  <Cylinder 
    position={[position[0], position[1] + 0.565, position[2]]} 
    args={[0.05, 0.05, 1.13, 8]} 
    rotation={[0, 0, Math.PI / 2]}
    castShadow
  >
    <meshStandardMaterial color="#000000" roughness={0.3} metalness={0.2} />
  </Cylinder>
);

const Sensor = ({ position, onClick, onPointerOver, onPointerOut }) => (
  <Box 
    position={[position[0], position[1] + 0.15, position[2]]} 
    args={[0.1, 0.2, 0.1]} 
    onClick={onClick}
    onPointerOver={onPointerOver}
    onPointerOut={onPointerOut}
    castShadow
  >
    <meshStandardMaterial color="#FFD700" roughness={0.2} metalness={0.8} />
  </Box>
);

// Cell Component that combines all elements based on cell type
const GridCell = ({ cellType, position, rowIndex, colIndex, onSensorInteraction }) => {
  const variety = (rowIndex + colIndex) % 2 === 0 ? "Titan" : "Biloxi";
  const cellId = `R${rowIndex + 1}-C${colIndex + 1}`;
  
  const handleSensorClick = (e) => {
    e.stopPropagation();
    onSensorInteraction?.(cellId, {
      variety,
      moisture: 70 + Math.random() * 20,
      temperature: 20 + Math.random() * 8,
      pH: 6.0 + Math.random() * 0.5,
      nutrients: 80 + Math.random() * 15
    });
  };

  const handleSensorHover = (e) => {
    e.stopPropagation();
    document.body.style.cursor = 'pointer';
  };

  const handleSensorOut = () => {
    document.body.style.cursor = 'default';
  };

  return (
    <group key={`cell-${rowIndex}-${colIndex}`}>
      {/* Ground Layer */}
      {cellType === 'tile_gravel' ? (
        <PathTile position={position} />
      ) : (
        <GroundTile position={position} />
      )}
      
      {/* Plant Components (only for shrub_pot_drip cells) */}
      {cellType === 'shrub_pot_drip' && (
        <>
          <PlantPot position={position} />
          <BlueberryPlant position={position} variety={variety} />
          <DripTube position={position} />
          <Sensor 
            position={position} 
            onClick={handleSensorClick}
            onPointerOver={handleSensorHover}
            onPointerOut={handleSensorOut}
          />
        </>
      )}
    </group>
  );
};

// Main Grid Component
const BlueberryGridFromCSV = () => {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCell, setSelectedCell] = useState(null);
  const [stats, setStats] = useState({ totalCells: 0, plants: 0, soil: 0, gravel: 0 });

  // Grid layout constants
  const TILE_SIZE = 1.13;
  const ROWS = 10;
  const COLS = 10;

  // Generate sample data for 20x10 grid (expanding the 10x10 CSV data)
  const generateExtendedGrid = (csvData) => {
    const extendedGrid = [];
    
    // Extend to 20 rows by duplicating and adding path rows
    for (let row = 0; row < 20; row++) {
      const rowData = {};
      
      if (row % 4 === 1 || row % 4 === 3) {
        // Path rows (every 4th starting from 1: rows 1, 3, 5, 7, 9, 13, 17...)
        for (let col = 1; col <= 10; col++) {
          rowData[`C${col}`] = 'tile_gravel';
        }
      } else {
        // Plant/soil rows - use pattern from CSV
        const sourceRowIndex = Math.floor(row / 2) % csvData.length;
        const sourceRow = csvData[sourceRowIndex] || csvData[0];
        
        for (let col = 1; col <= 10; col++) {
          rowData[`C${col}`] = sourceRow[`C${col}`] || 'tile_soil';
        }
      }
      
      extendedGrid.push(rowData);
    }
    
    return extendedGrid;
  };

  // Load and process CSV data
  useEffect(() => {
    const loadCSVData = async () => {
      try {
        const csvContent = await window.fs.readFile('Blueberry_Grid_10x20.csv', { encoding: 'utf8' });
        const parsed = Papa.parse(csvContent, {
          header: true,
          dynamicTyping: true,
          skipEmptyLines: true
        });
        
        // Use actual CSV data or generate extended grid
        const processedData = parsed.data.length > 0 ? generateExtendedGrid(parsed.data) : generateFallbackData();
        setGridData(processedData);
        
        // Calculate statistics
        let totalCells = 0, plants = 0, soil = 0, gravel = 0;
        processedData.forEach(row => {
          for (let col = 1; col <= 10; col++) {
            const cellType = row[`C${col}`];
            totalCells++;
            if (cellType === 'shrub_pot_drip') plants++;
            else if (cellType === 'tile_soil') soil++;
            else if (cellType === 'tile_gravel') gravel++;
          }
        });
        
        setStats({ totalCells, plants, soil, gravel });
        
      } catch (error) {
        console.error('Error loading CSV:', error);
        setGridData(generateFallbackData());
      } finally {
        setLoading(false);
      }
    };
    
    loadCSVData();
  }, []);

  // Generate fallback data if CSV fails to load
  const generateFallbackData = () => {
    const fallbackData = [];
    for (let row = 0; row < 20; row++) {
      const rowData = {};
      for (let col = 1; col <= 10; col++) {
        if (row % 4 === 1 || row % 4 === 3) {
          rowData[`C${col}`] = 'tile_gravel';
        } else {
          rowData[`C${col}`] = col % 2 === 1 ? 'shrub_pot_drip' : 'tile_soil';
        }
      }
      fallbackData.push(rowData);
    }
    return fallbackData;
  };

  // Handle sensor interactions
  const handleSensorInteraction = (cellId, data) => {
    setSelectedCell({ cellId, ...data });
    console.log('Sensor clicked:', cellId, data);
  };

  // Calculate grid positions
  const getGridPosition = (rowIndex, colIndex) => {
    const x = (colIndex - 4.5) * TILE_SIZE; // Center the grid
    const z = (rowIndex - 9.5) * TILE_SIZE;  // Center the grid
    return [x, 0, z];
  };

  if (loading) {
    return (
      <div style={{ width: '100%', height: '600px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div>Loading greenhouse grid...</div>
      </div>
    );
  }

  return (
    <div style={{ width: '100%', height: '100vh', display: 'flex' }}>
      {/* Info Panel */}
      <div style={{ 
        width: '300px', 
        padding: '20px', 
        backgroundColor: '#f8f9fa',
        borderRight: '1px solid #dee2e6',
        overflow: 'auto'
      }}>
        <h3 style={{ marginTop: 0, color: '#495057' }}>🌿 Blueberry Grid</h3>
        
        <div style={{ 
          padding: '15px', 
          backgroundColor: '#e9ecef', 
          borderRadius: '5px',
          marginBottom: '20px'
        }}>
          <h4 style={{ margin: '0 0 10px 0' }}>Grid Statistics</h4>
          <div style={{ fontSize: '14px', lineHeight: '1.5' }}>
            <div>📏 <strong>Grid Size:</strong> 20×10 cells</div>
            <div>🌱 <strong>Plants:</strong> {stats.plants}</div>
            <div>🟫 <strong>Soil Tiles:</strong> {stats.soil}</div>
            <div>🪨 <strong>Gravel Paths:</strong> {stats.gravel}</div>
            <div>📊 <strong>Total Cells:</strong> {stats.totalCells}</div>
          </div>
        </div>

        {selectedCell && (
          <div style={{ 
            padding: '15px', 
            backgroundColor: '#d4edda', 
            borderRadius: '5px',
            border: '1px solid #c3e6cb'
          }}>
            <h4 style={{ margin: '0 0 10px 0', color: '#155724' }}>
              📡 Sensor Data: {selectedCell.cellId}
            </h4>
            <div style={{ fontSize: '14px', lineHeight: '1.5' }}>
              <div>🔵 <strong>Variety:</strong> {selectedCell.variety}</div>
              <div>💧 <strong>Moisture:</strong> {selectedCell.moisture?.toFixed(1)}%</div>
              <div>🌡️ <strong>Temperature:</strong> {selectedCell.temperature?.toFixed(1)}°C</div>
              <div>⚗️ <strong>pH Level:</strong> {selectedCell.pH?.toFixed(2)}</div>
              <div>🧪 <strong>Nutrients:</strong> {selectedCell.nutrients?.toFixed(1)}%</div>
            </div>
          </div>
        )}

        <div style={{ 
          marginTop: '20px',
          padding: '15px',
          backgroundColor: '#fff3cd',
          borderRadius: '5px',
          fontSize: '12px',
          color: '#856404'
        }}>
          <strong>🎮 Controls:</strong><br/>
          • Drag to rotate view<br/>
          • Scroll to zoom in/out<br/>
          • Click sensors (gold boxes) for data<br/>
          • Green spheres = Titan variety<br/>
          • Blue spheres = Biloxi variety
        </div>
      </div>

      {/* 3D Canvas */}
      <div style={{ flex: 1 }}>
        <Canvas 
          shadows 
          camera={{ position: [15, 12, 15], fov: 50 }}
          style={{ background: 'linear-gradient(to bottom, #87CEEB, #f0f8ff)' }}
        >
          <Suspense fallback={null}>
            {/* Lighting */}
            <ambientLight intensity={0.6} />
            <directionalLight 
              position={[10, 10, 5]} 
              intensity={1}
              castShadow
              shadow-mapSize={[2048, 2048]}
            />
            <pointLight position={[0, 8, 0]} intensity={0.3} />
            
            {/* Grid Layout */}
            <group>
              {gridData.map((row, rowIndex) => (
                Array.from({ length: 10 }, (_, colIndex) => {
                  const cellType = row[`C${colIndex + 1}`];
                  const position = getGridPosition(rowIndex, colIndex);
                  
                  return (
                    <GridCell
                      key={`${rowIndex}-${colIndex}`}
                      cellType={cellType}
                      position={position}
                      rowIndex={rowIndex}
                      colIndex={colIndex}
                      onSensorInteraction={handleSensorInteraction}
                    />
                  );
                })
              ))}
            </group>
            
            {/* Ground plane */}
            <mesh position={[0, -0.1, 0]} receiveShadow>
              <boxGeometry args={[25, 0.1, 25]} />
              <meshStandardMaterial color="#8FBC8F" />
            </mesh>
            
            {/* Camera Controls */}
            <OrbitControls 
              enablePan={true}
              enableZoom={true}
              enableRotate={true}
              maxPolarAngle={Math.PI / 2}
              minDistance={10}
              maxDistance={50}
            />
          </Suspense>
        </Canvas>
      </div>
    </div>
  );
};

export default BlueberryGridFromCSV;