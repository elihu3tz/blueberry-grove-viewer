
import React, { useCallback, useState } from 'react';
import { Upload, FileText, AlertCircle } from 'lucide-react';

interface PlantData {
  id: string;
  x: number;
  y: number;
  z: number;
  health: number;
  berryCount: number;
  plantHeight: number;
}

interface CSVUploaderProps {
  onDataLoaded: (data: PlantData[]) => void;
}

const CSVUploader: React.FC<CSVUploaderProps> = ({ onDataLoaded }) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const parseCSV = useCallback((csvText: string): PlantData[] => {
    const lines = csvText.trim().split('\n');
    const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
    
    // Check for required headers
    const requiredHeaders = ['id', 'x', 'y', 'z', 'health', 'berrycount', 'plantheight'];
    const missingHeaders = requiredHeaders.filter(header => 
      !headers.some(h => h.includes(header.replace('count', '').replace('height', '')))
    );
    
    if (missingHeaders.length > 0) {
      throw new Error(`Missing required columns: ${missingHeaders.join(', ')}`);
    }

    const data: PlantData[] = [];
    
    for (let i = 1; i < lines.length; i++) {
      const values = lines[i].split(',').map(v => v.trim());
      
      if (values.length !== headers.length) {
        console.warn(`Skipping row ${i + 1}: column count mismatch`);
        continue;
      }

      try {
        const plant: PlantData = {
          id: values[headers.findIndex(h => h.includes('id'))] || `plant_${i}`,
          x: parseFloat(values[headers.findIndex(h => h.includes('x'))]) || 0,
          y: parseFloat(values[headers.findIndex(h => h.includes('y'))]) || 0,
          z: parseFloat(values[headers.findIndex(h => h.includes('z'))]) || 0,
          health: Math.min(100, Math.max(0, parseFloat(values[headers.findIndex(h => h.includes('health'))]) || 0)),
          berryCount: Math.max(0, parseInt(values[headers.findIndex(h => h.includes('berry') || h.includes('count'))]) || 0),
          plantHeight: Math.max(0.1, parseFloat(values[headers.findIndex(h => h.includes('height'))]) || 1)
        };
        
        data.push(plant);
      } catch (err) {
        console.warn(`Skipping row ${i + 1}: parsing error`, err);
      }
    }
    
    return data;
  }, []);

  const handleFile = useCallback(async (file: File) => {
    setIsProcessing(true);
    setError(null);
    
    try {
      if (!file.name.toLowerCase().endsWith('.csv')) {
        throw new Error('Please upload a CSV file');
      }

      const text = await file.text();
      const data = parseCSV(text);
      
      if (data.length === 0) {
        throw new Error('No valid plant data found in CSV');
      }

      onDataLoaded(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to process file');
    } finally {
      setIsProcessing(false);
    }
  }, [parseCSV, onDataLoaded]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = Array.from(e.dataTransfer.files);
    const csvFile = files.find(file => file.name.toLowerCase().endsWith('.csv'));
    
    if (csvFile) {
      handleFile(csvFile);
    } else {
      setError('Please drop a CSV file');
    }
  }, [handleFile]);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFile(file);
    }
  }, [handleFile]);

  const generateSampleData = useCallback(() => {
    const sampleData: PlantData[] = [];
    
    for (let i = 0; i < 20; i++) {
      sampleData.push({
        id: `plant_${i + 1}`,
        x: (Math.random() - 0.5) * 18,
        y: 0,
        z: (Math.random() - 0.5) * 8,
        health: Math.floor(Math.random() * 40) + 60,
        berryCount: Math.floor(Math.random() * 15) + 5,
        plantHeight: Math.random() * 1.5 + 0.5
      });
    }
    
    onDataLoaded(sampleData);
  }, [onDataLoaded]);

  return (
    <div className="w-full max-w-2xl mx-auto p-6">
      <div
        className={`
          border-2 border-dashed rounded-lg p-8 text-center transition-all duration-200
          ${isDragOver 
            ? 'border-green-500 bg-green-50' 
            : 'border-gray-300 hover:border-green-400 hover:bg-gray-50'
          }
        `}
        onDrop={handleDrop}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragOver(true);
        }}
        onDragLeave={() => setIsDragOver(false)}
      >
        <div className="space-y-4">
          <div className="flex justify-center">
            <Upload className="w-12 h-12 text-gray-400" />
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Upload Plant Data CSV
            </h3>
            <p className="text-gray-600 mb-4">
              Drop your CSV file here or click to browse
            </p>
            
            <input
              type="file"
              accept=".csv"
              onChange={handleFileInput}
              className="hidden"
              id="csv-upload"
            />
            <label
              htmlFor="csv-upload"
              className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 cursor-pointer transition-colors"
            >
              <FileText className="w-4 h-4 mr-2" />
              Choose File
            </label>
          </div>

          <div className="text-sm text-gray-500">
            <p>Expected CSV format:</p>
            <code className="bg-gray-100 px-2 py-1 rounded text-xs">
              id,x,y,z,health,berryCount,plantHeight
            </code>
          </div>

          <button
            onClick={generateSampleData}
            className="text-blue-600 hover:text-blue-800 underline text-sm"
          >
            Or try with sample data
          </button>
        </div>
      </div>

      {error && (
        <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center">
          <AlertCircle className="w-5 h-5 text-red-500 mr-2" />
          <span className="text-red-700">{error}</span>
        </div>
      )}

      {isProcessing && (
        <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg text-center">
          <div className="text-blue-700">Processing CSV file...</div>
        </div>
      )}
    </div>
  );
};

export default CSVUploader;
