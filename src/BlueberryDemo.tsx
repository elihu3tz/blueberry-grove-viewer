
import React, { useState } from 'react';
import BlueberryGreenhouseViewer from './BlueberryGreenhouseViewer';
import CSVUploader from './components/CSVUploader';
import { Leaf, BarChart3, Upload, Grid3X3 } from 'lucide-react';

interface PlantData {
  id: string;
  x: number;
  y: number;
  z: number;
  health: number;
  berryCount: number;
  plantHeight: number;
}

const BlueberryDemo: React.FC = () => {
  const [plantsData, setPlantsData] = useState<PlantData[]>([]);
  const [showUploader, setShowUploader] = useState(true);
  const [showGrid, setShowGrid] = useState(false);

  const handleDataLoaded = (data: PlantData[]) => {
    setPlantsData(data);
    setShowUploader(false);
  };

  const resetViewer = () => {
    setPlantsData([]);
    setShowUploader(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-green-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-green-600 p-2 rounded-lg">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Blueberry Greenhouse Viewer
                </h1>
                <p className="text-sm text-gray-600">
                  Interactive 3D visualization of your blueberry plants
                </p>
              </div>
            </div>
            
            {!showUploader && (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <BarChart3 className="w-4 h-4" />
                  <span>{plantsData.length} plants loaded</span>
                </div>
                <button
                  onClick={() => setShowGrid(!showGrid)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                    showGrid 
                      ? 'bg-blue-600 text-white hover:bg-blue-700' 
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  <Grid3X3 className="w-4 h-4" />
                  <span>Grid</span>
                </button>
                <button
                  onClick={resetViewer}
                  className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  <Upload className="w-4 h-4" />
                  <span>Load New Data</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {showUploader ? (
          <div className="min-h-[calc(100vh-100px)] flex items-center justify-center p-8">
            <CSVUploader onDataLoaded={handleDataLoaded} />
          </div>
        ) : (
          <div className="h-[calc(100vh-100px)]">
            <BlueberryGreenhouseViewer 
              plantsData={plantsData} 
              showGrid={showGrid}
            />
          </div>
        )}
      </main>
    </div>
  );
};

export default BlueberryDemo;
