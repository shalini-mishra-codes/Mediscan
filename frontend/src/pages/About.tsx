import React from 'react';
import { Heart, Shield, Users, Globe, Award, Zap } from 'lucide-react';

const About: React.FC = () => {

  const features = [
    {
      icon: <Heart className="h-8 w-8" />,
      title: 'Healthcare First',
      description: 'Dedicated to providing accurate and reliable medicine information for better health outcomes.',
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: 'Safety Focused',
      description: 'Comprehensive safety information including dosages, side effects, and precautions.',
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: 'Multi-Language',
      description: 'Supporting 7 Indian languages to make healthcare information accessible to everyone.',
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: 'Family Friendly',
      description: 'Age-specific dosage information for all family members from children to elderly.',
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: 'Verified Information',
      description: 'All medicine information is carefully researched and verified by healthcare professionals.',
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: 'Smart Technology',
      description: 'Advanced image recognition and smart search capabilities for quick medicine identification.',
    },
  ];

  const team = [
    {
      name: 'Dr. Sarah Johnson',
      role: 'Chief Medical Officer',
      image: 'https://images.pexels.com/photos/5452201/pexels-photo-5452201.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Leading physician with 15+ years in digital healthcare',
    },
    {
      name: 'Raj Patel',
      role: 'Technology Lead',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Expert in AI and machine learning for healthcare applications',
    },
    {
      name: 'Dr. Priya Sharma',
      role: 'Pharmacology Advisor',
      image: 'https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Specialized in drug interactions and safety protocols',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 fade-in">
            About{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              MediScan
            </span>
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 fade-in">
            Empowering people with accessible, accurate medicine information 
            through cutting-edge technology and comprehensive healthcare data.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="glass-morphism rounded-2xl p-12 mb-16 bounce-in">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
              Our Mission
            </h2>
            <p className="text-lg text-gray-700 text-center leading-relaxed max-w-4xl mx-auto">
              To democratize healthcare information by providing instant access to comprehensive, 
              accurate medicine data in multiple Indian languages. We believe everyone deserves 
              to understand their medications and make informed health decisions.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {features.map((feature, index) => (
              <div
                key={index}
                className="glass-morphism p-6 rounded-2xl hover-scale slide-in"
              >
                <div className="medical-gradient w-16 h-16 rounded-full flex items-center justify-center mb-4 text-white">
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

      {/* Team Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12 fade-in">
            Meet Our Team
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="glass-morphism p-6 rounded-2xl text-center hover-scale slide-in"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover shadow-lg"
                />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {member.name}
                </h3>
                <p className="text-blue-600 font-medium mb-3">
                  {member.role}
                </p>
                <p className="text-gray-600 text-sm">
                  {member.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12 fade-in">
            Our Impact
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center fade-in">
              <div className="text-4xl font-bold text-blue-600 mb-2">10,000+</div>
              <div className="text-gray-600">Medicines Documented</div>
            </div>
            <div className="text-center fade-in">
              <div className="text-4xl font-bold text-purple-600 mb-2">1M+</div>
              <div className="text-gray-600">Users Helped</div>
            </div>
            <div className="text-center fade-in">
              <div className="text-4xl font-bold text-green-600 mb-2">7</div>
              <div className="text-gray-600">Languages Supported</div>
            </div>
            <div className="text-center fade-in">
              <div className="text-4xl font-bold text-orange-600 mb-2">99.9%</div>
              <div className="text-gray-600">Accuracy Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 fade-in">
            Our Values
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-morphism p-6 rounded-2xl hover-scale">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Accessibility</h3>
              <p className="text-gray-600">
                Making healthcare information available to everyone, regardless of language or technical expertise.
              </p>
            </div>
            
            <div className="glass-morphism p-6 rounded-2xl hover-scale">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Accuracy</h3>
              <p className="text-gray-600">
                Providing only verified, up-to-date information reviewed by healthcare professionals.
              </p>
            </div>
            
            <div className="glass-morphism p-6 rounded-2xl hover-scale">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Innovation</h3>
              <p className="text-gray-600">
                Continuously improving our technology to better serve our users' needs.
              </p>
            </div>
            
            <div className="glass-morphism p-6 rounded-2xl hover-scale">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Trust</h3>
              <p className="text-gray-600">
                Building confidence through transparency, reliability, and consistent quality.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;