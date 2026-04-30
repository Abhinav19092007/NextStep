import React from 'react';
import { FaGraduationCap, FaUsers, FaLightbulb, FaRocket, FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa';

const About = () => {
  const team = [
    { name: 'Kavali Sai Kumar', roll: '24241A05DJ', role: 'Full Stack Developer' },
    { name: 'Konne Keshav', roll: '24241A05DN', role: 'Backend Developer' },
    { name: 'Nandyala Sai Kumar Reddy', roll: '24241A05DZ', role: 'Frontend Developer' },
    { name: 'Paindla Abhinav', roll: '24241A05E6', role: 'UI/UX Designer' },
  ];

  const objectives = [
    'Develop a comprehensive career guidance application for students',
    'Help students choose suitable academic streams and career paths',
    'Provide detailed roadmaps to achieve career goals',
    'Create a user-friendly interface for better user experience',
    'Recommend suitable streams, courses, and career paths based on predefined rules',
    'Enable users to explore multiple career paths before making decisions'
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="gradient-bg text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-6xl mb-6">🎯</div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About NextStep</h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            A comprehensive career guidance platform designed to help students make informed decisions 
            about their academic and professional future.
          </p>
        </div>
      </section>

      {/* Problem & Solution */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-lg bg-red-100 flex items-center justify-center mr-4">
                  <span className="text-2xl">😰</span>
                </div>
                <h2 className="text-2xl font-bold text-gray-900">The Problem</h2>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Many students studying at any level of education face confusion while choosing the 
                right academic stream and career path due to lack of proper guidance and awareness 
                of available opportunities. This often leads to poor career decisions that have a 
                significant impact on their future. Students may not even be aware of their own 
                interests and potential career options available to them.
              </p>
            </div>
            <div>
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center mr-4">
                  <span className="text-2xl">💡</span>
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Our Solution</h2>
              </div>
              <p className="text-gray-600 leading-relaxed">
                NextStep provides a comprehensive platform that helps students identify their interests, 
                explore various career options, and receive personalized recommendations based on their 
                educational background. The application offers detailed roadmaps, required qualifications, 
                and step-by-step guidance to help students achieve their career goals with confidence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Objectives */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Project Objectives</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our mission is to bridge the gap between education and employment by providing 
              students with the guidance they need to succeed.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {objectives.map((objective, index) => (
              <div key={index} className="card flex items-start">
                <div className="w-8 h-8 rounded-full bg-primary-600 text-white flex items-center justify-center text-sm font-bold flex-shrink-0 mr-4">
                  {index + 1}
                </div>
                <p className="text-gray-700">{objective}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Key Features</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center mx-auto mb-4">
                <FaRocket className="text-2xl text-primary-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Career Discovery</h3>
              <p className="text-gray-600 text-sm">Explore 50+ career paths with detailed information</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                <FaLightbulb className="text-2xl text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Smart Recommendations</h3>
              <p className="text-gray-600 text-sm">AI-powered suggestions based on your profile</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-yellow-100 flex items-center justify-center mx-auto mb-4">
                <FaGraduationCap className="text-2xl text-yellow-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Career Roadmaps</h3>
              <p className="text-gray-600 text-sm">Step-by-step guidance to achieve your goals</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-purple-100 flex items-center justify-center mx-auto mb-4">
                <FaUsers className="text-2xl text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">User Dashboard</h3>
              <p className="text-gray-600 text-sm">Track your progress and saved careers</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Technology Stack</h2>
            <p className="text-gray-600">Built with modern web technologies</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {[
              { name: 'React.js', icon: '⚛️', desc: 'Frontend Framework' },
              { name: 'Node.js', icon: '🟢', desc: 'Backend Runtime' },
              { name: 'Express.js', icon: '🚀', desc: 'Web Framework' },
              { name: 'MongoDB', icon: '🍃', desc: 'Database' },
              { name: 'Tailwind CSS', icon: '🎨', desc: 'Styling' },
            ].map((tech, index) => (
              <div key={index} className="card text-center hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-2">{tech.icon}</div>
                <h3 className="font-semibold text-gray-900">{tech.name}</h3>
                <p className="text-sm text-gray-500">{tech.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet the Team</h2>
            <p className="text-gray-600">Batch D8 - Department of Computer Science and Engineering</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <div key={index} className="card text-center hover:shadow-lg transition-shadow">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl text-white font-bold">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900">{member.name}</h3>
                <p className="text-sm text-gray-500 mb-1">{member.roll}</p>
                <span className="inline-block px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
                  {member.role}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mentor Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Project Mentor</h2>
          <div className="card inline-block">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl text-white font-bold">SS</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900">S. Soujanya</h3>
            <p className="text-gray-600">Assistant Professor</p>
            <p className="text-sm text-gray-500 mt-2">Department of Computer Science and Engineering</p>
            <p className="text-sm text-primary-600 mt-1">Gokaraju Rangaraju Institute of Engineering and Technology</p>
          </div>
        </div>
      </section>

      {/* Institution */}
      <section className="py-16 gradient-bg text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center mb-6">
            <FaGraduationCap className="text-5xl mr-4" />
            <div className="text-left">
              <h3 className="text-2xl font-bold">Gokaraju Rangaraju Institute of Engineering and Technology</h3>
              <p className="text-gray-300">Department of Computer Science and Engineering</p>
            </div>
          </div>
          <p className="text-gray-200 mb-4">
            Real-Time/Field-based Research Project - NextStep: Decide your path
          </p>
          <p className="text-sm text-gray-300">
            Domain: Full Stack Web Development | Batch: D8
          </p>
        </div>
      </section>
    </div>
  );
};

export default About;