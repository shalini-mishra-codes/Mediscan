import React, { useState, useRef } from 'react';
import { Search, Camera, Upload, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SearchBox: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const navigate = useNavigate();

  const popularMedicines = [
    'Paracetamol', 'Aspirin', 'Ibuprofen', 'Amoxicillin', 'Cetirizine',
    'Omeprazole', 'Metformin', 'Atorvastatin', 'Amlodipine', 'Losartan'
  ];

  const suggestions = popularMedicines.filter(medicine =>
    medicine.toLowerCase().includes(searchTerm.toLowerCase())
  ).slice(0, 5);

  const handleSearch = (medicineName?: string) => {
    const searchQuery = medicineName || searchTerm;
    if (searchQuery.trim()) {
      // Check if medicine exists (simulate database check)
      const exists = popularMedicines.some(med => 
        med.toLowerCase() === searchQuery.toLowerCase()
      );
      
      if (exists) {
        navigate('/medicine-result', { state: { medicineName: searchQuery } });
      } else {
        navigate('/not-found', { state: { searchTerm: searchQuery } });
      }
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Simulate image processing
      setTimeout(() => {
        navigate('/medicine-result', { state: { medicineName: 'Paracetamol', fromImage: true } });
      }, 2000);
    }
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      setCameraStream(stream);
      setShowCamera(true);
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (error) {
      console.error('Error accessing camera:', error);
      alert('Unable to access camera. Please ensure camera permissions are granted.');
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && cameraStream) {
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d');
      
      if (context) {
        canvas.width = videoRef.current.videoWidth;
        canvas.height = videoRef.current.videoHeight;
        context.drawImage(videoRef.current, 0, 0);
        
        // Simulate image processing
        stopCamera();
        setTimeout(() => {
          navigate('/medicine-result', { state: { medicineName: 'Aspirin', fromCamera: true } });
        }, 2000);
      }
    }
  };

  const stopCamera = () => {
    if (cameraStream) {
      cameraStream.getTracks().forEach(track => track.stop());
      setCameraStream(null);
      setShowCamera(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Camera Modal */}
      {showCamera && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Take Photo</h3>
              <button onClick={stopCamera} className="text-gray-500 hover:text-gray-700">
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <div className="mb-4">
              <video
                ref={videoRef}
                autoPlay
                className="w-full h-64 bg-gray-200 rounded-lg object-cover"
              />
            </div>
            
            <div className="flex space-x-3">
              <button
                onClick={capturePhoto}
                className="flex-1 bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors"
              >
                Capture
              </button>
              <button
                onClick={stopCamera}
                className="flex-1 bg-gray-500 text-white py-2 px-4 rounded-lg hover:bg-gray-600 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Search Input */}
      <div className="relative">
        <div className="glass-morphism p-6 rounded-2xl shadow-xl fade-in">
          <div className="relative mb-4">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setShowSuggestions(true);
              }}
              onFocus={() => setShowSuggestions(true)}
              placeholder="Type medicine name..."
              className="w-full pl-12 pr-4 py-4 text-lg border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none transition-all duration-300 bg-white/80"
            />
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3">
            <button
              onClick={() => handleSearch()}
              className="flex-1 medical-gradient text-white py-3 px-6 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300"
            >
              <Search className="h-5 w-5 inline mr-2" />
              Search Medicine
            </button>
            
            <button
              onClick={() => fileInputRef.current?.click()}
              className="px-4 py-3 bg-purple-500 text-white rounded-xl hover:bg-purple-600 hover:shadow-lg transform hover:scale-105 transition-all duration-300"
              title="Upload Image"
            >
              <Upload className="h-5 w-5" />
            </button>
            
            <button
              onClick={startCamera}
              className="px-4 py-3 bg-green-500 text-white rounded-xl hover:bg-green-600 hover:shadow-lg transform hover:scale-105 transition-all duration-300"
              title="Take Photo"
            >
              <Camera className="h-5 w-5" />
            </button>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            className="hidden"
          />
        </div>

        {/* Suggestions Dropdown */}
        {showSuggestions && (searchTerm || suggestions.length > 0) && (
          <div className="absolute top-full left-0 right-0 mt-2 glass-morphism rounded-xl shadow-xl z-10 slide-in">
            {searchTerm && suggestions.length > 0 && (
              <div className="p-3 border-b border-gray-200">
                <h4 className="text-sm font-semibold text-gray-700 mb-2">Suggestions</h4>
                {suggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setSearchTerm(suggestion);
                      setShowSuggestions(false);
                      handleSearch(suggestion);
                    }}
                    className="block w-full text-left px-3 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Popular Medicines */}
      <div className="mt-8 fade-in">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Popular Medicines</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {popularMedicines.slice(0, 10).map((medicine, index) => (
            <button
              key={index}
              onClick={() => handleSearch(medicine)}
              className="glass-morphism p-3 rounded-lg text-sm font-medium text-gray-700 hover:shadow-lg hover:scale-105 transition-all duration-300 hover:bg-blue-50 hover:text-blue-600"
            >
              {medicine}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SearchBox;