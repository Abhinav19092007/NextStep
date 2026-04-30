import React from 'react';
import { Link } from 'react-router-dom';
import { FaRocket, FaMapMarkedAlt, FaChartLine, FaUsers, FaArrowRight, FaCheckCircle } from 'react-icons/fa';

const Home = () => {
  const features = [
    {
      icon: <FaMapMarkedAlt className="text-4xl text-primary-500" />,
      title: 'Career Roadmaps',
      description: 'Get detailed roadmaps showing the exact path to achieve your dream career, including courses, skills, and milestones.'
    },
    {
      icon: <FaRocket className="text-4xl text-primary-500" />,
      title: 'Smart Recommendations',
      description: 'Our intelligent system analyzes your education level, interests, and skills to suggest the most suitable career paths.'
    },
    {
      icon: <FaChartLine className="text-4xl text-primary-500" />,
      title: 'Market Insights',
      description: 'Stay updated with real-time industry demand analysis and emerging career opportunities in various fields.'
    },
    {
      icon: <FaUsers className="text-4xl text-primary-500" />,
      title: 'Expert Guidance',
      description: 'Access curated information from industry experts and educational consultants to make informed decisions.'
    }
  ];

  const steps = [
    {
      number: '01',
      title: 'Enter Your Details',
      description: 'Provide your current educational qualification and area of interest.'
    },
    {
      number: '02',
      title: 'Explore Options',
      description: 'Browse through personalized career recommendations and detailed insights.'
    },
    {
      number: '03',
      title: 'Get Your Roadmap',
      description: 'Receive a step-by-step guide to achieve your chosen career path.'
    }
  ];

  const benefits = [
    'Personalized career recommendations based on your profile',
    'Comprehensive information about various career paths',
    'Detailed roadmaps with courses and certifications',
    'Real-time industry demand analysis',
    'User-friendly interface for seamless navigation',
    'Free access to all career guidance resources'
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="gradient-bg text-white py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Decide Your Path with <span className="text-primary-300">NextStep</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-xl">
                Confused about your career? Let us help you discover the perfect academic streams, 
                professional courses, and career opportunities tailored just for you.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link to="/pathfinder" className="btn-primary inline-flex items-center justify-center">
                  Find Your Path <FaArrowRight className="ml-2" />
                </Link>
                <Link to="/explore" className="btn-secondary inline-flex items-center justify-center">
                  Explore Careers
                </Link>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="relative">
                <div className="absolute inset-0 bg-primary-400 rounded-full blur-3xl opacity-30"></div>
                <div className="relative bg-white/10 backdrop-blur-lg rounded-2xl p-8">
                  <div className="text-center">
                    <div className="text-6xl mb-4">🎓</div>
                    <h3 className="text-2xl font-semibold mb-2">Start Your Journey</h3>
                    <p className="text-gray-300">Join thousands of students who found their dream career path</p>
                    <div className="mt-6 grid grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="text-3xl font-bold text-primary-300">50+</div>
                        <div className="text-sm text-gray-400">Career Paths</div>
                      </div>
                      <div>
                        <div className="text-3xl font-bold text-primary-300">100+</div>
                        <div className="text-sm text-gray-400">Courses</div>
                      </div>
                      <div>
                        <div className="text-3xl font-bold text-primary-300">1000+</div>
                        <div className="text-sm text-gray-400">Students</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose <span className="gradient-text">NextStep</span>?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our comprehensive career guidance platform offers everything you need to make 
              informed decisions about your future.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card text-center hover:transform hover:-translate-y-2 transition-all duration-300">
                <div className="mb-4 flex justify-center">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Three simple steps to discover your ideal career path
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-white rounded-xl shadow-lg p-8 text-center">
                  <div className="text-5xl font-bold text-primary-200 mb-4">{step.number}</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <FaArrowRight className="text-2xl text-primary-300" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Everything You Need to Make the <span className="gradient-text">Right Decision</span>
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Our platform provides comprehensive resources to help you navigate through 
                the complex world of career choices with confidence.
              </p>
              <ul className="space-y-4">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <FaCheckCircle className="text-primary-500 flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Link to="/pathfinder" className="btn-primary inline-flex items-center">
                  Start Now <FaArrowRight className="ml-2" />
                </Link>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl p-8">
              <div className="bg-white rounded-xl shadow-xl p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Quick Stats</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-600">Engineering Careers</span>
                    <span className="font-bold text-primary-600">25+</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-600">Medical Careers</span>
                    <span className="font-bold text-primary-600">15+</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-600">Business & Finance</span>
                    <span className="font-bold text-primary-600">20+</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-600">Creative Fields</span>
                    <span className="font-bold text-primary-600">15+</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-bg text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Discover Your Perfect Career?
          </h2>
          <p className="text-lg text-gray-200 mb-8 max-w-2xl mx-auto">
            Don't let confusion hold you back. Start your journey towards a fulfilling career today.
          </p>
          <Link to="/pathfinder" className="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold 
            hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg inline-flex items-center">
            Get Started Now <FaArrowRight className="ml-2" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;