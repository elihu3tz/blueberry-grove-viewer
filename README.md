# 🍇 Blueberry Greenhouse Viewer

An interactive 3D visualization tool for designing and exploring a modular blueberry greenhouse. This project combines agricultural data with rich 3D rendering to simulate real-world planting layouts and sensor data using modern web technologies.

---

## 🚀 Features

- 📊 CSV-based layout parsing (supports 10×20 greenhouse grid)
- 🫐 Dynamic rendering of Blueberry plants (Titan / Biloxi)
- 🪴 Modular 3D components: pots, plants, drippers, tiles
- 🌿 Soil and gravel tiles for realistic ground segmentation
- 🧠 Hover/click interactions to reveal sensor data
- 💡 Ambient + directional lighting and shadow mapping
- 📁 Upload/replace CSV functionality
- 📸 Export to PNG (planned)
- 🌐 Fully implemented with React + Three.js (@react-three/fiber)

---

## 🧱 Folder Structure

```
src/
├── components/
│   ├── BlueberryPlant.tsx
│   ├── PlantPot.tsx
│   ├── GroundTile.tsx
│   ├── PathTile.tsx
│   ├── SensorLabel.tsx
│   ├── PlantLabel.tsx
│   ├── GridOverlay.tsx
│   ├── GreenhouseDoor.tsx
│   └── IrrigationControl.tsx
├── BlueberryGrid.tsx
├── BlueberryGridFromCSV.tsx
├── GreenhouseScene.tsx
├── BlueberryDemo.tsx
├── index.ts
└── greenhouse_viewer_styles.css
```

---

## 📦 Assets

- `Blueberry_Grid_10x20.csv` – Sample grid with `shrub_pot_drip`, `tile_soil`, `tile_gravel`
- `blueberry_viewer_assets.zip` – Sprite images and textures

---

## 🛠️ Tech Stack

- React + TypeScript
- @react-three/fiber
- Drei helpers
- Vite build tool
- Lovable / GitHub integration

---

## 🧪 To Run Locally

```bash
git clone https://github.com/your-user/blueberry-greenhouse-viewer
cd blueberry-greenhouse-viewer
npm install
npm run dev
```

---

## 🧭 Roadmap

- [x] CSV → 3D Layout parser
- [x] Plant labeling + sensor data mock
- [ ] CSV upload + export PNG
- [ ] Filter by variety / moisture / zone
- [ ] Add irrigation simulation layer

---

## 🙌 Credits

Created using 💙 Lovable AI + 🍇 precision farming data

> Visualization by [@elihu3tz](https://github.com/elihu3tz)