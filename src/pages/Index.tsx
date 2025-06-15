
import React, { useState } from "react";
import EnhancedBlueberryDemo from "../components/EnhancedBlueberryDemo";
import { Grid3X3, Upload, Camera, BarChart3 } from "lucide-react";

const Index = () => {
  const [showGrid, setShowGrid] = useState(false);

  const handleExportPNG = () => {
    // Placeholder for PNG export functionality
    alert("PNG export functionality would be implemented here!");
  };

  const handleUploadCSV = () => {
    // Placeholder for CSV upload functionality
    alert("CSV upload functionality would be implemented here!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-green-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-green-600 p-2 rounded-lg">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  🫐 Enhanced Blueberry Greenhouse Viewer
                </h1>
                <p className="text-sm text-gray-600">
                  Interactive 3D visualization with plant varieties and sensor data
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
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
                onClick={handleUploadCSV}
                className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <Upload className="w-4 h-4" />
                <span>Upload CSV</span>
              </button>
              
              <button
                onClick={handleExportPNG}
                className="flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
              >
                <Camera className="w-4 h-4" />
                <span>Export PNG</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="h-[calc(100vh-100px)]">
        <EnhancedBlueberryDemo showGrid={showGrid} />
      </main>
    </div>
  );
};

export default Index;
