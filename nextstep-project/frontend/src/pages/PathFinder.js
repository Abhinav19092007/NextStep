import React, { useState } from 'react';
import { FaArrowRight, FaGraduationCap, FaCheckCircle, FaLightbulb, FaRoad } from 'react-icons/fa';
import careerService from '../services/careerService';

const PathFinder = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    educationLevel: '',
    stream: '',
    interests: [],
    skills: [],
    preferredWorkEnvironment: ''
  });
  const [recommendations, setRecommendations] = useState([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const educationLevels = [
    { value: '10th', label: '10th Standard', icon: '🎓' },
    { value: '12th', label: '12th Standard', icon: '📚' },
    { value: 'diploma', label: 'Diploma', icon: '🔧' },
    { value: 'graduation', label: 'Graduation', icon: '🏛️' },
    { value: 'postgraduation', label: 'Post Graduation', icon: '📖' },
  ];

  const streams = {
    '10th': [
      { value: 'science', label: 'Science (PCM/PCB)', icon: '🔬' },
      { value: 'commerce', label: 'Commerce', icon: '💼' },
      { value: 'arts', label: 'Arts/Humanities', icon: '🎭' },
    ],
    '12th': [
      { value: 'science-pcm', label: 'Science - PCM', icon: '⚙️' },
      { value: 'science-pcb', label: 'Science - PCB', icon: '🧬' },
      { value: 'commerce', label: 'Commerce', icon: '📊' },
      { value: 'arts', label: 'Arts/Humanities', icon: '🎨' },
    ],
    'diploma': [
      { value: 'engineering', label: 'Engineering', icon: '🔧' },
      { value: 'medical', label: 'Medical Sciences', icon: '🏥' },
      { value: 'management', label: 'Management', icon: '👔' },
    ],
    'graduation': [
      { value: 'btech', label: 'B.Tech/B.E.', icon: '💻' },
      { value: 'bba', label: 'BBA/Management', icon: '📈' },
      { value: 'bsc', label: 'B.Sc', icon: '🧪' },
      { value: 'bcom', label: 'B.Com', icon: '💰' },
      { value: 'ba', label: 'B.A.', icon: '📜' },
      { value: 'bams', label: 'Medical (MBBS/BDS/BAMS)', icon: '⚕️' },
    ],
    'postgraduation': [
      { value: 'mtech', label: 'M.Tech/M.E.', icon: '🔬' },
      { value: 'mba', label: 'MBA', icon: '📊' },
      { value: 'msc', label: 'M.Sc', icon: '🧫' },
      { value: 'mcom', label: 'M.Com', icon: '💹' },
      { value: 'ma', label: 'M.A.', icon: '📚' },
    ],
  };

  const interestAreas = [
    { value: 'technology', label: 'Technology & IT', icon: '💻' },
    { value: 'healthcare', label: 'Healthcare & Medicine', icon: '🏥' },
    { value: 'finance', label: 'Finance & Banking', icon: '💰' },
    { value: 'creative', label: 'Creative & Design', icon: '🎨' },
    { value: 'management', label: 'Management & Business', icon: '👔' },
    { value: 'research', label: 'Research & Development', icon: '🔬' },
    { value: 'education', label: 'Education & Teaching', icon: '📚' },
    { value: 'public-service', label: 'Public Service & Government', icon: '🏛️' },
    { value: 'entrepreneurship', label: 'Entrepreneurship', icon: '🚀' },
    { value: 'media', label: 'Media & Communication', icon: '📺' },
  ];

  const skillAreas = [
    { value: 'analytical', label: 'Analytical Thinking', icon: '🧠' },
    { value: 'communication', label: 'Communication', icon: '🗣️' },
    { value: 'leadership', label: 'Leadership', icon: '👑' },
    { value: 'creativity', label: 'Creativity', icon: '💡' },
    { value: 'technical', label: 'Technical Skills', icon: '⚙️' },
    { value: 'problem-solving', label: 'Problem Solving', icon: '🧩' },
    { value: 'teamwork', label: 'Teamwork', icon: '🤝' },
    { value: 'adaptability', label: 'Adaptability', icon: '🔄' },
  ];

  const handleInterestToggle = (value) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(value)
        ? prev.interests.filter(i => i !== value)
        : [...prev.interests, value]
    }));
  };

  const handleSkillToggle = (value) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.includes(value)
        ? prev.skills.filter(s => s !== value)
        : [...prev.skills, value]
    }));
  };

  const analyzeAndRecommend = () => {
    setIsAnalyzing(true);
    
    // Simulate analysis
    setTimeout(() => {
      const results = careerService.getRecommendations(formData);
      setRecommendations(results);
      setCurrentStep(4);
      setIsAnalyzing(false);
    }, 2000);
  };

  const renderStep1 = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">What's your current education level?</h2>
        <p className="text-gray-600">This helps us provide relevant recommendations for your stage.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {educationLevels.map((level) => (
          <button
            key={level.value}
            onClick={() => {
              setFormData(prev => ({ ...prev, educationLevel: level.value }));
              setCurrentStep(2);
            }}
            className={`card text-left hover:border-2 hover:border-primary-500 transition-all
              ${formData.educationLevel === level.value ? 'border-2 border-primary-500 bg-primary-50' : ''}`}
          >
            <div className="text-3xl mb-3">{level.icon}</div>
            <h3 className="text-lg font-semibold text-gray-900">{level.label}</h3>
          </button>
        ))}
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">What's your current stream/specialization?</h2>
        <p className="text-gray-600">Select your current area of study.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {(streams[formData.educationLevel] || []).map((stream) => (
          <button
            key={stream.value}
            onClick={() => setFormData(prev => ({ ...prev, stream: stream.value }))}
            className={`card text-left hover:border-2 hover:border-primary-500 transition-all
              ${formData.stream === stream.value ? 'border-2 border-primary-500 bg-primary-50' : ''}`}
          >
            <div className="text-3xl mb-3">{stream.icon}</div>
            <h3 className="text-lg font-semibold text-gray-900">{stream.label}</h3>
          </button>
        ))}
      </div>
      <div className="flex justify-between mt-8">
        <button onClick={() => setCurrentStep(1)} className="btn-secondary">
          Back
        </button>
        <button
          onClick={() => setCurrentStep(3)}
          disabled={!formData.stream}
          className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Continue <FaArrowRight className="ml-2" />
        </button>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Tell us about your interests & skills</h2>
        <p className="text-gray-600">Select all that apply to get personalized recommendations.</p>
      </div>

      {/* Interests */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <FaLightbulb className="mr-2 text-primary-500" />
          Your Interests
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {interestAreas.map((interest) => (
            <button
              key={interest.value}
              onClick={() => handleInterestToggle(interest.value)}
              className={`p-4 rounded-lg text-center transition-all
                ${formData.interests.includes(interest.value)
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
            >
              <div className="text-2xl mb-1">{interest.icon}</div>
              <div className="text-sm font-medium">{interest.label}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Skills */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <FaCheckCircle className="mr-2 text-primary-500" />
          Your Skills
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {skillAreas.map((skill) => (
            <button
              key={skill.value}
              onClick={() => handleSkillToggle(skill.value)}
              className={`p-4 rounded-lg text-center transition-all
                ${formData.skills.includes(skill.value)
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
            >
              <div className="text-2xl mb-1">{skill.icon}</div>
              <div className="text-sm font-medium">{skill.label}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-between mt-8">
        <button onClick={() => setCurrentStep(2)} className="btn-secondary">
          Back
        </button>
        <button
          onClick={analyzeAndRecommend}
          disabled={formData.interests.length === 0}
          className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Get Recommendations <FaArrowRight className="ml-2" />
        </button>
      </div>
    </div>
  );

  const renderResults = () => (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <div className="text-6xl mb-4">🎯</div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Your Personalized Career Recommendations</h2>
        <p className="text-gray-600">Based on your profile, here are the best career paths for you.</p>
      </div>

      {/* Course Recommendations */}
      <div className="card bg-gradient-to-br from-primary-50 to-white">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center">
            <FaGraduationCap className="mr-2 text-primary-600" />
            Recommended Courses (based on your interests)
          </h3>
        </div>
        <div className="grid md:grid-cols-2 gap-3">
          {careerService.getCourseRecommendations(formData).map((course, idx) => (
            <div key={`${course.title}-${idx}`} className="p-4 bg-white rounded-lg border border-gray-100">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="font-semibold text-gray-900">{course.title}</div>
                  <div className="text-sm text-gray-600 mt-1">{course.provider}</div>
                </div>
                <span className="text-xs px-2 py-1 rounded-full bg-primary-100 text-primary-700 whitespace-nowrap">
                  {course.level}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recommendations Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {recommendations.map((career, index) => (
          <div key={index} className="card border-l-4 border-primary-500">
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-4">
                <div className="text-4xl">{career.icon}</div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">{career.title}</h3>
                  <span className="text-sm text-primary-600 font-medium">{career.match}% Match</span>
                </div>
              </div>
              <div className="text-right">
                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                  {career.demand} Demand
                </span>
              </div>
            </div>
            
            <p className="text-gray-600 mt-4">{career.description}</p>

            <div className="mt-4">
              <h4 className="font-medium text-gray-900 mb-2">Career Roadmap:</h4>
              <div className="space-y-2">
                {career.roadmap.slice(0, 3).map((step, stepIndex) => (
                  <div key={stepIndex} className="flex items-center text-sm text-gray-600">
                    <span className="w-6 h-6 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center text-xs mr-2">
                      {stepIndex + 1}
                    </span>
                    {step.title}
                  </div>
                ))}
              </div>
            </div>

            <button className="mt-4 w-full btn-secondary text-sm">
              View Full Roadmap
            </button>
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button onClick={() => setCurrentStep(1)} className="btn-secondary">
          Start Over
        </button>
        <button className="btn-primary">
          Save Results to Dashboard
        </button>
      </div>
    </div>
  );

  const renderAnalyzing = () => (
    <div className="text-center py-16">
      <div className="animate-spin text-6xl mb-4">🎯</div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Analyzing Your Profile...</h2>
      <p className="text-gray-600">Finding the best career matches for you</p>
      <div className="mt-8 max-w-md mx-auto">
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <div className="h-full bg-primary-600 animate-pulse rounded-full" style={{ width: '60%' }}></div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold
                    ${currentStep >= step
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-200 text-gray-600'
                    }`}
                >
                  {currentStep > step ? <FaCheckCircle /> : step}
                </div>
                {step < 4 && (
                  <div className={`w-16 md:w-24 h-1 mx-2 ${currentStep > step ? 'bg-primary-600' : 'bg-gray-200'}`}></div>
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-sm text-gray-500">
            <span>Education</span>
            <span>Stream</span>
            <span>Interests</span>
            <span>Results</span>
          </div>
        </div>

        {/* Card Container */}
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
          {isAnalyzing ? renderAnalyzing() : (
            <>
              {currentStep === 1 && renderStep1()}
              {currentStep === 2 && renderStep2()}
              {currentStep === 3 && renderStep3()}
              {currentStep === 4 && renderResults()}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default PathFinder;