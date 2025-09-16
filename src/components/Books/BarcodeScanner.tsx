import React, { useRef, useEffect, useState } from 'react';
import Quagga from 'quagga';
import { Camera, X, Scan } from 'lucide-react';

interface BarcodeScannerProps {
  onScan: (barcode: string) => void;
  onClose: () => void;
  isOpen: boolean;
}

const BarcodeScanner: React.FC<BarcodeScannerProps> = ({ onScan, onClose, isOpen }) => {
  const scannerRef = useRef<HTMLDivElement>(null);
  const [isInitialized, setIsInitialized] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen && scannerRef.current && !isInitialized) {
      initializeScanner();
    }

    return () => {
      if (isInitialized) {
        Quagga.stop();
        setIsInitialized(false);
      }
    };
  }, [isOpen, isInitialized]);

  const initializeScanner = async () => {
    try {
      setError(null);
      
      // Ensure the DOM element exists before initializing
      if (!scannerRef.current) {
        throw new Error('Scanner target element not found');
      }
      
      await Quagga.init({
        inputStream: {
          name: "Live",
          type: "LiveStream",
          target: scannerRef.current,
          constraints: {
            width: 640,
            height: 480,
            facingMode: "environment" // Use back camera on mobile
          }
        },
        decoder: {
          readers: [
            "ean_reader",
            "ean_8_reader",
            "code_128_reader",
            "code_39_reader",
            "code_39_vin_reader",
            "codabar_reader",
            "upc_reader",
            "upc_e_reader",
            "i2of5_reader"
          ]
        },
        locate: true,
        locator: {
          halfSample: true,
          patchSize: "medium"
        },
        debug: {
          drawBoundingBox: true,
          showFrequency: false,
          drawScanline: true,
          showPattern: false
        }
      });

      Quagga.start();
      setIsInitialized(true);

      // Listen for successful scans
      Quagga.onDetected((result) => {
        const code = result.codeResult.code;
        if (code && code.length >= 10) { // Basic validation for ISBN length
          onScan(code);
          handleClose();
        }
      });

    } catch (err) {
      console.error('Failed to initialize barcode scanner:', err);
      setError('Failed to initialize scanner. Please ensure camera permissions are granted and try again.');
    }
  };

  const handleClose = () => {
    if (isInitialized) {
      Quagga.stop();
      setIsInitialized(false);
    }
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4">
        <div className="flex justify-between items-center px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-800 flex items-center">
            <Scan size={20} className="mr-2" />
            Scan Book Barcode
          </h3>
          <button 
            onClick={handleClose}
            className="text-gray-400 hover:text-gray-500"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6">
          {error ? (
            <div className="text-center py-8">
              <div className="text-red-600 mb-4">
                <Camera size={48} className="mx-auto mb-2" />
                <p className="font-medium">Camera Access Error</p>
              </div>
              <p className="text-gray-600 mb-4">{error}</p>
              <button
                onClick={() => {
                  setError(null);
                  initializeScanner();
                }}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Try Again
              </button>
            </div>
          ) : (
            <>
              <div 
                ref={scannerRef}
                id="barcode-scanner-target"
                className="relative bg-black rounded-lg overflow-hidden"
                style={{ height: '400px' }}
              >
                {!isInitialized && (
                  <div className="absolute inset-0 flex items-center justify-center text-white">
                    <div className="text-center">
                      <Camera size={48} className="mx-auto mb-2 animate-pulse" />
                      <p>Initializing camera...</p>
                    </div>
                  </div>
                )}
              </div>
              
              <div className="mt-4 text-center">
                <p className="text-gray-600 text-sm">
                  Position the book's barcode within the camera view. The scanner will automatically detect and read the barcode.
                </p>
              </div>
            </>
          )}
        </div>

        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-end">
          <button
            onClick={handleClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default BarcodeScanner;