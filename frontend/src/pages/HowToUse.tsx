import React from 'react';
import { Search, Camera, Upload, Download, Share2, Globe, Smartphone, Monitor } from 'lucide-react';

const HowToUse: React.FC = () => {

  const steps = [
    {
      icon: <Search className="h-8 w-8" />,
      title: 'Type Medicine Name',
      description: 'Enter the medicine name in the search box. Our smart suggestions will help you find the right medicine quickly.',
      image: 'https://images.pexels.com/photos/4386464/pexels-photo-4386464.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      icon: <Upload className="h-8 w-8" />,
      title: 'Upload Medicine Image',
      description: 'Take a photo of your medicine package or upload an existing image from your device for instant recognition.',
      image: 'https://images.pexels.com/photos/3683074/pexels-photo-3683074.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      icon: <Camera className="h-8 w-8" />,
      title: 'Use Camera Feature',
      description: 'Click the camera button to take a live photo of your medicine. Our AI will identify it in seconds.',
      image: 'https://images.pexels.com/photos/4386370/pexels-photo-4386370.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: 'Choose Your Language',
      description: 'Select from 7 Indian languages including Hindi, Bengali, Telugu, Tamil, Marathi, Gujarati, and English.',
      image: 'https://images.pexels.com/photos/1261427/pexels-photo-1261427.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      icon: <Download className="h-8 w-8" />,
      title: 'Download Information',
      description: 'Save medicine details as a text file for offline access and future reference.',
      image: 'https://images.pexels.com/photos/4386465/pexels-photo-4386465.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      icon: <Share2 className="h-8 w-8" />,
      title: 'Share with Family',
      description: 'Share medicine information with family members, caregivers, or healthcare providers easily.',
      image: 'https://images.pexels.com/photos/4386293/pexels-photo-4386293.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
  ];

  const tips = [
    {
      title: 'Clear Images Work Best',
      description: 'Ensure good lighting and clear visibility of medicine text for better recognition accuracy.',
    },
    {
      title: 'Check Multiple Sources',
      description: 'While our information is accurate, always cross-verify important details with healthcare professionals.',
    },
    {
      title: 'Keep Information Updated',
      description: 'Medicine information can change. Always check for the most recent updates when needed.',
    },
    {
      title: 'Use Age-Specific Dosages',
      description: 'Pay attention to age-specific dosage recommendations for safe medication use.',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 fade-in">
            How to Use{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              MediScan
            </span>
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 fade-in">
            Get started with MediScan in just a few simple steps. 
            Find comprehensive medicine information quickly and easily.
          </p>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12 fade-in">
            Step-by-Step Guide
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {steps.map((step, index) => (
              <div
                key={index}
                className="flex items-start space-x-6 glass-morphism p-6 rounded-2xl hover-scale slide-in"
              >
                <div className="flex-shrink-0">
                  <div className="medical-gradient w-16 h-16 rounded-full flex items-center justify-center text-white">
                    {step.icon}
                  </div>
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-3">
                    <span className="bg-blue-100 text-blue-600 text-sm font-semibold px-3 py-1 rounded-full">
                      Step {index + 1}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {step.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4">
                    {step.description}
                  </p>
                  
                  <img
                    src={step.image}
                    alt={step.title}
                    className="w-full h-32 object-cover rounded-lg shadow-md"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Overview */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12 fade-in">
            What You'll Get
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="glass-morphism p-6 rounded-2xl text-center hover-scale">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Medicine Details
              </h3>
              <p className="text-gray-600 text-sm">
                Complete information about composition, uses, and manufacturer details
              </p>
            </div>
            
            <div className="glass-morphism p-6 rounded-2xl text-center hover-scale">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Monitor className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Dosage Information
              </h3>
              <p className="text-gray-600 text-sm">
                Age-specific dosage recommendations for safe medication use
              </p>
            </div>
            
            <div className="glass-morphism p-6 rounded-2xl text-center hover-scale">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Smartphone className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Side Effects
              </h3>
              <p className="text-gray-600 text-sm">
                Comprehensive list of potential side effects and precautions
              </p>
            </div>
            
            <div className="glass-morphism p-6 rounded-2xl text-center hover-scale">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="h-6 w-6 text-orange-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Benefits
              </h3>
              <p className="text-gray-600 text-sm">
                Detailed benefits and therapeutic uses of the medicine
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tips Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12 fade-in">
            Pro Tips for Best Results
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {tips.map((tip, index) => (
              <div
                key={index}
                className="glass-morphism p-6 rounded-2xl hover-scale slide-in"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  💡 {tip.title}
                </h3>
                <p className="text-gray-600">
                  {tip.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Device Compatibility */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 fade-in">
            Works on All Devices
          </h2>
          
          <div className="flex justify-center items-center space-x-12 mb-8">
            <div className="text-center">
              <Smartphone className="h-16 w-16 text-blue-500 mx-auto mb-2" />
              <p className="text-gray-600 font-medium">Mobile</p>
            </div>
            <div className="text-center">
              <Monitor className="h-16 w-16 text-purple-500 mx-auto mb-2" />
              <p className="text-gray-600 font-medium">Desktop</p>
            </div>
            <div className="text-center">
              <Monitor className="h-16 w-16 text-green-500 mx-auto mb-2" />
              <p className="text-gray-600 font-medium">Tablet</p>
            </div>
          </div>
          
          <p className="text-lg text-gray-600">
            Access MediScan from any device with an internet connection. 
            No downloads or installations required!
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <div className="glass-morphism rounded-2xl p-8 bounce-in">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Try MediScan now and experience the easiest way to get medicine information
            </p>
            <a
              href="/"
              className="inline-flex items-center space-x-2 medical-gradient text-white py-4 px-8 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300"
            >
              <Search className="h-5 w-5" />
              <span>Start Searching Medicines</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HowToUse;