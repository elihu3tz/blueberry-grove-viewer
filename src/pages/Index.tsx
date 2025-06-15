
import React, { useState } from 'react';
import BlueberryGreenhouse from '@/components/BlueberryGreenhouse';
import CSVUploader from '@/components/CSVUploader';
import { Leaf, BarChart3, Upload } from 'lucide-react';

interface PlantData {
  id: string;
  x: number;
  y: number;
  z: number;
  health: number;
  berryCount: number;
  plantHeight: number;
}

const Index = () => {
  const [plantsData, setPlantsData] = useState<PlantData[]>([]);
  const [showUploader, setShowUploader] = useState(true);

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
            <div className="w-full max-w-4xl">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Welcome to Your Digital Greenhouse
                </h2>
                <p className="text-lg text-gray-600 mb-8">
                  Upload your plant data CSV file to visualize your blueberry greenhouse in stunning 3D
                </p>
              </div>
              
              <CSVUploader onDataLoaded={handleDataLoaded} />
              
              <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div className="p-6 bg-white rounded-lg shadow-sm">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Upload className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Upload CSV Data</h3>
                  <p className="text-sm text-gray-600">
                    Import your plant coordinates, health metrics, and berry counts
                  </p>
                </div>
                
                <div className="p-6 bg-white rounded-lg shadow-sm">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Leaf className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Interactive 3D View</h3>
                  <p className="text-sm text-gray-600">
                    Navigate through your greenhouse with intuitive camera controls
                  </p>
                </div>
                
                <div className="p-6 bg-white rounded-lg shadow-sm">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <BarChart3 className="w-6 h-6 text-purple-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Plant Analytics</h3>
                  <p className="text-sm text-gray-600">
                    Hover over plants to see detailed health and productivity data
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="h-[calc(100vh-100px)]">
            <BlueberryGreenhouse plantsData={plantsData} />
          </div>
        )}
      </main>
    </div>
  );
};

export default Index;
