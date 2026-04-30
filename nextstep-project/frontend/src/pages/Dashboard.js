import React, { useState, useEffect } from 'react';
import { FaBookmark, FaTrash, FaRoad, FaChartPie, FaLightbulb, FaBell, FaUser, FaEdit } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { userAPI } from '../services/api';

const Dashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('saved');
  const [savedCareers] = useState([
    {
      id: 1,
      title: 'Software Developer',
      icon: '💻',
      category: 'engineering',
      match: 95,
      savedDate: '2024-01-15',
      status: 'exploring'
    },
    {
      id: 2,
      title: 'Data Scientist',
      icon: '📊',
      category: 'engineering',
      match: 88,
      savedDate: '2024-01-14',
      status: 'interested'
    },
    {
      id: 3,
      title: 'Product Manager',
      icon: '👔',
      category: 'business',
      match: 82,
      savedDate: '2024-01-12',
      status: 'exploring'
    }
  ]);
  const [userProfile, setUserProfile] = useState({
    name: 'Loading...',
    email: '',
    educationLevel: '',
    stream: '',
    interests: [],
    skills: []
  });

  useEffect(() => {
    const fetchProfile = async () => {
      // Try to load from session storage first
      const cachedProfile = sessionStorage.getItem('userProfile');
      if (cachedProfile) {
        setUserProfile(JSON.parse(cachedProfile));
        return;
      }

      try {
        const res = await userAPI.getProfile();
        if (res.data?.success) {
          const profileData = res.data.data;
          const formattedProfile = {
            name: profileData.name || 'User',
            email: profileData.email || '',
            educationLevel: profileData.educationLevel || 'Not Specified',
            stream: profileData.stream || 'Not Specified',
            interests: profileData.interests?.length ? profileData.interests : ['Technology', 'Problem Solving', 'Innovation'],
            skills: profileData.skills?.length ? profileData.skills : ['Programming', 'Analytical Thinking', 'Communication']
          };
          setUserProfile(formattedProfile);
          // Store in session storage
          sessionStorage.setItem('userProfile', JSON.stringify(formattedProfile));
        }
      } catch (err) {
        console.error('Failed to fetch profile:', err);
        if (err.response?.status === 401) {
          navigate('/register');
        }
      }
    };
    
    if (localStorage.getItem('token')) {
      fetchProfile();
    } else {
      navigate('/register');
    }
  }, [navigate]);

  const [recentActivity] = useState([
    { type: 'search', text: 'Searched for "Machine Learning careers"', time: '2 hours ago' },
    { type: 'save', text: 'Saved "Software Developer" to dashboard', time: '1 day ago' },
    { type: 'roadmap', text: 'Viewed roadmap for "Data Scientist"', time: '2 days ago' },
    { type: 'quiz', text: 'Completed career interest assessment', time: '3 days ago' },
  ]);

  const [recommendations] = useState([
    { title: 'AI/ML Engineer', reason: 'Based on your interest in Technology', icon: '🤖' },
    { title: 'UX Designer', reason: 'Based on your creative skills', icon: '🎨' },
    { title: 'Business Analyst', reason: 'Matches your analytical abilities', icon: '📈' },
  ]);

  const tabs = [
    { id: 'saved', label: 'Saved Careers', icon: <FaBookmark /> },
    { id: 'profile', label: 'My Profile', icon: <FaUser /> },
    { id: 'activity', label: 'Activity', icon: <FaChartPie /> },
  ];

  const renderSavedCareers = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-900">Saved Career Paths</h2>
        <span className="text-sm text-gray-500">{savedCareers.length} careers saved</span>
      </div>

      {savedCareers.length > 0 ? (
        <div className="space-y-4">
          {savedCareers.map((career) => (
            <div key={career.id} className="card hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="text-4xl">{career.icon}</div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{career.title}</h3>
                    <div className="flex items-center space-x-3 mt-1">
                      <span className="text-sm text-primary-600 font-medium">{career.match}% Match</span>
                      <span className="text-sm text-gray-400">•</span>
                      <span className="text-sm text-gray-500 capitalize">{career.category}</span>
                      <span className="text-sm text-gray-400">•</span>
                      <span className="text-sm text-gray-500">Saved on {career.savedDate}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium
                    ${career.status === 'interested' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {career.status === 'interested' ? 'Interested' : 'Exploring'}
                  </span>
                </div>
              </div>
              
              <div className="mt-4 flex justify-between items-center">
                <button 
                  onClick={() => navigate(`/roadmap/${career.id}`)}
                  className="flex items-center text-primary-600 hover:text-primary-700 text-sm font-medium">
                  <FaRoad className="mr-2" /> View Roadmap
                </button>
                <div className="flex space-x-2">
                  <button className="p-2 text-gray-400 hover:text-primary-600 hover:bg-gray-100 rounded-lg">
                    <FaEdit />
                  </button>
                  <button className="p-2 text-gray-400 hover:text-red-600 hover:bg-gray-100 rounded-lg">
                    <FaTrash />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📋</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No saved careers yet</h3>
          <p className="text-gray-600">Start exploring and save careers that interest you</p>
        </div>
      )}

      {/* Recommendations */}
      <div className="mt-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <FaLightbulb className="mr-2 text-yellow-500" />
          Recommended for You
        </h3>
        <div className="grid md:grid-cols-3 gap-4">
          {recommendations.map((rec, index) => (
            <div key={index} className="card bg-gradient-to-br from-primary-50 to-white">
              <div className="text-3xl mb-2">{rec.icon}</div>
              <h4 className="font-semibold text-gray-900">{rec.title}</h4>
              <p className="text-sm text-gray-600 mt-1">{rec.reason}</p>
              <button className="mt-3 text-primary-600 text-sm font-medium hover:text-primary-700">
                Explore →
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderProfile = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-900">My Profile</h2>
        <button className="btn-secondary text-sm">
          <FaEdit className="mr-2" /> Edit Profile
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Basic Info */}
        <div className="card">
          <h3 className="font-semibold text-gray-900 mb-4">Basic Information</h3>
          <div className="space-y-4">
            <div>
              <label className="text-sm text-gray-500">Full Name</label>
              <p className="font-medium text-gray-900">{userProfile.name}</p>
            </div>
            <div>
              <label className="text-sm text-gray-500">Email</label>
              <p className="font-medium text-gray-900">{userProfile.email}</p>
            </div>
            <div>
              <label className="text-sm text-gray-500">Education Level</label>
              <p className="font-medium text-gray-900">{userProfile.educationLevel}</p>
            </div>
            <div>
              <label className="text-sm text-gray-500">Current Stream</label>
              <p className="font-medium text-gray-900">{userProfile.stream}</p>
            </div>
          </div>
        </div>

        {/* Interests & Skills */}
        <div className="card">
          <h3 className="font-semibold text-gray-900 mb-4">Interests & Skills</h3>
          <div className="mb-4">
            <label className="text-sm text-gray-500 block mb-2">Interests</label>
            <div className="flex flex-wrap gap-2">
              {userProfile.interests.map((interest, index) => (
                <span key={index} className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm">
                  {interest}
                </span>
              ))}
            </div>
          </div>
          <div>
            <label className="text-sm text-gray-500 block mb-2">Skills</label>
            <div className="flex flex-wrap gap-2">
              {userProfile.skills.map((skill, index) => (
                <span key={index} className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Career Preferences */}
      <div className="card">
        <h3 className="font-semibold text-gray-900 mb-4">Career Preferences</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-gray-500">Preferred Work Environment</label>
            <p className="font-medium text-gray-900">Tech Company / Startup</p>
          </div>
          <div>
            <label className="text-sm text-gray-500">Location Preference</label>
            <p className="font-medium text-gray-900">Hybrid / Remote</p>
          </div>
          <div>
            <label className="text-sm text-gray-500">Industry Interest</label>
            <p className="font-medium text-gray-900">Technology, Finance</p>
          </div>
          <div>
            <label className="text-sm text-gray-500">Expected Salary Range</label>
            <p className="font-medium text-gray-900">₹8-12 LPA (Entry Level)</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderActivity = () => (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-900">Recent Activity</h2>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="card text-center">
          <div className="text-3xl font-bold text-primary-600">3</div>
          <div className="text-sm text-gray-500">Saved Careers</div>
        </div>
        <div className="card text-center">
          <div className="text-3xl font-bold text-green-600">5</div>
          <div className="text-sm text-gray-500">Roadmaps Viewed</div>
        </div>
        <div className="card text-center">
          <div className="text-3xl font-bold text-yellow-600">2</div>
          <div className="text-sm text-gray-500">Assessments</div>
        </div>
        <div className="card text-center">
          <div className="text-3xl font-bold text-purple-600">12</div>
          <div className="text-sm text-gray-500">Searches</div>
        </div>
      </div>

      {/* Activity Timeline */}
      <div className="card">
        <h3 className="font-semibold text-gray-900 mb-4">Activity Timeline</h3>
        <div className="space-y-4">
          {recentActivity.map((activity, index) => (
            <div key={index} className="flex items-start space-x-4">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center
                ${activity.type === 'search' ? 'bg-blue-100 text-blue-600' : ''}
                ${activity.type === 'save' ? 'bg-green-100 text-green-600' : ''}
                ${activity.type === 'roadmap' ? 'bg-purple-100 text-purple-600' : ''}
                ${activity.type === 'quiz' ? 'bg-yellow-100 text-yellow-600' : ''}`}
              >
                {activity.type === 'search' && '🔍'}
                {activity.type === 'save' && '💾'}
                {activity.type === 'roadmap' && '🗺️'}
                {activity.type === 'quiz' && '📝'}
              </div>
              <div className="flex-1">
                <p className="text-gray-900">{activity.text}</p>
                <p className="text-sm text-gray-500">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Welcome back, {userProfile.name}! 👋</h1>
              <p className="text-gray-600">Track your career exploration progress</p>
            </div>
            <button className="relative p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg">
              <FaBell className="text-xl" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-sm mb-6">
          <div className="flex border-b">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center space-x-2 px-6 py-4 font-medium transition-all
                  ${activeTab === tab.id
                    ? 'text-primary-600 border-b-2 border-primary-600 bg-primary-50'
                    : 'text-gray-500 hover:text-gray-700'
                  }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          {activeTab === 'saved' && renderSavedCareers()}
          {activeTab === 'profile' && renderProfile()}
          {activeTab === 'activity' && renderActivity()}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;