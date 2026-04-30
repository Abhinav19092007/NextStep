import React, { useState, useEffect } from 'react';
import { FaSearch, FaFilter, FaBook, FaBriefcase, FaGraduationCap, FaCode, FaHeartbeat, FaPalette, FaChartBar } from 'react-icons/fa';
import careerService from '../services/careerService';

const CareerExplorer = () => {
  const [careers, setCareers] = useState([]);
  const [filteredCareers, setFilteredCareers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedCareer, setSelectedCareer] = useState(null);

  const categories = [
    { id: 'all', label: 'All Careers', icon: <FaBriefcase /> },
    { id: 'engineering', label: 'Engineering', icon: <FaCode /> },
    { id: 'medical', label: 'Medical', icon: <FaHeartbeat /> },
    { id: 'business', label: 'Business', icon: <FaChartBar /> },
    { id: 'creative', label: 'Creative', icon: <FaPalette /> },
    { id: 'academic', label: 'Academic', icon: <FaGraduationCap /> },
  ];

  useEffect(() => {
    // Load careers from service
    const careerData = careerService.getAllCareers();
    setCareers(careerData);
    setFilteredCareers(careerData);
  }, []);

  useEffect(() => {
    let results = careers;
    
    if (selectedCategory !== 'all') {
      results = results.filter(career => career.category === selectedCategory);
    }
    
    if (searchTerm) {
      results = results.filter(career =>
        career.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        career.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    setFilteredCareers(results);
  }, [searchTerm, selectedCategory, careers]);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Explore <span className="gradient-text">Career Options</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Browse through our comprehensive collection of career paths. Click on any career to see detailed information.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search careers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-12"
              />
            </div>
            <div className="flex items-center space-x-2">
              <FaFilter className="text-gray-400" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="input-field"
              >
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.label}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap gap-2 mt-4">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium transition-all
                  ${selectedCategory === cat.id
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
              >
                {cat.icon}
                <span>{cat.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Career Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCareers.map((career) => (
            <div
              key={career.id}
              onClick={() => setSelectedCareer(career)}
              className="card cursor-pointer hover:border-2 hover:border-primary-500"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="text-4xl">{career.icon}</div>
                <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
                  {career.category}
                </span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{career.title}</h3>
              <p className="text-gray-600 mb-4 line-clamp-2">{career.description}</p>
              <div className="flex items-center text-sm text-gray-500 space-x-4">
                <span className="flex items-center">
                  <FaBook className="mr-1" /> {career.requiredQualifications?.length || 0} Qualifications
                </span>
                <span className="flex items-center">
                  <FaBriefcase className="mr-1" /> {career.jobRoles?.length || 0} Roles
                </span>
              </div>
            </div>
          ))}
        </div>

        {filteredCareers.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No careers found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </div>
        )}

        {/* Career Detail Modal */}
        {selectedCareer && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    <div className="text-5xl">{selectedCareer.icon}</div>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">{selectedCareer.title}</h2>
                      <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
                        {selectedCareer.category}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedCareer(null)}
                    className="text-gray-400 hover:text-gray-600 text-2xl"
                  >
                    &times;
                  </button>
                </div>

                <p className="text-gray-600 mb-6">{selectedCareer.description}</p>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                      <FaGraduationCap className="mr-2 text-primary-500" />
                      Required Qualifications
                    </h3>
                    <ul className="space-y-2">
                      {selectedCareer.requiredQualifications?.map((qual, index) => (
                        <li key={index} className="flex items-center text-gray-600">
                          <span className="w-2 h-2 bg-primary-500 rounded-full mr-2"></span>
                          {qual}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                      <FaBriefcase className="mr-2 text-primary-500" />
                      Job Roles
                    </h3>
                    <ul className="space-y-2">
                      {selectedCareer.jobRoles?.map((role, index) => (
                        <li key={index} className="flex items-center text-gray-600">
                          <span className="w-2 h-2 bg-primary-500 rounded-full mr-2"></span>
                          {role}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6">
                  <h3 className="font-semibold text-gray-900 mb-3">Key Skills Required</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedCareer.skills?.map((skill, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6">
                  <h3 className="font-semibold text-gray-900 mb-3">Career Roadmap</h3>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="space-y-4">
                      {selectedCareer.roadmap?.map((step, index) => (
                        <div key={index} className="flex items-start">
                          <div className="w-8 h-8 rounded-full bg-primary-600 text-white flex items-center justify-center text-sm font-medium flex-shrink-0">
                            {index + 1}
                          </div>
                          <div className="ml-4">
                            <h4 className="font-medium text-gray-900">{step.title}</h4>
                            <p className="text-sm text-gray-600">{step.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex gap-4">
                  <button
                    onClick={() => setSelectedCareer(null)}
                    className="flex-1 btn-secondary"
                  >
                    Close
                  </button>
                  <button className="flex-1 btn-primary">
                    Save to Dashboard
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CareerExplorer;