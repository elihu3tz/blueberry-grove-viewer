import React, { useState, useRef, useEffect } from 'react';
import * as THREE from 'three';

export default function AdvancedBlueberryPlanner() {
  // State for plant calculation algorithm
  const [totalPlants, setTotalPlants] = useState(138);
  const [showLabels, setShowLabels] = useState(true);
  const [varietyFilter, setVarietyFilter] = useState('All');
  
  // State for layer control system
  const [layers, setLayers] = useState({
    ground: true,
    plants: true,
    irrigation: true,
    greenhouse: true,
    labels: true
  });

  const canvasRef = useRef(null);
  const sceneRef = useRef(null);
  const rendererRef = useRef(null);
  const cameraRef = useRef(null);
  const plantsRef = useRef([]);
  const mouseState = useRef({ isDown: false, lastX: 0, lastY: 0 });

  // Advanced algorithm to calculate optimal layout
  const calculateLayout = (plantCount) => {
    let rows, cols = 20; // Always 20 columns as per specifications
    
    // Algorithm: Calculate rows based on plant count
    if (plantCount <= 75) {
      rows = 3;
    } else if (plantCount <= 150) {
      rows = 6;
    } else {
      rows = 8;
    }
    
    return { rows, cols };
  };

  // Advanced variety distribution system
  const generatePlantData = (plantCount) => {
    const { rows, cols } = calculateLayout(plantCount);
    const plants = [];
    
    // Calculate variety distribution: 60% Titan, 40% Biloxi
    const titanCount = Math.floor(plantCount * 0.6);
    const biloxiCount = plantCount - titanCount;
    
    let plantIndex = 0;
    let titanPlaced = 0;
    let biloxiPlaced = 0;
    
    // Fill plants row by row
    for (let row = 0; row < rows && plantIndex < plantCount; row++) {
      for (let col = 0; col < cols && plantIndex < plantCount; col++) {
        let variety;
        let id;
        
        // Determine variety based on position and remaining counts
        if (titanPlaced < titanCount && (biloxiPlaced >= biloxiCount || col < cols * 0.6)) {
          variety = 'Titan';
          titanPlaced++;
        } else {
          variety = 'Biloxi';
          biloxiPlaced++;
        }
        
        // Generate unique ID: Variety + Column(Letter) + Row(Number)
        const columnLetter = String.fromCharCode(65 + col); // A, B, C, etc.
        id = `${variety.charAt(0)}${columnLetter}${row + 1}`;
        
        plants.push({
          id,
          x: col * 2 - (cols * 2) / 2 + 1, // Center the grid
          z: row * 2 - (rows * 2) / 2 + 1,
          variety,
          row,
          col
        });
        
        plantIndex++;
      }
    }
    
    return plants;
  };

  const plantData = generatePlantData(totalPlants);
  const { rows, cols } = calculateLayout(totalPlants);

  // Filter plants based on selected variety
  const filteredPlants = plantData.filter(plant => 
    varietyFilter === 'All' || plant.variety === varietyFilter
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Initialize Three.js scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf0f0f0);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(50, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
    camera.position.set(15, 12, 15);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    rendererRef.current = renderer;

    // Lighting system
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(10, 15, 10);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    scene.add(directionalLight);

    const animate = () => {
      requestAnimationFrame(animate);
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      if (renderer) {
        renderer.dispose();
      }
    };
  }, []);

  // Update scene when data changes
  useEffect(() => {
    const scene = sceneRef.current;
    const renderer = rendererRef.current;
    
    if (!scene || !renderer) return;

    // Clear existing objects
    const objectsToRemove = [];
    scene.traverse((child) => {
      if (child.userData && child.userData.type) {
        objectsToRemove.push(child);
      }
    });
    objectsToRemove.forEach(obj => scene.remove(obj));

    // Create modular ground system
    if (layers.ground) {
      // Main sandy floor base
      const groundSize = Math.max(cols * 2 + 6, rows * 2 + 6, 12);
      const baseGroundGeometry = new THREE.PlaneGeometry(groundSize, groundSize);
      const baseGroundMaterial = new THREE.MeshStandardMaterial({
        color: 0xddb76f,
        roughness: 0.8,
        metalness: 0.02
      });
      const baseGround = new THREE.Mesh(baseGroundGeometry, baseGroundMaterial);
      baseGround.rotation.x = -Math.PI / 2;
      baseGround.position.y = -0.02;
      baseGround.receiveShadow = true;
      baseGround.userData = { type: 'ground' };
      scene.add(baseGround);

      // Cobblestone pathways between rows
      const stoneSize = 0.15;
      const pathWidth = 0.8;
      
      for (let row = 0; row < rows - 1; row++) {
        const pathZ = (row + 0.5) * 2 - (rows * 2) / 2 + 1;
        const pathLength = cols * 2 + 2;
        const stonesPerRow = Math.ceil(pathLength / (stoneSize * 1.1));
        const stonesPerCol = Math.ceil(pathWidth / (stoneSize * 1.1));
        
        for (let stoneRow = 0; stoneRow < stonesPerCol; stoneRow++) {
          for (let stoneCol = 0; stoneCol < stonesPerRow; stoneCol++) {
            const stoneX = -pathLength/2 + stoneCol * stoneSize * 1.1 + (Math.random() - 0.5) * 0.02;
            const stoneZ = pathZ - pathWidth/2 + stoneRow * stoneSize * 1.1 + (Math.random() - 0.5) * 0.02;
            
            const stoneGeometry = new THREE.CylinderGeometry(
              stoneSize * (0.4 + Math.random() * 0.2), 
              stoneSize * (0.4 + Math.random() * 0.2), 
              0.04 + Math.random() * 0.02, 
              6 + Math.floor(Math.random() * 3)
            );
            const stoneColor = new THREE.Color().setHSL(
              0.05 + Math.random() * 0.05, 
              0.15 + Math.random() * 0.1, 
              0.4 + Math.random() * 0.2
            );
            const stoneMaterial = new THREE.MeshStandardMaterial({
              color: stoneColor,
              roughness: 0.8 + Math.random() * 0.15,
              metalness: 0.05
            });
            
            const stone = new THREE.Mesh(stoneGeometry, stoneMaterial);
            stone.position.set(stoneX, 0.02, stoneZ);
            stone.rotation.y = Math.random() * Math.PI * 2;
            stone.castShadow = true;
            stone.receiveShadow = true;
            stone.userData = { type: 'cobblestone' };
            scene.add(stone);
          }
        }
      }
    }

    // Create greenhouse structure
    if (layers.greenhouse) {
      const greenhouseLength = cols * 2 + 4;
      const greenhouseWidth = rows * 2 + 4;
      const greenhouseHeight = 4;
      
      // Greenhouse frame
      const frameGeometry = new THREE.BoxGeometry(greenhouseLength, 0.1, 0.1);
      const frameMaterial = new THREE.MeshStandardMaterial({ color: 0x333333 });
      
      // Create arched frame structure
      const segments = 20;
      for (let i = 0; i <= segments; i++) {
        const angle = (i / segments) * Math.PI;
        const x = 0;
        const y = Math.sin(angle) * (greenhouseHeight / 2);
        const z = (Math.cos(angle) - 1) * (greenhouseWidth / 4);
        
        const frameSegment = new THREE.Mesh(frameGeometry, frameMaterial);
        frameSegment.position.set(x, y + greenhouseHeight / 2, z);
        frameSegment.rotation.z = angle;
        frameSegment.userData = { type: 'greenhouse' };
        scene.add(frameSegment);
      }
      
      // Transparent covering
      const coverGeometry = new THREE.CylinderGeometry(
        greenhouseWidth / 2, 
        greenhouseWidth / 2, 
        greenhouseLength, 
        20, 
        1, 
        false, 
        0, 
        Math.PI
      );
      const coverMaterial = new THREE.MeshStandardMaterial({ 
        color: 0xffffff, 
        transparent: true, 
        opacity: 0.6,
        side: THREE.DoubleSide
      });
      const cover = new THREE.Mesh(coverGeometry, coverMaterial);
      cover.rotation.z = Math.PI / 2;
      cover.position.y = greenhouseHeight / 2;
      cover.userData = { type: 'greenhouse' };
      scene.add(cover);
    }

    // Create plants with variety-specific characteristics
    if (layers.plants) {
      plantsRef.current = [];
      
      filteredPlants.forEach((plant) => {
        const group = new THREE.Group();
        group.position.set(plant.x, 0, plant.z);
        group.userData = { type: 'plant', variety: plant.variety, id: plant.id };

        // Create pot with realistic proportions
        const potGeometry = new THREE.CylinderGeometry(0.35, 0.28, 0.25, 24);
        const potMaterial = new THREE.MeshStandardMaterial({
          color: 0x1a1a1a,
          roughness: 0.8,
          metalness: 0.05
        });
        const pot = new THREE.Mesh(potGeometry, potMaterial);
        pot.position.y = 0.125;
        pot.castShadow = true;
        pot.receiveShadow = true;
        group.add(pot);

        // Pot rim
        const rimGeometry = new THREE.CylinderGeometry(0.38, 0.35, 0.03, 24);
        const rim = new THREE.Mesh(rimGeometry, potMaterial);
        rim.position.y = 0.235;
        rim.castShadow = true;
        group.add(rim);

        // Soil
        const soilGeometry = new THREE.CylinderGeometry(0.33, 0.26, 0.08, 24);
        const soilMaterial = new THREE.MeshStandardMaterial({
          color: 0x654321,
          roughness: 0.95,
          metalness: 0.01
        });
        const soil = new THREE.Mesh(soilGeometry, soilMaterial);
        soil.position.y = 0.21;
        soil.receiveShadow = true;
        group.add(soil);

        // Create variety-specific plant characteristics
        const stemHeight = plant.variety === 'Titan' ? 0.4 : 0.3;
        const leafColor = plant.variety === 'Titan' ? 0x2d5016 : 0x4a7c59;
        const numStems = 4 + Math.floor(Math.random() * 3);

        for (let stemIndex = 0; stemIndex < numStems; stemIndex++) {
          // Create stem
          const stemGeometry = new THREE.CylinderGeometry(0.008, 0.015, stemHeight, 8);
          const stemMaterial = new THREE.MeshStandardMaterial({
            color: 0x8B4513,
            roughness: 0.9
          });
          const stem = new THREE.Mesh(stemGeometry, stemMaterial);
          
          const angle = (stemIndex / numStems) * Math.PI * 2;
          const radius = 0.05 + Math.random() * 0.08;
          const stemX = Math.cos(angle) * radius;
          const stemZ = Math.sin(angle) * radius;
          
          stem.position.set(stemX, 0.21 + stemHeight/2, stemZ);
          stem.castShadow = true;
          group.add(stem);

          // Create leaves
          const numLeaves = 8 + Math.floor(Math.random() * 6);
          for (let leafIndex = 0; leafIndex < numLeaves; leafIndex++) {
            const leafGeometry = new THREE.PlaneGeometry(0.08, 0.04);
            const leafMaterial = new THREE.MeshStandardMaterial({
              color: new THREE.Color(leafColor).multiplyScalar(0.8 + Math.random() * 0.4),
              side: THREE.DoubleSide,
              roughness: 0.8
            });
            const leaf = new THREE.Mesh(leafGeometry, leafMaterial);
            
            const leafHeight = (leafIndex / numLeaves) * stemHeight * 0.85;
            const leafAngle = (leafIndex * 137.5) * Math.PI / 180;
            const leafRadius = 0.025 + Math.random() * 0.02;
            
            leaf.position.set(
              stemX + Math.cos(leafAngle) * leafRadius,
              0.21 + leafHeight,
              stemZ + Math.sin(leafAngle) * leafRadius
            );
            leaf.rotation.set(
              (Math.random() - 0.5) * 0.3,
              leafAngle + Math.PI/2,
              (Math.random() - 0.5) * 0.2
            );
            leaf.castShadow = true;
            group.add(leaf);
          }

          // Create blueberries
          const numBerries = 5 + Math.floor(Math.random() * 8);
          for (let berryIndex = 0; berryIndex < numBerries; berryIndex++) {
            const berryGeometry = new THREE.SphereGeometry(0.012 + Math.random() * 0.006, 8, 6);
            const berryMaterial = new THREE.MeshStandardMaterial({
              color: new THREE.Color().setHSL(0.67, 0.9, 0.25 + Math.random() * 0.15),
              roughness: 0.3,
              metalness: 0.02
            });
            const berry = new THREE.Mesh(berryGeometry, berryMaterial);
            
            const berryHeight = 0.1 + Math.random() * stemHeight * 0.6;
            const berryAngle = Math.random() * Math.PI * 2;
            const berryRadius = 0.02 + Math.random() * 0.015;
            
            berry.position.set(
              stemX + Math.cos(berryAngle) * berryRadius,
              0.21 + berryHeight,
              stemZ + Math.sin(berryAngle) * berryRadius
            );
            berry.castShadow = true;
            group.add(berry);
          }
        }

        // Add plant label
        if (layers.labels && showLabels) {
          const canvas = document.createElement('canvas');
          const context = canvas.getContext('2d');
          canvas.width = 256;
          canvas.height = 64;
          
          context.fillStyle = plant.variety === 'Titan' ? '#2d5016' : '#4a7c59';
          context.fillRect(0, 0, canvas.width, canvas.height);
          context.fillStyle = 'white';
          context.font = 'bold 24px Arial';
          context.textAlign = 'center';
          context.fillText(plant.id, canvas.width / 2, canvas.height / 2 + 8);
          
          const texture = new THREE.CanvasTexture(canvas);
          const labelMaterial = new THREE.MeshBasicMaterial({ 
            map: texture, 
            transparent: true 
          });
          const labelGeometry = new THREE.PlaneGeometry(0.8, 0.2);
          const label = new THREE.Mesh(labelGeometry, labelMaterial);
          label.position.y = stemHeight + 0.4;
          label.lookAt(cameraRef.current.position);
          group.add(label);
        }

        scene.add(group);
        plantsRef.current.push(group);
      });
    }

    // Create advanced irrigation system
    if (layers.irrigation) {
      // Main supply line
      const mainSupplyGeometry = new THREE.CylinderGeometry(0.08, 0.08, rows * 2 + 2, 16);
      const mainSupplyMaterial = new THREE.MeshStandardMaterial({
        color: 0x1a1a1a,
        roughness: 0.4,
        metalness: 0.3
      });
      const mainSupply = new THREE.Mesh(mainSupplyGeometry, mainSupplyMaterial);
      mainSupply.position.set(-(cols * 2) / 2 - 1, 0.4, 0);
      mainSupply.castShadow = true;
      mainSupply.userData = { type: 'irrigation' };
      scene.add(mainSupply);

      // Distribution pipes for active rows only
      for (let row = 0; row < rows; row++) {
        const rowZ = row * 2 - (rows * 2) / 2 + 1;
        
        // Check if this row has plants
        const hasPlants = plantData.some(plant => plant.row === row);
        if (!hasPlants) continue;
        
        // Row pipe
        const rowPipeGeometry = new THREE.CylinderGeometry(0.06, 0.06, cols * 2 + 1.5, 16);
        const rowPipeMaterial = new THREE.MeshStandardMaterial({
          color: 0x2c2c2c,
          roughness: 0.3,
          metalness: 0.2
        });
        const rowPipe = new THREE.Mesh(rowPipeGeometry, rowPipeMaterial);
        rowPipe.position.set(0, 0.4, rowZ);
        rowPipe.rotation.z = Math.PI / 2;
        rowPipe.castShadow = true;
        rowPipe.userData = { type: 'irrigation' };
        scene.add(rowPipe);

        // Connection to main supply
        const connectionGeometry = new THREE.CylinderGeometry(0.04, 0.04, 1, 12);
        const connectionMaterial = new THREE.MeshStandardMaterial({
          color: 0x1a1a1a,
          roughness: 0.4,
          metalness: 0.3
        });
        const connection = new THREE.Mesh(connectionGeometry, connectionMaterial);
        connection.position.set(-(cols * 2) / 2 - 0.5, 0.4, rowZ);
        connection.rotation.z = Math.PI / 2;
        connection.castShadow = true;
        connection.userData = { type: 'irrigation' };
        scene.add(connection);

        // Individual drip lines for each plant in this row
        plantData
          .filter(plant => plant.row === row)
          .forEach(plant => {
            // Drip tube
            const dripTubeGeometry = new THREE.CylinderGeometry(0.02, 0.02, 0.6, 12);
            const dripTubeMaterial = new THREE.MeshStandardMaterial({
              color: 0x1a1a1a,
              roughness: 0.3,
              metalness: 0.2
            });
            const dripTube = new THREE.Mesh(dripTubeGeometry, dripTubeMaterial);
            dripTube.position.set(plant.x, 0.1, plant.z);
            dripTube.castShadow = true;
            dripTube.userData = { type: 'irrigation' };
            scene.add(dripTube);

            // Dripper (orange/red fitting)
            const dripperGeometry = new THREE.CylinderGeometry(0.025, 0.02, 0.04, 8);
            const dripperMaterial = new THREE.MeshStandardMaterial({
              color: 0xff4500,
              roughness: 0.3,
              metalness: 0.1
            });
            const dripper = new THREE.Mesh(dripperGeometry, dripperMaterial);
            dripper.position.set(plant.x, 0.32, plant.z);
            dripper.castShadow = true;
            dripper.userData = { type: 'irrigation' };
            scene.add(dripper);

            // Water droplet
            const dropletGeometry = new THREE.SphereGeometry(0.008, 8, 6);
            const dropletMaterial = new THREE.MeshStandardMaterial({
              color: 0x4169e1,
              transparent: true,
              opacity: 0.8,
              roughness: 0.1,
              metalness: 0.1
            });
            const droplet = new THREE.Mesh(dropletGeometry, dropletMaterial);
            droplet.position.set(plant.x, 0.295, plant.z);
            droplet.userData = { type: 'irrigation' };
            scene.add(droplet);
          });
      }
    }

    renderer.render(scene, cameraRef.current);
  }, [plantData, layers, showLabels, varietyFilter, filteredPlants, rows, cols]);

  // Mouse controls for camera
  const handleMouseDown = (e) => {
    mouseState.current.isDown = true;
    mouseState.current.lastX = e.clientX;
    mouseState.current.lastY = e.clientY;
  };

  const handleMouseMove = (e) => {
    if (!mouseState.current.isDown || !cameraRef.current) return;
    
    const deltaX = e.clientX - mouseState.current.lastX;
    const deltaY = e.clientY - mouseState.current.lastY;
    
    const camera = cameraRef.current;
    const spherical = new THREE.Spherical();
    spherical.setFromVector3(camera.position);
    
    spherical.theta -= deltaX * 0.01;
    spherical.phi += deltaY * 0.01;
    spherical.phi = Math.max(0.1, Math.min(Math.PI - 0.1, spherical.phi));
    
    camera.position.setFromSpherical(spherical);
    camera.lookAt(0, 0, 0);
    
    mouseState.current.lastX = e.clientX;
    mouseState.current.lastY = e.clientY;
  };

  const handleMouseUp = () => {
    mouseState.current.isDown = false;
  };

  const handleWheel = (e) => {
    if (!cameraRef.current) return;
    
    const camera = cameraRef.current;
    const distance = camera.position.length();
    const newDistance = Math.max(5, Math.min(50, distance + e.deltaY * 0.01));
    
    camera.position.normalize().multiplyScalar(newDistance);
  };

  // Snapshot export functionality
  const handleSnapshot = () => {
    if (!rendererRef.current) return;
    
    const link = document.createElement('a');
    link.download = `blueberry_plan_${totalPlants}_plants.png`;
    link.href = rendererRef.current.domElement.toDataURL('image/png');
    link.click();
  };

  const toggleLayer = (layerName) => {
    setLayers(prev => ({
      ...prev,
      [layerName]: !prev[layerName]
    }));
  };

  // Calculate statistics
  const titanCount = plantData.filter(p => p.variety === 'Titan').length;
  const biloxiCount = plantData.filter(p => p.variety === 'Biloxi').length;

  return (
    <div style={{ width: '100%', height: '100vh', display: 'flex', fontFamily: 'Arial, sans-serif' }}>
      <div style={{ flex: 1, position: 'relative' }}>
        <canvas
          ref={canvasRef}
          style={{ width: '100%', height: '100%', display: 'block', cursor: 'grab' }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onWheel={handleWheel}
        />
        
        {/* Snapshot button */}
        <button
          onClick={handleSnapshot}
          style={{
            position: 'absolute',
            top: '10px',
            right: '10px',
            padding: '8px 12px',
            backgroundColor: '#059669',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: '600'
          }}
        >
          📷 Export
        </button>

        {/* Variety filter */}
        <div style={{
          position: 'absolute',
          top: '50px',
          right: '10px',
          backgroundColor: 'white',
          padding: '10px',
          borderRadius: '6px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>
            Variety Filter:
          </label>
          <select 
            value={varietyFilter} 
            onChange={(e) => setVarietyFilter(e.target.value)}
            style={{ width: '100%', padding: '4px' }}
          >
            <option value="All">All Varieties</option>
            <option value="Titan">Titan Only</option>
            <option value="Biloxi">Biloxi Only</option>
          </select>
        </div>
      </div>
      
      <div style={{ 
        width: '300px', 
        padding: '20px', 
        backgroundColor: '#f8f9fa', 
        borderLeft: '1px solid #e9ecef',
        overflowY: 'auto'
      }}>
        <h3 style={{ marginTop: 0, color: '#2d3748', fontSize: '18px' }}>
          Advanced Blueberry Planner
        </h3>
        
        {/* Plant calculation controls */}
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#4a5568' }}>
            Total Plants: {totalPlants}
          </label>
          <input
            type="range"
            min="50"
            max="200"
            value={totalPlants}
            onChange={(e) => setTotalPlants(parseInt(e.target.value))}
            style={{ width: '100%', marginBottom: '10px' }}
          />
          
          <div style={{ fontSize: '14px', color: '#718096', marginBottom: '10px' }}>
            Layout: {rows} rows × {cols} columns
          </div>
        </div>

        {/* Variety statistics */}
        <div style={{ 
          marginBottom: '20px',
          padding: '10px',
          backgroundColor: '#e2e8f0',
          borderRadius: '6px'
        }}>
          <div style={{ fontWeight: '600', marginBottom: '8px' }}>Variety Distribution:</div>
          <div style={{ fontSize: '14px' }}>
            🌿 Titan: {titanCount} plants ({Math.round((titanCount / totalPlants) * 100)}%)
          </div>
          <div style={{ fontSize: '14px' }}>
            🫐 Biloxi: {biloxiCount} plants ({Math.round((biloxiCount / totalPlants) * 100)}%)
          </div>
        </div>

        {/* Layer controls */}
        <div style={{ marginBottom: '20px' }}>
          <div style={{ fontWeight: '600', marginBottom: '10px', color: '#4a5568' }}>
            Layer Control:
          </div>
          {Object.entries(layers).map(([key, value]) => (
            <label key={key} style={{ display: 'block', marginBottom: '8px', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={value}
                onChange={() => toggleLayer(key)}
                style={{ marginRight: '8px' }}
              />
              {key.charAt(0).toUpperCase() + key.slice(1)}
            </label>
          ))}
        </div>

        {/* Label controls */}
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={showLabels}
              onChange={(e) => setShowLabels(e.target.checked)}
              style={{ marginRight: '8px' }}
            />
            <span style={{ fontWeight: '600', color: '#4a5568' }}>Show Plant IDs</span>
          </label>
        </div>
        
        <div style={{ 
          marginTop: '20px', 
          padding: '10px', 
          backgroundColor: '#f7fafc', 
          borderRadius: '6px',
          fontSize: '12px',
          color: '#718096'
        }}>
          <strong>Controls:</strong><br />
          • Drag to rotate view<br />
          • Scroll to zoom<br />
          • Use filters and layers for analysis<br />
          • Export snapshots for documentation
        </div>
      </div>
    </div>
  );
}