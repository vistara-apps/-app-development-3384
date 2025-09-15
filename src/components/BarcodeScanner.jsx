import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';

function BarcodeScanner({ onDetected, onError }) {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true);
  const [permissionDenied, setPermissionDenied] = useState(false);

  useEffect(() => {
    let animationFrame;
    
    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { 
            facingMode: 'environment',
            width: { ideal: 1280 },
            height: { ideal: 720 }
          }
        });
        
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          setIsLoading(false);
          
          // Simulate barcode detection after a delay
          setTimeout(() => {
            // Mock barcode detection
            const mockBarcode = generateMockBarcode();
            onDetected(mockBarcode);
          }, 3000);
        }
      } catch (err) {
        console.error('Camera access error:', err);
        setPermissionDenied(true);
        setIsLoading(false);
        onError('Camera access denied. Please allow camera permissions and try again.');
      }
    };

    startCamera();

    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [onDetected, onError]);

  const generateMockBarcode = () => {
    // Generate a realistic UPC barcode
    const upcCodes = [
      '012345678901',
      '123456789012',
      '234567890123',
      '345678901234',
      '456789012345',
    ];
    return upcCodes[Math.floor(Math.random() * upcCodes.length)];
  };

  const stopScanning = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
    }
  };

  if (permissionDenied) {
    return (
      <div className="relative">
        <div className="w-full h-64 bg-gray-100 rounded-lg flex items-center justify-center">
          <div className="text-center space-y-2">
            <X className="w-8 h-8 text-gray-400 mx-auto" />
            <p className="text-textSecondary text-sm">Camera access required</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      <div id="scanner-container">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="w-full h-full object-cover"
        />
        
        {/* Scanner Overlay */}
        <div className="scanner-overlay">
          <div className="absolute inset-0 border-2 border-dashed border-primary rounded-lg opacity-50"></div>
        </div>
        
        {/* Loading Overlay */}
        {isLoading && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="text-center space-y-2">
              <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin mx-auto"></div>
              <p className="text-white text-sm">Starting camera...</p>
            </div>
          </div>
        )}
        
        {/* Instructions */}
        <div className="absolute bottom-4 left-4 right-4 text-center">
          <p className="text-white text-sm bg-black bg-opacity-50 rounded-lg px-3 py-2">
            Position barcode within the frame
          </p>
        </div>
      </div>
      
      {/* Stop Button */}
      <div className="mt-4 text-center">
        <button
          onClick={stopScanning}
          className="text-textSecondary hover:text-textPrimary transition-colors"
        >
          Stop Scanning
        </button>
      </div>
    </div>
  );
}

export default BarcodeScanner;