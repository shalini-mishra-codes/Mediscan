import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Search, ArrowLeft, Construction } from 'lucide-react';

const NotFound: React.FC = () => {
  const location = useLocation();
  const { searchTerm } = location.state || {};

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Back Button */}
        <div className="flex justify-start mb-8 fade-in">
          <Link
            to="/"
            className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Search</span>
          </Link>
        </div>

        {/* Main Content */}
        <div className="glass-morphism rounded-2xl p-12 bounce-in">
          <div className="float-animation mb-8">
            <div className="medical-gradient p-6 rounded-full inline-block">
              <Construction className="h-16 w-16 text-white" />
            </div>
          </div>

          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Medicine not found
          </h1>
          
          {searchTerm && (
            <p className="text-lg text-gray-600 mb-6">
              We couldn't find information for "<strong>{searchTerm}</strong>"
            </p>
          )}

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
            <h2 className="text-xl font-semibold text-blue-900 mb-3">
              We are working on it
            </h2>
            <p className="text-blue-800">
              Our team is continuously expanding our medicine database. 
              We're working hard to add more medicines and provide you with 
              comprehensive information.
            </p>
          </div>

          <div className="space-y-4">
            <p className="text-gray-600">
              In the meantime, you can:
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="glass-morphism p-4 rounded-lg hover-scale">
                <Search className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                <h3 className="font-semibold text-gray-900 mb-1">Try Another Search</h3>
                <p className="text-sm text-gray-600">Search for a different medicine name</p>
              </div>
              
              <div className="glass-morphism p-4 rounded-lg hover-scale">
                <Construction className="h-8 w-8 text-purple-500 mx-auto mb-2" />
                <h3 className="font-semibold text-gray-900 mb-1">Check Back Later</h3>
                <p className="text-sm text-gray-600">We add new medicines regularly</p>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <Link
              to="/"
              className="inline-flex items-center space-x-2 medical-gradient text-white py-3 px-8 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300"
            >
              <Search className="h-5 w-5" />
              <span>Try Another Search</span>
            </Link>
          </div>
        </div>

        {/* Suggestion Box */}
        <div className="mt-8 glass-morphism rounded-xl p-6 fade-in">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Popular Medicines Available
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {['Paracetamol', 'Aspirin', 'Ibuprofen', 'Amoxicillin', 'Cetirizine', 'Omeprazole'].map((medicine) => (
              <Link
                key={medicine}
                to="/medicine-result"
                state={{ medicineName: medicine }}
                className="p-3 bg-blue-50 rounded-lg text-blue-700 font-medium hover:bg-blue-100 transition-colors"
              >
                {medicine}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;