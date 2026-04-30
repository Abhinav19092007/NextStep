import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import careerService from '../services/careerService';
import { FaCheckCircle, FaLock, FaArrowLeft, FaClock } from 'react-icons/fa';

const Roadmap = () => {
  const { careerId } = useParams();
  const navigate = useNavigate();
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchRoadmap = () => {
      try {
        const career = careerService.getCareerById(parseInt(careerId));
        if (career) {
          setRoadmap({
            career: { title: career.title, icon: career.icon },
            title: `${career.title} Roadmap`,
            description: career.description,
            milestones: career.roadmap
          });
        } else {
          setError('Failed to load roadmap data.');
        }
      } catch (err) {
        setError('Career Roadmap not found.');
      } finally {
        setLoading(false);
      }
    };

    if (careerId) {
      fetchRoadmap();
    }
  }, [careerId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (error || !roadmap) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="text-center max-w-md">
          <div className="text-6xl mb-4">🛣️</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Roadmap Not Found</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button 
            onClick={() => navigate('/dashboard')}
            className="btn-primary"
          >
            Return to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-8">
          <button 
            onClick={() => navigate('/dashboard')}
            className="flex items-center text-gray-500 hover:text-primary-600 mb-4 transition-colors"
          >
            <FaArrowLeft className="mr-2" /> Back to Dashboard
          </button>
          <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100 flex items-start space-x-6">
            <div className="text-6xl">{roadmap.career?.icon || '🚀'}</div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {roadmap.title || `${roadmap.career?.title || 'Career'} Roadmap`}
              </h1>
              <p className="text-gray-600 text-lg leading-relaxed">
                {roadmap.description}
              </p>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-10">
          <h2 className="text-xl font-semibold text-gray-900 mb-8 flex items-center">
            <FaClock className="mr-2 text-primary-500" /> Learning Milestones
          </h2>
          
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-6 md:left-8 top-0 bottom-0 w-0.5 bg-gray-200"></div>

            <div className="space-y-8">
              {roadmap.milestones?.map((milestone, index) => (
                <div key={milestone._id || index} className="relative flex items-start group">
                  {/* Circle Indicator */}
                  <div className="absolute left-0 md:left-2 flex items-center justify-center w-12 h-12 bg-white rounded-full border-4 border-gray-100 z-10 group-hover:border-primary-100 transition-colors">
                    <span className="text-gray-500 font-bold">{index + 1}</span>
                  </div>

                  {/* Content Card */}
                  <div className="ml-16 md:ml-20 flex-1">
                    <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow group-hover:border-primary-100">
                      <h3 className="text-lg font-bold text-gray-900 mb-2">{milestone.title}</h3>
                      <p className="text-gray-600 mb-4">{milestone.description}</p>
                      
                      {milestone.skills && milestone.skills.length > 0 && (
                        <div>
                          <p className="text-sm font-medium text-gray-500 mb-2">Skills to acquire:</p>
                          <div className="flex flex-wrap gap-2">
                            {milestone.skills.map((skill, sIdx) => (
                              <span key={sIdx} className="px-3 py-1 bg-primary-50 text-primary-700 text-sm rounded-full font-medium">
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Roadmap;
