import React from 'react';
import { Heart, Shield, Zap, Users } from 'lucide-react';
import SearchBox from '../components/SearchBox';

const Home: React.FC = () => {

  const features = [
    {
      icon: <Heart className="h-8 w-8" />,
      title: 'Instant Medicine Info',
      description: 'Get comprehensive medicine information instantly with image recognition',
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: 'Safety First',
      description: 'Know dosages, side effects, and safety precautions for all medications',
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: 'Multi-Language',
      description: 'Available in 7 Indian languages for better accessibility',
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: 'Age-Specific',
      description: 'Get age-appropriate dosage information for all family members',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 fade-in">
            Your{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Health
            </span>{' '}
            Companion
          </h1>
          
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto fade-in">
            Discover comprehensive medicine information with just a search, photo, or upload. 
            Get dosage info, benefits, and safety guidelines in your preferred language.
          </p>

          <div className="mb-16 bounce-in">
            <SearchBox />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12 fade-in">
            Why Choose MediScan?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="glass-morphism p-6 rounded-2xl hover-scale text-center"
              >
                <div className="medical-gradient w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-white">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="fade-in">
              <div className="text-4xl font-bold text-blue-600 mb-2">10,000+</div>
              <div className="text-gray-600">Medicines in Database</div>
            </div>
            <div className="fade-in">
              <div className="text-4xl font-bold text-purple-600 mb-2">7</div>
              <div className="text-gray-600">Indian Languages</div>
            </div>
            <div className="fade-in">
              <div className="text-4xl font-bold text-green-600 mb-2">100%</div>
              <div className="text-gray-600">Accurate Information</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;