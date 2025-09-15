import React, { useState, useRef, useEffect } from 'react';
import { Camera, Upload, Zap, AlertCircle } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import BarcodeScanner from './BarcodeScanner';

function ScannerView({ onScanComplete }) {
  const [scanMode, setScanMode] = useState('barcode'); // 'barcode' or 'photo'
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState(null);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);
  const { state, dispatch } = useAppContext();

  const handleBarcodeDetected = (code) => {
    if (code && !scanResult) {
      setScanResult(code);
      setIsScanning(false);
      processScannedItem(code, 'barcode');
    }
  };

  const handlePhotoUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      // Simulate photo processing
      const mockBarcode = '012345678901'; // Mock barcode from photo
      setScanResult(mockBarcode);
      processScannedItem(mockBarcode, 'photo');
    }
  };

  const processScannedItem = async (code, method) => {
    try {
      setError(null);
      
      // Mock API call to identify product
      const mockProduct = {
        id: code,
        name: 'Original Potato Chips',
        brand: 'Chips Brand',
        barcode: code,
        imageURL: '/api/placeholder/200/200',
        nutritionalInfo: {
          calories: 150,
          sugar: 1,
          fat: 10,
          fiber: 2,
          sodium: 180,
          protein: 2,
        },
        ingredients: ['Potatoes', 'Vegetable Oil', 'Salt'],
      };

      // Add to scan history
      const scanEntry = {
        id: Date.now(),
        scannedItem: mockProduct,
        timestamp: new Date().toISOString(),
        method,
      };

      dispatch({ type: 'SET_CURRENT_SCAN', payload: scanEntry });
      dispatch({ type: 'ADD_TO_SCAN_HISTORY', payload: scanEntry });

      // Generate mock recommendations
      const mockRecommendations = [
        {
          id: 'rec1',
          name: 'Baked Sweet Potato Chips',
          brand: 'Healthy Choice',
          imageURL: '/api/placeholder/200/200',
          nutritionalInfo: {
            calories: 120,
            sugar: 7,
            fat: 3,
            fiber: 3,
            sodium: 100,
            protein: 2,
          },
          healthScore: 85,
          improvements: ['50% less fat', '44% less sodium', '50% more fiber'],
          price: '$3.99',
          available: true,
        },
        {
          id: 'rec2',
          name: 'Air-Popped Popcorn',
          brand: 'Natural Snacks',
          imageURL: '/api/placeholder/200/200',
          nutritionalInfo: {
            calories: 100,
            sugar: 0,
            fat: 1,
            fiber: 4,
            sodium: 80,
            protein: 3,
          },
          healthScore: 92,
          improvements: ['90% less fat', '55% less sodium', '100% more fiber'],
          price: '$2.99',
          available: true,
        },
      ];

      dispatch({ type: 'SET_RECOMMENDATIONS', payload: mockRecommendations });
      
      setTimeout(() => {
        onScanComplete();
      }, 500);

    } catch (err) {
      setError('Failed to identify product. Please try again.');
      setScanResult(null);
    }
  };

  const resetScanner = () => {
    setScanResult(null);
    setError(null);
    setIsScanning(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-textPrimary">Scan Your Snack</h2>
        <p className="text-textSecondary">Find healthier alternatives instantly</p>
      </div>

      {/* Scan Mode Toggle */}
      <div className="flex bg-gray-100 rounded-lg p-1 mx-auto max-w-xs">
        <button
          onClick={() => setScanMode('barcode')}
          className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
            scanMode === 'barcode'
              ? 'bg-surface text-textPrimary shadow-sm'
              : 'text-textSecondary'
          }`}
        >
          Barcode
        </button>
        <button
          onClick={() => setScanMode('photo')}
          className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
            scanMode === 'photo'
              ? 'bg-surface text-textPrimary shadow-sm'
              : 'text-textSecondary'
          }`}
        >
          Photo
        </button>
      </div>

      {/* Scanner Area */}
      <div className="bg-surface rounded-lg shadow-card overflow-hidden">
        {scanMode === 'barcode' ? (
          <div className="space-y-4 p-6">
            {!isScanning && !scanResult ? (
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <Camera className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-textPrimary mb-2">Scan Barcode</h3>
                  <p className="text-textSecondary text-sm">Point your camera at the barcode</p>
                </div>
                <button
                  onClick={() => setIsScanning(true)}
                  className="bg-primary text-white py-3 px-8 rounded-lg font-medium hover:bg-primary/90 transition-colors"
                >
                  Start Scanning
                </button>
              </div>
            ) : isScanning ? (
              <BarcodeScanner 
                onDetected={handleBarcodeDetected}
                onError={(err) => setError(err)}
              />
            ) : (
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                  <Zap className="w-8 h-8 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-textPrimary mb-2">Scan Complete!</h3>
                  <p className="text-textSecondary text-sm">Barcode: {scanResult}</p>
                </div>
                <button
                  onClick={resetScanner}
                  className="text-primary font-medium hover:text-primary/80 transition-colors"
                >
                  Scan Another
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-4 p-6">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                <Upload className="w-8 h-8 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-textPrimary mb-2">Upload Photo</h3>
                <p className="text-textSecondary text-sm">Take or upload a clear photo of the package</p>
              </div>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="bg-accent text-white py-3 px-8 rounded-lg font-medium hover:bg-accent/90 transition-colors"
              >
                Choose Photo
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                onChange={handlePhotoUpload}
                className="hidden"
              />
            </div>
          </div>
        )}
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center space-x-3">
          <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
          <p className="text-red-700 text-sm">{error}</p>
        </div>
      )}

      {/* Recent Scans */}
      {state.user.scanHistory.length > 0 && (
        <div className="space-y-4">
          <h3 className="font-semibold text-textPrimary">Recent Scans</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {state.user.scanHistory.slice(0, 4).map((scan) => (
              <div key={scan.id} className="bg-surface rounded-lg p-4 shadow-card">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                    <Camera className="w-6 h-6 text-gray-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-textPrimary truncate">
                      {scan.scannedItem.name}
                    </h4>
                    <p className="text-sm text-textSecondary">
                      {new Date(scan.timestamp).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default ScannerView;